"""Build the starter coupe skin. Run with Blender in a fresh background session.

All dimensions are metres in the game's X-right, Y-up, Z-forward axes.
Wheel assemblies, exhausts, plate and lamps are driven by VehicleMeshes.
"""
from pathlib import Path
import sys
from math import cos, sin, pi, exp, sqrt
import bpy
from mathutils import Vector

if not bpy.app.background or bpy.data.filepath:
    raise RuntimeError("Use --background --factory-startup")
bpy.ops.wm.read_factory_settings(use_empty=True)
output = Path(sys.argv[sys.argv.index('--') + 1] if '--' in sys.argv else 'public/models/coupe.glb')
if output.suffix != '.glb':
    raise ValueError('Expected a GLB output path')
output.parent.mkdir(parents=True, exist_ok=True)

# One mesh per finish, independent of the number of panels.
palette = {
    'Paint': ((.72, .79, .86), .54, .23),
    'Carbon': ((.014, .019, .026), .45, .34),
    'Grille': ((.004, .006, .010), .12, .70),
    'Tint': ((.011, .023, .043), .48, .205),
    'Alloy': ((.35, .39, .44), .82, .21),
    'Brake': ((.75, .01, .02), .15, .20),
    'Headlight': ((.9, .95, 1), .10, .17),
    'Neon': ((0, .8, 1), .1, .22),
    'Indigo': ((.012, .044, .29), .44, .24),
}
parts = {key: ([], []) for key in palette}
up = (0, 1, 0)
back = (0, 0, -1)
front = (0, 0, 1)


def grid(mat, rows, outward):
    vertices, faces = parts[mat]
    start = len(vertices)
    width = len(rows[0])
    for row in rows:
        assert len(row) == width
        vertices.extend(map(Vector, row))
    for j in range(len(rows)-1):
        for i in range(width-1):
            a = start + width*j + i
            ids = [a, a+1, a+1+width, a+width]
            p, q, r, s = [vertices[k] for k in ids]
            normal = (r-p).cross(s-q)
            if normal.length < 1e-9:
                continue
            if normal.dot(Vector(outward)) < 0:
                ids.reverse()
            faces.append(ids)


def tube(mat, path, radius, sides=6):
    # Orient successive rings along the path with minimal twist.
    points = list(map(Vector, path))
    axis = (points[1]-points[0]).orthogonal().normalized()
    rows = []
    for i, p in enumerate(points):
        tangent = (points[min(i+1,len(points)-1)] - points[max(i-1,0)]).normalized()
        cross = tangent.cross(axis).normalized()
        axis = cross.cross(tangent).normalized()
        rows.append([p + radius*(axis*cos(2*pi*k/sides)+cross*sin(2*pi*k/sides)) for k in range(sides)])
    verts, faces = parts[mat]
    start = len(verts)
    for row in rows:
        verts.extend(row)
    for i in range(len(rows)-1):
        for k in range(sides):
            a = start + i*sides + k
            b = start + i*sides + (k+1)%sides
            faces.append([a,b,b+sides,a+sides])
    faces.append(list(reversed(range(start,start+sides))))
    faces.append(list(range(len(verts)-sides,len(verts))))


def slab(mat, x, y, z, w, h, d, corner=.01):
    # Chamfered panel with softened perimeter highlights.
    a,b,c = w/2,h/2,d/2
    r = min(corner, a*.8, b*.8, c*.8)
    rows = []
    for depth, inset in [(-c,r),(-c+r,0),(c-r,0),(c,r)]:
        u,v = a-inset,b-inset
        k = min(corner,u*.7,v*.7)
        rows.append([(x+dx,y+dy,z+depth) for dx,dy in [
            (-u+k,-v),(u-k,-v),(u,-v+k),(u,v-k),(u-k,v),(-u+k,v),(-u,v-k),(-u,-v+k)]])
    verts, faces = parts[mat]
    start=len(verts)
    for row in rows:
        verts.extend(map(Vector,row))
    for j in range(3):
        for i in range(8):
            a=start+j*8+i
            b=start+j*8+(i+1)%8
            faces.append([a,b,b+8,a+8])
    faces.append(list(reversed(range(start,start+8))))
    faces.append(list(range(start+24,start+32)))


def span(a, b, count):
    return [a+(b-a)*i/count for i in range(count+1)]


axles = [-1.62,1.66]


def flare(z):
    return sum(exp(-((z-a)/.62)**2) for a in axles)


def width(z):
    return 1.082 + .153*flare(z) - .108*max(0,(abs(z)-2.12)/.4)**2


def deck(z):
    return .935-.033*z-.118*max(0,(abs(z)-2.18)/.34)**2


def crown(z):
    return max(deck(z)-.015+.074*flare(z), .72+.34*flare(z))


def top(u,z):
    t = abs(u)
    return deck(z)+.026*(1-t*t)+(crown(z)-deck(z))*(t**3)+.024*exp(-((t-.85)/.105)**2)


