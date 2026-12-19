((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,B,C={
m0G(){var x,w,v=A.p(y.e,y.y)
$.cG().b.p3.B(0,new C.jw9(v,$.x().a.xr.gia()))
x=v.$ti.j("a7<2>")
w=A.N(new A.a7(v,x),x.j("U.E"))
B.c.aP(w,new C.jwa())
return w},
lWQ(d,e){if(e<=0)return 0.09
return 0.09+B.m.aM(d/e,0,1)*0.8200000000000001},
l9F(d){var x,w,v,u,t,s,r,q
if(d.length===0)return B.wU
x=A.b([],y.h)
for(w=d.length,v=0;u=d.length,v<u;d.length===w||(0,A.a5)(d),++v){t=d[v]
s=u===0?0:B.c.gad(d).b
x.push(C.lWQ(t.b,s))}for(w=x.length,r=1;r<w;++r){u=x[r]
q=x[r-1]
if(u-q<0.2)x[r]=q+0.2}return x},
mL5(d,e){var x,w,v,u,t,s,r,q,p,o
if(e.length===0||d<=0)return 0
x=C.l9F(e)
for(w=e.length,v=0,u=0,t=0;t<w;++t,v=s){s=e[t].b
if(d<=s){r=s-v
q=r<=0?1:(d-v)/r
return u+q*(x[t]-u)}u=x[t]}p=B.c.gad(e).b
o=p<=0?1:B.m.aM((d-p)/p,0,1)
return u+o*(1-u)},
anh:function anh(d,e){this.a=d
this.b=e},
jw9:function jw9(d,e){this.a=d
this.b=e},
jwa:function jwa(){},
aB0:function aB0(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
hxf:function hxf(d){this.a=d},
hxg:function hxg(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
hxe:function hxe(){}},D
A=c[0]
B=c[2]
C=a.updateHolder(c[658],C)
D=c[1397]
C.anh.prototype={}
C.aB0.prototype={
k(d){var x,w,v,u,t,s,r,q=A.q(d),p=C.m0G()
if(p.length===0)return B.b_
x=this.c
w=x/1048576
v=$.x().a.xr.gia()
u=B.c.kB(p,new C.hxf(v))
t=C.mL5(w,p)
s=$.cG().b.p3.h(0,v)
if(s==null)s=0
r=u>=0&&s>0&&w>s
return new A.fN(new C.hxg(this,p,u,q,t,r,s>0?A.aCY(x,2)+" / "+A.aCY(s*1024*1024,0):A.d("fileStorageLimitNotConfigured",null,null,!0)),null)},
d7O(d,e,f,g,h,i,j){var x,w,v,u,t,s=null,r=d.ax
if(this.e)x=r.k2
else{x=r.CW
if(x==null)x=r.y}x=A.hd(0,A.ow(s,x,!0),s,0)
w=j?h:i
w=A.b([x,new A.aX(B.az,s,s,A.bmC(B.q,A.ow(s,r.y,!0),1,w),s)],y.u)
if(j)w.push(new A.l6(h*e,0,s,0,s,s,A.ax(s,s,B.o,B.a4s,s,s,s,s,s,s,s,s,s,(i-h)*e),s))
for(r=r.k3,x=this.d,v=0;v<f.length;++v){u=f[v]
t=v===g||x?1:0
w.push(new A.l6(u*e-1,0,s,0,s,s,new A.ape(A.ax(s,s,B.o,r.L(0.35),s,s,s,s,s,s,s,s,s,2),t,B.ap,B.Q,s,s),s))}return new A.n(s,10,new A.bo(B.aq,s,B.ad,B.J,w,s),s)},
e7w(d,e,f,g,h){var x,w,v,u,t,s,r,q,p,o,n=null
if(this.d){x=y.u
w=A.b([],x)
for(v=d.ax.y,u=0;u<g.length;++u){t=f[u]
s=g[u]
r=u===h
q=this.e6r(s.a)
p=r?v:n
o=r?1:0.65
w.push(new A.l6(t*e-20,0,n,n,n,n,A.G(A.b([q,new A.n(n,5,n,n),new A.hQ(o,10,!1,!1,!1,!r,!1,""+s.b+" MB",n,p,n,!1,n,n,!1,!1,!1,"",!1,!1,!1,n,n)],x),B.e,n,B.d,B.H,n,B.f),n))}x=new A.F(B.dJ,new A.n(n,42,new A.bo(B.aq,n,B.ad,B.o,w,n),n),D.eAI)}else x=D.enD
return A.tB(B.bh,A.k1(x,B.Q,A.mt(),n,B.cw,B.eb,new C.hxe()),B.J,B.bH,D.c3r,n)},
e6r(d){var x,w=null
switch(d.a){case 5:return new A.amx(9,w,w)
case 4:return new A.aaX(9,w)
case 1:return new A.aKX(9,this.e,w)
default:x=$.pI().h(0,d)
return A.u(A.d(x==null?"":x,w,w,!0),w,!1,!1,w,!1,w,!1,w,!1,!1,!0,!1,1,w,!1,!1,!1,10,w,w,!1,"")}}}
var z=a.updateTypes(["y(anh,anh)","B(anh)"])
C.jw9.prototype={
$2(d,e){var x,w,v,u
if(e<=0)return
x=this.a
w=x.h(0,e)
v=!0
if(w!=null){u=this.b
if(d!==u){v=w.a
if(v!==u){u=B.dp.h(0,d)
if(u==null)u=1
v=B.dp.h(0,v)
v=u<(v==null?1:v)}else v=!1}}if(v)x.i(0,e,new C.anh(d,e))},
$S:3835}
C.jwa.prototype={
$2(d,e){return B.i.ai(d.b,e.b)},
$S:z+0}
C.hxf.prototype={
$1(d){return d.a===this.a},
$S:z+1}
C.hxg.prototype={
$2(d,e){var x,w,v,u=this,t=null,s=e.b,r=u.b,q=C.l9F(r),p=u.c,o=p>=0?q[p]:0,n=u.a,m=u.d,l=u.f,k=n.d7O(m,s,q,p,o,u.e,l),j=y.u,i=A.b([],j)
if(n.r&&l){l=m.ax
x=l.CW
w=x==null
v=w?l.y:x
if(w)x=l.y
i.push(A.a6(t,t,0.3,t,t,A.G(A.b([A.a6(t,t,0.3,new A.jM(B.ab,B.ab,new A.cW(l.k2,1,B.aO,-1),B.ab),t,A.W(A.b([new A.ak(B.hU,13,!1,1,!1,!1,!1,B.a4s,t),B.ep,new A.ci(1,B.as,A.u(A.d("fileStorageOverLimitNote",t,t,!1),t,!1,!1,t,!1,t,!1,t,!1,!1,!1,!0,1,t,!1,!1,!1,11,t,t,!1,""),t)],j),B.e,t,B.d,B.j,0,t,t,B.f),B.o,x,t,0,!1,t,t,t,t,t,!1,t,t,B.tT,0,t,!1,!1,!1,t),k],j),B.bA,t,B.d,B.H,t,B.f),B.b2,v,t,0,!1,t,t,t,t,t,!1,t,t,t,10,t,!1,!1,!1,t))}else i.push(new A.fe(A.c5(6),t,B.b2,k,t))
i.push(n.e7w(m,s,q,r,p))
i.push(A.tB(B.bh,A.k1(n.d&&!n.f?D.enF:new A.F(B.dJ,A.aV(A.u(u.r,t,!1,!1,t,!1,t,!0,t,!1,!1,!0,!1,1,t,!1,!1,!1,13,t,t,!1,""),t,t),D.eyC),B.atF,A.mt(),t,B.ap,B.ap,A.tv()),B.J,B.bH,B.Q,t))
return A.G(i,B.bA,t,B.d,B.H,t,B.f)},
$S:292}
C.hxe.prototype={
$2(d,e){var x=y.A
return new A.eN(e,!1,A.ns(d,new A.bv(e,new A.c1(D.e4W,B.R,x),x.j("bv<c9.T>")),null,!0),null)},
$S:104};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.anh,A.ap)
w(A.bj,[C.jw9,C.jwa,C.hxg,C.hxe])
x(C.aB0,A.o)
x(C.hxf,A.aH)})()
A.au(b.typeUniverse,JSON.parse('{"aB0":{"o":[],"e":[]}}'))
var y={u:A.t("z<e>"),h:A.t("z<ag>"),y:A.t("anh"),A:A.t("c1<M>"),q:A.t("aL<m>"),e:A.t("y")};(function constants(){D.c3r=new A.bm(24e4)
D.e4W=new A.M(0,-0.1)
D.eyq=new A.aL("no-tags",y.q)
D.enD=new A.n(1/0,null,null,D.eyq)
D.eyb=new A.aL("usage-text-hidden",y.q)
D.enF=new A.n(1/0,null,null,D.eyb)
D.eyC=new A.aL("usage-text-shown",y.q)
D.eAI=new A.aL("tags",y.q)})()};
(a=>{a["o5QOTBUuGb/9n//lYGt1H6DxmOk="]=a.current})($__dart_deferred_initializers__);