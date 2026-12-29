import{readSky as x}from"./rgbe.mjs";import{bindings as b,target as T}from"./gpu.js";export async function makeSky(e){const s=await fetch("assets/wasteland_clouds_puresky_4k.hdr");if(!s.ok)throw Error("无法读取天空贴图");const{width:r,height:n,data:g}=x(new Uint8Array(await s.arrayBuffer())),i=10,o=e.createTexture({format:"rgba8unorm",size:[r,n],usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST});e.queue.writeTexture({texture:o},g,{bytesPerRow:4*r},[r,n]);const u=e.createTexture({format:"rgba16float",size:[r,n],mipLevelCount:i,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT}),l=e.createSampler({minFilter:"linear",magFilter:"linear",mipmapFilter:"linear",addressModeU:"repeat"}),c=e.createShaderModule({code:`
    override decode: bool;
    @group(0) @binding(0) var inputTex:texture_2d<f32>;
    @group(0) @binding(1) var smp:sampler;
    struct Vertex { @builtin(position) pos:vec4f, @location(0) uv:vec2f };
    @vertex fn vs(@builtin(vertex_index) i:u32)->Vertex {
      let uv=vec2f(f32((i<<1u)&2u),f32(i&2u));
      return Vertex(vec4f(uv*vec2f(2.,-2.)+vec2f(-1.,1.),0.,1.),uv);
    }
    @fragment fn fs(v:Vertex)->@location(0) vec4f {
      let value = textureSampleLevel(inputTex,smp,v.uv,0.);
      if (decode) {
        let rgbe=round(value*255.);
        let sky=rgbe.rgb*exp2(rgbe.a-136.);
        return vec4f(sky*min(1.,30./max(.0001,sky.r)),1.);
      }
      return value;
    }`}),v=await Promise.all([1,0].map(t=>e.createRenderPipelineAsync({layout:"auto",vertex:{module:c,entryPoint:"vs"},fragment:{module:c,entryPoint:"fs",targets:[{format:"rgba16float"}],constants:{decode:t}}}))),p=e.createCommandEncoder();let f=o.createView();for(let t=0;t<i;++t){const m=v[t===0?0:1],d=u.createView({baseMipLevel:t,mipLevelCount:1}),a=p.beginRenderPass(T(d));a.setPipeline(m),a.setBindGroup(0,b(e,m.getBindGroupLayout(0),f,l)),a.draw(3),a.end(),f=d}return e.queue.submit([p.finish()]),o.destroy(),{view:u.createView(),filter:l}}
