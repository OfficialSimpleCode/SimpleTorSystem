((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,D,A={hRi:function hRi(){},hRj:function hRj(d){this.a=d},hRp:function hRp(){},hRq:function hRq(d){this.a=d},hRh:function hRh(d,e){this.bmO$=d
this.fqz$=e},hRk:function hRk(){},dBp:function dBp(){},dBq:function dBq(){},
l1E(d){var x
if(typeof d!="string"||d.length===0)return null
x=B.eM(d)
return x==null?null:x.kh()},
ato:function ato(d,e){this.a=d
this.b=e},
cZ3:function cZ3(d,e){this.a=d
this.b=e},
atp:function atp(d,e){this.a=d
this.b=e},
u7:function u7(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n
_.Q=o
_.as=p},
b3F:function b3F(d,e){this.a=d
this.b=e},
lLi(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=B.b([],y.Q),h=y.g.a(J.O(d,"sessions"))
h=J.b8(h==null?D.bW:h)
x=y.f
while(h.C()){w=h.gY(h)
if(x.b(w)){v=J.a2(w)
u=v.h(w,"session_id")
u=J.an(u==null?"":u)
t=J.H(v.h(w,"client"),"web")?C.a24:C.exM
s=C.dv9.h(0,v.h(w,"platform"))
if(s==null)s=C.bcC
r=v.h(w,"device_name")
r=J.an(r==null?"":r)
q=v.h(w,"os")
q=J.an(q==null?"":q)
p=C.dPS.h(0,v.h(w,"method"))
if(p==null)p=C.bcz
o=v.h(w,"city")
o=J.an(o==null?"":o)
n=v.h(w,"country")
n=J.an(n==null?"":n)
m=A.l1E(v.h(w,"created_at"))
l=A.l1E(v.h(w,"last_active_at"))
k=J.H(v.h(w,"is_current"),!0)
j=v.h(w,"approved_from_device")
j=J.an(j==null?"":j)
v=v.h(w,"app_version")
i.push(new A.u7(u,t,s,r,q,p,o,n,m,l,k,j,J.an(v==null?"":v)))}}return new A.hRl(i)},
hRl:function hRl(d){this.a=d},
hRm:function hRm(){},
hRn:function hRn(){},
hRo:function hRo(){},
cZ4:function cZ4(d,e){this.bmP$=d
this.fqA$=e},
dBr:function dBr(){},
dBs:function dBs(){},
esf:function esf(){var _=this
_.b=_.a=$
_.d=_.c=!1},
esh:function esh(){},
esi:function esi(d){this.a=d},
esk:function esk(d){this.a=d},
esg:function esg(){},
esj:function esj(){},
ca_:function ca_(d){this.a=d},
kyK(d){var x,w=d.c,v=w===C.bcA||w===C.bcB
if(d.b===C.a24||!v)return C.a4T
x=d.d.toLowerCase()
if(!D.k.n(x,"ipad")){w=B.b6("\\btab\\b|tablet|galaxy tab",!0,!1,!1,!1)
w=w.b.test(x)}else w=!0
if(w)return C.OW
return C.a4S},
m2c(d,e,f){var x=new B.aA(B.b([D.k.a2(d),D.k.a2(e)],y.s),new A.jBc(),y.U)
if(!x.gam(0).C())return f.$1("connectionsUnknownBrowser")
return x.bq(0," \xb7 ")},
kyL(d,e){var x
if(d.b===C.a24)return A.m2c(d.d,d.e,e)
x=D.k.a2(d.d)
if(x.length!==0)return x
x=D.k.a2(d.e)
if(x.length!==0)return x
return e.$1(A.kyK(d)===C.OW?"connectionsUnknownTablet":"connectionsUnknownPhone")},
l45(d,e){switch(d.a){case 0:return e.$1("connectionsMethodPhone")
case 1:return e.$1("connectionsMethodGoogle")
case 2:return e.$1("connectionsMethodApple")
case 3:return e.$1("connectionsMethodQr")
case 4:return e.$1("connectionsMethodEmail")
case 5:return e.$1("connectionsMethodOther")}},
l44(d,e,f){var x,w=e.bo(d).a,v=D.i.a1(w,6e7)
if(v<1)return f.$1("connectionsJustNow")
x=D.i.a1(w,36e8)
if(x<1){w=f.$1("connectionsMinutesAgo")
v=D.i.m(v)
return B.a1(w,"MINUTES",v)}w=D.i.a1(w,864e8)
if(w<1){w=f.$1("connectionsHoursAgo")
x=D.i.m(x)
return B.a1(w,"HOURS",x)}if(w===1)return f.$1("connectionsOneDayAgo")
v=f.$1("connectionsDaysAgo")
w=D.i.m(w)
return B.a1(v,"DAYS",w)},
aFv:function aFv(d,e){this.a=d
this.b=e},
jBc:function jBc(){}},C,E
J=c[1]
B=c[0]
D=c[2]
A=a.updateHolder(c[594],A)
C=c[1262]
E=c[883]
A.hRi.prototype={}
A.hRj.prototype={
awY(){var x=0,w=B.k(y.C),v,u=this,t,s
var $async$awY=B.f(function(d,e){if(d===1)return B.h(e,w)
for(;;)switch(x){case 0:t=A
s=B
x=3
return B.c(u.a.b2N(u.gbK4()),$async$awY)
case 3:v=t.lLi(s.bQ(e)).a
x=1
break
case 1:return B.i(v,w)}})
return B.j($async$awY,w)},
aZf(d){return this.fcL(d)},
fcL(d){var x=0,w=B.k(y.a),v,u=this,t,s,r
var $async$aZf=B.f(function(e,f){if(e===1)return B.h(f,w)
for(;;)switch(x){case 0:r=B
x=3
return B.c(u.a.bub(B.r(["session_id",d],y.N,y.z)),$async$aZf)
case 3:t=r.bQ(f)
s=J.a2(t)
v=new A.b3F(J.H(s.h(t,"revoked"),!0),J.H(s.h(t,"instant"),!0))
x=1
break
case 1:return B.i(v,w)}})
return B.j($async$aZf,w)},
aZe(){var x=0,w=B.k(y.S),v,u=this,t,s,r,q
var $async$aZe=B.f(function(d,e){if(d===1)return B.h(e,w)
for(;;)switch(x){case 0:s=B
r=J
q=B
x=3
return B.c(u.a.bua(B.r(["current_device_id",u.gbK4()],y.N,y.z)),$async$aZe)
case 3:t=s.dN(r.O(q.bQ(e),"revoked_count"))
t=t==null?null:D.m.S(t)
v=t==null?0:t
x=1
break
case 1:return B.i(v,w)}})
return B.j($async$aZe,w)}}
A.hRp.prototype={}
A.hRq.prototype={}
A.hRh.prototype={}
A.hRk.prototype={
gbK4(){var x=$.id().a
x=x==null?null:x.d
return x==null?"":x}}
A.dBp.prototype={}
A.dBq.prototype={}
A.ato.prototype={
O(){return"UserSessionMethod."+this.b}}
A.cZ3.prototype={
O(){return"UserSessionClient."+this.b}}
A.atp.prototype={
O(){return"UserSessionPlatform."+this.b}}
A.u7.prototype={
D(){var x,w=this,v=w.x
v=v==null?null:v.be().cY()
x=w.y
x=x==null?null:x.be().cY()
return B.r(["session_id",w.a,"client",w.b.b,"platform",w.c.b,"device_name",w.d,"os",w.e,"method",w.f.b,"city",w.r,"country",w.w,"created_at",v,"last_active_at",x,"is_current",w.z,"approved_from_device",w.Q,"app_version",w.as],y.N,y.z)}}
A.b3F.prototype={
D(){return B.r(["revoked",this.a,"instant",this.b],y.N,y.z)}}
A.hRl.prototype={
D(){var x=this.a,w=B.a9(x).j("a4<1,E<m,@>>")
x=B.N(new B.a4(x,new A.hRm(),w),w.j("at.E"))
return B.r(["sessions",x],y.N,y.z)}}
A.hRn.prototype={
b2N(d){return this.cKd(d)},
cKd(d){var x=0,w=B.k(y.q),v,u=this
var $async$b2N=B.f(function(e,f){if(e===1)return B.h(f,w)
for(;;)switch(x){case 0:v=u.bmP$.ki(0,"/user/sessions",B.r(["device_id",d],y.N,y.z))
x=1
break
case 1:return B.i(v,w)}})
return B.j($async$b2N,w)},
bub(d){return this.fcK(d)},
fcK(d){var x=0,w=B.k(y.q),v,u=this
var $async$bub=B.f(function(e,f){if(e===1)return B.h(f,w)
for(;;)switch(x){case 0:v=u.bmP$.fn(d,"/user/sessions/revoke")
x=1
break
case 1:return B.i(v,w)}})
return B.j($async$bub,w)},
bua(d){return this.fcH(d)},
fcH(d){var x=0,w=B.k(y.q),v,u=this
var $async$bua=B.f(function(e,f){if(e===1)return B.h(f,w)
for(;;)switch(x){case 0:v=u.bmP$.fn(d,"/user/sessions/revoke_all_others")
x=1
break
case 1:return B.i(v,w)}})
return B.j($async$bua,w)}}
A.hRo.prototype={}
A.cZ4.prototype={}
A.dBr.prototype={}
A.dBs.prototype={}
A.esf.prototype={
lq(d,e){var x,w
if(!this.d)return
this.c=!0
x=B.N(e,y.h)
D.c.aP(x,new A.esi(new A.esh()))
w=this.a
w===$&&B.a()
w.sl(0,x)},
N(d,e){var x,w
if(!this.d)return
x=this.a
x===$&&B.a()
w=J.h7(x.a,new A.esk(e))
w=B.N(w,w.$ti.j("U.E"))
x.sl(0,w)},
eNC(){var x,w
if(!this.d)return
x=this.a
x===$&&B.a()
w=J.h7(x.a,new A.esg())
w=B.N(w,w.$ti.j("U.E"))
x.sl(0,w)},
gf3l(){var x=this.a
x===$&&B.a()
return J.h7(x.a,new A.esj()).gI(0)}}
A.ca_.prototype={
k(d){var x=null,w=B.d("connectionsThisDevice",x,x,!1)
return B.kK(!1,B.q(d).ax.y,!0,x,x,13,C.eyN,w,1,!0,x,D.cx,8,x,!1,x,11.5,!0,0.15,!0)}}
A.aFv.prototype={
O(){return"ConnectionDeviceKind."+this.b}}
var z=a.updateTypes(["B(u7)","E<m,@>(u7)","Y(u7)","y(u7,u7)"])
A.hRm.prototype={
$1(d){return d.D()},
$S:z+1}
A.esh.prototype={
$1(d){var x=d.y
if(x==null)x=d.x
return x==null?B.a0(0,1,1,0,0,0,0,0):x},
$S:z+2}
A.esi.prototype={
$2(d,e){var x=d.z
if(x!==e.z)return x?-1:1
x=this.a
return J.ajU(x.$1(e),x.$1(d))},
$S:z+3}
A.esk.prototype={
$1(d){return d.a!==this.a},
$S:z+0}
A.esg.prototype={
$1(d){return d.z},
$S:z+0}
A.esj.prototype={
$1(d){return!d.z},
$S:z+0}
A.jBc.prototype={
$1(d){return d.length!==0},
$S:14};(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(B.ap,[A.hRi,A.hRk,A.hRp,A.dBp,A.u7,A.b3F,A.hRl,A.hRn,A.hRo,A.dBr,A.esf])
w(A.hRk,[A.hRj,A.hRq])
v(A.dBq,A.dBp)
v(A.hRh,A.dBq)
w(B.ho,[A.ato,A.cZ3,A.atp,A.aFv])
w(B.aH,[A.hRm,A.esh,A.esk,A.esg,A.esj,A.jBc])
v(A.dBs,A.dBr)
v(A.cZ4,A.dBs)
v(A.esi,B.bj)
v(A.ca_,B.o)
x(A.dBp,A.hRp)
x(A.dBq,A.hRi)
x(A.dBr,A.hRo)
x(A.dBs,A.hRn)})()
B.au(b.typeUniverse,JSON.parse('{"ca_":{"o":[],"e":[]}}'))
var y=(function rtii(){var x=B.t
return{s:x("z<m>"),Q:x("z<u7>"),C:x("Z<u7>"),f:x("E<@,@>"),q:x("a9b"),N:x("m"),h:x("u7"),a:x("b3F"),U:x("aA<m>"),z:x("@"),S:x("y"),g:x("Z<@>?")}})();(function constants(){var x=a.makeConstList
C.a4S=new A.aFv(0,"phone")
C.OW=new A.aFv(1,"tablet")
C.a4T=new A.aFv(2,"computer")
C.aox=new A.ca_(null)
C.diU=x([],y.Q)
C.e1x={ios:0,android:1,web:2,macos:3,windows:4,other:5}
C.bcA=new A.atp(0,"ios")
C.bcB=new A.atp(1,"android")
C.exS=new A.atp(2,"web")
C.exT=new A.atp(3,"macos")
C.exU=new A.atp(4,"windows")
C.bcC=new A.atp(5,"other")
C.dv9=new B.ah(C.e1x,[C.bcA,C.bcB,C.exS,C.exT,C.exU,C.bcC],B.t("ah<m,atp>"))
C.e1v={phone:0,google:1,apple:2,qr:3,email:4,other:5}
C.exN=new A.ato(0,"phone")
C.exO=new A.ato(1,"google")
C.exP=new A.ato(2,"apple")
C.exQ=new A.ato(3,"qr")
C.exR=new A.ato(4,"email")
C.bcz=new A.ato(5,"other")
C.dPS=new B.ah(C.e1v,[C.exN,C.exO,C.exP,C.exQ,C.exR,C.bcz],B.t("ah<m,ato>"))
C.cmL=new B.af(983571,"MaterialIcons",null,!1)
C.cm5=new B.af(63553,"MaterialIcons",null,!1)
C.aZ1=new B.A([C.a4S,E.azo,C.OW,C.cmL,C.a4T,C.cm5],B.t("A<aFv,af>"))
C.exM=new A.cZ3(0,"app")
C.a24=new A.cZ3(1,"web")
C.eyN=new B.aL("connectionThisDeviceMark",B.t("aL<m>"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"n_x","kmb",()=>new A.hRh(new A.hRj(new A.cZ4(B.eo(),B.eo())),new A.hRq(new A.cZ4(B.eo(),B.eo()))))
x($,"mRA","aoQ",()=>new A.esf())})()};
(a=>{a["0i/ny7WNfcA+1y3rz/6iw5Sh0oA="]=a.current})($__dart_deferred_initializers__);