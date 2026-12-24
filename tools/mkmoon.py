import json,os,sys,threading
from concurrent.futures import ThreadPoolExecutor
import numpy as np, rasterio, shapefile
from PIL import Image
from rasterio.windows import Window
from scipy import ndimage as nd
# usage: python3 tools/mkmoon.py <folder for the downloads>   (run from the repo root; needs numpy, scipy, pillow, rasterio and pyshp)
# Writes the pictures of the Moon's near side in moon/ and its seas, craters and mountains in data/moon.json.
# The folder must hold MOON_nomenclature_center_pts.shp and .dbf, unpacked from
# https://asc-planetarynames-data.s3.us-west-2.amazonaws.com/MOON_nomenclature_center_pts.zip. The two maps (6 GB) are read from the web and kept there reduced.
WORK=sys.argv[1]
MAPS='/vsicurl/https://asc-pds-services.s3.us-west-2.amazonaws.com/mosaic/'
LIGHT='Lunar_Clementine_UVVIS_750nm_Global_Mosaic_118m_v2.1.tif' # brightness, from 180° west
HEIGHT='Lunar_LRO_LOLA_DEM_Global_128ppd_v04.cub'                # height in half metres, from 0° east
PPD=32; H,W=180*PPD,360*PPD; R=1737.4                            # points per degree, size of the reduced maps, radius of the Moon in km
SIZE=2048; EDGE=101                                              # pixels, and how many degrees from the middle of the near side the pictures reach (LUNA_EDGE in app.js)
STEEP,POWER=.6,.6                                                # the steepest slope kept, and the power it is stored with, so gentle slopes keep more detail
os.environ.update(GDAL_DISABLE_READDIR_ON_OPEN='EMPTY_DIR',CPL_VSIL_CURL_CHUNK_SIZE='4194304',GDAL_HTTP_MAX_RETRY='8',GDAL_HTTP_RETRY_DELAY='2')

def reduced(name,file):
    path=os.path.join(WORK,file)
    if os.path.exists(path): return np.load(path)
    with rasterio.open(MAPS+name) as d: k,none=d.width//W,d.nodata
    out=np.zeros((H,W),np.float32); own=threading.local()
    def rows(y):
        if not hasattr(own,'d'): own.d=rasterio.open(MAPS+name)
        v=own.d.read(1,window=Window(0,y*k,W*k,PPD*k)); ok=v!=none; v=np.where(ok,v,0).astype(np.float32).reshape(PPD,k,W,k).sum((1,3)); n=ok.reshape(PPD,k,W,k).sum((1,3))
        out[y:y+PPD]=np.where(n>0,v/np.maximum(n,1),np.nan)
    with ThreadPoolExecutor(6) as ex: list(ex.map(rows,range(0,H,PPD)))
    np.save(path,out); return out

lat=90-(np.arange(H)+.5)/PPD; cos=np.cos(np.radians(lat)); KM=R*np.radians(1/PPD) # km between points
def smooth(a,km):
    a=nd.gaussian_filter1d(a,km/KM,axis=0,mode='nearest'); out=np.empty_like(a)
    for i in range(0,H,40): out[i:i+40]=nd.gaussian_filter1d(a[i:i+40],min(km/KM/max(cos[min(i+20,H-1)],.02),400),axis=1,mode='wrap')
    return out

def slopes(h): # to the east and to the north
    s=smooth(h,.9); return (np.roll(s,-1,1)-np.roll(s,1,1))/(2*KM*cos[:,None]),-np.gradient(s,axis=0)/KM

def brightness(c,north):
    gap=~(c>4); gap|=nd.binary_dilation(gap,iterations=2); c=np.where(gap,np.nan,c) # strips without pictures: filled from around them
    for km in (4,12,40,150):
        m=np.isnan(c); near=smooth((~m).astype(np.float32),km); c=np.where(m&(near>.05),smooth(np.where(m,0,c),km)/np.maximum(near,1e-6),c)
    c=np.where(np.isnan(c),np.nanmedian(c),c)
    # the Sun stood lower the nearer to the poles, so hills were shaded there: take out what follows the slope to the north
    for i in range(0,H,PPD*2):
        b=slice(i,i+PPD*2); l=lat[i+PPD]; x=north[b]*np.sign(l)
        if abs(l)<40: continue
        X,Y=x.ravel()[::7],c[b].ravel()[::7]; ok=(Y<np.percentile(Y,97))&(abs(X)<.5); k=np.polyfit(X[ok],Y[ok]/np.median(Y),1)
        c[b]/=1+(np.clip(1+k[0]*x/max(k[1],.5),.35,2.2)-1)*min(1,(abs(l)-40)/15)
    # faint stripes along the orbits near the equator
    g=np.log(c); s=nd.gaussian_filter1d(np.clip(g-nd.gaussian_filter1d(g,2*PPD,axis=1,mode='wrap'),-.15,.15),6*PPD,axis=0,mode='nearest'); c=np.exp(g-s*np.clip((58-abs(lat))/12,0,1)[:,None])
    # shadows near the poles stay: keep only broad shades there
    m=smooth(np.clip(c,0,np.percentile(c,99)),60); t=np.clip((abs(lat)-48)/22,0,1)[:,None]; d=1.6*(1-t)+.1*t
    return smooth(np.clip(c,m*(1-np.minimum(d,.97)),m*(1+2*d)),1.1)

