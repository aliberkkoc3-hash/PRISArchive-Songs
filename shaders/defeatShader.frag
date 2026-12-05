#pragma header

uniform float uTime;

float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
        v += a * noise(p);
        p *= 2.02;
        a *= 0.5;
    }
    return v;
}

void main()
{
    vec2 uv = openfl_TextureCoordv;
    vec2 p = uv * 2.0 - 1.0;

    vec2 flowUv = uv * vec2(3.5, 2.5) + vec2(sin(uTime * 0.4) * 0.3, uTime * 0.35);
    float smoke1 = fbm(flowUv);
    float smoke2 = fbm(flowUv * 1.8 - vec2(uTime * 0.2, -uTime * 0.5));
    float firePattern = mix(smoke1, smoke2, 0.5);

    float floorGlow = smoothstep(0.95, 0.15, abs(uv.y - 0.72)) * (0.6 + 0.4 * firePattern);

    float dist = length(p * vec2(0.85, 1.1));
    float pulse = 0.5 + 0.5 * sin(uTime * 4.2 - dist * 9.0);

    vec3 pitchBlack = vec3(0.03, 0.0, 0.0);
    vec3 bloodRed = vec3(0.75, 0.02, 0.03);
    vec3 emberGlow = vec3(1.0, 0.18, 0.05);

    vec3 col = mix(pitchBlack, bloodRed, firePattern * 1.35);
    col += emberGlow * pow(firePattern, 3.0) * 0.9;
    col += bloodRed * floorGlow * 0.75;
    col += vec3(0.35, 0.0, 0.0) * pulse * (1.0 - dist);

    float sparkGrid = noise(uv * vec2(45.0, 25.0) + vec2(0.0, uTime * 2.5));
    float sparks = smoothstep(0.86, 0.96, sparkGrid) * (1.0 - uv.y * 0.5);
    col += vec3(1.0, 0.45, 0.1) * sparks * 1.4;
    
    float vignette = smoothstep(1.25, 0.25, dist);
    col *= vignette;

    gl_FragColor = vec4(col, 1.0);
}
