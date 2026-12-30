"""Ink trails behind the model. Purely decorative, separate from the projections."""
from math import cos, pi, sin
from pathlib import Path
from random import Random

rng=Random(895)
rand=rng.uniform
svg=['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 1200" fill="none">']
# The broken outer curves recede behind the center, like marks left by a compass.
def sweep(t,rad,thickness=0):
    x=rad*cos(t)
    y=rad*.30*sin(t)+thickness
    if sin(t) < 0:
        y -= (rad*.33)*(-sin(t))**6
    return (572+x*.916+y*.401, 520-x*.401+y*.916)
def curve(t,span,rad,alpha,w):
    result=[]
    for j in range(76):
        x,y=sweep(t+j*span/75,rad)
        result.append(f'{x:.1f},{y:.1f}')
    svg.append(f'<path d="M{" ".join(result)}" stroke-width="{w:.2f}" opacity="{alpha:.2f}"/>')

svg.append('<g stroke="#e4dfd0" stroke-linecap="round">')
for t,span,d in [(2.74,2.92,534),(.14,2.95,520),(5.21,1.64,495),(-.5,1.52,558),(1.42,2.09,467)]:
    curve(t,span,d,.36,.91)
    for i in range(3):
        curve(t+rand(-.2,.4),span*rand(.4,.96),d+rand(-7,6),rand(.16,.33),rand(.35,1.2))
for _ in range(91):
    t=rand(0,2*pi)
    r=rng.gauss(507,35)
    curve(t,rand(.035,.36),r,rand(.06,.29),rand(.24,1.0))
svg.append('</g>')
# Fine flecks, drawn in batches so the static picture stays light.
points=[[] for _ in range(9)]
for i in range(2600):
    if i<660:
        x,y=rand(0,1200),rand(0,1100)
    else:
        x,y=sweep(rand(0,2*pi),rng.gauss(505,44),rng.gauss(0,18))
    if not (0<x<1200 and 0<y<1150):continue
    points[int(rand(0,1)**2*8.99)].append(f'M{x:.1f} {y:.1f}h.12')
for j,b in enumerate(points):
    svg.append(f'<path d="{"".join(b)}" stroke="#ede6d4" stroke-width="{.78+j*.24}" stroke-linecap="round" opacity="{.19+j*.066:.2f}"/>')
svg.append('</svg>')
(Path(__file__).resolve().parents[1]/'public/illustration/traces.svg').write_text('\n'.join(svg)+'\n')
