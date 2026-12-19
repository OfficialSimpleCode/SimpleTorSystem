((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,F,B={
kGN(d,e,f){return new B.bbS(e,f,d,null)},
bbS:function bbS(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
d5j:function d5j(d){var _=this
_.f=_.e=_.d=$
_.r=d
_.x=_.w=$
_.c=_.a=null},
ifb:function ifb(d,e){this.a=d
this.b=e},
ifc:function ifc(d){this.a=d},
cZM:function cZM(d,e){this.c=d
this.a=e},
hVD:function hVD(d){this.a=d},
hVC:function hVC(d,e){this.a=d
this.b=e},
cZR:function cZR(d,e){this.c=d
this.a=e},
hVK:function hVK(d){this.a=d},
hVJ:function hVJ(d,e){this.a=d
this.b=e},
cZT:function cZT(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
hVT:function hVT(d){this.a=d},
hVS:function hVS(d){this.a=d},
hVR:function hVR(d){this.a=d},
hVQ:function hVQ(d,e,f){this.a=d
this.b=e
this.c=f},
cZV:function cZV(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
hVY:function hVY(d){this.a=d},
m3d(d,e,f){var x,w,v,u,t,s,r,q,p,o,n=null,m=864e8
if(e.aw(d)){x=e
e=d
d=x}w=0
for(;;){v=w+1
u=A.i8(d).hH(0,v)
u.a===$&&A.a()
u=u.w
u===$&&A.a()
if(!!A.fh(u,n,n,n,n,n,n,n,n,n).az(e))break
w=v}u=A.i8(d).hH(0,w)
u.a===$&&A.a()
u=u.w
u===$&&A.a()
t=C.i.a1(e.bo(A.fh(u,n,n,n,n,n,n,n,n,n)).a,m)
s=C.i.a1(w,12)
r=C.i.al(w,12)
q=C.i.a1(t,7)
p=C.i.al(t,7)
u=A.i8(d).hH(0,v)
u.a===$&&A.a()
u=u.w
u===$&&A.a()
u=A.fh(u,n,n,n,n,n,n,n,n,n)
o=A.i8(d).hH(0,w)
o.a===$&&A.a()
o=o.w
o===$&&A.a()
o=B.lY6(p,t,r,C.i.a1(u.bo(A.fh(o,n,n,n,n,n,n,n,n,n)).a,m),q,s)
return o},
lY6(d,e,f,g,h,i){var x,w,v,u=new B.jpc()
if(i>=1){x=C.m.aL(f/12*2)
w=D.dQv(x===2?i+1:i,"year","years",null)
u=f>0||e>0
return B.jlJ(w,x===1,u)}if(f>=1){x=C.m.aL(g>0?e/g*2:0)
v=x===2?f+1:f
if(v>=12)return B.jlJ(A.d("year",null,null,!0),!1,!0)
return B.jlJ(u.$4(v,"month","twoMonths","months"),x===1,e>0)}if(h>=1){x=C.m.aL(d/7*2)
return B.jlJ(u.$4(x===2?h+1:h,"week","twoWeeks","weeks"),x===1,d>0)}return u.$4(d<1?1:d,"day","twoDays","days")},
jlJ(d,e,f){if(e)d=d+" "+A.d("andHalf",null,null,!0)
return f?"~"+d:d},
jpc:function jpc(){},
juG(d,e,f,g,h,i,j,k,l){var x=0,w=A.k(y.y),v,u,t,s,r,q,p
var $async$juG=A.f(function(m,n){if(m===1)return A.h(n,w)
for(;;)switch(x){case 0:q=i.a
p=q.b
q=q.a
u=j.a.a
t=l.c
s=A.hVz(p,l.x.gZr(),"",q,u,t)
q=h==null
p=q?null:h.f
s.f=p==null?d.a:p
p=q?null:h.d
s.d=p==null?new A.Y(Date.now(),0,!1):p
s.r=e.a
p=q?null:h.c
s.c=p==null?"":p
if(!q){if(h.i7(s)){v=!0
x=1
break}}else if(s.bpw(k.a,!1,!1)){v=!0
x=1
break}x=3
return A.c(A.jL(f,null,null,null),$async$juG)
case 3:r=n
if(r===!0){v=!0
x=1
break}else if(r===!1){if(g.gaf()!=null&&!g.gaf().eD()){v=!1
x=1
break}A.R(f,!1).H(s)
v=!1
x=1
break}v=!1
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$juG,w)},
mN2(d){var x=null
if(C.k.a2(d).length===0)return A.d("mustIncluteChars",x,x,!0)
if(d.length>120)return A.d("titleIsTill",x,x,!0)+C.i.m(120)+" "+A.d("chars",x,x,!0)
else return x}},D
J=c[1]
A=c[0]
C=c[2]
E=c[809]
F=c[918]
B=a.updateHolder(c[99],B)
D=c[577]
B.bbS.prototype={
R(){return new B.d5j(new A.aS(null,y.w))}}
B.d5j.prototype={
gaLr(){var x,w=this.w
if(w===$){x=$.as().a
x=x.a===this.a.d.c&&x.to.a
w=this.w=new A.I(x,$.a_(),y.f)}return w},
a6(){var x,w,v,u,t,s,r,q,p=this,o=null
p.a9()
x=p.a
w=x.c
v=w==null
u=v?o:w.r
if(u==null)u=1
t=$.a_()
p.d=new A.I(u,t,y.e)
u=v?o:w.w
if(u==null)u=""
p.e=new A.bI(new A.cR(u,C.aW,C.aL),t)
s=x.e
if(s==null)s=!v?w.a:new A.Y(Date.now(),0,!1)
x=p.a
r=x.e
if(r==null){x=x.c
r=x!=null?x.b:A.ex(new A.Y(Date.now(),0,!1),A.ac(3,0,0,0,0,0))}A.a0(0,1,1,0,0,0,0,0)
A.a0(0,1,1,0,0,0,0,0)
p.f=new A.I(new A.d9(s,r,o),t,y.K)
x=p.a.d
w=x.c
q=A.hVz(r,x.x.gZr(),"",s,"",w)
q.r=p.d.a
w=p.a.c
x=w==null?o:w.f
q.f=x==null?p.gaLr().a:x
x=p.a.c
x=x!=null?A.lN8(x):q
p.x=new A.I(x,t,y.k)},
k(d){var x,w,v,u,t,s=this,r=null,q=$.aa,p=y.p,o=A.W(A.b([new A.n(43,r,r,r),A.u(A.d(s.a.c!=null?"updateVacation":"createVacation",r,r,!0),r,!1,!1,r,!1,r,!1,r,!1,!1,!1,!1,1,r,!1,!1,!1,16,r,r,!1,"")],p),C.e,r,C.T,C.j,0,r,r,C.f),n=s.a,m=n.c,l=s.d
l===$&&A.a()
x=s.e
x===$&&A.a()
w=s.r
n=n.d
v=s.gaLr()
u=s.x
u===$&&A.a()
t=s.f
t===$&&A.a()
o=A.cD(A.b([new A.n(35,r,r,r),new B.cZT(m,l,x,w,t,v,u,n,r)],p),r,r,r,r,!1,r,!0,o,!0)
n=s.e
u=s.x
v=s.f
t=s.a
x=s.d
m=t.c==null?A.a3(!0,C.q,r,r,C.G,r,A.kno(s.gaLr(),!1,!1,C.Ab,!0,!0,!0,r,C.o8,!0),r,0,"",!1,r,r,r,C.d,!1,r,r,!0,!0,r,r,r,r,!1,r,r,r,r,r):new A.n(r,r,r,r)
return A.hb(!0,new B.ifb(s,d),new A.aL("AddOrUpdateVacationDismissKey",y.O),r,A.bX(o,r,A.bJ(C.b4,A.cT(!0,A.b([new B.cZV(w,n,u,r),new B.cZR(v,r),new B.cZM(x,r),m,new A.n(r,30,r,r)],p),!0,C.aB,r,r,!1,r,!1),C.M,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new B.ifc(d),r,r,r,r,r,r,r,!1,C.a8),r,!1,r,23,!1,!q,r,!0,!1,r,!0),!1)}}
B.cZM.prototype={
k(d){var x=null
return A.a3(!0,C.q,x,x,C.G,x,new A.w(this.c,new B.hVD(this),x,x,y.J),x,0,"",!1,x,x,x,C.d,!1,x,x,!0,!0,x,x,x,x,!1,x,x,x,x,x)}}
B.cZR.prototype={
k(d){var x=null
return A.a3(!0,C.q,x,x,C.G,x,new A.w(this.c,new B.hVK(this),x,x,y.V),x,0,"",!1,x,x,x,C.d,!1,x,x,!0,!0,x,x,x,x,!1,x,x,x,x,x)},
F(d){return this.f_Z(d)},
f_Z(d){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p,o,n
var $async$F=A.f(function(e,f){if(e===1)return A.h(f,w)
for(;;)switch(x){case 0:q=u.c
p=q.a
o=Date.now()
n=A.fv(A.L("dd-MM-yyyy",null).ao(A.L("dd-MM-yyyy",null).E(new A.Y(o,0,!1)),!1,!1),C.c3G)
if(p.a.aw(n)){o=p.a
n=A.L("dd-MM-yyyy",null).ao(A.L("dd-MM-yyyy",null).E(o),!1,!1)}o=E.eBV(p)
t=p.a
t=A.L("dd-MM-yyyy",null).E(t)
s=p.b
x=3
return A.c(A.ajC(!1,d,0.8,o,t===A.L("dd-MM-yyyy",null).E(s),!0,null,n,C.Ea,null,null,!1),$async$F)
case 3:r=f
if(r==null){x=1
break}q.sl(0,r)
q.t()
case 1:return A.i(v,w)}})
return A.j($async$F,w)}}
B.cZT.prototype={
k(d){return new A.w(this.d,new B.hVT(this),null,null,y.J)}}
B.cZV.prototype={
k(d){var x=null,w=A.d("vacationName",x,x,!0)
return A.hc(x,new A.F(new A.D(0,28,0,0),new A.bh(A.d_(!1,!1,A.q(d).ax.k2,x,!0,x,x,this.d,x,x,x,x,x,x,B.mO2(),x,w,x,!0,x,x,x,x,!1,new B.hVY(this),x,x,x,!0,x,x,!1,x,!1,x,!0,!0,!0,!0,!0,!1,x,x,x,C.aD,x,x,x,C.aE),!0,!0,x,C.d,x),x),this.c)}}
var z=a.updateTypes(["m?(m?)"])
B.ifb.prototype={
$0(){var x=0,w=A.k(y.y),v,u=this,t,s,r,q,p,o,n
var $async$$0=A.f(function(d,e){if(d===1)return A.h(e,w)
for(;;)switch(x){case 0:p=u.a
o=p.a.c
n=p.d
n===$&&A.a()
t=p.e
t===$&&A.a()
s=p.f
s===$&&A.a()
r=p.gaLr()
q=p.x
q===$&&A.a()
x=3
return A.c(B.juG(r,n,u.b,p.r,o,s,t,q,p.a.d),$async$$0)
case 3:v=e
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$$0,w)},
$S:11}
B.ifc.prototype={
$0(){A.cE(this.a)},
$S:0}
B.hVD.prototype={
$3(d,e,f){var x=null,w=this.a,v=w.c,u=A.d(J.or(C.i_.gdv(C.i_),v.a),x,x,!0),t=A.d("colorVacationExplain",x,x,!0)
return A.b3(!1,!0,!1,C.d,C.e,x,!0,!0,!0,!1,x,x,8,!1,!0,!0,!1,!0,new B.hVC(w,d),!0,C.o8,new A.dW(A.bO(J.or(C.i_.ge1(C.i_),v.a)),new A.n(25,25,x,x),x,x,!0,x),10,x,x,!1,t,!1,x,x,x,13,C.fS,x,x,u,15,x,0,x)},
$S:299}
B.hVC.prototype={
$0(){return A.aox(null,!1,this.a.c,this.b,null,C.i_)},
$S:366}
B.hVK.prototype={
$3(d,e,f){var x,w=null,v="dd-MM-yyyy",u=A.d("period",w,w,!0),t=e.a
t=A.L(v,w).E(t)
x=e.b
return A.b3(!1,!0,!1,C.d,C.e,w,!0,!0,!0,!1,w,w,8,!1,!0,!0,!1,!0,new B.hVJ(this.a,d),!1,C.bj,new A.dW(F.Aa,new A.ak(C.dC,24,!1,1,!1,!1,!1,C.I,w),w,w,!0,w),5,w,w,!1,t+" - "+A.L(v,w).E(x),!0,w,w,w,13,new A.dA(new A.b1(0,$.hJ()*0.45,0,1/0),A.W(A.b([C.cy,new A.ci(1,C.as,A.u(B.m3d(e.a,e.b,!0),w,!1,!1,w,!1,w,!1,1,!1,!1,!0,!1,0.7,C.E,!1,!1,!1,13,w,w,!1,""),w),C.cy,C.fc],y.p),C.e,w,C.dS,C.H,0,w,w,C.f),w),w,w,u,15,w,0,w)},
$S:3725}
B.hVJ.prototype={
$0(){var x=0,w=A.k(y.H),v,u=this
var $async$$0=A.f(function(d,e){if(d===1)return A.h(e,w)
for(;;)switch(x){case 0:x=3
return A.c(u.a.F(u.b),$async$$0)
case 3:v=e
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$$0,w)},
$S:2}
B.hVT.prototype={
$3(d,e,f){var x=this.a
return new A.w(x.r,new B.hVS(x),null,null,y.V)},
$S:3726}
B.hVS.prototype={
$3(d,e,f){var x=this.a
return new A.w(x.x,new B.hVR(x),null,null,y.W)},
$S:3727}
B.hVR.prototype={
$3(d,e,f){var x,w,v,u,t=null,s=this.a,r=s.r.a,q=r.b
r=r.a
x=s.e.a.a
w=s.y
v=w.c
u=A.hVz(q,w.x.gZr(),"",r,x,v)
v=s.c
r=v==null
q=r?t:v.f
u.f=q==null?s.w.a:q
q=r?t:v.d
u.d=q==null?new A.Y(Date.now(),0,!1):q
u.r=s.d.a
q=r?t:v.c
u.c=q==null?"":q
return new A.he(!(!r?v.i7(u):u.bpw(s.x.a,!1,!1)),new B.hVQ(s,d,u),C.bB,new A.D(15,0,15,0),58,t)},
$S:3728}
B.hVQ.prototype={
$0(){var x=0,w=A.k(y.P),v,u=this,t
var $async$$0=A.f(function(d,e){if(d===1)return A.h(e,w)
for(;;)switch(x){case 0:t=u.a.f
if(t.gaf()!=null&&!t.gaf().eD()){x=1
break}t=u.b
A.cE(t)
A.R(t,!1).H(u.c)
case 1:return A.i(v,w)}})
return A.j($async$$0,w)},
$S:6}
B.hVY.prototype={
$1(d){this.a.e.t()},
$S:28}
B.jpc.prototype={
$4(d,e,f,g){return D.dQv(d,e,g,f)},
$S:3729};(function installTearOffs(){var x=a._static_1
x(B,"mO2","mN2",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.bbS,A.V)
x(B.d5j,A.X)
w(A.aG,[B.ifb,B.ifc,B.hVC,B.hVJ,B.hVQ])
w(A.o,[B.cZM,B.cZR,B.cZT,B.cZV])
w(A.aH,[B.hVD,B.hVK,B.hVT,B.hVS,B.hVR,B.hVY,B.jpc])})()
A.au(b.typeUniverse,JSON.parse('{"bbS":{"V":[],"e":[]},"d5j":{"X":["bbS"]},"cZM":{"o":[],"e":[]},"cZR":{"o":[],"e":[]},"cZT":{"o":[],"e":[]},"cZV":{"o":[],"e":[]}}'))
var y=(function rtii(){var x=A.t
return{p:x("z<e>"),w:x("aS<iE>"),P:x("b5"),O:x("aL<m>"),V:x("w<d9>"),W:x("w<p6>"),J:x("w<y>"),K:x("I<d9>"),k:x("I<p6>"),f:x("I<B>"),e:x("I<y>"),y:x("B"),H:x("~")}})()};
(a=>{a["DTqmH3c6fZ55EEDAUmr0SrZrxPM="]=a.current})($__dart_deferred_initializers__);