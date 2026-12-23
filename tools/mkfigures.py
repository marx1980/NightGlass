import json,os,shutil,sys
# usage: python3 tools/mkfigures.py <path to the "western" folder of Stellarium's stellarium-skycultures> <path to stars.8.json from d3-celestial>
# (run from the repo root) Copies the constellation drawings to figures/ unchanged and writes data/figures.json:
# [constellation, file, picture size, [x, y, right ascension, declination] for the three stars that pin it to the sky]
src,stars=sys.argv[1:3]
at={f['id']:f['geometry']['coordinates'] for f in json.load(open(stars))['features']}
os.makedirs('figures',exist_ok=True); out=[]
for c in json.load(open(os.path.join(src,'index.json')))['constellations']:
    im=c.get('image')
    if not im: continue # Puppis and Vela are part of the ship drawn for Carina, Serpens is held by Ophiuchus
    name=os.path.basename(im['file']); shutil.copyfile(os.path.join(src,im['file']),os.path.join('figures',name)); assert len(im['anchors'])==3 and im['size'][0]==im['size'][1]
    out.append([c['iau'],name[:-5],im['size'][0],[[*a['pos'],round(at[a['hip']][0]%360,3),round(at[a['hip']][1],3)] for a in im['anchors']]])
json.dump(out,open('data/figures.json','w'),separators=(',',':')); print(len(out),'figures')
