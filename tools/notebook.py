"""Draw deckled paper, a side-nine density sketch and the five side-five layers.
Run with python3 tools/notebook.py after updating the article source archive.
"""
import json
from math import hypot
from pathlib import Path
from random import Random
from zipfile import ZipFile

root = Path(__file__).resolve().parents[1] / 'public'
art = root / 'illustration'
with ZipFile(root/'math/cubes/latex.zip') as src:
    grid = json.loads(src.read('maps.json'))['9']
    layers = json.loads(src.read('layers.json'))['5']
assert sum(map(sum, grid)) == 121 and list(map(len,layers)) == [9,7,5,7,9]
r = Random(12439)
rand = r.uniform

def shape(name, data, w, h, free=False):
    asp = 'preserveAspectRatio="none"' if free else ''
    (art/(name+'.svg')).write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" {asp}>\n{data}\n</svg>\n')

def torn(a, b, points, rough, depth=0):
    x,y=a
    u,v=b
    if hypot(u-x,v-y)<2 or depth>11:
        points.append(f'{x:.1f},{y:.1f}')
        return
    d = rand(-1,1) * rough
    length=hypot(v-y,u-x)
    t=rand(.38,.62)
    mid=x+t*(u-x)+d*(v-y)/length, y+t*(v-y)-d*(u-x)/length
    torn(a,mid,points,rough*.68,depth+1)
    torn(mid,b,points,rough*.68,depth+1)
def mask(name,anchors,roughness):
    points=[]
    for a,b in zip(anchors,anchors[1:]+anchors[:1]):
        torn(a,b,points,min(roughness,hypot(a[0]-b[0],a[1]-b[1])*.29))
    shape(name,'<polygon points="'+' '.join(points)+'"/>',1440,1000,True)

mask('leaf',[(-32,122),(58,95),(93,65),(239,74),(343,57),(414,64),(515,47),(617,69),
             (668,68),(742,94),(834,53),(956,47),(1138,72),(1217,37),(1427,53),(1480,89),
             (1480,944),(1316,909),(1228,947),(1160,933),(1050,961),(946,942),(814,913),
             (650,958),(569,934),(443,957),(340,948),(286,898),(198,910),(138,894),(-40,948)],19)
mask('back',[(-32,60),(70,75),(239,35),(400,45),(477,30),(605,54),(703,33),(822,61),
             (915,13),(1064,39),(1138,55),(1204,38),(1322,66),(1480,20),
             (1480,892),(1363,963),(1244,971),(1122,935),(1005,965),(940,943),(792,983),
             (710,967),(615,939),(367,969),(301,922),(191,952),(69,947),(-40,980)],16)
# Fine dry fibers and specks. No external texture or fonts.
fibers=[]
for color in ('#5c3917','#fffdf9','#75553d'):
    marks=[]
    for _ in range(1850):
        x,y=rand(0,244),rand(0,244)
        marks.append(f'M{x:.1f} {y:.1f}l{rand(-1,1)*rand(.4,3):.1f} {rand(-1,1):.1f}')
    fibers.append(f'<path d="{"".join(marks)}" stroke="{color}" opacity=".12" stroke-linecap="round" stroke-width=".68"/>')
shape('fibers',''.join(fibers),244,244)

ink='#43423d'
rust='#984826'
lines=[]
def add(d,col=ink,opacity=.75,w=1.15):
    lines.append(f'<path d="{d}" stroke="{col}" opacity="{opacity:.2f}" stroke-width="{w:.2f}"/>')
def trace(x,y,u,v,w=1,alpha=.6,j=.85,col=ink):
    def point(x,y):
        return f'{x+rand(-j,j):.1f} {y+rand(-j,j):.1f}'
    add(f'M{point(x,y)}Q{point((x+u)*.5,(y+v)*.5)} {point(u,v)}',col,alpha,w)
def wrap():
    return '<g stroke-linecap="round" stroke-linejoin="round" fill="none">'+'\n'.join(lines)+'</g>'
# Letterforms suggested by the isolated pencil figures on page six.
digits={1:'M4 1Q5 4 4.6 11',2:'M.5 3C2 -1 9 -1 7 3S-2 11 2 11L8 10',
        3:'M0 1Q10 -1 6 2L3 5C10 4 9 12 .3 11',
        4:'M.5 0L0 6Q5 7 9 5M6 0L6 11',
        5:'M8 0L1 1L.5 5C11 2 9 13 0 11',
        7:'M0 0L8 0Q4 7 3 11M2 5L8 5',
        9:'M7 3C5 -2 0 0 0 4S6 6 7 2L8 12'}
def digit(i,x,y,strong=False):
    lines.append(f'<g transform="translate({x+rand(-1,1):.2f} {y+rand(-1,1):.2f}) rotate({rand(-10,9):.1f}) scale({rand(.89,1.14):.2f} {rand(.9,1.13):.2f})">')
    add(digits[i],rust if i==9 else ink,rand(.75,.97) if strong else rand(.43,.61),rand(1.3,1.86))
    lines.append('</g>')

for j in range(16):
    s=14+19*j
    for a,b,c,d in [(s,1,s,283),(1,s,300,s)]:
        trace(a,b,c,d,.75,.19,.23,'#355978')
for y,row in enumerate(grid):
    for x,val in enumerate(row):
        digit(val,38+x*19,37+y*19,x==y or x+y==8)
for p,q,m,k in [(33,33,204,33),(33,33,33,204),(33,204,204,204),(204,33,204,204)]:
    trace(p,q,m,k,1.3,.78)
for s in (1,-1):
    for t in (1,-1):
        for i in range(4):
            x,y=118.5+s*(4.5-i)*19,118.5+t*(3.5-i)*19
            trace(x,y,x-s*19,y,1.45,.78)
            trace(x-s*19,y,x-s*19,y-t*19,1.6,.72)
for i in range(4):
    x=145+i*19
    y=232+i*5
    trace(x,138+i*19,x+rand(-2,2),y,.93,.62)
    trace(x-4,y-7,x,y)
    trace(x+4,y-6,x,y)
    digit(1+2*i,x-4,y+6,True)
    trace(x-6,y+22,x+6,y+21,1.4,.77)
add('M262 146C290 201 249 257 213 256m8 -6l-8 6 8 3',ink,.67,1.5)
add('M245 41Q263 9 299 20M287 12L299 20 287 25',rust,.85,1.7)
add('M229 49L230 63M222 56L236 56',ink,.8,1.65)
digit(1,238,49,True)
shape('density',wrap(),304,289)
lines=[]
for i,layer in enumerate(layers):
    lines.append(f'<g transform="translate({i*102+13} {11+rand(0,6):.1f}) rotate({rand(-3,3):.2f} 37 37)">')
    for j in range(6):
        trace(0,j*15,75,j*15,1,.6)
        trace(j*15,0,j*15,75,1,.56)
    for x,y in layer:
        lines.append(f'<g data-cell="{x},{y},{i}" transform="translate({x*15} {y*15})">')
        for v in range(1,30,3):
            trace(max(0,v-15),min(15,v),min(15,v),max(0,v-15),rand(1.4,2),rand(.48,.84),1.45,rust if i==2 else ink)
        lines.append('</g>')
    lines.append('</g>')
shape('layers',wrap(),510,106)
