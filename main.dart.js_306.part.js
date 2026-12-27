((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
l4y(d){return A.dV(C.m.m(A.dV(C.m.m(d.c)).hO(0,2).cw(0))).aT(0,new A.ja(A.tC(d.b),0))},
b9x(d){return J.low(J.avH(d,$.ajY(),new B.k3u()),2).cw(0)},
k3u:function k3u(){},
hW_:function hW_(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
hW0:function hW0(){},
cI6:function cI6(){var _=this
_.ax=_.at=_.as=_.Q=_.z=_.y=_.x=_.w=_.r=_.f=_.e=_.d=_.c=_.b=_.a=$
_.ay=null
_.ch=$},
but(d){var x=d.xr
if(!x.w.c.n(0,C.f7))x=x.R8.a&&x.cq7($.cI().b.RG.Q)>0
else x=!0
return x},
mf1(d,e,f,g,h,i){var x,w=B.b9x(g)
if(J.c8(g)||w<=0)return"posOpenChargeNoItems"
if(w>1e6)return"posOpenChargeAmountTooHigh"
if(i&&C.k.a1(h).length===0)return"posOpenChargeCustomerNameRequired"
if(A.a_A(C.k.a1(d))!=null)return"invalidEmail"
x=C.k.a1(e)
if(x.length===0)return f?"posOpenChargeCustomerIdRequired":null
if(!A.b8X(x)&&!A.dLQ(x))return"notValidIdNumber"
return null}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[574],B)
D=c[1214]
B.hW_.prototype={
gclj(){var x=this.d
return C.k.a1(x==null?"":x).length===0},
gNp(){return"open_charge"},
gUU(d){return C.Fk},
D(){var x,w=this,v=A.p(y.g,y.b)
v.i(0,"business_id",w.a)
v.i(0,"worker_id",w.b)
x=J.cK(w.c,new B.hW0(),y.i)
x=A.N(x,x.$ti.j("au.E"))
v.i(0,"items",x)
if(!w.gclj()){x=w.d
x.toString
v.i(0,"customer_id",C.k.a1(x))}if(w.gclj()){x=w.e
x=C.k.a1(x==null?"":x).length!==0}else x=!1
if(x){x=w.e
x.toString
v.i(0,"customer_name",C.k.a1(x))}return v},
gcZ(){return this.a}}
B.cI6.prototype={
gjX(){var x=this.b
x===$&&A.a()
return x},
gD6(){var x=this.e
x===$&&A.a()
return x},
gIX(){var x=this.f
x===$&&A.a()
return x},
gaOc(){var x=this.r
x===$&&A.a()
return x},
gDT(){var x=this.w
x===$&&A.a()
return x},
gaTx(){var x=this.x
x===$&&A.a()
return x},
gaQR(){var x=this.y
x===$&&A.a()
return x},
gaXx(){var x=this.z
x===$&&A.a()
return x},
gcmP(){var x=this.Q
x===$&&A.a()
return x},
gcj1(){var x=this.as
x===$&&A.a()
return x},
gceW(){var x=this.at
x===$&&A.a()
return x},
gcoO(){var x=this.ax
x===$&&A.a()
return x},
gFC(){var x=this.ch
x===$&&A.a()
return x},
b47(d){var x=this,w=x.c
w===$&&A.a()
w.sl(0,A.kj(d,y.o))
w=x.d
w===$&&A.a()
if(w.a>x.gaVQ())x.d.sl(0,x.gaVQ())},
gaVQ(){var x,w=this.c
w===$&&A.a()
w=C.m.S(B.b9x(w.a))
x=this.a
x===$&&A.a()
x=C.ads.h(0,x.c)
if(x==null)x=1
return Math.max(1,Math.min(w,x))},
gbqs(){if(B.but($.x().a)){var x=this.c
x===$&&A.a()
x=B.b9x(x.a)>=$.cI().b.RG.at}else x=!1
return x},
gckj(){return!1},
gcdJ(){var x=this.c
x===$&&A.a()
return x},
gcdK(){var x=A.d("idRequiredFromAmount",null,null,!1),w=$.cI().b.RG
return A.a1(x,"AMOUNT",""+w.at)},
bxd(d){if(C.k.a1(d).length===0)return B.but($.x().a)?A.d("posOpenChargeCustomerNameRequired",null,null,!1):null
return A.aDn(d,255,!1,!1)},
cnw(d){},
cny(){},
cnx(){},
gamx(){return this.ay},
samx(d){return this.ay=d}}
var z=a.updateTypes(["ja(ja,a3H)","E<m,@>(a3H)","m?(m?)"])
B.k3u.prototype={
$2(d,e){return d.aV(0,B.l4y(e))},
$S:z+0}
B.hW0.prototype={
$1(d){return d.D()},
$S:z+1};(function installTearOffs(){var x=a._instance_1u
x(B.cI6.prototype,"gcto","bxd",2)})();(function inheritance(){var x=a.inherit
x(B.k3u,A.bi)
x(B.hW_,A.aBJ)
x(B.hW0,A.aI)
x(B.cI6,A.ao)})()
var y={i:A.t("E<m,@>"),o:A.t("a3H"),g:A.t("m"),b:A.t("@")};(function constants(){var x=a.makeConstList
D.dkF=x([],A.t("z<a3H>"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"nbZ","bbr",()=>A.n5("ILS","Israel Shekel","\u20aa"))
x($,"n0L","a66",()=>new B.cI6())})()};
(a=>{a["mBr+wblW7j3qkraxH5gJ88Ad6ow="]=a.current})($__dart_deferred_initializers__);