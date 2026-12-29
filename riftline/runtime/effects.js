import*as c from"three";import{audio as z}from"./sound.js";import{ROLES as P}from"./roles.js";const D=new c.CylinderGeometry(1,1,1,80,1,!0);function q(g){const s=new c.ShaderMaterial({uniforms:{hue:{value:new c.Color(P[g].color)},phase:{value:0},kind:{value:g}},transparent:!0,depthWrite:!1,blending:c.AdditiveBlending,side:c.DoubleSide,forceSinglePass:!0,vertexShader:`
      varying vec2 st;
      void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
    `,fragmentShader:`
      varying vec2 st;
      uniform vec3 hue;
      uniform float phase;
      uniform float kind;
      void main(){
        float y=st.y;
        float u=st.x*(kind>1.5?40.:12.);
        float ridge=kind>2.5?.1+.085*sin(6.283*u+phase*9.):.08;
        float line=abs(y-ridge);
        float v=.7*exp(-line*26.)+.38*exp(-line*5.);
        v+=.2*exp(-abs(y-.35)*110.);
        float a=abs(fract(u)-.5);
        float b=abs(y-.48-.19*sin(phase*3.14));
        if(kind==2.){
          v+=.76*step(max(min(a,b),max(a,b)*.34),.047);
        }else if(kind==0.){
          v+=.19*step(.45,a)*(1.-y)+.26*exp(-abs(y-phase)*38.);
        }else{
          v+=.34*step(.46,a)*max(0.,1.-y*2.);
        }
        gl_FragColor=vec4(hue+vec3(.16,.20,.24)*v,clamp(v,0.,1.)*(1.-smoothstep(.44,1.,phase)));
        #include <colorspace_fragment>
      }
    `});return new c.Mesh(D,s)}const m=Math.random,w=(...g)=>new c.Vector3(...g),U=w(0,1,0);function R(g){const s=document.createElement("canvas");s.width=s.height=192;const r=s.getContext("2d"),o=r.createRadialGradient(96,96,2,96,96,96);if((g===0?["#ffffffff","#fff6afff","#ff92299e","#ff350000"]:g===1?["#fffde9","#ffe972","#ff6c08cf","#c0340100"]:["#fffa","#eaeabddd","#9998","#635e5700"]).forEach((e,l)=>o.addColorStop([0,.21,.5,1][l],e)),r.fillStyle=o,r.fillRect(0,0,192,192),g!==0){const e=r.getImageData(0,0,192,192),l=Array.from({length:256*256},m),p=(n,f)=>l[(n&255)+(f&255)*256],h=(n,f,d)=>n+d*(f-n),a=(n,f)=>{const d=Math.floor(n),u=Math.floor(f);return h(h(p(d,u),p(d+1,u),n-d),h(p(d,u+1),p(d+1,u+1),n-d),f-u)};for(let n=0;n<192;n++)for(let f=0;f<192;f++){const d=a(f/22,n/22)*.55+a(f/10,n/10)*.28+a(f/4,n/4)*.17,u=4*(f+192*n);e.data[u+3]*=Math.max(0,d*2.65-.55);for(let y=0;y<3;y++)e.data[u+y]*=.5+d}r.putImageData(e,0,0)}const i=new c.CanvasTexture(s);return i.colorSpace=c.SRGBColorSpace,i}let F,G=0;const T=new c.CylinderGeometry(1,1,1,5),W=new c.SphereGeometry(.122,12,7),V=new c.MeshBasicMaterial({color:16731408});function L(){const s=new Uint8Array(262144),r=Array.from({length:6},(i,e)=>{const l=4<<e;return{side:l,field:Float32Array.from({length:l*l},m)}}),o=i=>i*i*(3-2*i);for(let i=0;i<256;i++)for(let e=0;e<256;e++){let l=0,p=0;for(let a=0;a<r.length;a++){const{side:n,field:f}=r[a],d=n-1,u=e*n/256,y=i*n/256,x=u|0,b=y|0,S=o(u-x),k=o(y-b),j=x+1&d,C=(b+1&d)*n,A=(f[x+b*n]*(1-S)+f[j+b*n]*S)*(1-k)+(f[x+C]*(1-S)+f[j+C]*S)*k;l+=(A-.5)*.94*Math.pow(.62,a),a>1&&(p+=(A-.5)*.87*Math.pow(.68,a-2))}const h=(e+i*256)*4;s[h]=255*c.MathUtils.clamp(.5+l,0,1),s[h+1]=255*c.MathUtils.clamp(.5+p,0,1),s[h+2]=m()*255,s[h+3]=255}const t=new c.DataTexture(s,256,256);return t.wrapS=t.wrapT=c.RepeatWrapping,t.magFilter=c.LinearFilter,t.minFilter=c.LinearMipmapLinearFilter,t.generateMipmaps=!0,t.needsUpdate=!0,t}const O=`
  attribute vec4 centerSize, motion, looks;
  varying vec2 tile;
  varying vec4 style;
  void main(){
    tile=position.xy;
    style=looks;
    vec2 p=tile*centerSize.w*vec2(1.,motion.y);
    float c=cos(motion.x),s=sin(motion.x);
    p=mat2(c,s,-s,c)*p;
    vec4 eye=modelViewMatrix*vec4(centerSize.xyz,1.);
    if(motion.z>.5) eye+=viewMatrix*vec4(p.x,0.,p.y,0.);
    else eye.xy+=p;
    gl_Position=projectionMatrix*eye;
  }
`,E=`
  uniform sampler2D flow;
  varying vec2 tile;
  varying vec4 style;
  void main(){
    vec2 p=tile*2.;
    float d=length(p);
    if(d>1.)discard;
    float kind=style.x, time=style.y, power=style.z, seed=style.w;
    vec2 q=p*.31+vec2(seed,.87*seed);
    vec2 n=texture2D(flow,q*.72+vec2(time*.09,-time*.13)).rg-.5;
    vec2 f=texture2D(flow,q+vec2(-time*.115,time*.05)+n*.115).rg-.5;
    float whorl=n.x*.58+f.x*.39+f.y*.21;
    float edge=1.-smoothstep(.74,1.,d);
    float alpha=0.;
    vec3 col;
    #ifdef HOT
      if(kind<.5){
        float core=1.-smoothstep(.0,.34,d+whorl*.12);
        col=mix(vec3(1.,.19,.021),vec3(1.,.89,.52),core);
        alpha=power*(.77*core+.53*pow(1.-d,2.7))*edge;
      }else{
        float band=.839+whorl*.055;
        float delta=d-band;
        float crest=1.-smoothstep(.0,.029,abs(delta));
        float haze=1.-smoothstep(.0,.19,abs(delta+.045));
        float wake=1.-smoothstep(.0,.012,abs(d-band*.79));
        col=mix(vec3(1.,.32,.064),vec3(1.,.88,.58),crest);
        alpha=power*(.73*crest+.38*haze+.29*wake)*edge*(.77+whorl);
      }
    #else
      if(kind<.5){
        float cover=1.-d+whorl*.61;
        float heat=1.13-1.43*time+whorl*.88-.34*d;
        float flame=smoothstep(.16,.49,heat);
        float soot=clamp(.48+.28*p.y+.87*whorl+.16*f.y,.0,1.);
        col=mix(vec3(.019,.017,.016),vec3(.23,.206,.193),soot*soot);
        col=mix(col,vec3(.55,.039,.002),smoothstep(.05,.29,heat));
        col=mix(col,vec3(1.,.27,.01),flame);
        col=mix(col,vec3(1.,.79,.17),smoothstep(.51,.79,heat));
        col=mix(col,vec3(1.,.988,.79),smoothstep(.78,.99,heat));
        alpha=power*edge*smoothstep(.02,.48,cover);
      }else if(kind<1.5){
        float density=1.-d+whorl*.73;
        col=mix(vec3(.095,.069,.046),vec3(.56,.49,.4),clamp(.54+whorl+p.y*.16,.0,1.));
        col+=vec3(.49,.17,.023)*max(0.,1.-time*3.);
        alpha=power*edge*smoothstep(.01,.8,density);
      }else{
        float spokes=sin(43.*atan(p.y,p.x)+n.x*6.)*.036+whorl*.24;
        col=mix(vec3(.015,.011,.007),vec3(.125,.078,.041),f.y+.5);
        col+=vec3(1.,.069,.006)*smoothstep(.26,.42,f.y)*max(.0,1.-time*.81);
        alpha=power*edge*(1.-smoothstep(.23,.83,d+spokes));
      }
    #endif
    gl_FragColor=vec4(col,clamp(alpha,0.,1.));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function I(g,s,r,o){const t=new c.PlaneGeometry,i=new c.InstancedBufferGeometry;i.setIndex(t.index),i.setAttribute("position",t.attributes.position);const e=["centerSize","motion","looks"].map(a=>{const n=new c.InstancedBufferAttribute(new Float32Array(s*4),4);return i.setAttribute(a,n.setUsage(c.DynamicDrawUsage)),n}),l=new c.ShaderMaterial({uniforms:{flow:{value:r}},defines:o?{HOT:1}:{},transparent:!0,depthWrite:!1,side:c.DoubleSide,forceSinglePass:!0,blending:o?c.AdditiveBlending:c.NormalBlending,vertexShader:O,fragmentShader:E}),p=new c.Mesh(i,l);p.frustumCulled=!1,p.visible=!1,p.renderOrder=o?4:2,g.add(p);let h=0;return{put(a,n,f,d,u,y,x,b,S,k,j){h>=s||k<.004||(e[0].setXYZW(h,a,n,f,d),e[1].setXYZW(h,y,u,x?1:0,0),e[2].setXYZW(h,b,S,k,j),h++)},flush(){if(i.instanceCount=h,p.visible=h>0,h)for(const a of e)a.needsUpdate=!0;h=0},dispose(){p.removeFromParent(),i.dispose(),l.dispose()}}}const B=g=>Math.max(0,Math.min(1,g)),v=(g,s)=>g+m()*(s-g),M=2*Math.PI;function _(g,s,r){const o=r?new c.CylinderGeometry(.18,1,1,5,1,!0):new c.IcosahedronGeometry(1),t=r?new c.MeshBasicMaterial({blending:c.AdditiveBlending,transparent:!0,depthWrite:!1}):new c.MeshLambertMaterial({flatShading:!0}),i=new c.InstancedMesh(o,t,s);i.instanceMatrix.setUsage(c.DynamicDrawUsage),i.frustumCulled=!1,i.visible=!1,i.renderOrder=r?5:0,g.add(i);const e=new c.Object3D,l=new c.Color,p=w();let h=0;return{put(a,n){if(h===s)return;const f=B((1-n)*3.6);if(e.position.copy(a.pos),r){const d=a.vel.length();p.copy(a.vel).multiplyScalar(1/Math.max(1e-4,d)),e.quaternion.setFromUnitVectors(U,p);const u=a.width*f;e.scale.set(u,.043+d*a.trail*f,u),l.setRGB(1,.081+(1-n)*.66,.005+(1-n)**4*.46).multiplyScalar(f)}else{const d=a.width*f;e.scale.set(d*.72,d*1.34,d*.46),e.rotation.set(a.spin,a.spin*.77,a.spin*.46);const u=(1-n)**6;l.setRGB(.048+u*.69,.038+.085*u,.025)}e.updateMatrix(),i.setMatrixAt(h,e.matrix),i.setColorAt(h,l),h++},flush(){i.count=h,i.visible=h>0,h&&(i.instanceMatrix.needsUpdate=!0,i.instanceColor.needsUpdate=!0),h=0},dispose(){i.removeFromParent(),i.dispose(),o.dispose(),t.dispose()}}}class X{constructor(s){this.small=(globalThis.navigator?.maxTouchPoints||0)>0,this.cap=this.small?3:5,this.live=[],this.flow=L(),this.haze=I(s,this.cap*42,this.flow,!1),this.glow=I(s,this.cap*8,this.flow,!0),this.hot=_(s,this.cap*64,!0),this.rock=_(s,this.cap*18,!1)}spawn(s,r){this.live.length>=this.cap&&this.live.shift();const o=this.small||r>30||r<3||this.live.length>=2,t={p:s.clone(),age:0,seed:m(),floor:s.y<.9,puffs:[],bits:[]},i=(a,n,f,d,u,y,x,b=!1)=>{t.puffs.push({x:Math.cos(a)*f,z:Math.sin(a)*f,h:n,rise:d,w:u,life:y,delay:x,dust:b,seed:m(),spin:v(-1.12,1.12)})},e=o?6:10,l=o?3:5;for(let a=0;a<e;a++){const n=M*(a+m()*.55)/e;i(n,v(.06,.36),v(1.3,2.52),v(1.3,3.3),v(2.6,3.97),v(1.65,2.95),m()*.092)}i(0,.41,.05,3.97,4.72,2.63,0),i(2.25,.31,.68,3.27,3.32,2.31,.1);for(let a=0;a<l;a++){const n=M*(a+m()*.8)/l,f=v(1.3,3.8),d=v(1.9,4.68);for(let u=0;u<(o?2:3);u++){const y=.58+.21*u;i(n,.12,f*y,d*y,2-u*.31,1.27-.13*u,.032*u)}}if(t.floor)for(let a=0;a<(o?6:10);a++)i(M*(a+m()*.48)/(o?6:10),-.24,v(3.5,5.13),v(.21,.73),v(2.58,4.7),v(1.1,1.84),.035,!0);const p=o?31:62,h=o?9:17;for(let a=0;a<p+h;a++){const n=a<p,f=M*m(),d=n?v(3,16):v(2.7,8.8),u=n?v(1.3,16):v(2.3,10.4);t.bits.push({hot:n,pos:s.clone(),vel:w(Math.cos(f)*d,u,Math.sin(f)*d),width:n?v(.012,.033):v(.043,.146),life:n?v(.48,1.38):v(1.14,2.08),spin:m()*M,trail:v(.014,.061),tumble:v(-19,19),bounces:0})}this.live.push(t)}update(s){for(let r=this.live.length-1;r>=0;r--){const o=this.live[r],t=o.age+=s,i=o.p;if(t>5.1){this.live.splice(r,1);continue}if(o.floor&&this.haze.put(i.x,.018,i.z,5.2,1,o.seed*M,!0,2,t,.78*B((5.1-t)/2.4),o.seed),t>.02&&t<.56&&this.glow.put(i.x,o.floor?.071:i.y,i.z,1+15.5*(1-Math.exp(-t*4.8)),1,0,!0,1,t,(1-t/.56)**1.35,o.seed),t<.71&&(this.glow.put(i.x,i.y+t,i.z,6.8+6*t,1,0,!1,0,t,1.34*Math.exp(-t*5.15),o.seed),this.glow.put(i.x,i.y,i.z,9.1+t*7,.088,.015,!1,0,t,1.11*Math.exp(-t*9),o.seed)),t<3.2)for(const e of o.puffs){const l=t-e.delay,p=l/e.life;if(p<0||p>=1)continue;const h=1-Math.exp(-l*(e.dust?5.5:4.9)),a=i.x+e.x*h+.63*l*l*.25,n=i.y+e.h+e.rise*(.7*h+.3*p)+(e.dust?0:.29*l),f=i.z+e.z*h,d=e.w*(.21+.66*h+.46*p),u=B(l*31)*B((1-p)*1.45)*(e.dust?.62:.93),y=l*(e.life<1.36?1.48:1.04)+.07*e.seed;this.haze.put(a,n,f,d,e.dust?.36:1.04,e.dust?.13*e.spin:e.seed*M+l*e.spin,!1,e.dust?1:0,y,u,e.seed)}if(t<2.1)for(const e of o.bits){const l=t/e.life;if(l>=1||e.bounces>2)continue;const p=e.hot?1.52:.52,h=Math.exp(-p*s),a=(1-h)/p;e.pos.addScaledVector(e.vel,a),e.pos.y-=s*s*7.7,e.vel.multiplyScalar(h),e.vel.y-=a*15.4,e.pos.y<e.width&&(e.pos.y=e.width,e.vel.y*=-.36,e.vel.x*=.73,e.vel.z*=.73,e.tumble*=-.56,e.bounces++),e.spin+=s*e.tumble,(e.hot?this.hot:this.rock).put(e,l)}t>=2.1&&(o.bits.length=0),t>=3.2&&(o.puffs.length=0)}this.haze.flush(),this.glow.flush(),this.hot.flush(),this.rock.flush()}dispose(){this.live.length=0,this.haze.dispose(),this.glow.dispose(),this.hot.dispose(),this.rock.dispose(),this.flow.dispose()}}export class Effects{constructor(s){F??=[0,1,2].map(R),G++,this.scene=s,this.particles=[],this.grenades=new Map,this.waves=[],this.blasts=new X(s),this.flash=new c.PointLight(16742434,0,15),this.shake=0,this.scene.add(this.flash)}plume(s,r,o,t,i=w(),e=1){const l=new c.SpriteMaterial({map:F[r],transparent:!0,depthWrite:!1,blending:r===0?c.AdditiveBlending:c.NormalBlending,rotation:m()*6}),p=new c.Sprite(l);return p.position.copy(s),p.scale.setScalar(o*.5),this.scene.add(p),this.particles.push({obj:p,life:t,age:0,velocity:i,width:o,strength:e,tex:r}),p}line(s,r,o,t,i,e=null){const l=new c.Mesh(T,new c.MeshBasicMaterial({color:o,transparent:!0,depthWrite:!1}));l.position.copy(s).lerp(r,.5),l.scale.set(t,s.distanceTo(r),t),l.quaternion.setFromUnitVectors(U,r.clone().sub(s).normalize()),this.scene.add(l),this.particles.push({obj:l,life:i,age:0,velocity:e,strength:1})}sparks(s,r,o){for(let t=0;t<r;t++){const i=w(m()-.5,m()-.15,m()-.5).normalize().multiplyScalar((.35+m())*o);this.line(s,s.clone().addScaledVector(i,.042),t%2?16755764:16773040,.008+m()*.013,.18+m()*.45,i)}}trigger(s,r,o){const t=w(s.x,s.y,s.z),i=t.clone().sub(o.position),e=i.length(),l=i.applyQuaternion(o.quaternion.clone().invert()).normalize().x,p=s.id===r.id?1:Math.min(.65,3.5/(3.5+e));if(s.type==="skill"&&P[s.role]){const f=s.role;z.skill(f,p,s.id===r.id?0:l);const d=q(f),u=[2.12,1.28,1.35,1.58][f];d.position.copy(t),d.position.y+=.04+u*.5,d.scale.set(.2,u,.2),this.scene.add(d),this.waves.push({obj:d,life:[.61,.33,.85,.68][f],age:0,radius:[2.35,1.68,10,10][f]});return}if(s.type==="slide"){e<18&&z.slide(p,s.id===r.id?0:l),s.id!==r.id&&e<16&&(t.y+=.11,this.plume(t,1,.92,.37,w(0,.31,0),.31));return}if(s.type==="hit"&&s.broken){if(s.target===r.id)z.shatter();else if(e<22)for(let f=0;f<7;f++){const d=w(m()-.5,m()*.8,m()-.5).multiplyScalar(3.5);this.line(t,t.clone().addScaledVector(d,.05),7986687,.016,.24+m()*.2,d)}return}if(s.type==="explode"&&(t.y+=.3,z.explosion(Math.min(1,14/(4+e)),l),this.shake=Math.max(this.shake,Math.min(1,6/(1+e))),this.flash.position.copy(t),this.flash.position.y+=.84,this.flash.intensity=182,this.blasts.spawn(t,e)),s.type!=="shot")return;const h=s.id===r.id;z.shot(s.weapon,h?1:Math.min(.52,3.5/(3.5+e)),h?0:l);const a=w(s.tx,s.ty,s.tz),n=h?o.localToWorld(w(r.ads?.018:.19,r.ads?-.04:-.15,-1.12)):t.lerp(a,Math.min(.8,1.02/Math.max(t.distanceTo(a),.1))).add(w(0,-.16,0));h||this.plume(n,0,.94,.095),(!h||!r.ads)&&this.line(n.clone().lerp(a,.09+m()*.36),n.clone().lerp(a,.78+m()*.2),16765828,.009,.072),a.distanceTo(o.position)>.87&&(this.plume(a,0,.37,.13),(e<30||h)&&(this.sparks(a,3,2.8),this.plume(a,2,.48,.41,w(0,.35,0),.55)))}update(s,r){this.blasts.update(s);for(let o=this.waves.length-1;o>=0;o--){const t=this.waves[o],i=t.obj,e=(t.age+=s)/t.life;if(e>=1){i.removeFromParent(),i.material.dispose(),this.waves.splice(o,1);continue}i.scale.x=i.scale.z=.27+(t.radius-.27)*(1-(1-e)**2),i.material.uniforms.phase.value=e}this.shake*=Math.exp(-s*5.7),this.flash.intensity*=Math.exp(-s*7.9);for(let o=this.particles.length-1;o>=0;o--){const t=this.particles[o],{obj:i,velocity:e,width:l}=t;t.age+=s;const p=t.age/t.life;if(p>1){i.removeFromParent(),i.material.dispose(),this.particles.splice(o,1);continue}e&&i.position.addScaledVector(e,s),l?(i.scale.setScalar(l*(.42+.95*Math.sqrt(p))),i.material.rotation+=s*.45,e.multiplyScalar(Math.exp(-s*1.15))):e&&(e.y-=13*s),i.material.opacity=(1-p)*t.strength*(t.tex===2?Math.min(1,3*p):1)}for(const o of r.grenades){let t=this.grenades.get(o.id);if(!t){t=new c.Mesh(W,V);const i=new c.Sprite(new c.SpriteMaterial({map:F[0],color:16726033,depthWrite:!1,blending:c.AdditiveBlending}));t.add(i),this.scene.add(t),this.grenades.set(o.id,t)}t.position.set(o.x,o.y,o.z),t.children[0].scale.setScalar(.95+.38*Math.sin(r.time*29))}for(const[o,t]of this.grenades)r.grenades.some(i=>i.id===o)||(t.removeFromParent(),t.children[0].material.dispose(),this.grenades.delete(o))}dispose(){if(!this.closed&&(this.closed=!0,this.update(20,{grenades:[]}),this.flash.removeFromParent(),this.blasts.dispose(),--G===0)){for(const s of F)s.dispose();W.dispose(),V.dispose(),T.dispose(),D.dispose()}}}
