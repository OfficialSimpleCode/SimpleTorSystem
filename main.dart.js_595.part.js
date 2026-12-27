((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,B,C={
m4i(){var x,w,v=A.p(y.e,y.y)
$.cI().b.p3.C(0,new C.jze(v,$.x().a.xr.gic()))
x=v.$ti.j("a7<2>")
w=A.N(new A.a7(v,x),x.j("V.E"))
B.c.aP(w,new C.jzf())
return w},
m_r(d,e){if(e<=0)return 0.09
return 0.09+B.m.aE(d/e,0,1)*0.8200000000000001},
ld8(d){var x,w,v,u,t,s,r,q
if(d.length===0)return B.x2
x=A.b([],y.h)
for(w=d.length,v=0;u=d.length,v<u;d.length===w||(0,A.a5)(d),++v){t=d[v]
s=u===0?0:B.c.gad(d).b
x.push(C.m_r(t.b,s))}for(w=x.length,r=1;r<w;++r){u=x[r]
q=x[r-1]
if(u-q<0.2)x[r]=q+0.2}return x},
mOM(d,e){var x,w,v,u,t,s,r,q,p,o
if(e.length===0||d<=0)return 0
x=C.ld8(e)
for(w=e.length,v=0,u=0,t=0;t<w;++t,v=s){s=e[t].b
if(d<=s){r=s-v
q=r<=0?1:(d-v)/r
return u+q*(x[t]-u)}u=x[t]}p=B.c.gad(e).b
o=p<=0?1:B.m.aE((d-p)/p,0,1)
return u+o*(1-u)},
anv:function anv(d,e){this.a=d
this.b=e},
jze:function jze(d,e){this.a=d
this.b=e},
jzf:function jzf(){},
aBf:function aBf(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
hzv:function hzv(d){this.a=d},
hzw:function hzw(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
hzu:function hzu(){}},D
A=c[0]
B=c[2]
C=a.updateHolder(c[658],C)
D=c[1397]
C.anv.prototype={}
C.aBf.prototype={
k(d){var x,w,v,u,t,s,r,q=A.q(d),p=C.m4i()
if(p.length===0)return B.b_
x=this.c
w=x/1048576
v=$.x().a.xr.gic()
u=B.c.kF(p,new C.hzv(v))
t=C.mOM(w,p)
s=$.cI().b.p3.h(0,v)
if(s==null)s=0
r=u>=0&&s>0&&w>s
return new A.fG(new C.hzw(this,p,u,q,t,r,s>0?A.aDd(x,2)+" / "+A.aDd(s*1024*1024,0):A.d("fileStorageLimitNotConfigured",null,null,!0)),null)},
d9A(d,e,f,g,h,i,j){var x,w,v,u,t,s=null,r=d.ax
if(this.e)x=r.k2
else{x=r.CW
if(x==null)x=r.y}x=A.h1(0,A.nR(s,x,!0),s,0)
w=j?h:i
w=A.b([x,new A.aW(B.az,s,s,A.bn4(B.q,A.nR(s,r.y,!0),1,w),s)],y.u)
if(j)w.push(new A.kv(h*e,0,s,0,s,s,A.as(s,s,B.o,B.a4J,s,s,s,s,s,s,s,s,s,(i-h)*e),s))
for(r=r.k3,x=this.d,v=0;v<f.length;++v){u=f[v]
t=v===g||x?1:0
w.push(new A.kv(u*e-1,0,s,0,s,s,new A.apy(A.as(s,s,B.o,r.K(0.35),s,s,s,s,s,s,s,s,s,2),t,B.an,B.Q,s,s),s))}return new A.n(s,10,new A.bm(B.ap,s,B.ac,B.I,w,s),s)},
e9D(d,e,f,g,h){var x,w,v,u,t,s,r,q,p,o,n=null
if(this.d){x=y.u
w=A.b([],x)
for(v=d.ax.y,u=0;u<g.length;++u){t=f[u]
s=g[u]
r=u===h
q=this.e8x(s.a)
p=r?v:n
o=r?1:0.65
w.push(new A.kv(t*e-20,0,n,n,n,n,A.G(A.b([q,new A.n(n,5,n,n),new A.hS(o,10,!1,!1,!1,!r,!1,""+s.b+" MB",n,p,n,!1,n,n,!1,!1,!1,"",!1,!1,!1,n,n)],x),B.e,n,B.d,B.G,n,B.f),n))}x=new A.F(B.dQ,new A.n(n,42,new A.bm(B.ap,n,B.ac,B.o,w,n),n),D.eCO)}else x=D.epl
return A.r_(B.bh,A.jY(x,B.Q,A.my(),n,B.ct,B.d3,new C.hzu()),B.I,B.bC,D.c4D,n)},
e8x(d){var x,w=null
switch(d.a){case 5:return new A.amK(9,w,w)
case 4:return new A.ab2(9,w)
case 1:return new A.aLj(9,this.e,w)
default:x=$.pL().h(0,d)
return A.u(A.d(x==null?"":x,w,w,!0),w,!1,!1,w,!1,w,!1,w,!1,!1,!0,!1,1,w,!1,!1,!1,10,w,w,!1,"")}}}
var z=a.updateTypes(["y(anv,anv)","B(anv)"])
C.jze.prototype={
$2(d,e){var x,w,v,u
if(e<=0)return
x=this.a
w=x.h(0,e)
v=!0
if(w!=null){u=this.b
if(d!==u){v=w.a
if(v!==u){u=B.ds.h(0,d)
if(u==null)u=1
v=B.ds.h(0,v)
v=u<(v==null?1:v)}else v=!1}}if(v)x.i(0,e,new C.anv(d,e))},
$S:3851}
C.jzf.prototype={
$2(d,e){return B.i.ai(d.b,e.b)},
$S:z+0}
C.hzv.prototype={
$1(d){return d.a===this.a},
$S:z+1}
C.hzw.prototype={
$2(d,e){var x,w,v,u=this,t=null,s=e.b,r=u.b,q=C.ld8(r),p=u.c,o=p>=0?q[p]:0,n=u.a,m=u.d,l=u.f,k=n.d9A(m,s,q,p,o,u.e,l),j=y.u,i=A.b([],j)
if(n.r&&l){l=m.ax
x=l.CW
w=x==null
v=w?l.y:x
if(w)x=l.y
i.push(A.a6(t,t,0.3,t,t,A.G(A.b([A.a6(t,t,0.3,new A.jC(B.ae,B.ae,new A.cX(l.k2,1,B.aO,-1),B.ae),t,A.X(A.b([new A.ai(B.hZ,13,!1,1,!1,!1,!1,B.a4J,t),B.ed,new A.cf(1,B.as,A.u(A.d("fileStorageOverLimitNote",t,t,!1),t,!1,!1,t,!1,t,!1,t,!1,!1,!1,!0,1,t,!1,!1,!1,11,t,t,!1,""),t)],j),B.e,t,B.d,B.j,0,t,t,B.f),B.o,x,t,0,!1,t,t,t,t,t,!1,t,t,B.tX,0,t,!1,!1,!1,t),k],j),B.by,t,B.d,B.G,t,B.f),B.aW,v,t,0,!1,t,t,t,t,t,!1,t,t,t,10,t,!1,!1,!1,t))}else i.push(new A.f9(A.bY(6),t,B.aW,k,t))
i.push(n.e9D(m,s,q,r,p))
i.push(A.r_(B.bh,A.jY(n.d&&!n.f?D.epn:new A.F(B.dQ,A.aT(A.u(u.r,t,!1,!1,t,!1,t,!0,t,!1,!1,!0,!1,1,t,!1,!1,!1,13,t,t,!1,""),t,t),D.eAn),B.auc,A.my(),t,B.an,B.an,A.t1()),B.I,B.bC,B.Q,t))
return A.G(i,B.by,t,B.d,B.G,t,B.f)},
$S:301}
C.hzu.prototype={
$2(d,e){var x=y.A
return new A.eM(e,!1,A.nu(d,new A.bv(e,new A.c2(D.e6n,B.R,x),x.j("bv<c9.T>")),null,!0),null)},
$S:100};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.anv,A.ao)
w(A.bi,[C.jze,C.jzf,C.hzw,C.hzu])
x(C.aBf,A.o)
x(C.hzv,A.aI)})()
A.av(b.typeUniverse,JSON.parse('{"aBf":{"o":[],"e":[]}}'))
var y={u:A.t("z<e>"),h:A.t("z<ag>"),y:A.t("anv"),A:A.t("c2<M>"),q:A.t("aG<m>"),e:A.t("y")};(function constants(){D.c4D=new A.bl(24e4)
D.e6n=new A.M(0,-0.1)
D.eAa=new A.aG("no-tags",y.q)
D.epl=new A.n(1/0,null,null,D.eAa)
D.ezW=new A.aG("usage-text-hidden",y.q)
D.epn=new A.n(1/0,null,null,D.ezW)
D.eAn=new A.aG("usage-text-shown",y.q)
D.eCO=new A.aG("tags",y.q)})()};
(a=>{a["ndIL5+Az2bdSEeuCDxeAanlDClQ="]=a.current})($__dart_deferred_initializers__);