def arch(z):
    d = min(abs(z-a) for a in axles)
    if d < .523:
        return .46+sqrt(.523**2-d*d)
    return max(.205, .46-(d-.523)*3.8)


edge = [(.947,0),(.979,.023),(.997,.08),(1,.19),(.984,.48),(.975,.71),(.988,.94),(.976,1)]
# Cluster slices along the wheel arches and shoulder highlights.
zs = [z for z in span(-2.52,2.52,54) if min(abs(z-a) for a in axles) > .56]
for axle in axles:
    zs.extend(axle+.523*cos(i*pi/20) for i in range(21))
    zs.extend([axle-.59, axle+.59])
zs = sorted(set(zs))
cross_section = [-1,-.95,-.9,-.85,-.8,-.75,-.66,-.52,-.34,-.17,0,
                 .17,.34,.52,.66,.75,.8,.85,.9,.95,1]
grid('Paint', [[(u*width(z)*.947,top(u,z),z) for u in cross_section] for z in zs],up)
for s in (-1,1):
    side=(s,0,0)
    rows=[]
    for z in zs:
        w,hi,lo=width(z),top(1,z),arch(z)
        rows.append([(s*w*f,hi*(1-t)+lo*t,z) for f,t in edge])
    grid('Paint',rows,side)
    grid('Grille',[[(s*width(z)*.976,arch(z),z),(s*.81,arch(z),z)] for z in zs],(0,-1,0))
    for axle in axles:
        arc=[axle+.523*cos(i*pi/20) for i in range(21)]
        tube('Carbon',[(s*width(z)*.982,arch(z),z) for z in arc],.019)
    tube('Carbon',[(s*1.09,.203,z) for z in span(-1.07,1.1,6)],.081,8)
    tube('Neon',[(s*1.165,.197,z) for z in span(-1.02,1.04,5)],.013)
    # Side air extractor, sill graphic and flush handle.
    for i in range(3):
        z=.68+i*.085
        tube('Grille',[(s*width(z)*.993,.64,z-.09),(s*width(z)*1.004,.815,z)],.026)
    tube('Alloy',[(s*1.122,.84,-.69),(s*1.107,.845,-.47)],.017)
    for z in [-.88,.62]:
        tube('Grille',[(s*width(z)*f,h,z) for f,h in [(.99,.28),(.98,.52),(1,.78),(.995,.9)]],.006,4)
    for i in range(4):
        z=1.27+i*.107
        tube('Carbon',[(s*u*width(z)*.947,top(u,z)+.005,z) for u in span(.52,.755,6)],.022)
    # Mirror stalks and housings.
    tube('Carbon',[(s*.925,1.014,.58),(s*1.155,1.107,.53)],.032)
    slab('Paint',s*1.177,1.115,.505,.232,.11,.165,.047)
    slab('Tint',s*1.177,1.115,.418,.203,.078,.016,.024)

# End panels, aero floor and the dual-tone front and rear valances.
for s in (-1,1):
    z=2.52*s
    w=width(z)
    grid('Paint',[[(u*w*f,top(u,z)*(1-t)+.205*t,z) for f,t in edge]
                    for u in cross_section],(0,0,s))
slab('Grille',0,.263,0,1.68,.14,4.99)
slab('Carbon',0,.293,-2.517,1.975,.237,.105,.055)
slab('Carbon',0,.175,2.416,2.13,.068,.37,.034)
slab('Grille',0,.392,2.529,1.914,.305,.066,.06)
for i in range(-3,4):
    slab('Carbon',i*.132,.21,-2.444,.029,.221,.396,.013)
for i in range(-5,6):
    slab('Carbon',i*.071,.396,2.571,.021,.244,.034)
