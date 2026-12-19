((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,D,B={a3u:function a3u(d,e,f){this.a=d
this.b=e
this.c=f},
lB_(d){return new B.bsK(d,null)},
bsK:function bsK(d,e){this.c=d
this.a=e},
bMu:function bMu(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.y=_.x=_.w=$
_.z=h
_.Q=i
_.as=0
_.c=_.a=null},
iSr:function iSr(d,e){this.a=d
this.b=e},
iSv:function iSv(d){this.a=d},
iSt:function iSt(d){this.a=d},
iSu:function iSu(d){this.a=d},
iSs:function iSs(){},
mbo(d){var x=null,w=C.k.a2(d).length
if(w===0)return A.d("posOpenChargeItemNameRequired",x,x,!1)
if(w>100)return A.d("toLong",x,x,!0)
return x},
mbn(d){var x=null,w=A.f4(C.k.a2(d))
if(w==null||w<=0)return A.d("posOpenChargeAmountInvalid",x,x,!1)
if(w>1e6)return A.d("posOpenChargeAmountTooHigh",x,x,!1)
return x}},E
A=c[0]
C=c[2]
D=c[487]
B=a.updateHolder(c[406],B)
E=c[574]
B.a3u.prototype={
gbuU(d){return E.l1d(this).cv(0)},
D(){return A.r(["name",C.k.a2(this.a),"quantity",this.b,"price",A.dU(C.m.m(this.c)).hL(0,2).cv(0)],y.w,y.b)}}
B.bsK.prototype={
R(){var x=null,w=A.h3(!0,x,!0,!0,x,x,!1),v=A.h3(!0,x,!0,!0,x,x,!1),u=D.kO6(),t=$.a_()
return new B.bMu(new A.aS(x,y.o),w,v,u,new A.I(x,t,y.z),new A.I(x,t,y.y))}}
B.bMu.prototype={
a6(){var x,w,v,u,t,s,r=this
r.a9()
x=r.a.c
w=x==null
v=w?null:x.a
if(v==null)v=""
u=$.a_()
r.w!==$&&A.bL()
r.w=new A.bI(new A.cR(v,C.aW,C.aL),u)
v=w?null:A.dU(C.m.m(x.c)).hL(0,2).cv(0)
v=C.m.m(v==null?0:v)
t=$.bb8()
$.bc()
s=new A.bn(t)
s.by(v,t)
r.x!==$&&A.bL()
r.x=new A.I(s,u,y.D)
w=w?null:x.b
if(w==null)w=1
r.y!==$&&A.bL()
r.y=new A.I(w,u,y.d)},
u(){var x,w,v=this
v.e.u()
v.f.u()
x=v.r.b
w=x.T$=$.a_()
x.P$=0
x=v.w
x===$&&A.a()
x.T$=w
x.P$=0
x=v.x
x===$&&A.a()
x.T$=w
x.P$=0
x=v.y
x===$&&A.a()
x.T$=w
x.P$=0
x=v.z
x.T$=w
x.P$=0
x=v.Q
x.T$=w
x.P$=0
v.ae()},
dQ5(d){this.a0(new B.iSr(this,d))},
dQ7(){var x,w,v,u,t=this,s=t.d.gaf()
s=s==null?null:s.eD()
if(s!==!0)return
s=t.x
s===$&&A.a()
x=s.a.a
w=B.mbn(C.m.m(x))
if(w!=null){s=t.c
s.toString
new A.S(w,C.r,C.t,C.u,s,!1,null).v()
return}s=t.c
s.toString
v=t.w
v===$&&A.a()
v=C.k.a2(v.a.a)
u=t.y
u===$&&A.a()
u=A.b([new B.a3u(v,u.a,A.dU(C.m.m(x)).hL(0,2).cv(0))],y.q)
A.R(s,!1).H(u)},
k(d){var x,w,v,u,t,s=this,r=null,q=$.aa?$.dg.p():r,p=A.dz(!1,r,r,r,r,new B.iSt(d),s.gdQ6(),!0,!0,!1,!0,r,r),o=A.u(A.d(s.a.c==null?"posOpenChargeAddItem":"posOpenChargeEditItem",r,r,!1),r,!1,!1,r,!1,r,!1,r,!1,!1,!1,!1,1,r,!1,!1,!1,19,r,r,!1,""),n=s.w
n===$&&A.a()
n=D.kO3(n,s.f,100,B.mNK(),r,new B.iSu(s))
x=A.q(d).ax
w=x.CW
x=w==null?x.y:w
w=s.y
w===$&&A.a()
v=s.as
u=s.x
u===$&&A.a()
t=y.u
return A.bJ(C.b4,new A.n(q,r,A.kQ(!0,A.hc(r,new D.boP(s.r,A.G(A.b([p,o,n,A.a3(!0,C.q,r,r,C.G,r,A.G(A.b([new D.boD(w,r),new D.aXu(u,s.e,s.z,$.bb8(),!0,new A.aL("price"+v,y.x))],t),C.e,r,C.d,C.j,r,C.f),x,0,"",!1,r,r,r,C.d,!1,r,r,!0,!0,r,r,r,r,!1,r,r,r,r,r),new A.n(r,10,r,r)],t),C.e,r,C.d,C.j,r,C.f),r),s.d),!0,!1,C.ac,!0,!1),r),C.M,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new B.iSv(d),r,r,r,r,r,r,r,!1,C.a8)}}
var z=a.updateTypes(["~(ab3)","~()","ar2(e)","m?(m?)"])
B.iSr.prototype={
$0(){var x,w,v,u,t,s=this.a,r=s.w
r===$&&A.a()
x=this.b
w=C.k.a2(C.c.ga3(x.a.split("\n")))
r.sb4(0,w.length>100?C.k.aJ(w,0,100):w)
r=x.b
v=r.b.a
u=$.bb8()
if(v===u.a){v=s.x
v===$&&A.a()
r=C.m.m(r.a)
$.bc()
t=new A.bn(u)
t.by(r,u)
v.sl(0,t)}r=s.y
r===$&&A.a()
r.sl(0,x.f)
s.Q.sl(0,x);++s.as},
$S:0}
B.iSv.prototype={
$0(){return A.cE(this.a)},
$S:0}
B.iSt.prototype={
$0(){A.R(this.a,!1).H(null)
return null},
$S:0}
B.iSu.prototype={
$1(d){var x=this.a,w=x.w
w===$&&A.a()
return D.kO2(d,x.r,w,x.f,x.gdQ4(),x.Q,new B.iSs())},
$S:z+2}
B.iSs.prototype={
$0(){var x=$.a60().b
x===$&&A.a()
return D.l6t(x.bv)},
$S:1226};(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u,v=a._static_1
var u
x(u=B.bMu.prototype,"gdQ4","dQ5",0)
w(u,"gdQ6","dQ7",1)
v(B,"mNK","mbo",3)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.a3u,A.ap)
x(B.bsK,A.V)
x(B.bMu,A.X)
w(A.aG,[B.iSr,B.iSv,B.iSt,B.iSs])
x(B.iSu,A.aH)})()
A.au(b.typeUniverse,JSON.parse('{"bsK":{"V":[],"e":[]},"bMu":{"X":["bsK"]}}'))
var y=(function rtii(){var x=A.t
return{q:x("z<a3u>"),u:x("z<e>"),o:x("aS<iE>"),w:x("m"),x:x("aL<m>"),D:x("I<bn>"),d:x("I<y>"),y:x("I<ab3?>"),z:x("I<ag?>"),b:x("@")}})()};
(a=>{a["jeitr4zv28T7+xGDWwNIMrTQgas="]=a.current})($__dart_deferred_initializers__);