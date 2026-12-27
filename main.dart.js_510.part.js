((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
lpX(d,e,f,g,h,i){return new B.c3F(i,h,d,f,e,g,null)},
c3F:function c3F(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
e0S:function e0S(d){this.a=d},
dDH:function dDH(d,e,f,g,h,i,j){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.a=j}}
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[821],B)
B.c3F.prototype={
k(d){return new A.n(null,this.r,new A.fG(new B.e0S(this),null),null)}}
B.dDH.prototype={
b6(d,e){var x,w,v,u,t,s=this
if(J.c8(s.b))return
x=e.b
w=x/2
v=x*0.42
$.bb()
u=A.bz()
u.b=C.bE
u.d=C.hh
x=s.d
u.r=x.gl(x)
t=A.bz()
t.b=C.bE
t.d=C.hh
x=s.e
t.r=x.gl(x)
if(s.c!=null)s.dSU(u,d,w,t,v,e)
else s.dSV(u,d,w,v,e)},
dSV(d,e,f,g,h){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this.f
if(k==null)k=J.aF(this.b)
x=h.a
w=x/k
for(v=this.b,u=J.a2(v),t=w/2,s=w-2,r=e.a,q=g-2,p=0;p<u.gI(v);++p){o=u.h(v,p)
n=o>0?2+o*q:2
m=A.ib(A.ai7(new A.M(x-(u.gI(v)-p)*w+t,f),n*2,s),new A.aY(2,2))
l=d.d3()
r.drawRRect(A.pf(m),l)
l.delete()}},
dSU(d,e,a0,a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=m.e_y(m.b,60),k=J.a2(l),j=k.gI(l),i=a3.a,h=i/(5*j),g=3*h,f=m.c
f.toString
x=i*f
for(i=e.a,w=g+2*h,v=g/2,u=a2-2,t=0;t<j;++t){s=k.h(l,t)
r=s>0?2+s*u:2
q=t*w+v
p=A.ib(A.ai7(new A.M(q,a0),r*2,g),new A.aY(2,2))
o=(q<=x?d:a1).d3()
i.drawRRect(A.pf(p),o)
o.delete()}if(f>0&&f<1){$.bb()
n=A.bz()
k=m.d
n.r=k.gl(k)
n.c=2
e.hV(new A.M(x,4),new A.M(x,a3.b-4),n)}},
e_y(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=J.a2(d)
if(l.gaj(d))return A.b([],y.d)
if(l.gI(d)===e)return d
x=A.b([],y.d)
if(l.gI(d)<e){w=l.gI(d)/e
for(v=0;v<e;++v){u=v*w
t=C.m.cs(u)
s=Math.min(t+1,l.gI(d)-1)
r=u-t
x.push(l.h(d,t)*(1-r)+l.h(d,s)*r)}}else{w=l.gI(d)/e
for(v=0;v<e;){q=C.m.cs(v*w);++v
p=Math.min(C.m.cs(v*w),l.gI(d))
for(o=q,n=0,m=0;o<p;++o){n+=l.h(d,o);++m}x.push(m>0?n/m:0)}}return x},
fM(d){return!0}}
var z=a.updateTypes([])
B.e0S.prototype={
$2(d,e){var x=null,w=this.a,v=w.e,u=w.f
if(u==null)u=v.K(0.3)
return A.ix(x,x,x,new B.dDH(w.c,w.d,v,u,w.w,!0,x),new A.aM(e.b,w.r))},
$S:3199};(function inheritance(){var x=a.inherit
x(B.c3F,A.o)
x(B.e0S,A.bi)
x(B.dDH,A.aaF)})()
A.av(b.typeUniverse,JSON.parse('{"c3F":{"o":[],"e":[]},"dDH":{"bB":[]}}'))
var y={d:A.t("z<ag>")}};
(a=>{a["eUzMOmO1qRIZ4mKGX2H/JUHvmmc="]=a.current})($__dart_deferred_initializers__);