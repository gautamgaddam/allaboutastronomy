import {Vector3, Quaternion, Matrix4} from 'three';

const axis = new Vector3(), lateral = new Vector3(), thrust = new Vector3();
const spin = new Quaternion(), desired = new Vector3(), matrix = new Matrix4();
const up = new Vector3(0,1,0), origin = new Vector3();
const facing = new Quaternion();

// Angular velocity is local to the ship. A mouse drag queues an angular
// displacement, so the ship turns at its own rate regardless of event frequency.
export function rotateShip(s, pitch, yaw, roll, dt) {
  const {turn} = s.ship;
  const response = turn * (s.assist ? 8 : 4);
  const gain = 1 - Math.exp(-response * dt);
  desired.set(pitch,yaw,roll).clampLength(0,1).multiplyScalar(turn);
  s.angularVelocity.lerp(desired, gain);
  const drag = lateral.copy(s.aimOffset).multiplyScalar(gain).clampLength(0,turn * dt);
  s.aimOffset.sub(drag);
  axis.copy(s.angularVelocity).multiplyScalar(dt).add(drag).clampLength(0,turn * dt);
  // Include pointer drags in the bank. The visual roll eases back when steering stops.
  const tilt = Math.max(-1,Math.min(1,axis.y/(turn*dt)+.28*-s.thrustAxes.x));
  s.bank += (tilt*.77-s.bank)*(1-Math.exp(-dt*6));
  const angle = axis.length();
  if (angle > 1e-10) s.q.multiply(spin.setFromAxisAngle(axis.normalize(), angle)).normalize();
}

export function thrustShip(s, forward, strafe, lift, brake, dt) {
  const {speed, boost, thrust:accel} = s.ship;
  const velocity = s.velocity;
  if (brake) {
    velocity.setLength(Math.max(0,velocity.length() - accel * 3.8 * dt));
    return;
  }
  thrust.set(strafe,lift,-forward).clampLength(0,1).applyQuaternion(s.q);
  if (!thrust.lengthSq()) {
    if (s.assist) velocity.multiplyScalar(Math.exp(-.23 * dt));
    return;
  }
  if (s.assist && forward && !strafe && !lift) {
    lateral.copy(velocity).addScaledVector(thrust,-velocity.dot(thrust));
    lateral.multiplyScalar(1 - Math.exp(-2.3*dt)).clampLength(0,accel*1.5*dt);
    velocity.sub(lateral);
  }
  const before = velocity.length();
  velocity.addScaledVector(thrust,accel * (s.boosting ? 1 + .7*s.spool : 1) * dt);
  // Bleed excess speed with counter-thrust instead of snapping to cruise.
  const limit = s.boosting ? speed * boost : speed;
  velocity.clampLength(0,Math.max(limit, before - (s.assist ? accel*.66*dt : 0)));
}

// A bounded acceleration and a braking approach prevent instant turns or
// overshooting waypoints. Use the actual velocity to orient convoy ships.
export function steerTo(ship, goal, speed, dt, acceleration=24) {
  desired.subVectors(goal,ship.pos);
  const distance = desired.length();
  desired.setLength(Math.min(speed, Math.sqrt(1.5*acceleration*distance), distance*2));
  ship.velocity.add(desired.sub(ship.velocity).clampLength(0,acceleration*dt));
  if (ship.velocity.lengthSq()>.01) {
    facing.setFromRotationMatrix(matrix.lookAt(origin, ship.velocity, up));
    ship.q.rotateTowards(facing,dt*1.4).normalize();
  }
  ship.pos.addScaledVector(ship.velocity,dt);
}
