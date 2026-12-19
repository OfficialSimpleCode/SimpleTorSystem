((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,A,C={
lB0(d){return new C.cCg(d,null)},
cCg:function cCg(d,e){this.c=d
this.a=e},
fFM:function fFM(d){this.a=d},
fFN:function fFN(d){this.a=d},
fFO:function fFO(d,e){this.a=d
this.b=e},
kSJ(d){var x=null
if(d.f!==A.j9)return x
switch(d.r.a){case 0:return B.d("orderPaidByWorker",x,x,!0)
case 1:return B.d("orderPaidByCustomer",x,x,!0)
case 2:case 3:return x}},
kSK(d){var x=null,w=d.Q
if(w==null||w.length===0)return x
switch(w){case"booking_deleted":return B.d("orderReasonBookingDeleted",x,x,!0)
case"online_refund":return B.d("orderReasonOnlineRefund",x,x,!0)
case"manual_refund":return B.d("orderReasonManualRefund",x,x,!0)
default:return w}}},D
B=c[0]
A=c[2]
C=a.updateHolder(c[338],C)
D=c[1020]
C.cCg.prototype={
k(d){var x,w,v=null,u=this.c.y,t=B.a9(u).j("dy<1>"),s=B.N(new B.dy(u,t),t.j("at.E"))
u=$.bf.p()
t=$.aa?$.dg.p():v
x=B.dz(!1,v,v,v,new B.F(A.k3,B.u(B.d("orderActionsHistory",v,v,!1),v,!1,!1,v,!1,v,!1,v,!1,!1,!0,!1,1,v,!1,!1,!1,18,v,v,!1,""),v),new C.fFM(d),new C.fFN(d),!0,!0,!0,!1,v,v)
w=s.length
return new B.n(t,u*0.6,B.G(B.b([A.dK,x,B.aB(w===0?B.aV(B.u(B.d("noOrderActions",v,v,!1),v,!1,!1,v,!1,v,!1,v,!1,!1,!1,!1,0.6,v,!1,!1,!1,13,v,v,!1,""),v,v):B.kf(!0,A.J,v,new C.fFO(this,s),w,v,v,v,A.ph,v,v,v,A.S,!1),1)],y.a),A.e,v,A.d,A.j,v,A.f),v)},
c2c(d,e,f,g){var x=null,w=y.a,v=B.b([],w)
if(g!=null&&f!=null)A.c.J(v,B.b([new B.abi(g,f,x),D.b0w],w))
v.push(new B.abi(e,d,x))
return new B.F(A.dJ,B.W(v,A.e,x,A.d,A.j,0,x,x,A.f),x)}}
var z=a.updateTypes([])
C.fFM.prototype={
$0(){B.R(this.a,!1).H(null)
return null},
$S:0}
C.fFN.prototype={
$0(){B.R(this.a,!1).H(null)
return null},
$S:0}
C.fFO.prototype={
$2(d,e){var x,w,v,u,t,s=null,r=this.a,q=this.b[e],p=B.q(d).ax,o=p.CW
p=o==null?p.y:o
o=y.a
x=B.b([B.u(B.d(q.b.gh9(),s,s,!1),s,!1,!1,s,!1,s,!1,s,!1,!1,!1,!0,1,s,!1,!1,!1,14,s,s,!1,"")],o)
w=q.as
if(w!=null){B.es()
B.dQ().be()
w=new B.m7(w,"Etc/UTC").geG().a
x.push(B.u(A.k.cw(A.i.m(w.gak()),2,"0")+"/"+A.k.cw(A.i.m(w.ga_()),2,"0")+"/"+w.gX()+" "+A.k.cw(A.i.m(w.gbg()),2,"0")+":"+A.k.cw(A.i.m(w.gbn()),2,"0"),s,!1,!1,s,!1,s,!1,s,!1,!1,!1,!0,0.6,s,!1,!1,!1,12,s,s,!1,""))}x=B.b([B.W(x,A.e,s,A.bq,A.j,0,s,s,A.f)],o)
if(C.kSK(q)!=null){w=B.q(d).ax
v=w.cx
w=B.bZ(A.hU,s,s,v==null?w.z:v,s,s,s,s,s,s,s,14,s,s)
v=C.kSK(q)
v.toString
A.c.J(x,B.b([A.B2,B.W(B.b([w,A.ep,new B.ci(1,A.as,B.u(v,s,!1,!1,s,!1,s,!1,s,!1,!1,!1,!0,0.7,s,!1,!1,!1,12,s,s,!1,""),s)],o),A.e,s,A.d,A.H,0,s,s,A.f)],o))}if(C.kSJ(q)!=null){w=B.q(d).ax
v=w.cx
w=B.bZ(A.kQ,s,s,v==null?w.z:v,s,s,s,s,s,s,s,14,s,s)
v=C.kSJ(q)
v.toString
A.c.J(x,B.b([A.cL,B.W(B.b([w,A.ep,new B.ci(1,A.as,B.u(v,s,!1,!1,s,!1,s,!1,s,!1,!1,!1,!0,0.7,s,!1,!1,!1,12,s,s,!1,""),s)],o),A.e,s,A.d,A.H,0,s,s,A.f)],o))}w=q.d
if(w!=null){v=q.c
u=v==null
t=u?s:B.d(v.gh9(),s,s,!1)
v=u?s:A.dn[A.i.al(v.glS(),23)]
u=B.d(w.gh9(),s,s,!1)
x.push(r.c2c(A.dn[A.i.al(w.glS(),23)],u,v,t))}w=q.f
if(w!=null){v=q.e
u=v==null
t=u?s:B.d(v.gh9(),s,s,!1)
v=u?s:A.dn[A.i.al(v.glS(),23)]
u=B.d(w.gh9(),s,s,!1)
x.push(r.c2c(A.dn[A.i.al(w.glS(),23)],u,v,t))}x.push(A.cL)
r=B.q(d).ax
w=r.cx
r=B.bZ(A.kP,s,s,w==null?r.z:w,s,s,s,s,s,s,s,14,s,s)
w=q.x
x.push(B.W(B.b([r,A.ep,new B.ci(1,A.as,B.u(w.length!==0?w:B.d(q.r.gh9(),s,s,!0),A.eG,!1,!1,s,!1,s,!1,s,!1,!1,!1,!0,0.7,s,!1,!1,!1,12,s,s,!1,""),s)],o),A.e,s,A.dS,A.j,0,s,s,A.f))
return B.a3(!0,A.q,s,s,A.G,s,new B.F(A.m6,B.G(x,A.V,s,A.d,A.j,s,A.f),s),p,0,"",!1,s,s,s,A.d,!1,s,A.ds,!1,!0,s,s,s,s,!1,s,s,s,s,s)},
$S:20};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.cCg,B.o)
w(B.aG,[C.fFM,C.fFN])
x(C.fFO,B.bj)})()
B.au(b.typeUniverse,JSON.parse('{"cCg":{"o":[],"e":[]}}'))
var y={a:B.t("z<e>")}};
(a=>{a["Kj3Gsh4PIE8Tj5zJdBszT1XC8M4="]=a.current})($__dart_deferred_initializers__);