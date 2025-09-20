/* particleFragment.glsl */
varying vec3 vColor;

void main() {
    float r = distance(gl_PointCoord, vec2(0.5, 0.5));
    if (r > 0.5) discard;
    gl_FragColor = vec4(vColor, 1.0 - r * 2.0);
}