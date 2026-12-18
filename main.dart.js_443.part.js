((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={far:function far(){this.a=$},fas:function fas(){},
lw9(d,e){return new B.bnu(d,e,null)},
bnu:function bnu(d,e,f){this.c=d
this.d=e
this.a=f},
dhN:function dhN(){this.c=this.a=null},
iIE:function iIE(d){this.a=d},
iID:function iID(d,e){this.a=d
this.b=e},
cqE:function cqE(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
f9O:function f9O(){},
cqH:function cqH(d,e){this.c=d
this.a=e},
k8X(d,e){return B.mHU(d,e)},
mHU(d,e){var x=0,w=A.k(y.v),v,u=2,t=[],s,r,q,p,o,n
var $async$k8X=A.f(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.c($.bU().xk$.NX($.x().a.rx,e.d),$async$k8X)
case 7:s=g
if(d.e==null){x=1
break}q=$.dRa()
p=q.a
p===$&&A.a()
p.sl(0,q.bU0(s))
q=$.afV().b
q===$&&A.a()
q.sl(0,s)
u=2
x=6
break
case 4:u=3
n=t.pop()
r=A.av(n)
$.aC().aS(0,"health statement sent links refresh failed: "+A.T(r))
if(d.e==null){x=1
break}new A.S(A.d("thereIsProblem",null,null,!0),C.r,C.t,C.u,d,!1,null).v()
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t.at(-1),w)}})
return A.j($async$k8X,w)}}
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[449],B)
B.far.prototype={
bU0(d){var x=A.N(d,y.h)
C.c.aP(x,new B.fas())
return x}}
B.bnu.prototype={
R(){return new B.dhN()}}
B.dhN.prototype={
a6(){this.a9()
var x=$.dRa()
x.a=new A.I(x.bU0(this.a.d),$.a_(),y.t)},
u(){var x=$.dRa().a
x===$&&A.a()
x.T$=$.a_()
x.P$=0
this.ae()},
k(d){var x=null,w=A.cD(x,x,x,x,x,!1,x,!0,A.u(A.d("healthStatementSentLinks",x,x,!1),x,!1,!1,x,!1,x,!1,x,!1,!1,!1,!1,1,x,!1,!1,!1,16,x,x,!1,""),!0),v=$.dRa().a
v===$&&A.a()
return A.bX(w,x,new A.w(v,new B.iIE(this),x,x,y.A),x,!1,x,23,!1,!1,x,!0,!1,x,!0)}}
B.cqE.prototype={
k(d){var x,w=this,v=null,u="dd-MM-yyyy",t=w.c,s=t.f.kh(),r=w.ge1D(),q=w.gdBo(),p=A.L(u,v).E(s),o=A.L("HH:mm",v).E(s),n=A.b([A.d(w.ge1E(),v,v,!0)],y.x),m=t.w,l=t.r
t=t.e
if(t===C.a8k&&m!=null){t=A.d("healthStatementLinkFilledAt",v,v,!1)
x=m.kh()
x=A.L(u,v).E(x)
n.push(A.a1(t,"DATE",x))}else if(t===C.QV&&l!=null){t=A.d("healthStatementLinkExpiresAt",v,v,!1)
x=l.kh()
x=A.L(u,v).E(x)
n.push(A.a1(t,"DATE",x))}t=C.c.bq(n," \xb7 ")
x=A.d(w.ge57(),v,v,!1)
return new A.by(A.ab(!1,v,!0,!0,!0,!1,C.C,v,!0,!1,r,q,!0,v,!0,!0,v,v,v,p+" "+o,!1,!1,!1,!0,!1,v,v,v,new B.f9O(),!1,!1,v,!0,!1,v,v,!0,v,v,v,v,t,!0,!1,v,v,v,v,!1,A.kK(!1,w.ge56(),!0,v,v,13,v,x,1,!0,v,C.cx,8,v,!1,v,11.5,!0,0.15,!0),0.3,v),v,!1,v)},
ge57(){switch(this.c.e.a){case 0:var x="healthStatementLinkStatusPending"
break
case 1:x="healthStatementLinkStatusFilled"
break
case 2:x="healthStatementLinkStatusExpired"
break
case 3:x="healthStatementLinkStatusReplaced"
break
default:x=null}return x},
ge56(){switch(this.c.e.a){case 0:var x=C.bM
break
case 1:x=C.aX
break
case 2:x=C.a1
break
case 3:x=C.bt
break
default:x=null}return x},
gc0A(){var x=this.c,w=x.d
if(w.length!==0)x=w
else if(C.AP.n(0,x.c))x="push"
else x=C.AO.n(0,x.c)?"whatsapp":"message"
return x},
ge1D(){var x,w=this.gc0A()
A:{if("push"===w){x=$.dRR().h(0,C.d2)
x.toString
break A}if("whatsapp"===w){x=$.dRR().h(0,C.jE)
x.toString
break A}x=$.dRR().h(0,C.iH)
x.toString
break A}return x},
ge1E(){var x,w=this.gc0A()
A:{if("push"===w){x="Push"
break A}if("whatsapp"===w){x="WhatsApp"
break A}x="SMS"
break A}return x},
gdBo(){var x,w=this.c.e
A:{if(C.a8k===w){x=22
break A}if(C.axs===w){x=3
break A}x=10
break A}return x}}
B.cqH.prototype={
k(d){var x,w,v,u,t,s,r=null,q=A.b([],y.u)
for(x=A.tO(this.c,0,y.h),w=J.b8(x.a),v=x.b,x=new A.le(w,v,A.K(x).j("le<1>"));x.C();){u=x.c
u=u>=0?new A.b_(v+u,w.gY(w)):A.ai(A.fA())
t=u.a===0
s=t?r:C.ds
q.push(new A.dq(r,C.G,"",new B.cqE(u.b,!0,!0,r),!1,r,r,!1,r,t,!0,C.q,r,r,r,r,r,r,r,s,r,r,r,0,!0,r,!1,r,C.d,r))}return A.G(q,C.e,r,C.d,C.j,r,C.f)}}
var z=a.updateTypes([])
B.fas.prototype={
$2(d,e){return e.f.ai(0,d.f)},
$S:1329}
B.iIE.prototype={
$3(d,e,f){var x=null
return A.cT(!0,A.b([new B.cqH(e,x),new A.n(x,40,x,x)],y.u),!0,C.aB,new B.iID(this.a,d),x,!1,x,!1)},
$S:3859}
B.iID.prototype={
$0(){return B.k8X(this.b,this.a.a.c)},
$S:2}
B.f9O.prototype={
$0(){},
$S:7};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.far,A.ap)
x(B.fas,A.bj)
x(B.bnu,A.V)
x(B.dhN,A.X)
x(B.iIE,A.aH)
w(A.aG,[B.iID,B.f9O])
w(A.o,[B.cqE,B.cqH])})()
A.au(b.typeUniverse,JSON.parse('{"bnu":{"V":[],"e":[]},"dhN":{"X":["bnu"]},"cqE":{"o":[],"e":[]},"cqH":{"o":[],"e":[]}}'))
var y={h:A.t("r3"),x:A.t("z<m>"),u:A.t("z<e>"),A:A.t("w<Z<r3>>"),t:A.t("I<Z<r3>>"),v:A.t("~")};(function lazyInitializers(){var x=a.lazyFinal
x($,"mUq","dRa",()=>new B.far())})()};
(a=>{a["j0kjtK+X73ZuT0XvyH7+eiYyRrk="]=a.current})($__dart_deferred_initializers__);