slab('Carbon',0,.554,-2.526,.708,.221,.079,.032)
slab('Tint',0,.774,-2.524,1.939,.207,.065,.05)
for s in (-1,1):
    slab('Grille',s*.175,.64,2.527,.311,.146,.046,.038)
    for j in range(6):
        slab('Carbon',s*(.058+.045*j),.641,2.555,.015,.118,.013)
    tube('Alloy',[(s*x,h,2.557) for x,h in [(.028,.702),(.315,.702),(.29,.58),(.062,.58),(.028,.702)]],.007)
    # Vent pockets beside the registration plate.
    slab('Grille',s*.681,.552,-2.524,.476,.126,.034,.04)
    for j in range(3):
        slab('Carbon',s*.681,.517+.035*j,-2.544,.42,.014,.017)
    slab('Tint',s*.666,.641,2.524,.606,.156,.076,.041)
    slab('Carbon',s*.465,.409,2.573,.054,.327,.07)
    for j in range(3):
        slab('Carbon',s*.704,.307+j*.079,2.566,.414,.015,.038)
    tube('Headlight',[(s*x,h,2.57) for x,h in [(.411,.674),(.47,.604),(.646,.604),(.677,.665),(.72,.604),(.872,.604),(.94,.69)]],.019)
    tube('Headlight',[(s*.41,.699,2.567),(s*.923,.704,2.567)],.012)
    # Split ruby light guides and rear corner wrap.
    tube('Brake',[(s*x,h,-2.572) for x,h in [(.167,.83),(.75,.83),(.899,.823),(.928,.791),(.892,.724),(.43,.724),(.357,.76)]],.023,8)
    for j in range(5):
        x=.52+j*.071
        tube('Brake',[(s*x,.759,-2.57),(s*(x+.04),.794,-2.57)],.009)
    tube('Brake',[(s*.903,.819,-2.564),(s*1.018,.815,-2.495),(s*1.114,.837,-2.32)],.016)
    slab('Brake',s*.828,.46,-2.531,.217,.024,.032)
    tube('Alloy',[(s*.81,.362,-2.577),(s*.45,.362,-2.577)],.009)
    # Narrow racing stripes follow the hood and boot curvature.
    for z0,z1 in [(1.02,2.513),(-2.51,-1.83)]:
        grid('Indigo',[[(s*u*width(z)*.947,top(u,z)+.003,z) for u in [.063,.196]] for z in span(z0,z1,24)],up)

# Arched cabin with separate glass, roof, pillars and window surrounds.
cab = [(-1.91,.992,.92),(-1.78,1.068,.918),(-1.44,1.235,.872),
       (-1.05,1.414,.804),(-.92,1.46,.789),(-.78,1.485,.78),
       (-.48,1.508,.774),(-.08,1.5,.778),(.173,1.467,.798),
       (.27,1.422,.81),(.58,1.238,.868),(.89,1.04,.945),(1.09,.899,.971)]


def roof(row,u):
    z,y,w=row
    return (w*u,y-.066*u*u,z+.043*u*u*(-1 if z>0 else 1))


for i in range(len(cab)-1):
    finish='Tint' if i in (1,2,3,9,10,11) else 'Paint'
    grid(finish,[[roof(row,u) for u in span(-1,1,22)] for row in cab[i:i+2]],up)
for s in (-1,1):
    for i in range(len(cab)-1):
        grid('Tint' if 2<=i<=10 else 'Paint',
             [[roof(row,s),(s*.981,deck(row[0])-.04,row[0])] for row in cab[i:i+2]],(s,0,0))
    tube('Paint',[roof(row,s) for row in cab],.042,8)
    tube('Carbon',[(s*.992,deck(row[0])+.011,row[0]) for row in cab[1:-1]],.02)
    for i in (3,6,9):
        tube('Carbon' if i==6 else 'Paint',[roof(cab[i],s),(s*.988,deck(cab[i][0]),cab[i][0]+(.06 if i==9 else -.085))],.045)
tube('Brake',[(x,1.422,-1.065) for x in [-.306,.306]],.015)

# Swept twin-pylon wing and curved endplates.
for s in (-1,1):
    for x in [.535,.581]:
        tube('Carbon',[(s*x,.959,-2.126),(s*x,1.12,-2.18),(s*x,1.293,-2.365)],.029)
    slab('Carbon',s*1.084,1.296,-2.33,.032,.164,.396,.024)
    tube('Neon',[(s*1.091,1.24,-2.53),(s*1.091,1.35,-2.53)],.011)
xs=span(-1.088,1.088,16)
for s in (-1,1):
    grid('Carbon',[[(x,1.29+.037*x*x+.033*t*t+s*(.012+.018*(1-t*t)),-2.32-.149*t-.057*x*x)
                      for t in span(-1,1,8)] for x in xs],(0,s,0))
tube('Carbon',[(x,1.323+.037*x*x,-2.469-.057*x*x) for x in xs],.017)

for name,(vertices, faces) in parts.items():
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata([(v.x,-v.z,v.y) for v in vertices],[],faces)
    mesh.validate()
    mesh.update()
    for poly in mesh.polygons:
        poly.use_smooth = len(poly.vertices) == 4
    obj = bpy.data.objects.new(name,mesh)
    bpy.context.collection.objects.link(obj)
    mat = bpy.data.materials.new(name)
    if bpy.app.version < (5,0,0):
        mat.use_nodes=True
    shader = mat.node_tree.nodes.get('Principled BSDF').inputs
    rgb,metal,rough = palette[name]
    shader['Base Color'].default_value=(*rgb,1.0)
    shader['Metallic'].default_value=metal
    shader['Roughness'].default_value=rough
    mesh.materials.append(mat)
result=bpy.ops.export_scene.gltf(filepath=str(output.resolve()),export_format='GLB',
                                 export_yup=True,export_apply=True,export_texcoords=False)
assert 'FINISHED' in result
print('Exported',output,output.stat().st_size,'bytes')
