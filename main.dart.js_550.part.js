((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={fcu:function fcu(){this.a=$},fcv:function fcv(){},
lzL(d,e){return new B.bnZ(d,e,null)},
bnZ:function bnZ(d,e,f){this.c=d
this.d=e
this.a=f},
dj8:function dj8(){this.c=this.a=null},
iLc:function iLc(d){this.a=d},
iLb:function iLb(d,e){this.a=d
this.b=e},
crL:function crL(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
fbR:function fbR(){},
crO:function crO(d,e){this.c=d
this.a=e},
kc8(d,e){return B.mLx(d,e)},
mLx(d,e){var x=0,w=A.k(y.v),v,u=2,t=[],s,r,q,p,o,n
var $async$kc8=A.f(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.c($.bT().xt$.Oc($.x().a.rx,e.d),$async$kc8)
case 7:s=g
if(d.e==null){x=1
break}q=$.dSU()
p=q.a
p===$&&A.a()
p.sl(0,q.bV4(s))
q=$.ag3().b
q===$&&A.a()
q.sl(0,s)
u=2
x=6
break
case 4:u=3
n=t.pop()
r=A.ax(n)
$.aD().aR(0,"health statement sent links refresh failed: "+A.T(r))
if(d.e==null){x=1
break}new A.S(A.d("thereIsProblem",null,null,!0),C.r,C.t,C.u,d,!1,null).v()
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t.at(-1),w)}})
return A.j($async$kc8,w)}}
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[449],B)
B.fcu.prototype={
bV4(d){var x=A.N(d,y.h)
C.c.aP(x,new B.fcv())
return x}}
B.bnZ.prototype={
P(){return new B.dj8()}}
B.dj8.prototype={
a5(){this.a8()
var x=$.dSU()
x.a=new A.I(x.bV4(this.a.d),$.a_(),y.t)},
u(){var x=$.dSU().a
x===$&&A.a()
x.T$=$.a_()
x.R$=0
this.ae()},
k(d){var x=null,w=A.cD(x,x,x,x,x,!1,x,!0,A.u(A.d("healthStatementSentLinks",x,x,!1),x,!1,!1,x,!1,x,!1,x,!1,!1,!1,!1,1,x,!1,!1,!1,16,x,x,!1,""),!0),v=$.dSU().a
v===$&&A.a()
return A.bX(w,x,new A.w(v,new B.iLc(this),x,x,y.A),x,!1,x,23,!1,!1,x,!0,!1,x,!0)}}
B.crL.prototype={
k(d){var x,w=this,v=null,u="dd-MM-yyyy",t=w.c,s=t.f.ko(),r=w.ge3G(),q=w.gdDj(),p=A.L(u,v).E(s),o=A.L("HH:mm",v).E(s),n=A.b([A.d(w.ge3H(),v,v,!0)],y.x),m=t.w,l=t.r
t=t.e
if(t===C.a8J&&m!=null){t=A.d("healthStatementLinkFilledAt",v,v,!1)
x=m.ko()
x=A.L(u,v).E(x)
n.push(A.a1(t,"DATE",x))}else if(t===C.R9&&l!=null){t=A.d("healthStatementLinkExpiresAt",v,v,!1)
x=l.ko()
x=A.L(u,v).E(x)
n.push(A.a1(t,"DATE",x))}t=C.c.bq(n," \xb7 ")
x=A.d(w.ge7d(),v,v,!1)
return new A.by(A.ab(!1,v,!0,!0,!0,!1,C.C,v,!0,!1,r,q,!0,v,!0,!0,v,v,v,p+" "+o,!1,!1,!1,!0,!1,v,v,v,new B.fbR(),!1,!1,v,!0,!1,v,v,!0,v,v,v,v,v,t,!0,!1,v,v,v,v,!1,A.kQ(!1,w.ge7c(),!0,v,v,13,v,x,1,!0,v,C.cA,8,v,!1,v,11.5,!0,0.15,!0),0.3,v),v,!1,v)},
ge7d(){switch(this.c.e.a){case 0:var x="healthStatementLinkStatusPending"
break
case 1:x="healthStatementLinkStatusFilled"
break
case 2:x="healthStatementLinkStatusExpired"
break
case 3:x="healthStatementLinkStatusReplaced"
break
default:x=null}return x},
ge7c(){switch(this.c.e.a){case 0:var x=C.bM
break
case 1:x=C.aY
break
case 2:x=C.a1
break
case 3:x=C.bu
break
default:x=null}return x},
gc1N(){var x=this.c,w=x.d
if(w.length!==0)x=w
else if(C.AY.n(0,x.c))x="push"
else x=C.AX.n(0,x.c)?"whatsapp":"message"
return x},
ge3G(){var x,w=this.gc1N()
A:{if("push"===w){x=$.dTy().h(0,C.d5)
x.toString
break A}if("whatsapp"===w){x=$.dTy().h(0,C.jK)
x.toString
break A}x=$.dTy().h(0,C.iL)
x.toString
break A}return x},
ge3H(){var x,w=this.gc1N()
A:{if("push"===w){x="Push"
break A}if("whatsapp"===w){x="WhatsApp"
break A}x="SMS"
break A}return x},
gdDj(){var x,w=this.c.e
A:{if(C.a8J===w){x=22
break A}if(C.ay1===w){x=3
break A}x=10
break A}return x}}
B.crO.prototype={
k(d){var x,w,v,u,t,s,r=null,q=A.b([],y.u)
for(x=A.tf(this.c,0,y.h),w=J.b7(x.a),v=x.b,x=new A.kT(w,v,A.K(x).j("kT<1>"));x.B();){u=x.c
u=u>=0?new A.aZ(v+u,w.gX(w)):A.aj(A.fz())
t=u.a===0
s=t?r:C.dq
q.push(new A.dr(r,C.H,"",new B.crL(u.b,!0,!0,r),!1,r,r,!1,r,t,!0,C.q,r,r,r,r,r,r,r,s,r,r,r,0,!0,r,!1,r,C.d,r))}return A.G(q,C.e,r,C.d,C.j,r,C.f)}}
var z=a.updateTypes([])
B.fcv.prototype={
$2(d,e){return e.f.ai(0,d.f)},
$S:1334}
B.iLc.prototype={
$3(d,e,f){var x=null
return A.cU(!0,A.b([new B.crO(e,x),new A.n(x,40,x,x)],y.u),!0,C.aB,new B.iLb(this.a,d),x,!1,x,!1)},
$S:3875}
B.iLb.prototype={
$0(){return B.kc8(this.b,this.a.a.c)},
$S:2}
B.fbR.prototype={
$0(){},
$S:7};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.fcu,A.ao)
x(B.fcv,A.bi)
x(B.bnZ,A.U)
x(B.dj8,A.W)
x(B.iLc,A.aI)
w(A.aH,[B.iLb,B.fbR])
w(A.o,[B.crL,B.crO])})()
A.av(b.typeUniverse,JSON.parse('{"bnZ":{"U":[],"e":[]},"dj8":{"W":["bnZ"]},"crL":{"o":[],"e":[]},"crO":{"o":[],"e":[]}}'))
var y={h:A.t("ra"),x:A.t("z<m>"),u:A.t("z<e>"),A:A.t("w<Z<ra>>"),t:A.t("I<Z<ra>>"),v:A.t("~")};(function lazyInitializers(){var x=a.lazyFinal
x($,"mY8","dSU",()=>new B.fcu())})()};
(a=>{a["GTzTsHAhNB76+Sbq+3Y1ABHarJ4="]=a.current})($__dart_deferred_initializers__);