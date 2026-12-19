((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
lHd(d,e){return new B.bzG(d,e,null)},
bzG:function bzG(d,e,f){this.c=d
this.d=e
this.a=f},
bPf:function bPf(){var _=this
_.e=_.d=!1
_.c=_.a=null},
j7j:function j7j(d){this.a=d},
j7k:function j7k(d){this.a=d},
j7l:function j7l(d,e){this.a=d
this.b=e}},D,E
A=c[0]
C=c[2]
B=a.updateHolder(c[291],B)
D=c[852]
E=c[851]
B.bzG.prototype={
R(){return new B.bPf()}}
B.bPf.prototype={
k(d){var x,w,v,u,t=this,s=null,r=$.aa?$.dg.p():s,q=A.u(t.e?A.d("shaamTokenConnectedSuccess",s,s,!0):A.d("shaamTokenRequiredTitle",s,s,!0),s,!1,!1,s,!1,s,!1,s,!1,!1,!0,!1,1,s,!1,!1,!1,18,s,s,!1,""),p=t.d9u()
if(t.e)x=A.d(t.a.d?"shaamTokenConnectedForDonationDescription":"shaamTokenConnectedSuccessDescription",s,s,!1)
else if(t.a.d)x=A.d("shaamTokenRequiredForDonationDescription",s,s,!1)
else{x=A.d("shaamTokenRequiredDescription",s,s,!1)
w=C.i.m($.cG().b.RG.bAE(t.a.c))
v=new A.jB("ILS","Israel Shekel","\u20aa")
$.bc()
u=new A.bn(v)
u.by(w,v)
u=u.m(0)
x=A.a1(x,"AMOUNT",u)
w=C.i.m(t.a.c.gX())
x=A.a1(x,"YEAR",w)}return new A.n(r,s,A.G(A.b([new A.n(s,16,s,s),q,new A.n(s,20,s,s),p,new A.n(s,20,s,s),new A.F(C.jn,A.u(x,C.A,!1,!1,s,!1,s,!1,s,!1,!1,!0,!1,1,s,!1,!1,!1,14,s,s,!0,""),s),new A.n(s,24,s,s),t.d8H(),new A.n(s,30,s,s)],y.e),C.e,s,C.d,C.H,s,C.f),s)},
d9u(){var x,w,v=null
if(this.d){x=this.c
x.toString
x=A.q(x).ax
w=x.CW
return new A.n(80,80,A.aV(A.ni(v,w==null?x.y:w,v,v,v),v,v),v)}if(this.e)return new A.dN("assets/animations/success_animation.json.zip",110,110,C.aI,v,v)
return A.iW("assets/icons/tax_authority.webp",v,v,v,!1,C.bU,v,v,!1,80,v,v,80)},
d8H(){var x,w,v=this,u=null
if(v.e)return new A.F(C.ds,A.eO(u,u,!1,0.7,!0,u,u,v.gdJd(),u,u,u,u,A.d("continueToCreateDocument",u,u,!0)),u)
x=v.c
x.toString
x=A.q(x).ax
w=x.CW
x=w==null?x.y:w
w=v.d?u:v.gdMV()
return new A.bh(A.W(A.b([A.aB(A.a6(u,u,0.3,u,u,new A.F(C.iy,A.aV(A.u(A.d(v.a.d?"exit":"skipShaamToken",u,u,!0),u,!1,!1,u,!1,u,!1,u,!1,!1,!0,!1,1,u,!1,!1,!1,16,u,u,!1,""),u,u),u),C.o,x,u,0,!1,u,u,u,u,u,!1,w,u,u,u,u,!1,!1,!1,u),1),new A.n(12,u,u,u),A.aB(v.d9h(),1)],y.e),C.e,u,C.d,C.j,0,u,u,C.f),!0,!0,u,C.d,u)},
d9h(){var x=null
return A.eO(x,x,!1,0.7,!0,x,x,new B.j7j(this),x,x,x,x,A.d("fixShaamToken",x,x,!0))},
dMW(){var x,w=this.c
w.toString
x=this.a.d?null:E.b8J
A.R(w,!1).H(x)},
ahO(){var x=0,w=A.k(y.f),v,u=this,t,s
var $async$ahO=A.f(function(d,e){if(d===1)return A.h(e,w)
for(;;)switch(x){case 0:s=u.c
s.toString
x=3
return A.c(A.bYc(s,!0),$async$ahO)
case 3:if(u.c==null){x=1
break}u.a0(new B.j7k(u))
t=$.b9()
x=4
return A.c(t.a_K(),$async$ahO)
case 4:if(u.c==null){x=1
break}u.a0(new B.j7l(u,t.e!=null&&!t.gb3z()))
case 1:return A.i(v,w)}})
return A.j($async$ahO,w)},
dJe(){var x=this.c
x.toString
A.R(x,!1).H(D.agz)}}
var z=a.updateTypes(["~()"])
B.j7j.prototype={
$0(){var x=this.a
if(x.d)return
x.ahO()},
$S:7}
B.j7k.prototype={
$0(){this.a.d=!0},
$S:0}
B.j7l.prototype={
$0(){var x=this.a
x.d=!1
x.e=this.b},
$S:0};(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.bPf.prototype,"gdMV","dMW",0)
x(w,"gdJd","dJe",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.bzG,A.V)
x(B.bPf,A.X)
w(A.aG,[B.j7j,B.j7k,B.j7l])})()
A.au(b.typeUniverse,JSON.parse('{"bzG":{"V":[],"e":[]},"bPf":{"X":["bzG"]}}'))
var y={e:A.t("z<e>"),f:A.t("~")}};
(a=>{a["RXtB9kAQvu8wle5lW5OI4PVSPbs="]=a.current})($__dart_deferred_initializers__);