def pictures(c,east,north):
    # Lambert's azimuthal equal-area map around 0° north, 0° east. x: towards Earth, y: east, z: north
    rim=2*np.sin(np.radians(EDGE)/2); n=SIZE*2; g=((np.arange(n)+.5)/n*2-1)*rim; X,Y=np.meshgrid(g,-g); q=X*X+Y*Y; k=np.sqrt(np.maximum(1-q/4,0)); x,y,z=1-q/2,X*k,Y*k
    la,lo=np.arcsin(np.clip(z,-1,1)),np.arctan2(y,x); at=[(90-np.degrees(la))*PPD-.5,(np.degrees(lo)+180)*PPD-.5]
    take=lambda a: nd.map_coordinates(a,at,order=1,mode='grid-wrap')
    # the slopes are stored along two directions that are east and north in the middle and turn smoothly outwards, so nothing jumps at the poles
    e=np.stack([-np.sin(lo),np.cos(lo),0*lo]); u=np.stack([-np.sin(la)*np.cos(lo),-np.sin(la)*np.sin(lo),np.cos(la)]); G=take(east)*e+take(north)*u; s=np.stack([1+x,y,z])/(1+np.maximum(x,-.9))
    box=lambda a: a.reshape(SIZE,2,SIZE,2).mean((1,3)); inside=box(np.clip((rim-np.sqrt(q))/.05,0,1))
    a=np.sqrt(np.clip(box(take(c))/125,0,1)); store=lambda v: .5+.5*np.sign(v)*np.clip(abs(v)/STEEP,0,1)**POWER*inside
    os.makedirs('moon',exist_ok=True)
    for name,v,quality in (('light',a*inside+.55*(1-inside),78),('east',store(box(G[1]-y*(G*s).sum(0))),50),('north',store(box(G[2]-z*(G*s).sum(0))),50)):
        f=f'moon/{name}.webp'; Image.fromarray((v*255+.5).clip(0,255).astype(np.uint8)).convert('RGB').save(f,quality=quality,method=6); print(f,os.path.getsize(f)//1024,'KB')

# the best known ones, whose names show first; smaller craters that are well known too; craters with bright rays
FIRST=set('''Copernicus Tycho Plato Kepler Aristarchus Clavius Theophilus Ptolemaeus Archimedes Langrenus Petavius Grimaldi Gassendi Posidonius Eratosthenes Alphonsus Arzachel Aristoteles Eudoxus Atlas Hercules Endymion Schickard
 Albategnius Maginus Longomontanus Cleomedes Bullialdus Proclus Piccolomini Fracastorius Maurolycus Janssen Pythagoras Humboldt Cyrillus Catharina'''.split())
KNOWN=set('''Messier,Linné,Birt,Hyginus,Mösting,Triesnecker,Dionysius,Bessel,Menelaus,Autolycus,Lambert,Euler,Timocharis,Pytheas,Herodotus,Marius,Reiner,Encke,Hortensius,Milichius,Lansberg,Reinhold,Agrippa,Godin,Manilius,Plinius,Dawes,Ross,Arago,Ritter,Sabine,Maskelyne,Censorinus,Torricelli,Cepheus,Franklin,Römer,Bürg,Mason,Plana,Kies,Mercator,Campanus,Bianchini,Sharp,Mairan,Harpalus,Helicon,Le Verrier,Delisle,Diophantus,Krafft,Cardanus,Seleucus,Billy,Hansteen,Byrgius,Davy,Herschel,Lalande,Thebit,Werner,Alpetragius,Taruntius,Picard,Peirce,Anaxagoras,Cook,Magelhaens,Kant,Isidorus,Capella,Conon,Cassini,Theaetetus,Calippus,Galilaei,Lichtenberg,Gambart,Kunowsky,Bode,Pallas,Murchison,Ukert,Boscovich,Vitruvius,Littrow,Le Monnier,Chacornac,Stevinus,Rheita,Flamsteed,Vitello,Lassell'''.split(','))
RAYS=['Byrgius','Stevinus','Menelaus','Dionysius','Anaxagoras','Langrenus','Proclus','Aristarchus','Kepler','Copernicus','Tycho'] # the brightest last
FIRST_OTHERS={'Mare Imbrium','Mare Serenitatis','Mare Tranquillitatis','Mare Crisium','Oceanus Procellarum','Mare Fecunditatis','Mare Nectaris','Mare Nubium','Mare Humorum','Mare Frigoris','Montes Apenninus','Montes Alpes','Vallis Alpes','Rupes Recta','Sinus Iridum'}
# English names where the list has none, or a clumsy one. Seas, bays, lakes and marshes have theirs in the list; mountains and valleys that are missing here are left out
ENGLISH={'Montes Apenninus':'Apennine Mountains','Montes Alpes':'Alps','Montes Caucasus':'Caucasus Mountains','Montes Carpatus':'Carpathian Mountains','Montes Jura':'Jura Mountains','Montes Haemus':'Haemus Mountains','Montes Pyrenaeus':'Pyrenees','Montes Taurus':'Taurus Mountains','Montes Riphaeus':'Riphaean Mountains','Montes Teneriffe':'Tenerife Mountains','Montes Recti':'Straight Range','Montes Harbinger':'Harbinger Mountains','Montes Spitzbergen':'Spitsbergen Mountains','Montes Cordillera':'Cordillera Mountains',
 'Mons Pico':'Mount Pico','Mons Piton':'Mount Piton','Mons Rümker':'Mount Rümker','Mons Hadley':'Mount Hadley','Vallis Alpes':'Alpine Valley','Vallis Rheita':'Rheita Valley','Vallis Schröteri':'Schröter’s Valley','Vallis Snellius':'Snellius Valley','Rupes Altai':'Altai Scarp','Rupes Recta':'Straight Wall','Rima Ariadaeus':'Ariadaeus Rille','Rima Hyginus':'Hyginus Rille','Rima Hadley':'Hadley Rille','Reiner Gamma':'Reiner Gamma',
 'Mare Smythii':'Smyth’s Sea','Mare Humboldtianum':'Humboldt’s Sea','Mare Cognitum':'Known Sea','Mare Orientale':'Eastern Sea','Sinus Lunicus':'Lunik Bay','Mare Marginis':'Sea of the Edge','Sinus Medii':'Bay of the Centre','Mare Vaporum':'Sea of Vapours','Sinus Honoris':'Bay of Honour'}
KINDS={'Mare':'Sea','Ocea':'Sea','Lacu':'Lake','Sinu':'Bay','Palu':'Marsh','Mons':'Mountains','Vall':'Valley','Rupe':'Cliff','Rima':'Rille','Albe':'Bright patch','Crat':'Crater'}

def depth(h,lon,la,d): # from the crest of the rim (the highest point in each direction, and the middle of those) to the floor
    r=np.degrees(d/2/R); c=max(np.cos(np.radians(la)),.05); y=np.arange(max(int((90-la-1.3*r)*PPD),0),min(int((90-la+1.3*r)*PPD)+2,H)); x=np.arange(int((lon+180-1.3*r/c)*PPD),int((lon+180+1.3*r/c)*PPD)+2)
    X,Y=np.meshgrid(x,y); dx,dy=((X+.5)/PPD-180-lon)*c,90-(Y+.5)/PPD-la; q=np.hypot(dx,dy)/r; z=h[Y,X%W]; way=np.degrees(np.arctan2(dy,dx)); near=(q>.8)&(q<1.2)
    crest=[z[w].max() for w in (near&(abs((way-k+180)%360-180)<8) for k in range(0,360,15)) if w.any()]; return round(float(np.median(crest)-np.percentile(z[q<.6],8)),1)

def names(h): # [name, Latin name, kind, longitude, latitude, width in km, depth in km (craters), 1 for the best known, how bright its rays are]
    out=[]
    for x in shapefile.Reader(os.path.join(WORK,'MOON_nomenclature_center_pts'),encoding='utf-8').iterRecords():
        n,kind,la,d=x['name'],KINDS.get(x['type'][:4]),x['center_lat'],x['diameter']; lon=(x['center_lon']+180)%360-180; name=n
        if not kind or abs(lon)>100: continue
        if kind=='Crater':
            if n not in FIRST|KNOWN and (d<55 or abs(lon)>88): continue
        elif n in ENGLISH: name=ENGLISH[n]
        elif kind in ('Sea','Lake','Bay','Marsh') and d>=90 and '"' in x['origin']: name=' '.join(w if w in ('of','the') else w.capitalize() for w in x['origin'].split('"')[1].rstrip('.').split())
        else: continue
        first=n in FIRST|FIRST_OTHERS; f=[name,'' if name==n else n,'Mountain' if n.startswith('Mons ') else kind,round(lon,2),round(la,2),round(d,1) if d<20 else round(d),depth(h,lon,la,d) if kind=='Crater' else 0]
        out.append(f+([1 if first else 0]+[RAYS.index(n)+1] if n in RAYS else [1] if first else []))
    out.sort(key=lambda f:(len(f)<8 or not f[7],f[2]!='Sea',f[2] not in ('Bay','Lake','Marsh'),-f[5])); assert {f[0] for f in out}>=FIRST|KNOWN
    json.dump(out,open('data/moon.json','w'),ensure_ascii=False,separators=(',',':')); print(len(out),'names')

height=np.roll(reduced(HEIGHT,'dem.npy'),W//2,1)*.5/1000
names(height); east,north=slopes(height); pictures(brightness(reduced(LIGHT,'clem.npy'),north),east,north)
