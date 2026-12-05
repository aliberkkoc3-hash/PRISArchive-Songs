#pragma header

uniform float uTime;

void main()
{
    vec2 uv = openfl_TextureCoordv;
    vec2 d = uv - 0.5;
    float distSq = dot(d, d);
    float edgeMask = smoothstep(0.06, 0.58, distSq);

    float wave = sin(uv.y * 35.0 + uTime * 4.5) * 0.0025 * edgeMask;
    vec4 orig = flixel_texture2D(bitmap, uv + vec2(wave, 0.0));

    float chroma = 0.005 * edgeMask;
    vec3 col = vec3(
        flixel_texture2D(bitmap, uv + vec2(chroma, 0.0)).r,
        orig.g,
        flixel_texture2D(bitmap, uv - vec2(chroma, 0.0)).b
    );

    float pulse = 0.5 + 0.5 * sin(uTime * 3.5 - distSq * 14.0);
    vec3 defeatEdge = mix(vec3(0.08, 0.0, 0.0), vec3(0.85, 0.04, 0.04), pulse);
    col = mix(col, col * 0.55 + defeatEdge * 0.45, edgeMask * 0.85);

    gl_FragColor = vec4(col, orig.a);
}
