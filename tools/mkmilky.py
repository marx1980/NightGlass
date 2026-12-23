import json,math,sys
import numpy as np
# usage: python3 tools/mkmilky.py <path to mw.json from d3-celestial>   (run from the repo root)
# Writes data/milky.js: how bright the Milky Way is on a 1° grid in galactic coordinates, one character per point.
# mw.json holds five nested outlines, from the faint edge to the brightest clouds (Milky Way Outline Catalogs by Jose R. Vieira).
# They are stacked and smoothed, so the map shows a soft glow instead of five edges.
SUB=4                     # points per degree while filling the outlines
BMAX=32                   # the grid runs from 32° south to 32° north of the galactic equator
WEIGHT=[0.2,0.22,0.2,0.2,0.18]
SMOOTH=[2.5,1.4,1,0.8,0.8] # degrees: the outermost light fades slowly, the bright clouds keep their shape
G=np.array([[-0.0548755604,-0.8734370902,-0.4838350155],[0.4941094279,-0.4448296300,0.7469822445],[-0.8676661490,-0.1980763734,0.4559837762]]) # J2000 to galactic
CHARS='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_'
HEAD='''/* Brightness of the Milky Way in galactic coordinates, made by tools/mkmilky.py from d3-celestial's mw.json.
Copyright (c) 2015, Olaf Frohn. All rights reserved.
Redistribution and use in source and binary forms, with or without modification, are permitted provided that the following conditions are met:
1. Redistributions of source code must retain the above copyright notice, this list of conditions and the following disclaimer.
2. Redistributions in binary form must reproduce the above copyright notice, this list of conditions and the following disclaimer in the documentation and/or other materials provided with the distribution.
3. Neither the name of the copyright holder nor the names of its contributors may be used to endorse or promote products derived from this software without specific prior written permission.
THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE. */
'''
def gal(ring):
    p=np.radians(np.array(ring)); v=np.stack([np.cos(p[:,1])*np.cos(p[:,0]),np.cos(p[:,1])*np.sin(p[:,0]),np.sin(p[:,1])])
    g=G@v; return np.degrees(np.arctan2(g[1],g[0]))%360,np.degrees(np.arcsin(np.clip(g[2],-1,1)))
def fill(rings):
    # for every meridian: where the outlines cross it, counted from the north galactic pole, which lies outside all of them
    n=360*SUB; cross=[[] for _ in range(n)]
    for r in rings:
        l,b=gal(r); l2,b2=np.roll(l,-1),np.roll(b,-1); d=(l2-l+180)%360-180
        for a,da,ba,bb in zip(l,d,b,b2):
            if da==0: continue
            lo,hi=(a,a+da) if da>0 else (a+da,a)
            for k in range(math.ceil(lo*SUB-0.5),math.ceil(hi*SUB-0.5)):
                x=(k+0.5)/SUB; cross[k%n].append(ba+(bb-ba)*(x-a)/da)
    m=np.zeros((2*90*SUB,n),np.float32); y=-90+(np.arange(2*90*SUB)+0.5)/SUB
    odd=0
    for k,c in enumerate(cross):
        odd+=len(c)%2; c=np.array(c); m[:,k]=(c[None,:]>y[:,None]).sum(1)%2 if len(c) else 0
    return m,odd
def smooth(m,deg):
    # along the band the distances shrink with the latitude, which hardly matters this close to the equator
    s=deg*SUB; h=math.ceil(3.5*s); k=np.exp(-0.5*(np.arange(-h,h+1)/s)**2); k/=k.sum(); conv=lambda v:np.convolve(v,k,'valid')
    m=np.apply_along_axis(conv,0,np.pad(m,((h,h),(0,0))))
    return np.apply_along_axis(conv,1,np.pad(m,((0,0),(h,h)),mode='wrap'))
if __name__=='__main__':
    total=0
    for w,deg,f in zip(WEIGHT,SMOOTH,json.load(open(sys.argv[1]))['features']):
        m,odd=fill(f['geometry']['coordinates'][0]); assert odd==0,'an outline is not closed'
        total=total+w*smooth(m,deg)
    # grid points at whole degrees: b from -BMAX to BMAX, l from 0 to 359
    at=lambda i,j:(total[i-1,j-1]+total[i-1,j]+total[i,j-1]+total[i,j])/4
    grid=np.array([[at((90+b)*SUB,l*SUB) for l in range(360)] for b in range(-BMAX,BMAX+1)]); q=np.round(grid/grid.max()*63).astype(int)
    assert q[[0,-1]].max()==0,'the light reaches the rim of the grid'
    rows=''.join(''.join(CHARS[v] for v in r) for r in q)
    open('data/milky.js','w').write(HEAD+'const MILKY="'+rows+'";\n'); print(len(rows),'points, from',BMAX,'° south to',BMAX,'° north')
