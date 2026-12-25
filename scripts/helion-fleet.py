"""Run with Blender --background --factory-startup --python scripts/helion-fleet.py.
Blender +Y points forward, +Z up. Mesh colors are baked into a single draw per hull.
"""
import bpy, math, sys
from pathlib import Path
out=Path(__file__).resolve().parents[1]/'public'/'helion'
out.mkdir(exist_ok=True)
steel=(.26,.32,.38); shadow=(.033,.046,.065); silver=(.64,.68,.68)
orange=(.95,.19,.025); ice=(.05,.67,1); glass=(.035,.14,.22)
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    global parts
    parts=[]
def part(p,d,col,rotation=(0,0,0),tube=False):
    if tube:
        bpy.ops.mesh.primitive_cylinder_add(vertices=12,radius=.5,depth=1,location=p)
    else: bpy.ops.mesh.primitive_cube_add(size=1,location=p)
    ob=bpy.context.object
    ob.scale=d
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    ob.rotation_euler=rotation
    bevel=ob.modifiers.new('Machined edge','BEVEL')
    bevel.width=min(d)*.14
    bevel.segments=1
    bpy.ops.object.modifier_apply(modifier=bevel.name)
    colors=ob.data.color_attributes.new(name='Color',type='BYTE_COLOR',domain='CORNER')
    for c in colors.data:c.color=(*col,1)
    parts.append(ob)
def barrel(x,y,z,r,l,col):
    part((x,y,z),(r,r,l),col,(math.pi/2,0,0),True)
def save(name):
    for p in parts:p.select_set(True)
    bpy.context.view_layer.objects.active=parts[0]
    bpy.ops.object.join()
    bpy.ops.object.origin_set(type='ORIGIN_CURSOR')
    bpy.context.object.name=name
    bpy.ops.export_scene.gltf(filepath=str(out/(name+'.glb')),export_format='GLB',export_vertex_color='ACTIVE',export_all_vertex_colors=True,export_materials='NONE')
reset()
for side in (-1,1):
    x=side*2.65
    part((x,0,0),(1.15,4.1,1),shadow)
    part((x,0,.48),(.98,3.7,.28),steel)
    for y in (-1.5,-1.25,1.4):part((x,y,.634),(.97,.13,.03),orange)
    for j in range(5):
        a=j*math.tau/5
        barrel(x+.24*math.sin(a),2.65,.24*math.cos(a),.145,2.3,silver)
    barrel(x,3.37,0,.79,.23,shadow)
    for j in (-1,1):
        barrel(x+side*.95,.4,j*.32,.55,3.5,silver)
        barrel(x+side*.95,1.8,j*.32,.56,.3,orange)
    # Recessed muzzle bores, amber collars, heat sinks and a split rail.
    for j in range(5):
        a=j*math.tau/5
        bx,bz=x+.24*math.sin(a),.24*math.cos(a)
        barrel(bx,3.8,bz,.17,.28,steel)
        barrel(bx,3.945,bz,.106,.025,shadow)
    for k in range(6):
        part((x,-.85+.26*k,.67),(.81,.12,.18),shadow)
    part((x,-1.9,.14),(1.08,.31,1.12),steel)
    for j in (-1,1):
        barrel(x+side*.95,-1.28,j*.32,.57,.19,shadow)
        barrel(x+side*.95,-1.39,j*.32,.34,.06,orange)
        part((x+j*.51,.1,.61),(.12,2.5,.23),silver)
    part((x,1.04,.72),(.69,.47,.15),glass)
    part((x,1.06,.8),(.46,.09,.04),ice)
save('hardpoints')
if '--mount-only' in sys.argv:
    sys.exit(0)
for i,name in enumerate(['drone','lancer','battery','bulwark','tender','jammer','sniper','warden']+['command-'+str(n) for n in range(8)]):
    reset()
    heavy=i>=8
    w=2.4+(i*3%5)*.68
    tip=(-1 if i%2 else 1)*(.28+i%3*.2)
    trim=[orange,ice,(.93,.48,.035),(.63,.09,.06)][i%4]
    part((0,0,0),(2.65,9,1.65),shadow)
    part((0,1,.52),(2.35,7.9,1.23),steel)
    part((0,2,1.15),(1.58,3.25,.76),glass,(-.14,0,0))
    for side in (-1,1):
        x=side*w
        part((x*.55,-.5,0),(w*1.3,3.6,.68),steel,(0,side*.08,side*tip))
        part((x,-.7+tip*w,0),(1.3,4.8,1.26),shadow)
        part((x,-.38+tip*w,.58),(1.22,3.92,.34),silver)
        part((x,.78+tip*w,.77),(1.2,.46,.05),trim)
        part((x,-2+tip*w,1),(.21,1.8,1.92),steel,(-.45,side*.4,0))
        barrel(x,2+tip*w,0,.53,2.9,steel)
        barrel(x,-3+tip*w,0,1.18,1.2,steel)
        barrel(x,-3.62+tip*w,0,.86,.12,orange)
        for k in range(5):
            part((side*.85,-2.88+k*.44,1.19),(.58,.18,.13),silver)
        if heavy:
            for k in range(4):
                part((side*1.76,-3.1+k*1.94,.31),(1.11,1.8,1.8),steel if k%2 else silver)
                barrel(side*1.76,-2.6+k*1.94,1.4,.36,1.85,shadow)
            part((side*.95,-2,1.84),(.43,2.3,1.58),trim)
    save(name)
# Fin-stabilized payload. The nozzle is the origin for the exhaust tracer.
reset()
barrel(0,1.6,0,.57,3.2,silver)
barrel(0,.19,0,.62,.38,shadow)
barrel(0,2.7,0,.59,.22,orange)
barrel(0,3.34,0,.42,.34,steel)
barrel(0,3.62,0,.21,.23,glass)
for a in range(4):
    angle=a*math.pi/2
    for y,r,l in ((.52,.5,.84),(2.13,.34,.42)):
        part((r*math.cos(angle),y,r*math.sin(angle)),(.59,l,.08),steel,(0,-angle,.0))
save('dart')
