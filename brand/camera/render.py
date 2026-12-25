import bpy, sys, math
from math import *
W=int(sys.argv[1]); SAMP=int(sys.argv[2]); OUT=sys.argv[3]; ON=sys.argv[4]=='on'
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
def mat(name,col,rough,metal=0,coat=0,emit=0,bump=None,aniso=0):
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=(col,col,col,1); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal
    b.inputs['Coat Weight'].default_value=coat; b.inputs['Anisotropic'].default_value=aniso
    if emit: b.inputs['Emission Color'].default_value=(1,1,1,1); b.inputs['Emission Strength'].default_value=emit
    if bump:
        kind,scale,st,dist=bump
        tc=nt.nodes.new('ShaderNodeTexCoord'); mp=nt.nodes.new('ShaderNodeMapping'); nt.links.new(tc.outputs['Object'],mp.inputs[0])
        if kind=='leather':
            t=nt.nodes.new('ShaderNodeTexVoronoi'); t.feature='SMOOTH_F1'; t.inputs['Scale'].default_value=scale; o=t.outputs['Distance']
        else:
            mp.inputs['Scale'].default_value=(.15,1,30); t=nt.nodes.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value=scale; t.inputs['Detail'].default_value=4; o=t.outputs[0]
        nt.links.new(mp.outputs[0],t.inputs['Vector'])
        bp=nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=st; bp.inputs['Distance'].default_value=dist; bp.invert=(kind=='leather')
        nt.links.new(o,bp.inputs['Height']); nt.links.new(bp.outputs[0],b.inputs['Normal'])
    return m
leather=mat('leather',.018,.42,bump=('leather',15,.8,.035))
silver=mat('silver',.62,.27,1,bump=('brush',4,.05,.01))
chrome=mat('chrome',.75,.12,1)
black=mat('black',.012,.35,coat=.4)
matte=mat('matte',.006,.7)
glass=mat('glass',.0015,.03,coat=1)
win=mat('win',.004,.05,coat=1)
frost=mat('frost',.55,.35,coat=.6,emit=38 if ON else 0)
refl=mat('refl',.8,.18,1)
def box(x,y,z,w,d,h,m,bev=.05,seg=5):
    bpy.ops.mesh.primitive_cube_add(size=1,location=(x,y,z)); o=bpy.context.object; o.scale=(w,d,h)
    bpy.ops.object.transform_apply(scale=True,location=False)
    if bev:
        k=o.modifiers.new('b','BEVEL'); k.width=bev; k.segments=seg; k.limit_method='NONE'
    for p in o.data.polygons: p.use_smooth=True
    o.data.materials.append(m); return o
