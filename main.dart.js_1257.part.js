((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
l1c(d){return A.dU(C.m.m(A.dU(C.m.m(d.c)).hL(0,2).cv(0))).aT(0,new A.j7(A.tt(d.b),0))},
b9d(d){return J.lkY(J.avr(d,$.ajN(),new B.k0i()),2).cv(0)},
k0i:function k0i(){},
hTL:function hTL(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
hTM:function hTM(){},
cH0:function cH0(){var _=this
_.ax=_.at=_.as=_.Q=_.z=_.y=_.x=_.w=_.r=_.f=_.e=_.d=_.c=_.b=_.a=$
_.ay=null
_.ch=$},
btY(d){var x=d.xr
if(!x.w.c.n(0,C.f5))x=x.R8.a&&x.coD($.cG().b.RG.Q)>0
else x=!0
return x},
mbo(d,e,f,g,h,i){var x,w=B.b9d(g)
if(J.c8(g)||w<=0)return"posOpenChargeNoItems"
if(w>1e6)return"posOpenChargeAmountTooHigh"
if(i&&C.k.a2(h).length===0)return"posOpenChargeCustomerNameRequired"
if(A.a_u(C.k.a2(d))!=null)return"invalidEmail"
x=C.k.a2(e)
if(x.length===0)return f?"posOpenChargeCustomerIdRequired":null
if(!A.b8D(x)&&!A.dK9(x))return"notValidIdNumber"
return null}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[574],B)
D=c[1214]
B.hTL.prototype={
gcjT(){var x=this.d
return C.k.a2(x==null?"":x).length===0},
gNa(){return"open_charge"},
gUC(d){return C.F7},
D(){var x,w=this,v=A.p(y.g,y.b)
v.i(0,"business_id",w.a)
v.i(0,"worker_id",w.b)
x=J.cJ(w.c,new B.hTM(),y.i)
x=A.N(x,x.$ti.j("at.E"))
v.i(0,"items",x)
if(!w.gcjT()){x=w.d
x.toString
v.i(0,"customer_id",C.k.a2(x))}if(w.gcjT()){x=w.e
x=C.k.a2(x==null?"":x).length!==0}else x=!1
if(x){x=w.e
x.toString
v.i(0,"customer_name",C.k.a2(x))}return v},
gcZ(){return this.a}}
B.cH0.prototype={
gjT(){var x=this.b
x===$&&A.a()
return x},
gD2(){var x=this.e
x===$&&A.a()
return x},
gIH(){var x=this.f
x===$&&A.a()
return x},
gaNz(){var x=this.r
x===$&&A.a()
return x},
gDR(){var x=this.w
x===$&&A.a()
return x},
gaSP(){var x=this.x
x===$&&A.a()
return x},
gaQd(){var x=this.y
x===$&&A.a()
return x},
gaWO(){var x=this.z
x===$&&A.a()
return x},
gcln(){var x=this.Q
x===$&&A.a()
return x},
gchA(){var x=this.as
x===$&&A.a()
return x},
gcdw(){var x=this.at
x===$&&A.a()
return x},
gcnl(){var x=this.ax
x===$&&A.a()
return x},
gFx(){var x=this.ch
x===$&&A.a()
return x},
b3r(d){var x=this,w=x.c
w===$&&A.a()
w.sl(0,A.kg(d,y.o))
w=x.d
w===$&&A.a()
if(w.a>x.gaV7())x.d.sl(0,x.gaV7())},
gaV7(){var x,w=this.c
w===$&&A.a()
w=C.m.S(B.b9d(w.a))
x=this.a
x===$&&A.a()
x=C.ad2.h(0,x.c)
if(x==null)x=1
return Math.max(1,Math.min(w,x))},
gbpq(){if(B.btY($.x().a)){var x=this.c
x===$&&A.a()
x=B.b9d(x.a)>=$.cG().b.RG.at}else x=!1
return x},
gciT(){return!1},
gccj(){var x=this.c
x===$&&A.a()
return x},
gcck(){var x=A.d("idRequiredFromAmount",null,null,!1),w=$.cG().b.RG
return A.a1(x,"AMOUNT",""+w.at)},
bw9(d){if(C.k.a2(d).length===0)return B.btY($.x().a)?A.d("posOpenChargeCustomerNameRequired",null,null,!1):null
return A.aD5(d,255,!1,!1)},
cm4(d){},
cm6(){},
cm5(){},
gam1(){return this.ay},
sam1(d){return this.ay=d}}
var z=a.updateTypes(["j7(j7,a3u)","E<m,@>(a3u)","m?(m?)"])
B.k0i.prototype={
$2(d,e){return d.aV(0,B.l1c(e))},
$S:z+0}
B.hTM.prototype={
$1(d){return d.D()},
$S:z+1};(function installTearOffs(){var x=a._instance_1u
x(B.cH0.prototype,"gcrQ","bw9",2)})();(function inheritance(){var x=a.inherit
x(B.k0i,A.bj)
x(B.hTL,A.aBt)
x(B.hTM,A.aH)
x(B.cH0,A.ap)})()
var y={i:A.t("E<m,@>"),o:A.t("a3u"),g:A.t("m"),b:A.t("@")};(function constants(){var x=a.makeConstList
D.djg=x([],A.t("z<a3u>"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"n8e","bb7",()=>A.n4("ILS","Israel Shekel","\u20aa"))
x($,"mY2","a60",()=>new B.cH0())})()};
(a=>{a["mdTxUkJf9B4UgMC9ztIE6uInxDE="]=a.current})($__dart_deferred_initializers__);