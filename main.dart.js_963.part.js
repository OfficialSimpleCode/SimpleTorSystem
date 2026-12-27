((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,D,A={hTx:function hTx(){},hTy:function hTy(d){this.a=d},hTE:function hTE(){},hTF:function hTF(d){this.a=d},hTw:function hTw(d,e){this.bnP$=d
this.ft4$=e},hTz:function hTz(){},dD0:function dD0(){},dD1:function dD1(){},
l5_(d){var x
if(typeof d!="string"||d.length===0)return null
x=B.eO(d)
return x==null?null:x.ko()},
atD:function atD(d,e){this.a=d
this.b=e},
d_e:function d_e(d,e){this.a=d
this.b=e},
atE:function atE(d,e){this.a=d
this.b=e},
uf:function uf(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
b4_:function b4_(d,e){this.a=d
this.b=e},
lOT(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=B.b([],y.Q),h=y.g.a(J.O(d,"sessions"))
h=J.b7(h==null?D.bX:h)
x=y.f
while(h.B()){w=h.gX(h)
if(x.b(w)){v=J.a2(w)
u=v.h(w,"session_id")
u=J.an(u==null?"":u)
t=J.H(v.h(w,"client"),"web")?C.a2j:C.ezw
s=C.dww.h(0,v.h(w,"platform"))
if(s==null)s=C.bdo
r=v.h(w,"device_name")
r=J.an(r==null?"":r)
q=v.h(w,"os")
q=J.an(q==null?"":q)
p=C.dRg.h(0,v.h(w,"method"))
if(p==null)p=C.bdl
o=v.h(w,"city")
o=J.an(o==null?"":o)
n=v.h(w,"country")
n=J.an(n==null?"":n)
m=A.l5_(v.h(w,"created_at"))
l=A.l5_(v.h(w,"last_active_at"))
k=J.H(v.h(w,"is_current"),!0)
j=v.h(w,"approved_from_device")
j=J.an(j==null?"":j)
v=v.h(w,"app_version")
i.push(new A.uf(u,t,s,r,q,p,o,n,m,l,k,j,J.an(v==null?"":v)))}}return new A.hTA(i)},
hTA:function hTA(d){this.a=d},
hTB:function hTB(){},
hTC:function hTC(){},
hTD:function hTD(){},
d_f:function d_f(d,e){this.bnQ$=d
this.ft5$=e},
dD2:function dD2(){},
dD3:function dD3(){},
eu2:function eu2(){var _=this
_.b=_.a=$
_.d=_.c=!1},
eu4:function eu4(){},
eu5:function eu5(d){this.a=d},
eu7:function eu7(d){this.a=d},
eu3:function eu3(){},
eu6:function eu6(){},
caW:function caW(d){this.a=d},
kBY(d){var x,w=d.c,v=w===C.bdm||w===C.bdn
if(d.b===C.a2j||!v)return C.a59
x=d.d.toLowerCase()
if(!D.k.n(x,"ipad")){w=B.b6("\\btab\\b|tablet|galaxy tab",!0,!1,!1,!1)
w=w.b.test(x)}else w=!0
if(w)return C.P6
return C.a58},
m5Q(d,e,f){var x=new B.aB(B.b([D.k.a1(d),D.k.a1(e)],y.s),new A.jEi(),y.U)
if(!x.gam(0).B())return f.$1("connectionsUnknownBrowser")
return x.bq(0," \xb7 ")},
kBZ(d,e){var x
if(d.b===C.a2j)return A.m5Q(d.d,d.e,e)
x=D.k.a1(d.d)
if(x.length!==0)return x
x=D.k.a1(d.e)
if(x.length!==0)return x
return e.$1(A.kBY(d)===C.P6?"connectionsUnknownTablet":"connectionsUnknownPhone")},
l7r(d,e){switch(d.a){case 0:return e.$1("connectionsMethodPhone")
case 1:return e.$1("connectionsMethodGoogle")
case 2:return e.$1("connectionsMethodApple")
case 3:return e.$1("connectionsMethodQr")
case 4:return e.$1("connectionsMethodEmail")
case 5:return e.$1("connectionsMethodOther")}},
l7q(d,e,f){var x,w=e.bn(d).a,v=D.i.a0(w,6e7)
if(v<1)return f.$1("connectionsJustNow")
x=D.i.a0(w,36e8)
if(x<1){w=f.$1("connectionsMinutesAgo")
v=D.i.m(v)
return B.a1(w,"MINUTES",v)}w=D.i.a0(w,864e8)
if(w<1){w=f.$1("connectionsHoursAgo")
x=D.i.m(x)
return B.a1(w,"HOURS",x)}if(w===1)return f.$1("connectionsOneDayAgo")
v=f.$1("connectionsDaysAgo")
w=D.i.m(w)
return B.a1(v,"DAYS",w)},
aFO:function aFO(d,e){this.a=d
this.b=e},
jEi:function jEi(){}},C,E
J=c[1]
B=c[0]
D=c[2]
A=a.updateHolder(c[594],A)
C=c[1262]
E=c[883]
A.hTx.prototype={}
A.hTy.prototype={
axv(){var x=0,w=B.k(y.C),v,u=this,t,s
var $async$axv=B.f(function(d,e){if(d===1)return B.h(e,w)
for(;;)switch(x){case 0:t=A
s=B
x=3
return B.c(u.a.b3t(u.gbL9()),$async$axv)
case 3:v=t.lOT(s.bP(e)).a
x=1
break
case 1:return B.i(v,w)}})
return B.j($async$axv,w)},
aZX(d){return this.ffe(d)},
ffe(d){var x=0,w=B.k(y.a),v,u=this,t,s,r
var $async$aZX=B.f(function(e,f){if(e===1)return B.h(f,w)
for(;;)switch(x){case 0:r=B
x=3
return B.c(u.a.bvf(B.r(["session_id",d],y.N,y.z)),$async$aZX)
case 3:t=r.bP(f)
s=J.a2(t)
v=new A.b4_(J.H(s.h(t,"revoked"),!0),J.H(s.h(t,"instant"),!0))
x=1
break
case 1:return B.i(v,w)}})
return B.j($async$aZX,w)},
aZW(){var x=0,w=B.k(y.S),v,u=this,t,s,r,q
var $async$aZW=B.f(function(d,e){if(d===1)return B.h(e,w)
for(;;)switch(x){case 0:s=B
r=J
q=B
x=3
return B.c(u.a.bve(B.r(["current_device_id",u.gbL9()],y.N,y.z)),$async$aZW)
case 3:t=s.dP(r.O(q.bP(e),"revoked_count"))
t=t==null?null:D.m.S(t)
v=t==null?0:t
x=1
break
case 1:return B.i(v,w)}})
return B.j($async$aZW,w)}}
A.hTE.prototype={}
A.hTF.prototype={}
A.hTw.prototype={}
A.hTz.prototype={
gbL9(){var x=$.hX().a
x=x==null?null:x.d
return x==null?"":x}}
A.dD0.prototype={}
A.dD1.prototype={}
A.atD.prototype={
O(){return"UserSessionMethod."+this.b}}
A.d_e.prototype={
O(){return"UserSessionClient."+this.b}}
A.atE.prototype={
O(){return"UserSessionPlatform."+this.b}}
A.uf.prototype={
D(){var x,w=this,v=w.x
v=v==null?null:v.bd().cY()
x=w.y
x=x==null?null:x.bd().cY()
return B.r(["session_id",w.a,"client",w.b.b,"platform",w.c.b,"device_name",w.d,"os",w.e,"method",w.f.b,"city",w.r,"country",w.w,"created_at",v,"last_active_at",x,"is_current",w.z,"approved_from_device",w.Q,"app_version",w.as],y.N,y.z)}}
A.b4_.prototype={
D(){return B.r(["revoked",this.a,"instant",this.b],y.N,y.z)}}
A.hTA.prototype={
D(){var x=this.a,w=B.aa(x).j("a4<1,E<m,@>>")
x=B.N(new B.a4(x,new A.hTB(),w),w.j("au.E"))
return B.r(["sessions",x],y.N,y.z)}}
A.hTC.prototype={
b3t(d){return this.cLN(d)},
cLN(d){var x=0,w=B.k(y.q),v,u=this
var $async$b3t=B.f(function(e,f){if(e===1)return B.h(f,w)
for(;;)switch(x){case 0:v=u.bnQ$.kq(0,"/user/sessions",B.r(["device_id",d],y.N,y.z))
x=1
break
case 1:return B.i(v,w)}})
return B.j($async$b3t,w)},
bvf(d){return this.ffd(d)},
ffd(d){var x=0,w=B.k(y.q),v,u=this
var $async$bvf=B.f(function(e,f){if(e===1)return B.h(f,w)
for(;;)switch(x){case 0:v=u.bnQ$.fq(d,"/user/sessions/revoke")
x=1
break
case 1:return B.i(v,w)}})
return B.j($async$bvf,w)},
bve(d){return this.ffa(d)},
ffa(d){var x=0,w=B.k(y.q),v,u=this
var $async$bve=B.f(function(e,f){if(e===1)return B.h(f,w)
for(;;)switch(x){case 0:v=u.bnQ$.fq(d,"/user/sessions/revoke_all_others")
x=1
break
case 1:return B.i(v,w)}})
return B.j($async$bve,w)}}
A.hTD.prototype={}
A.d_f.prototype={}
A.dD2.prototype={}
A.dD3.prototype={}
A.eu2.prototype={
lt(d,e){var x,w
if(!this.d)return
this.c=!0
x=B.N(e,y.h)
D.c.aP(x,new A.eu5(new A.eu4()))
w=this.a
w===$&&B.a()
w.sl(0,x)},
N(d,e){var x,w
if(!this.d)return
x=this.a
x===$&&B.a()
w=J.h6(x.a,new A.eu7(e))
w=B.N(w,w.$ti.j("V.E"))
x.sl(0,w)},
eQ_(){var x,w
if(!this.d)return
x=this.a
x===$&&B.a()
w=J.h6(x.a,new A.eu3())
w=B.N(w,w.$ti.j("V.E"))
x.sl(0,w)},
gf5L(){var x=this.a
x===$&&B.a()
return J.h6(x.a,new A.eu6()).gI(0)}}
A.caW.prototype={
k(d){var x=null,w=B.d("connectionsThisDevice",x,x,!1)
return B.kQ(!1,B.q(d).ax.y,!0,x,x,13,C.eAy,w,1,!0,x,D.cA,8,x,!1,x,11.5,!0,0.15,!0)}}
A.aFO.prototype={
O(){return"ConnectionDeviceKind."+this.b}}
var z=a.updateTypes(["B(uf)","E<m,@>(uf)","Y(uf)","y(uf,uf)"])
A.hTB.prototype={
$1(d){return d.D()},
$S:z+1}
A.eu4.prototype={
$1(d){var x=d.y
if(x==null)x=d.x
return x==null?B.a0(0,1,1,0,0,0,0,0):x},
$S:z+2}
A.eu5.prototype={
$2(d,e){var x=d.z
if(x!==e.z)return x?-1:1
x=this.a
return J.ak4(x.$1(e),x.$1(d))},
$S:z+3}
A.eu7.prototype={
$1(d){return d.a!==this.a},
$S:z+0}
A.eu3.prototype={
$1(d){return d.z},
$S:z+0}
A.eu6.prototype={
$1(d){return!d.z},
$S:z+0}
A.jEi.prototype={
$1(d){return d.length!==0},
$S:14};(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(B.ao,[A.hTx,A.hTz,A.hTE,A.dD0,A.uf,A.b4_,A.hTA,A.hTC,A.hTD,A.dD2,A.eu2])
w(A.hTz,[A.hTy,A.hTF])
v(A.dD1,A.dD0)
v(A.hTw,A.dD1)
w(B.hq,[A.atD,A.d_e,A.atE,A.aFO])
w(B.aI,[A.hTB,A.eu4,A.eu7,A.eu3,A.eu6,A.jEi])
v(A.dD3,A.dD2)
v(A.d_f,A.dD3)
v(A.eu5,B.bi)
v(A.caW,B.o)
x(A.dD0,A.hTE)
x(A.dD1,A.hTx)
x(A.dD2,A.hTD)
x(A.dD3,A.hTC)})()
B.av(b.typeUniverse,JSON.parse('{"caW":{"o":[],"e":[]}}'))
var y=(function rtii(){var x=B.t
return{s:x("z<m>"),Q:x("z<uf>"),C:x("Z<uf>"),f:x("E<@,@>"),q:x("abK"),N:x("m"),h:x("uf"),a:x("b4_"),U:x("aB<m>"),z:x("@"),S:x("y"),g:x("Z<@>?")}})();(function constants(){var x=a.makeConstList
C.a58=new A.aFO(0,"phone")
C.P6=new A.aFO(1,"tablet")
C.a59=new A.aFO(2,"computer")
C.ap3=new A.caW(null)
C.dki=x([],y.Q)
C.e2Z={ios:0,android:1,web:2,macos:3,windows:4,other:5}
C.bdm=new A.atE(0,"ios")
C.bdn=new A.atE(1,"android")
C.ezC=new A.atE(2,"web")
C.ezD=new A.atE(3,"macos")
C.ezE=new A.atE(4,"windows")
C.bdo=new A.atE(5,"other")
C.dww=new B.ah(C.e2Z,[C.bdm,C.bdn,C.ezC,C.ezD,C.ezE,C.bdo],B.t("ah<m,atE>"))
C.e2X={phone:0,google:1,apple:2,qr:3,email:4,other:5}
C.ezx=new A.atD(0,"phone")
C.ezy=new A.atD(1,"google")
C.ezz=new A.atD(2,"apple")
C.ezA=new A.atD(3,"qr")
C.ezB=new A.atD(4,"email")
C.bdl=new A.atD(5,"other")
C.dRg=new B.ah(C.e2X,[C.ezx,C.ezy,C.ezz,C.ezA,C.ezB,C.bdl],B.t("ah<m,atD>"))
C.co2=new B.af(983571,"MaterialIcons",null,!1)
C.cnl=new B.af(63553,"MaterialIcons",null,!1)
C.aZH=new B.A([C.a58,E.aA_,C.P6,C.co2,C.a59,C.cnl],B.t("A<aFO,af>"))
C.ezw=new A.d_e(0,"app")
C.a2j=new A.d_e(1,"web")
C.eAy=new B.aG("connectionThisDeviceMark",B.t("aG<m>"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"n3g","kpr",()=>new A.hTw(new A.hTy(new A.d_f(B.el(),B.el())),new A.hTF(new A.d_f(B.el(),B.el()))))
x($,"mVh","ap7",()=>new A.eu2())})()};
(a=>{a["krz/00tdU1XjZFKdlkSOwWk6NQQ="]=a.current})($__dart_deferred_initializers__);