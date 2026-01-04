#version 450 core
layout(location = 0) out vec4 fColor;

layout(set=2, binding=0) uniform sampler2D sTexture;

layout(location = 0) in struct
{
    vec4 Color;
    vec2 UV;
} In;

void main()
{
    // 1. Linearize the Vertex Color (ImGui Style is sRGB)
    // Gamma 2.2 approximation: Linear = sRGB ^ 2.2
    // Alpha is typically already linear, so we leave it alone.
    vec3 linearTint = pow(In.Color.rgb, vec3(2.2));

    // 2. Multiply with the texture
    // If this is a Font, the texture is white (1,1,1) -> Result is Linear UI Color.
    // If this is an Image, the texture is likely already Linear (SRGBA8) -> Result is Linear.
    fColor = vec4(0.0f);
}
