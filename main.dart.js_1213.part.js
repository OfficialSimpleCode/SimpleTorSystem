((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
lKM(d,e){return new B.bAf(d,e,null)},
bAf:function bAf(d,e,f){this.c=d
this.d=e
this.a=f},
bQ1:function bQ1(){var _=this
_.e=_.d=!1
_.c=_.a=null},
ja0:function ja0(d){this.a=d},
ja1:function ja1(d){this.a=d},
ja2:function ja2(d,e){this.a=d
this.b=e}},D,E
A=c[0]
C=c[2]
B=a.updateHolder(c[291],B)
D=c[853]
E=c[852]
B.bAf.prototype={
P(){return new B.bQ1()}}
B.bQ1.prototype={
k(d){var x,w,v,u,t=this,s=null,r=$.a8?$.di.p():s,q=A.u(t.e?A.d("shaamTokenConnectedSuccess",s,s,!0):A.d("shaamTokenRequiredTitle",s,s,!0),s,!1,!1,s,!1,s,!1,s,!1,!1,!0,!1,1,s,!1,!1,!1,18,s,s,!1,""),p=t.dbg()
if(t.e)x=A.d(t.a.d?"shaamTokenConnectedForDonationDescription":"shaamTokenConnectedSuccessDescription",s,s,!1)
else if(t.a.d)x=A.d("shaamTokenRequiredForDonationDescription",s,s,!1)
else{x=A.d("shaamTokenRequiredDescription",s,s,!1)
w=C.i.m($.cI().b.RG.bBI(t.a.c))
v=new A.jE("ILS","Israel Shekel","\u20aa")
$.bd()
u=new A.bn(v)
u.bx(w,v)
u=u.m(0)
x=A.a1(x,"AMOUNT",u)
w=C.i.m(t.a.c.gW())
x=A.a1(x,"YEAR",w)}return new A.n(r,s,A.G(A.b([new A.n(s,16,s,s),q,new A.n(s,20,s,s),p,new A.n(s,20,s,s),new A.F(C.js,A.u(x,C.A,!1,!1,s,!1,s,!1,s,!1,!1,!0,!1,1,s,!1,!1,!1,14,s,s,!0,""),s),new A.n(s,24,s,s),t.dat(),new A.n(s,30,s,s)],y.e),C.e,s,C.d,C.G,s,C.f),s)},
dbg(){var x,w,v=null
if(this.d){x=this.c
x.toString
x=A.q(x).ax
w=x.CW
return new A.n(80,80,A.aT(A.nk(v,w==null?x.y:w,v,v,v),v,v),v)}if(this.e)return new A.dO("assets/animations/success_animation.json.zip",110,110,C.aJ,v,v)
return A.j0("assets/icons/tax_authority.webp",v,v,v,!1,C.bV,v,v,!1,80,v,v,80)},
dat(){var x,w,v=this,u=null
if(v.e)return new A.F(C.dq,A.eJ(u,u,!1,0.7,!0,u,!0,u,v.gdLf(),u,u,u,u,A.d("continueToCreateDocument",u,u,!0)),u)
x=v.c
x.toString
x=A.q(x).ax
w=x.CW
x=w==null?x.y:w
w=v.d?u:v.gdOY()
return new A.bh(A.X(A.b([A.aA(A.a6(u,u,0.3,u,u,new A.F(C.iC,A.aT(A.u(A.d(v.a.d?"exit":"skipShaamToken",u,u,!0),u,!1,!1,u,!1,u,!1,u,!1,!1,!0,!1,1,u,!1,!1,!1,16,u,u,!1,""),u,u),u),C.o,x,u,0,!1,u,u,u,u,u,!1,w,u,u,u,u,!1,!1,!1,u),1),new A.n(12,u,u,u),A.aA(v.db3(),1)],y.e),C.e,u,C.d,C.j,0,u,u,C.f),!0,!0,u,C.d,u)},
db3(){var x=null
return A.eJ(x,x,!1,0.7,!0,x,!0,x,new B.ja0(this),x,x,x,x,A.d("fixShaamToken",x,x,!0))},
dOZ(){var x,w=this.c
w.toString
x=this.a.d?null:E.b9t
A.R(w,!1).H(x)},
aii(){var x=0,w=A.k(y.f),v,u=this,t,s
var $async$aii=A.f(function(d,e){if(d===1)return A.h(e,w)
for(;;)switch(x){case 0:s=u.c
s.toString
x=3
return A.c(A.bZ4(s,!0),$async$aii)
case 3:if(u.c==null){x=1
break}u.a_(new B.ja1(u))
t=$.bc()
x=4
return A.c(t.a07(),$async$aii)
case 4:if(u.c==null){x=1
break}u.a_(new B.ja2(u,t.e!=null&&!t.gb4f()))
case 1:return A.i(v,w)}})
return A.j($async$aii,w)},
dLg(){var x=this.c
x.toString
A.R(x,!1).H(D.ah3)}}
var z=a.updateTypes(["~()"])
B.ja0.prototype={
$0(){var x=this.a
if(x.d)return
x.aii()},
$S:7}
B.ja1.prototype={
$0(){this.a.d=!0},
$S:0}
B.ja2.prototype={
$0(){var x=this.a
x.d=!1
x.e=this.b},
$S:0};(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.bQ1.prototype,"gdOY","dOZ",0)
x(w,"gdLf","dLg",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.bAf,A.U)
x(B.bQ1,A.W)
w(A.aH,[B.ja0,B.ja1,B.ja2])})()
A.av(b.typeUniverse,JSON.parse('{"bAf":{"U":[],"e":[]},"bQ1":{"W":["bAf"]}}'))
var y={e:A.t("z<e>"),f:A.t("~")}};
(a=>{a["q9bspJTXvk9twRPKTtn/u5PSSH8="]=a.current})($__dart_deferred_initializers__);