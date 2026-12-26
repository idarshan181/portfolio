/** Contact shadows from the depth buffer. */
export const AO_FRAG = /* glsl */ `uniform sampler2D tDepth; uniform mat4 uPI; uniform vec2 uScale,uPx; uniform float uR,uProj; varying vec2 vUv;
vec3 vp(vec2 u){ u=(floor(u/uPx-.25)+.5)*uPx; float d=texture2D(tDepth,u*uScale).r; vec4 q=uPI*vec4(u*2.-1.,d*2.-1.,1.); return q.xyz/q.w; }
void main(){ float d0=texture2D(tDepth,vUv*uScale).r; if(d0>=.99999){ gl_FragColor=vec4(1.); return; }
 vec3 p=vp(vUv), r=vp(vUv+vec2(uPx.x,0.))-p, l=p-vp(vUv-vec2(uPx.x,0.)), t=vp(vUv+vec2(0.,uPx.y))-p, b=p-vp(vUv-vec2(0.,uPx.y));
 vec3 n=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(t.z)<abs(b.z)?t:b));
 vec2 g=mod(floor(gl_FragCoord.xy),4.); float ph=mod(g.x*5.+g.y*7.+g.x*g.y*2.,16.)/16.*6.2832, sr=uR*uProj/-p.z, s=0.; sr=min(sr,.16);
 for(int i=0;i<14;i++){ float a=(float(i)+.5)/14., th=a*31.4+ph; vec2 o=vec2(cos(th),sin(th))*a*sr; o.x*=uPx.x/uPx.y; vec3 v=vp(clamp(vUv+o,0.,1.))-p; float vv=dot(v,v), nn=dot(v,n)-.012; float f=max(uR*uR-vv,0.); s+=f*f*f*max(nn/(.02+vv),0.); }
 gl_FragColor=vec4(vec3(max(0.,1.-s*5.*.5/(pow(uR,6.)*14.))),1.); }`;
/** Tone mapping, shadow tint and dither. */
export const OUT_FRAG = /* glsl */ `uniform sampler2D tColor,tAO,tDepth; uniform vec2 uScale,uPx; uniform vec3 uShade; uniform float uAO; varying vec2 vUv;
vec3 neutral(vec3 c){ const float S=.8-.04,D=.15; float x=min(c.r,min(c.g,c.b)), o=x<.08?x-6.25*x*x:.04; c-=o; float p=max(c.r,max(c.g,c.b)); if(p<S) return c; float d=1.-S, np=1.-d*d/(p+d-S); c*=np/p; float g=1.-1./(D*(p-np)+1.); return mix(c,vec3(np),g); }
void main(){ vec4 c=texture2D(tColor,vUv*uScale); if(c.a<.003){ gl_FragColor=vec4(0.); return; }
 float d0=texture2D(tDepth,vUv*uScale).r, a=0., w=0.; vec2 b=(floor(vUv/uPx/2.)+.5)*2.*uPx; for(int y=-2;y<2;y++) for(int x=-2;x<2;x++){ vec2 u=clamp(b+vec2(x,y)*uPx*2.,0.,1.); float k=exp(-abs(texture2D(tDepth,(u-.5*uPx)*uScale).r-d0)*1600.)+.001; a+=texture2D(tAO,u*uScale).r*k; w+=k; }
 vec3 q=c.rgb/c.a*mix(uShade,vec3(1.),mix(1.,a/w,uAO)); q=neutral(max(q,0.)); q=mix(q*12.92,1.055*pow(q,vec3(1./2.4))-.055,step(.0031308,q));
 q+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.; gl_FragColor=vec4(q*c.a,c.a); }`;
