/* particleVertex.glsl */
uniform float uTime;
attribute float size;
attribute vec3 customColor;
varying vec3 vColor;

void main() {
    vColor = customColor;
    vec3 pos = position;
    pos.y += sin(pos.x * 3.0 + uTime) * 0.05;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = size * (1.0 + pos.y * 0.2);
}