"""Produce the axonometric pen drawing from the same occupied set as the paper."""
import random,math
from pathlib import Path
from itertools import product
random.seed(87)
from zipfile import ZipFile
from io import TextIOWrapper
root=Path(__file__).resolve().parents[1]
archive=ZipFile(root / 'public/math/cubes/lean.zip')
solid=set()
for row in TextIOWrapper(archive.open('Export/coordinates.txt')):
    side,x,y,z=map(int,row.split())
    if side==9:solid.add((x,y,z))
    if side>9:break
assert len(solid)==121
def vadd(*args):return tuple(map(sum,zip(*args)))
def scale(p,t):return tuple(t*a for a in p)
def interp(p,q,s):return vadd(p,scale(vadd(q,scale(p,-1)),s))
def jit(p,j):return vadd(p,[random.uniform(-j,j) for _ in p])
a=-2.245;b=.548
ca,sa=math.cos(a),math.sin(a)
sb,cb=math.sin(b),math.cos(b)
view=(sa*cb,ca*cb,-sb)
def project(p):
 x,y,z=(a-4 for a in p)
 return 466+49*(ca*x-sa*y),537+49*(sb*(sa*x+ca*y)+cb*z)
def depth(p):return sum(x*y for x,y in zip(p,view))
svg=['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1536" fill="none" stroke-linejoin="round" stroke-linecap="round">','<title>Four pyramids with 121 cubes and a central diagonal</title>']
def coord(p):return '%.2f %.2f'%p
def stroke(p,q,color='#433528',w=1,a=.7,r=.35):
 m=jit(interp(p,q,.55),r)
 svg.append(f'<path d="M{coord(jit(p,r))}Q{coord(m)} {coord(jit(q,r))}" stroke="{color}" stroke-width="{w:.2f}" opacity="{a:.2f}"/>')
def face(pts,col,i,gold):
 pts=[project(p) for p in pts]
 d='M'+'L'.join(map(coord,pts))+'Z'
 ink='#2c2d2a' if not gold else '#5d3625'
 svg.append(f'<path d="{d}" fill="{col}" stroke="{ink}" stroke-width="1.44"/>')
 u,v,w,x=pts
 if i!=2:
  hatch=15 if i==0 else 8
  for k in range(hatch):
   s=(k+.55+random.uniform(-.4,.4))/hatch
   p=interp(u,x,s);q=interp(v,w,s)
   stroke(interp(p,q,random.uniform(-.04,.09)),interp(p,q,random.uniform(.77,1.06)),ink,random.uniform(.45,1.45),random.uniform(.19,.42),.83)
 for k,p in enumerate(pts):
  q=pts[(k+1)%4]
  if random.random()>.47:stroke(interp(p,q,-.08),interp(p,q,1.13),ink,1.26,.60,1.1)
def change(p,i,m):
 q=list(p);q[i]+=m;return tuple(q)
def box(a=.35):
 for i in range(3):
  for x,y in product([-.5,8.5],repeat=2):
   p=[-.5]*3;p[(i+1)%3]=x;p[(i+2)%3]=y
   k=project(p);s=project(change(p,i,9))
   stroke(interp(k,s,-.04),interp(k,s,1.045),'#514b42',1.18,a,.7)
   stroke(interp(k,s,-.012),interp(k,s,1.014),'#494032',.75,a*.61,2.3)
box(.39)
pals=[['#536971','#94a8ae','#eef0de'],['#394c55','#7c9297','#e0e8dc'],['#495c69','#94a8ae','#fff4d8'],['#425963','#a7b5ae','#fbefd9'],['#ae492d','#d6774f','#ffda9a']]
for p in sorted(solid,key=lambda x:(depth(x),x)):
 x,y,z=p
 group=4 if z==4 else (0 if x<=4 and y<=4 else 1) if z<4 else (2 if x>=4 and y<=4 else 3)
 svg.append('<g data-cell="%d,%d,%d">'%p)
 for i in (0,1,2):
  if change(p,i,-1) in solid:continue
  j,k=(i+1)%3,(i+2)%3
  if k==2:j,k=k,j
  pts=[change(change(change(p,i,-.5),j,s),k,t) for s,t in [(-.5,-.5),(.5,-.5),(.5,.5),(-.5,.5)]]
  face(pts,pals[group][i],i,group==4)
 svg.append('</g>')
svg.append('</svg>')
(root / 'public/illustration/nine.svg').write_text('\n'.join(svg))
print(len(solid),'cells, depth range',min(map(depth,solid)),max(map(depth,solid)))
