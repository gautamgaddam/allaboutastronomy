"""Bake original impact geometry and breakup choreography into a compact Three.js asset.
Run from the repository root with Blender -b --factory-startup -P scripts/helion-impact.py.
"""
from pathlib import Path
from math import tau, sin, cos
import random
import json
import bpy
from mathutils import Vector

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
rng = random.Random(1962)

def bake(name, components):
    vertices, colors = [], []
    for location, dimensions, color, roll in components:
        bpy.ops.mesh.primitive_cube_add(size=1, location=location)
        obj = bpy.context.object
        obj.name = name
        obj.scale = dimensions
        bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
        obj.rotation_euler.z = roll
        bevel = obj.modifiers.new('Cut edge', 'BEVEL')
        bevel.width = min(dimensions)*.18
        bpy.ops.object.modifier_apply(modifier=bevel.name)
        obj.data.calc_loop_triangles()
        for triangle in obj.data.loop_triangles:
            for index in triangle.vertices:
                v = obj.matrix_world @ obj.data.vertices[index].co
                vertices.extend(round(a, 4) for a in (v.x, v.z, -v.y))
                colors.append(color)
    return dict(vertices=vertices, colors=colors)

shard = bake('Fractured heat shield', [
    ((0,0,0), (1.45,2.34,.17), 0x454452, 0),
    ((0,0,.15), (1.25,2.18,.13), 0xaea38b, 0),
    ((0,.59,.24), (1.21,.34,.05), 0xef6321, 0),
    ((.38,-.14,-.19), (.22,2.69,.26), 0x202532, .11),
    ((-.47,-.09,-.22), (.18,2.17,.3), 0x414251, -.09)
])

# Bake animation in simulated time, allowing slow motion, pause and retry to sample it exactly.
paths = []
for index in range(12):
    bpy.ops.object.empty_add()
    node = bpy.context.object
    node.name = 'Outward spin %02d' % index
    phi = index * tau / 12
    travel = Vector((cos(phi), sin(phi), rng.uniform(-.86,.86))).normalized()*rng.uniform(9,20)
    spin = Vector(tuple(rng.uniform(-8,8) for _ in range(3)))
    for frame, distance, size in [(0,.03,.35),(2,.25,1),(7,.54,.9),(17,.84,.62),(24,1,0)]:
        node.location = travel * distance
        node.rotation_euler = spin * (frame/24)
        node.scale = (size,)*3
        for prop in ('location','rotation_euler','scale'):
            node.keyframe_insert(data_path=prop,frame=frame)
    frames = []
    for frame in range(25):
        scene.frame_set(frame)
        frames.append([round(v,4) for v in (*node.location, *node.rotation_euler, node.scale.x)])
    paths.append(frames)
out = Path(__file__).resolve().parents[1]/'src/game/art/impact.json'
out.write_text(json.dumps(dict(shard=shard,paths=paths),separators=(',',':'))+'\n')
