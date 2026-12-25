import assert from 'node:assert/strict';
import test from 'node:test';
import {screenTilt,tiltAxes} from './novaTilt.js';

test('tilt is screen-relative in either landscape orientation',()=>{
  for(const angle of [90,270]){
    const direction=angle===90?-1:1;
    const center=screenTilt(0,0,angle);
    assert.deepEqual(tiltAxes(center,center),{x:0,y:0});
    const right=tiltAxes(center,screenTilt(direction*18,0,angle));
    const down=tiltAxes(center,screenTilt(0,-direction*18,angle));
    assert.ok(right.x>.8&&Math.abs(right.y)<.01);
    assert.ok(down.y>.8&&Math.abs(down.x)<.01);
  }
});

test('tilt ignores invalid samples and resting motion and caps full deflection',()=>{
  assert.equal(screenTilt(null,35,0),null);
  assert.equal(screenTilt(40,NaN,90),null);
  const center=screenTilt(32,-4,0);
  assert.equal(Math.abs(tiltAxes(center,screenTilt(33,-3,0)).y),0);
  assert.deepEqual(tiltAxes(screenTilt(0,0,0),screenTilt(40,46,0)),{x:1,y:1});
});

import {gravityTilt} from './novaTilt.js';
test('gravity fallback rejects shocks and maps tilt to screen coordinates',()=>{
  assert.equal(gravityTilt(null,90),null);
  assert.equal(gravityTilt({x:0,y:0,z:19},90),null);
  for(const angle of [0,90,270]){
    const next=gravityTilt({x:-4.9,y:0,z:Math.sqrt(3)*4.9},angle);
    const target=screenTilt(0,30,angle);
    assert.ok(Math.hypot(next.x-target.x,next.y-target.y,next.z-target.z)<1e-6);
  }
});
