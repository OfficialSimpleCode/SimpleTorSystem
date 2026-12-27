((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,G,H,B={
dRr(d,e){return B.mMc(d,e)},
mMc(d,e){var x=0,w=A.k(y.e),v,u,t,s,r,q,p,o
var $async$dRr=A.f(function(f,g){if(f===1)return A.h(g,w)
for(;;)switch(x){case 0:r={}
q=new B.kdH()
p=E.kBZ(e,q)
r.a=!1
u=q.$1("connectionsSignOutTitle")
t=q.$1("connectionsSignOutConfirm")
t=A.u(A.a1(t,"DEVICE",p),C.A,!1,!1,null,!1,null,!1,null,!1,!1,!1,!1,1,null,!1,!1,!1,14,null,null,!1,"")
s=q.$1("connectionsSignOut")
x=3
return A.c(A.hb(A.d("cancel",null,null,!0),t,d,s,new B.kdE(),new B.kdF(r),!0,u),$async$dRr)
case 3:if(!r.a||d.e==null){v=!1
x=1
break}r.b=!0
o=J
x=4
return A.c(A.aN("assets/animations/success_animation.json.zip",d,!1,C.N,$.kpr().bnP$.aZX(e.a).Y(new B.kdG(r,e),y.e),"",null,null,!0,null,!1,!0,null,!1,C.P,!1).ah(),$async$dRr)
case 4:if(!o.H(g,!0)){v=!1
x=1
break}if(!r.b&&d.e!=null)new A.S(q.$1("connectionsSignOutOnNextOpen"),C.r,C.t,C.ay,d,!1,null).v()
v=!0
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$dRr,w)},
kdH:function kdH(){},
kdE:function kdE(){},
kdF:function kdF(d){this.a=d},
kdG:function kdG(d,e){this.a=d
this.b=e},
lt2(d,e){return new B.caT(e,d,null)},
caT:function caT(d,e,f){this.c=d
this.d=e
this.a=f},
caQ:function caQ(d,e){this.c=d
this.a=e},
etY:function etY(){},
etX:function etX(d){this.a=d},
caS:function caS(d){this.a=d},
eu_:function eu_(d){this.a=d},
eu0:function eu0(d){this.a=d},
caR:function caR(d,e){this.c=d
this.a=e},
etZ:function etZ(){},
caU:function caU(d,e,f){this.c=d
this.d=e
this.a=f},
eu1:function eu1(d,e){this.a=d
this.b=e},
m5S(d,e){var x=new A.aB(A.b([C.k.a1(d.r),C.k.a1(d.w)],y.x),new B.jEj(),y.l)
return!x.gam(0).B()?e.$1("connectionsUnknown"):x.bq(0,", ")},
m5P(d,e,f){var x,w,v
if(d==null)return f.$1("connectionsUnknown")
x=e==="he"||e==="ar"
w=A.L("d MMM yyyy",e).E(d)
v=x?"\u200f \xb7 \u200f":" \xb7 "
return w+v+A.L("HH:mm",e).E(d)},
m5R(d,e,f){var x
if(d.z)return f.$1("connectionsActiveNow")
x=d.y
if(x==null)return f.$1("connectionsUnknown")
return E.l7q(x,e,f)},
jEj:function jEj(){}},D,E,F,I
J=c[1]
A=c[0]
C=c[2]
G=c[1001]
H=c[847]
B=a.updateHolder(c[440],B)
D=c[1264]
E=c[594]
F=c[1262]
I=c[897]
B.caT.prototype={
k(d){var x=null,w=$.a8?$.di.p():x,v=this.c,u=A.b([D.bWZ,new B.caR(v,x),new B.caQ(v,x)],y.u)
if(!v.z)u.push(new B.caU(v,this.d,x))
u.push(C.cl)
return new A.n(w,x,A.G(u,C.e,x,C.d,C.G,x,C.f),x)}}
B.caQ.prototype={
k(d){var x,w,v,u=this,t=null,s=new B.etY(),r=$.cM().c,q=A.q(d).ax,p=q.CW
q=p==null?q.y:p
p=u.c
x=p.b===F.a2j
w=x?D.cnk:D.cmH
v=s.$1("connectionsDetailPlatform")
w=A.b([u.Re(52,w,v,s.$1(x?"connectionsPlatformWeb":"connectionsPlatformApp"))],y.j)
if(!x&&C.k.a1(p.e).length!==0)w.push(u.Re(4,D.cnW,s.$1("connectionsDetailSystem"),C.k.a1(p.e)))
w.push(u.Re(2,D.col,s.$1("connectionsDetailMethod"),E.l7r(p.f,s)))
w.push(u.Re(9,D.cnK,s.$1("connectionsDetailLocation"),B.m5S(p,s)))
w.push(u.Re(14,H.azU,s.$1("connectionsDetailLoggedIn"),B.m5P(p.x,r,s)))
x=s.$1("connectionsDetailLastActive")
A.em()
w.push(u.Re(0,C.wv,x,B.m5R(p,A.dE(),s)))
x=C.k.a1(p.as)
if(x.length!==0)w.push(u.Re(12,G.RP,s.$1("connectionsDetailAppVersion"),x))
p=C.k.a1(p.Q)
if(p.length!==0)w.push(u.Re(5,I.a9P,s.$1("connectionsDetailApprovedFrom"),p))
return A.a3(!0,C.q,t,t,w,t,t,q,0,"",!1,t,t,t,C.d,!1,t,t,!0,!0,t,t,t,t,!1,t,t,t,t,t)},
Re(d,e,f,g){var x=null
return A.ab(!1,x,!1,!1,!1,!1,C.C,x,!1,!0,e,d,!0,x,!1,!1,x,x,x,f,!1,!1,!1,!0,!1,x,x,x,x,!0,!1,x,!0,!1,x,x,!0,x,x,x,x,x,x,!0,!0,x,C.b_,x,x,!1,A.be(x,x,x,C.E,x,!1,new B.etX(g),x,x,!0),0.3,x)}}
B.caS.prototype={
k(d){var x=null
return new A.F(C.dQ,A.dC(!1,A.d("close",x,x,!1),C.e,x,new A.F(C.cK,A.u(A.d("connectionsDetailsTitle",x,x,!1),C.A,!1,!1,x,!1,x,!1,1,!1,!1,!0,!1,1,C.E,!1,!1,!1,16,x,x,!1,""),x),new B.eu_(d),new B.eu0(d),!0,!0,!0,!1,x,x),x)}}
B.caR.prototype={
k(d){var x=null,w=A.q(d).ax,v=this.c,u=y.u,t=A.b([A.as(x,A.c_(F.aZH.h(0,E.kBY(v)),x,x,w.z,x,x,x,x,x,x,x,36,x,x),C.o,x,x,new A.ba(w.y,x,x,x,x,x,x,C.aG),x,72,x,x,x,x,x,72),C.h6,A.u(E.kBZ(v,new B.etZ()),C.A,!1,!1,x,!1,x,!1,2,!1,!1,!0,!1,1,x,!1,!1,!1,20,x,C.nO,!1,"")],u)
if(v.z)C.c.J(t,A.b([C.dB,F.ap3],u))
return new A.F(D.c7Y,A.G(t,C.e,x,C.d,C.G,x,C.f),x)}}
B.caU.prototype={
k(d){var x=null,w=A.q(d).ax,v=w.CW
w=v==null?w.y:v
return A.a3(!0,C.q,x,x,A.b([A.ab(!1,x,!0,!0,!0,!0,C.C,x,!0,!1,x,0,!0,x,!1,!1,x,x,x,"connectionsSignOut",!1,!1,!1,!0,!1,x,x,x,new B.eu1(this,d),!1,!1,x,!1,!1,x,x,!0,x,x,x,x,x,x,!0,!0,x,x,C.a1,x,!0,x,0.3,x)],y.j),x,x,w,0,"",!1,x,x,x,C.d,!1,D.eAx,x,!0,!0,x,x,x,x,!1,x,x,x,x,x)},
ajS(d){return this.e5q(d)},
e5q(d){var x=0,w=A.k(y.v),v,u=this,t
var $async$ajS=A.f(function(e,f){if(e===1)return A.h(f,w)
for(;;)switch(x){case 0:x=3
return A.c(B.dRr(d,u.c),$async$ajS)
case 3:if(!f||d.e==null){x=1
break}A.R(d,!1).H(null)
t=u.d.$0()
x=4
return A.c(y.w.b(t)?t:A.eX(t,y.v),$async$ajS)
case 4:case 1:return A.i(v,w)}})
return A.j($async$ajS,w)}}
var z=a.updateTypes(["B(b4_)"])
B.kdH.prototype={
$1(d){return A.d(d,null,null,!1)},
$S:22}
B.kdE.prototype={
$1(d){A.R(d,!1).H(null)
return null},
$S:4}
B.kdF.prototype={
$1(d){this.a.a=!0
A.R(d,!1).H(null)},
$S:4}
B.kdG.prototype={
$1(d){var x
this.a.b=d.b
x=d.a
if(x)$.ap7().N(0,this.b.a)
return x},
$S:z+0}
B.etY.prototype={
$1(d){return A.d(d,null,null,!1)},
$S:22}
B.etX.prototype={
$0(){return this.a},
$S:3}
B.eu_.prototype={
$0(){A.R(this.a,!1).H(null)
return null},
$S:0}
B.eu0.prototype={
$0(){A.R(this.a,!1).H(null)
return null},
$S:0}
B.etZ.prototype={
$1(d){return A.d(d,null,null,!1)},
$S:22}
B.eu1.prototype={
$0(){var x=0,w=A.k(y.v),v,u=this
var $async$$0=A.f(function(d,e){if(d===1)return A.h(e,w)
for(;;)switch(x){case 0:x=3
return A.c(u.a.ajS(u.b),$async$$0)
case 3:v=e
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$$0,w)},
$S:2}
B.jEj.prototype={
$1(d){return d.length!==0},
$S:14};(function inheritance(){var x=a.inheritMany
x(A.aI,[B.kdH,B.kdE,B.kdF,B.kdG,B.etY,B.etZ,B.jEj])
x(A.o,[B.caT,B.caQ,B.caS,B.caR,B.caU])
x(A.aH,[B.etX,B.eu_,B.eu0,B.eu1])})()
A.av(b.typeUniverse,JSON.parse('{"caT":{"o":[],"e":[]},"caQ":{"o":[],"e":[]},"caS":{"o":[],"e":[]},"caR":{"o":[],"e":[]},"caU":{"o":[],"e":[]}}'))
var y={w:A.t("ad<~>"),j:A.t("z<cB>"),x:A.t("z<m>"),u:A.t("z<e>"),l:A.t("aB<m>"),e:A.t("B"),v:A.t("~")};(function constants(){D.bWZ=new B.caS(null)
D.c7Y=new A.D(24,4,24,6)
D.cmH=new A.af(62829,"MaterialIcons",null,!1)
D.cnk=new A.af(63551,"MaterialIcons",null,!1)
D.cnK=new A.af(983198,"MaterialIcons",null,!1)
D.cnW=new A.af(983397,"MaterialIcons",null,!1)
D.col=new A.af(983875,"MaterialIcons",null,!1)
D.eAx=new A.aG("connectionDetailsSignOut",A.t("aG<m>"))})()};
(a=>{a["gkLQl8uA/07pg0SG2QSXdDIY8GU="]=a.current})($__dart_deferred_initializers__);