def lathe(prof,m,cx=0,cz=0,axis='y',n=360,knurl=None):
    # prof: (radius, axial); axis y -> towards viewer is negative y
    v=[];f=[]
    for i,(r,a) in enumerate(prof):
        for j in range(n):
            rr=r
            if knurl and i in knurl[0]: rr=r-(knurl[2] if (j//knurl[1])%2 else 0)
            t=2*pi*j/n
            v.append((cx+rr*cos(t),a,cz+rr*sin(t)) if axis=='y' else (cx+rr*cos(t),cz+rr*sin(t),a))
    for i in range(len(prof)-1):
        for j in range(n):
            f.append((i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j))
    me=bpy.data.meshes.new('l'); me.from_pydata(v,[],f); me.update(); o=bpy.data.objects.new('l',me); sc.collection.objects.link(o)
    me.materials.append(m)
    for p in me.polygons: p.use_smooth=True
    bpy.context.view_layer.objects.active=o; o.select_set(True)
    try: bpy.ops.object.shade_smooth_by_angle(angle=radians(32))
    except Exception as e: print(e)
    o.select_set(False)
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode='OBJECT')
    return o
# body
box(0,0,-.55,10.4,2.4,4.7,leather,.42,10)
box(0,0,2.55,10.4,2.44,1.75,silver,.34,10)
box(0,0,-3.05,10.4,2.44,.62,silver,.26,10)
box(0,-.02,1.69,10.3,2.46,.06,matte,.02)
# finder windows
for x,w in((-4.0,1.35),(4.0,1.35)):
    box(x,-1.2,2.6,w,.16,.86,black,.07); box(x,-1.27,2.6,w-.26,.08,.6,win,.05)
# dials
def dial(x,r,z,h): 
    lathe([(0.001,z+h),(r-.08,z+h),(r,z+h-.07),(r,z+.05),(r-.05,z)],silver,x,-.1,'z',360,([2,3],3,.035))
dial(-3.9,.82,3.42,.5); dial(3.55,.62,3.42,.42); 
lathe([(0.001,3.86),(.24,3.86),(.3,3.8),(.3,3.4)],chrome,4.55,-.2,'z')
for x in(-5.28,5.28): lathe([(0.001,-.1),(.13,-.1),(.13,.1)],chrome,x,1.9)
# lens, centred at z=-.25
L=-.25
lathe([(3.78,-1.1),(3.78,-1.45),(3.7,-1.52),(3.5,-1.52)],chrome,0,L)
lathe([(3.55,-1.5),(3.62,-1.55),(3.62,-2.3),(3.55,-2.36),(3.4,-2.36)],black,0,L,'y',720,([1,2],4,.07))
lathe([(3.44,-2.3),(3.44,-2.55),(3.38,-2.62),(3.2,-2.64),(3.14,-2.58)],silver,0,L)
lathe([(3.15,-2.6),(3.12,-2.5),(3.02,-2.3),(2.98,-2.3)],black,0,L)
lathe([(3.0,-2.32),(2.97,-2.38),(2.92,-2.38),(2.89,-2.3)],chrome,0,L)
R=2.92; prof=[(max(.001,R*k/40),-1.75-.9*(1-(k/40)**2)) for k in range(41)]
lathe(prof,glass,0,L)
# flash
box(0,-.1,3.5,1.5,1.4,.16,chrome,.03); box(0,-.1,3.72,1.0,1.0,.4,black,.05)
Z=4.85
box(0,-.2,Z,5.0,1.9,2.0,black,.2,8)
box(0,-1.12,Z,4.5,.16,1.5,chrome,.07)
box(0,-1.17,Z,4.26,.14,1.26,matte,.05)
for i in range(13): # ribbed diffuser
    box(0,-1.22,Z-.56+i*.0933,4.14,.1,.09,frost,.03,3)
# lights
def area(loc,rot,sx,sy,p,cam=False):
    d=bpy.data.lights.new('a','AREA'); d.shape='RECTANGLE'; d.size=sx; d.size_y=sy; d.energy=p
    o=bpy.data.objects.new('a',d); o.location=loc; sc.collection.objects.link(o)
    from mathutils import Vector
    o.rotation_euler=(Vector(rot)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); o.visible_camera=False; return o
area((0,-7,13),(0,0,1),12,3,1500)
area((-15,-7,3),(0,0,0),2.5,11,900)
area((15,-7,2),(0,0,0),2.5,11,520)
F=area((0,-24,5),(0,0,1),26,14,700)
col=bpy.data.collections.new('lit')
for o in sc.objects:
    if o.type=='MESH' and o.data.materials[0].name not in('glass','win'): col.objects.link(o)
F.light_linking.receiver_collection=col
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(0,0,0,1)
c=bpy.data.cameras.new('c'); co=bpy.data.objects.new('c',c); sc.collection.objects.link(co); sc.camera=co
CZ=.95; co.location=(0,-48,CZ); co.rotation_euler=(pi/2,0,0); c.sensor_width=36; c.lens=36*48/12.4
sc.render.engine='CYCLES'; sc.cycles.samples=SAMP; sc.cycles.use_denoising=True; sc.cycles.device='CPU'
sc.render.resolution_x=W; sc.render.resolution_y=int(W*.85); sc.render.resolution_percentage=100
sc.view_settings.view_transform='AgX' if 'AgX' in [i.identifier for i in sc.view_settings.bl_rna.properties['view_transform'].enum_items] else 'Standard'
try: sc.view_settings.look='Medium High Contrast'
except Exception as e: print(e)
sc.render.image_settings.file_format='PNG'; sc.render.image_settings.color_mode='BW'; sc.render.filepath=OUT
bpy.ops.render.render(write_still=True)
