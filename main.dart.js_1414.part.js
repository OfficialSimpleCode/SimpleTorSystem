((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,B,C={
ltB(d,e,f,g,h){return new C.axc(f,d,h,g,e,null)},
axc:function axc(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
dfR:function dfR(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.f=null},
iCw:function iCw(d,e){this.a=d
this.b=e},
iCx:function iCx(d){this.a=d},
iCy:function iCy(d,e){this.a=d
this.b=e},
clE:function clE(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
clF:function clF(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
m4I(d,e,f){switch(d.a){case 0:return"details"
case 1:return"edit"
case 2:return"eventMenuNewBookingHere"
case 3:return"eventMenuNewBreakHere"
case 4:return"eventMenuNewClassHere"
case 5:switch(e.a){case 2:return"eventMenuDeleteBreak"
case 1:return f?"eventMenuDeleteEvent":"eventMenuCancelEvent"
case 0:case 3:return f?"eventMenuDeleteBooking":"eventMenuCancelBooking"}break}},
m4G(d){switch(d.a){case 0:return B.hU
case 1:return B.zj
case 2:return E.Rt
case 3:return D.ckh
case 4:return B.Rs
case 5:return B.me}}},D,E,F,G
A=c[0]
B=c[2]
C=a.updateHolder(c[145],C)
D=c[1341]
E=c[974]
F=c[759]
G=c[1342]
C.axc.prototype={
R(){var x=y.j
return new C.dfR(new A.aS(null,x),new A.aS(null,x))}}
C.dfR.prototype={
gbMA(){return 62+this.a.r.length*40+12},
ge7z(){var x,w,v=this.a,u=v.d
if(u.to){v=v.f
return A.L("dd-MM-yyyy",null).E(v)}x=A.dJl(u,v.f)
w=x.dO(A.ac(0,0,0,0,u.ay,0).a)
return A.L("HH:mm",null).E(x)+" - "+A.L("HH:mm",null).E(w)},
dob(){var x,w,v,u,t=this
if(t.c==null)return
x=$.aE.aI$.x.h(0,t.d)
w=x==null?null:x.gW(0)
x=$.aE.aI$.x.h(0,t.e)
v=x==null?null:x.gW(0)
if(w==null||v==null)return
u=w.b+v.b+12
x=t.f
if(Math.abs(u-(x==null?t.gbMA():x))>0.5)t.a0(new C.iCw(t,u))},
k(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l=n.a,k=l.d,j=A.l5_(k)
l=l.f
x=Date.now()
w=A.dJl(k,l).dO(A.ac(0,0,0,0,k.ay,0).a).aw(new A.Y(x,0,!1))
$.aE.ap$.push(new C.iCx(n))
x=n.a.c
l=A.cI(d,B.cV,y.h).w
v=n.f
if(v==null)v=n.gbMA()
u=x.a
v=Math.max(8,Math.min(x.b,l.a.b-v-8))-6
l=n.a
x=l.e
x=A.kLU(k,l.f,x)
l=n.ge7z()
t=A.a22(k,n.a.e)
s=A.b([],y.e)
for(r=n.a.r,q=r.length,p=0;p<r.length;r.length===q||(0,A.a5)(r),++p){o=r[p]
s.push(new C.clF(o,A.d(C.m4I(o,j,w),m,m,!1),o===B.avZ,new C.iCy(d,o),m))}return F.bjf(new A.aj(u,v,u+0,v+0),A.G(s,B.e,n.e,B.d,B.H,m,B.f),new A.jo(new C.clE(x.a,l,t,m),n.d),112,D.ezF,290)}}
C.clE.prototype={
k(d){var x=null,w=y.e
return A.G(A.b([new A.F(D.c4a,A.W(A.b([A.lN(D.eny,new A.bi(this.e,x,x,x,x,x,x,B.aN),B.dm),B.cy,A.aB(A.G(A.b([A.u(this.c,x,!1,!1,x,!1,x,!1,1,!1,!1,!0,!1,1,B.E,!1,!1,!1,14.5,x,x,!1,""),A.u(this.d,x,!1,!1,x,!1,x,!0,1,!1,!1,!0,!1,0.6,B.E,!1,!1,!1,12.5,x,x,!1,"")],w),B.V,x,B.d,B.H,x,B.f),1)],w),B.e,x,B.d,B.j,0,x,x,B.f),x),D.e7d,B.e7],w),B.e,x,B.d,B.H,x,B.f)}}
C.clF.prototype={
k(d){var x=this,w=null,v=x.e?A.q(d).ax.fy:w,u=x.c,t=C.m4G(u),s=v==null,r=s?0.75:1
return A.ba(new A.dA(D.bhy,new A.F(B.a69,A.W(A.b([new A.ak(t,19,s,r,!1,!1,!1,v,w),B.hc,A.aB(A.u(x.d,w,!1,!1,v,!1,w,!1,1,!1,!1,s,!1,1,B.E,!1,!1,!1,14.5,w,w,!1,""),1)],y.e),B.e,w,B.d,B.j,0,w,w,B.f),w),w),w,w,!1,!1,!1,new A.aL("eventContextMenu_"+u.b,y.a),w,w,w,x.f,12,!1,w)}}
var z=a.updateTypes([])
C.iCw.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.iCx.prototype={
$1(d){return this.a.dob()},
$S:10}
C.iCy.prototype={
$0(){A.R(this.a,!1).H(this.b)
return null},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.axc,A.V)
x(C.dfR,A.X)
w(A.aG,[C.iCw,C.iCy])
x(C.iCx,A.aH)
w(A.o,[C.clE,C.clF])})()
A.au(b.typeUniverse,JSON.parse('{"axc":{"V":[],"e":[]},"dfR":{"X":["axc"]},"clE":{"o":[],"e":[]},"clF":{"o":[],"e":[]}}'))
var y={e:A.t("z<e>"),j:A.t("aS<X<V>>"),h:A.t("l5"),a:A.t("aL<m>")};(function constants(){D.bhy=new A.b1(0,1/0,40,1/0)
D.c4a=new A.cK(14,4,14,8)
D.ckh=new A.af(61623,"MaterialIcons",null,!1)
D.e7d=new A.F(B.ly,G.asM,null)
D.eny=new A.n(9,9,null,null)
D.ezF=new A.aL("eventContextMenu",y.a)})()};
(a=>{a["6AWwn1iawEzDNKLA+9bXUSL2zhY="]=a.current})($__dart_deferred_initializers__);