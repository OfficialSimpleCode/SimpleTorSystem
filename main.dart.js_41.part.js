((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,B,C={a8A:function a8A(d,e,f){this.a=d
this.b=e
this.c=f},
ltc(d){return new C.brF(d,null)},
brF:function brF(d,e){this.c=d
this.a=e},
bLi:function bLi(d,e,f){var _=this
_.d=d
_.e=e
_.w=_.r=_.f=$
_.x=f
_.c=_.a=null},
iNq:function iNq(d){this.a=d},
iNp:function iNp(d){this.a=d},
m2O(d){var x=null,w=B.l.a3(d).length
if(w===0)return A.d("posOpenChargeItemNameRequired",x,x,!1)
if(w>100)return A.d("toLong",x,x,!0)
return x},
m2N(d){var x=null,w=A.f5(B.l.a3(d))
if(w==null||w<=0)return A.d("posOpenChargeAmountInvalid",x,x,!1)
if(w>1e6)return A.d("posOpenChargeAmountTooHigh",x,x,!1)
return x}},E,D
A=c[0]
B=c[2]
C=a.updateHolder(c[406],C)
E=c[575]
D=c[487]
C.a8A.prototype={
gbus(d){return E.kVa(this).cr(0)},
D(){return A.r(["name",B.l.a3(this.a),"quantity",this.b,"price",A.dT(B.m.m(this.c)).hL(0,2).cr(0)],y.w,y.b)}}
C.brF.prototype={
S(){var x=null
return new C.bLi(new A.aS(x,y.o),A.h6(!0,x,!0,!0,x,x,!1),new A.J(x,$.a_(),y.x))}}
C.bLi.prototype={
a5(){var x,w,v,u,t,s,r=this
r.a8()
x=r.a.c
w=x==null
v=w?null:x.a
if(v==null)v=""
u=$.a_()
r.f!==$&&A.bP()
r.f=new A.bI(new A.cS(v,B.aX,B.aJ),u)
v=w?null:A.dT(B.m.m(x.c)).hL(0,2).cr(0)
v=B.m.m(v==null?0:v)
t=$.bYX()
$.bc()
s=new A.bm(t)
s.bx(v,t)
r.r!==$&&A.bP()
r.r=new A.J(s,u,y.D)
w=w?null:x.b
if(w==null)w=1
r.w!==$&&A.bP()
r.w=new A.J(w,u,y.d)},
u(){var x,w,v=this
v.e.u()
x=v.f
x===$&&A.a()
w=x.X$=$.a_()
x.O$=0
x=v.r
x===$&&A.a()
x.X$=w
x.O$=0
x=v.w
x===$&&A.a()
x.X$=w
x.O$=0
x=v.x
x.X$=w
x.O$=0
v.af()},
dNt(){var x,w,v,u,t,s=this,r=s.d.gae()
r=r==null?null:r.eu()
if(r!==!0)return
r=s.r
r===$&&A.a()
x=r.a.a
w=C.m2N(B.m.m(x))
if(w!=null){r=s.c
r.toString
new A.S(w,B.r,B.t,B.u,r).v()
return}r=s.c
r.toString
v=s.f
v===$&&A.a()
v=B.l.a3(v.a.a)
u=s.w
u===$&&A.a()
u=u.a
t=A.dT(B.m.m(x)).hL(0,2).cr(0)
A.R(r,!1).I(new C.a8A(v,u,t))},
k(d){var x,w,v,u,t=this,s=null,r=$.aa?$.df.p():s,q=A.dr(!1,s,s,s,s,new C.iNp(d),t.gdNs(),!0,!0,!1,!0,s,s),p=A.u(A.d(t.a.c==null?"posOpenChargeAddItem":"posOpenChargeEditItem",s,s,!1),s,!1,!1,s,!1,s,!1,s,!1,!1,!1,!1,1,s,!1,!1,!1,19,s,s,!1,""),o=t.f
o===$&&A.a()
x=A.q(d).ax
w=x.CW
x=w==null?x.y:w
w=t.w
w===$&&A.a()
v=t.r
v===$&&A.a()
u=y.u
return A.bH(B.b3,new A.n(r,s,A.kM(!0,A.hb(s,A.G(A.b([q,p,new D.bnD(o,s,C.mEP(),100,s),A.a3(!0,B.q,s,s,B.G,s,A.G(A.b([new D.bnz(w,s),new D.aWC(v,t.e,t.x,$.bYX(),!0,s)],u),B.e,s,B.d,B.j,s,B.f),x,0,"",!1,s,s,s,B.d,!1,s,s,!0,!0,s,s,s,s,!1,s,s,s,s,s),new A.n(s,10,s,s)],u),B.e,s,B.d,B.j,s,B.f),t.d),!0,!1,B.ac,!0,!1),s),B.M,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new C.iNq(d),s,s,s,s,s,s,s,!1,B.a8)}}
var z=a.updateTypes(["~()","m?(m?)"])
C.iNq.prototype={
$0(){return A.cE(this.a)},
$S:0}
C.iNp.prototype={
$0(){A.R(this.a,!1).I(null)
return null},
$S:0};(function installTearOffs(){var x=a._instance_0u,w=a._static_1
x(C.bLi.prototype,"gdNs","dNt",0)
w(C,"mEP","m2O",1)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.a8A,A.ap)
x(C.brF,A.V)
x(C.bLi,A.X)
w(A.aF,[C.iNq,C.iNp])})()
A.at(b.typeUniverse,JSON.parse('{"brF":{"V":[],"e":[]},"bLi":{"X":["brF"]}}'))
var y={u:A.t("A<e>"),o:A.t("aS<iB>"),w:A.t("m"),D:A.t("J<bm>"),d:A.t("J<y>"),x:A.t("J<ag?>"),b:A.t("@")}};
(a=>{a["8DA2Wqa9ViFpYN9E/0Cae4Khw14="]=a.current})($__dart_deferred_initializers__);