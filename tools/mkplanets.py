import os,sys,math,threading
from concurrent.futures import ThreadPoolExecutor
import numpy as np, rasterio
from PIL import Image
from rasterio.windows import Window
from scipy import ndimage as nd
# usage: python3 tools/mkplanets.py <folder for the downloads>   (run from the repo root; needs numpy, scipy, pillow and rasterio)
# Writes the maps of the planets in planets/: longitude −180° to 180° from left to right, north at the top.
# The folder must hold two pictures:
#   PIA07782.jpg   Jupiter, https://commons.wikimedia.org/wiki/File:Jupiter_Cylindrical_Map_-_Dec_2000_PIA07782.jpg
#   saturnmap.jpg  Saturn by Solar System Scope, from the examples of Qt 3D 5.15 (examples/qt3d/planets-qml/images/solarsystemscope)
# The maps of Mercury, Mars and Pluto (2 GB) are read from the web and kept there reduced.
WORK=sys.argv[1]
MAPS='/vsicurl/https://asc-pds-services.s3.us-west-2.amazonaws.com/mosaic/'
W,H=4096,2048; ROWS=32
os.environ.update(GDAL_DISABLE_READDIR_ON_OPEN='EMPTY_DIR',CPL_VSIL_CURL_CHUNK_SIZE='4194304',GDAL_HTTP_MAX_RETRY='8',GDAL_HTTP_RETRY_DELAY='2')

def reduced(name):
    path=os.path.join(WORK,name+'.npy')
    if os.path.exists(path): return np.load(path).astype(np.float32)/255
    with rasterio.open(MAPS+name+'.tif') as d: w,h,n=d.width,d.height,d.count
    out=np.zeros((H,W,n),np.uint8); own=threading.local()
    def rows(y):
        if not hasattr(own,'d'): own.d=rasterio.open(MAPS+name+'.tif')
        a,b=y*h/H,(y+ROWS)*h/H; i,j=int(a),min(math.ceil(b),h); v=own.d.read(window=Window(0,i,w,j-i))
        for k in range(n): out[y:y+ROWS,:,k]=np.asarray(Image.fromarray(v[k]).resize((W,ROWS),Image.BOX,box=(0,a-i,w,b-i)))
    with ThreadPoolExecutor(8) as ex: list(ex.map(rows,range(0,H,ROWS)))
    np.save(path,out); return out.astype(np.float32)/255

wide=('nearest','wrap')
blur=lambda a,s: np.stack([nd.gaussian_filter(a[...,k],s,mode=wide) for k in range(a.shape[2])],2)
def fill(a,hole,s,plain): # where there are no pictures: the shade around, fading to a plain one
    m=(~hole).astype(np.float32); near=nd.gaussian_filter(m,s,mode=wide)[...,None]; f=blur(a*m[...,None],s)/np.maximum(near,1e-3); w=np.clip(near/.2,0,1)
    return np.where(hole[...,None],f*w+np.asarray(plain,np.float32)*(1-w),a)
def tint(t,stops): x=[s[0] for s in stops]; return np.stack([np.interp(t,x,[s[1][k] for s in stops]) for k in range(3)],2)
def save(name,a,width,quality):
    os.makedirs('planets',exist_ok=True); f=f'planets/{name}.webp'
    Image.fromarray((np.clip(a,0,1)*255+.5).astype(np.uint8)).resize((width,width//2),Image.LANCZOS).save(f,quality=quality,method=6); print(f,os.path.getsize(f)//1024,'KB')

def mercury():
    a=reduced('Mercury_MESSENGER_MDIS_Basemap_MD3Color_Mosaic_Global_665m'); far=np.abs(np.arange(H)-H/2+.5)[:,None]>.4*H
    a=fill(a,nd.binary_dilation(a.mean(2)<.012,iterations=3)&far,30,[.36,.36,.355])
    g=(a@np.array([.35,.4,.25],np.float32))[...,None]; c=(g+.22*(a-g))*np.array([1.05,.985,.90]) # its colours are exaggerated in the source
    broad=blur(c,140); c=c/np.maximum(broad,.05)*(broad*.35+.65*.36); save('mercury',np.clip(c*1.25,0,1)**.95,2048,50)
def mars():
    # the source has the dark plains in blue: colours by brightness instead, from brown to ochre, and white for the ice
    a=reduced('Mars_Viking_ClrMosaic_global_925m'); ice=np.clip((a[...,2]-.42)/.25,0,1); l=a@np.array([.62,.3,.08],np.float32); lo,hi=np.percentile(l[ice<.01],(.5,99.5))
    c=tint(np.clip((l-lo)/(hi-lo),0,1.15),[(0,(.23,.17,.145)),(.35,(.46,.31,.225)),(.65,(.72,.475,.315)),(1,(.90,.665,.455)),(1.15,(.96,.76,.56))]); i=ice[...,None]
    save('mars',c*(1-i)+np.clip(l/np.percentile(l[ice>.8],50),0,1.05)[...,None]*np.array([.97,.955,.93])*i,4096,62)
def jupiter():
    a=np.asarray(Image.open(os.path.join(WORK,'PIA07782.jpg')).convert('RGB').crop((0,0,3600,1800))).astype(np.float32)/255
    a=np.roll(a,1800-1312,1) # the middle of the Great Red Spot goes to 0°
    g=a.mean(2,keepdims=True); save('jupiter',(g+.86*(a-g))*np.array([1.06,1,.93])*1.08,4096,58)
def saturn():
    a=np.asarray(Image.open(os.path.join(WORK,'saturnmap.jpg')).convert('RGB').resize((2048,1024),Image.LANCZOS)).astype(np.float32)/255; save('saturn',a,1024,70)
def pluto(): # its map has 180° in the middle. The far south was in the dark when New Horizons flew by
    a=np.roll(reduced('Pluto_NewHorizons_Global_Mosaic_300m_Jul2017_8bit'),W//2,1); hole=nd.binary_dilation(a[...,0]<.012,iterations=2); hole[:int(H*.56)]=False
    save('pluto',tint(np.clip(fill(a,hole,40,[.5])[...,0]/.72,0,1.1),[(0,(.10,.06,.045)),(.35,(.42,.29,.21)),(.75,(.80,.68,.56)),(1.1,(.97,.91,.82))]),2048,55)

for f in (mercury,mars,jupiter,saturn,pluto): f()
