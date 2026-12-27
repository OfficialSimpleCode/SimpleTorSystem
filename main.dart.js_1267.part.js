((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,B,F,C={
lr6(d){return B.c.dM(D.dnx,new C.ee5(d),new C.ee6())},
aau:function aau(d,e,f){this.c=d
this.a=e
this.b=f},
ee5:function ee5(d){this.a=d},
ee6:function ee6(){},
lxY(d){return new C.coi(d,null)},
coi:function coi(d,e){this.c=d
this.a=e},
f3F:function f3F(){},
f3E:function f3E(){},
f3D:function f3D(d){this.a=d},
cZF:function cZF(d,e){this.c=d
this.a=e},
hPJ:function hPJ(d){this.a=d},
cZG:function cZG(d,e){this.c=d
this.a=e},
cZH:function cZH(d,e){this.c=d
this.a=e},
cZI:function cZI(d,e){this.c=d
this.a=e},
hPK:function hPK(d){this.a=d},
l8O(d){var x
if(d>=1073741824)return B.m.aH(d/1073741824,1)+" GB"
if(d>=1048576)return B.m.aH(d/1048576,1)+" MB"
x=d/1024
return B.m.aH(x,x>=1?0:1)+" KB"},
l8R(d){if(d>=1048576)return B.m.aH(d/1048576,1)+" GB"
if(d>=1024)return B.m.aH(d/1024,1)+" MB"
return B.m.aH(d,d>=1?0:1)+" KB"},
m4h(d){var x,w,v,u,t,s,r,q=y.l,p=y.b,o=A.p(q,p)
for(x=d.gej(d),x=x.gam(x),w=0;x.B();){v=x.gX(x)
u=A.kLE(v.a)
t=v.b.a
if(t<=0)continue;++w
s=D.aWk.h(0,u)
r=s==null?B.bu:B.dr[B.i.al(s,23)]
o.i(0,new E.hy(r,!1,A.d("fileStorageSource_"+u.c,null,null,!0),!1,C.l8O(t)),t/1024)}if(w<2)return A.p(q,p)
return o},
m44(d){var x,w,v,u,t,s,r=y.l,q=y.b,p=A.p(r,q)
for(x=d.gej(d),x=x.gam(x),w=0;x.B();){v=x.gX(x)
u=C.lr6(v.a)
t=v.b.a
if(t<=0)continue;++w
s=D.dSu.h(0,u)
if(s==null)s=B.bu
p.i(0,new E.hy(s,!1,A.d("fileStorageType_"+u.c,null,null,!0),!1,C.l8O(t)),t/1024)}if(w<2)return A.p(r,q)
return p},
l7o(d){var x,w
for(x=new A.bD(d,d.r,d.e,A.K(d).j("bD<2>")),w=0;x.B();)w+=x.d
return w},
dOL(d){var x=0,w=A.k(y.a),v
var $async$dOL=A.f(function(e,f){if(e===1)return A.h(f,w)
for(;;)switch(x){case 0:x=3
return A.c(A.aP(d,A.aO("storagePricingSheet","")),$async$dOL)
case 3:if(f!==!0){new A.S(A.d("thereIsProblem",null,null,!0),B.r,B.t,B.u,d,!1,null).v()
x=1
break}A.az("storagePricingSheet")
x=4
return A.c(A.bC(d,null,!0,0.85,!1,0.7,!1,null,!0,!0,null,!0,!0,F.lML(),1,!0).b5(),$async$dOL)
case 4:v=f
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$dOL,w)}},D,G,E
A=c[0]
B=c[2]
F=c[349]
C=a.updateHolder(c[191],C)
D=c[1073]
G=c[658]
E=c[809]
C.aau.prototype={
O(){return"BusinessFileStorageFileType."+this.b}}
C.coi.prototype={
k(d){var x=null,w=$.a8?$.di.p():x
return new A.n(w,x,new A.w(this.c,new C.f3F(),x,x,y.f),x)}}
C.cZF.prototype={
k(d){var x,w,v,u,t,s,r,q,p=null,o=$.x().a.xr.gic(),n=$.cI().b,m=n.p3.h(0,o)
if(m==null)m=0
x=n.p4
w=this.c
v=w.a
u=Math.max(0,v/1048576-m)
t=A.q(d).ax
s=t.CW
t=s==null?t.y:s
s=A.u(A.aDd(v,2),p,!1,!1,p,!1,p,!1,p,!1,!1,!0,!1,1,p,!1,!1,!1,28,p,p,!1,"")
r=A.d("fileStorageUsageObjectsCount",p,p,!0)
w=B.i.m(w.b)
q=y.e
w=A.b([new A.n(p,6,p,p),s,new A.n(p,4,p,p),A.u(A.a1(r,"COUNT",w),p,!1,!1,p,!1,p,!1,p,!1,!1,!0,!1,0.7,p,!1,!1,!1,12,p,p,!1,"")],q)
if(m>0)B.c.J(w,A.b([new A.n(p,16,p,p),new G.aBf(v,!0,!0,!0,!1,p)],q))
else B.c.J(w,A.b([new A.n(p,12,p,p),A.u(A.d("fileStorageLimitNotConfigured",p,p,!0),p,!1,!1,p,!1,p,!1,p,!1,!1,!0,!1,0.6,p,!1,!1,!1,12,p,p,!1,"")],q))
if(u>0)B.c.J(w,A.b([new A.n(p,16,p,p),this.dbN(d,u,u*x)],q))
return A.a3(!0,B.q,p,p,B.H,p,new A.F(B.fx,A.G(w,B.e,p,B.d,B.j,p,B.f),p),t,0,"",!1,p,p,p,B.d,!1,p,p,!0,!0,p,p,p,p,!1,p,p,p,p,p)},
dbN(d,e,f){var x=null,w=A.d("fileStorageOverLimitNoteWithCost",x,x,!1),v=A.aDd(B.m.aM(e*1024*1024),2)
w=A.a1(w,"EXTRA_MB",v)
v=B.m.aH(f,2)
w=A.a1(w,"COST_ILS",v)
return A.a6(x,x,0.3,x,x,A.ej(!1,x,!0,!1,x,!1,A.d("viewPricing",x,x,!1),new C.hPJ(d),!0,!1,0.7,B.b3,!1,13,w,x),B.o,x,x,0,!1,x,x,x,x,x,!1,x,x,x,x,x,!1,!1,!1,x)}}
C.cZG.prototype={
k(d){var x,w,v,u,t,s,r,q=null,p=C.m44(this.c.d)
if(p.a===0)return A.fH()
x=C.l7o(p)
w=C.l8R(x)
v=$.a8?650:$.hM()
u=Math.min($.bf.p()*0.03,$.aq.p()*0.06)
t=Math.min($.bf.p()*0.05,$.aq.p()*0.07)
s=A.q(d).ax
r=s.CW
s=r==null?s.y:r
return E.a_V(!0,s,q,p,u,q,t,!1,13,q,q,q,q,!0,!1,!1,!1,q,25,new A.aW(B.az,q,q,A.G(A.b([A.u(A.d("fileStoragePieByTypeTitle",q,q,!0),q,!1,!1,q,!1,q,!1,q,!1,!1,!1,!0,1,q,!1,!1,!1,16,q,q,!1,"")],y.e),B.V,q,B.d,B.j,q,B.f),q),q,x,w,9,q,!1,!0,v)}}
C.cZH.prototype={
k(d){var x,w,v,u,t,s,r,q=null,p=C.m4h(this.c.c)
if(p.a===0)return A.fH()
x=C.l7o(p)
w=C.l8R(x)
v=$.a8?650:$.hM()
u=Math.min($.bf.p()*0.03,$.aq.p()*0.06)
t=Math.min($.bf.p()*0.05,$.aq.p()*0.07)
s=A.q(d).ax
r=s.CW
s=r==null?s.y:r
return E.a_V(!0,s,q,p,u,q,t,!1,13,q,q,q,q,!0,!1,!1,!1,q,25,new A.aW(B.az,q,q,A.G(A.b([A.u(A.d("fileStoragePieBySourceTitle",q,q,!0),q,!1,!1,q,!1,q,!1,q,!1,!1,!1,!0,1,q,!1,!1,!1,16,q,q,!1,"")],y.e),B.V,q,B.d,B.j,q,B.f),q),q,x,w,9,q,!1,!0,v)}}
C.cZI.prototype={
k(d){var x,w,v=null,u=$.a8?650:$.hM(),t=A.q(d).ax,s=t.CW
t=s==null?t.y:s
s=y.e
s=A.b([new A.F(B.z0,A.G(A.b([A.u(A.d("fileStorageSourcesExplainTitle",v,v,!0),v,!1,!1,v,!1,v,!1,v,!1,!1,!1,!0,1,v,!1,!1,!1,16,v,v,!1,""),B.dA,A.u(A.d("fileStorageSourcesExplainSubtitle",v,v,!0),v,!1,!1,v,!1,v,!1,v,!1,!1,!1,!0,0.7,v,!1,!1,!1,13,v,v,!1,"")],s),B.V,v,B.d,B.j,v,B.f),v),B.cD],s)
for(x=0;x<4;++x){w=D.dls[x]
s.push(this.e6L(w.a,w.b,x===0,x===3))}return A.a6(v,v,0.3,v,v,A.G(s,B.V,v,B.d,B.j,v,B.f),B.o,t,v,0,!1,v,v,v,v,v,!1,v,v,B.lB,v,v,!1,!1,!1,u)},
e6L(d,e,f,g){var x=null,w=d.c,v=this.c.c.h(0,w),u=v==null?x:v.a
if(u==null)u=0
v=D.aWk.h(0,d)
if(v==null)v=12
return new A.by(A.ab(!1,x,!0,!0,!0,!1,B.C,x,!0,!1,e,v,!0,x,f,g,x,x,x,A.d("fileStorageSource_"+w,x,x,!0),!1,!1,!1,!0,!1,x,x,x,x,!0,!1,x,!0,!1,x,x,!0,x,x,x,x,3,A.d("fileStorageSourceExplain_"+w,x,x,!1),!1,!1,x,B.b_,x,x,!1,A.be(x,x,x,B.E,x,!1,new C.hPK(u),B.Z,x,!1),0.3,x),x,!1,x)}}
var z=a.updateTypes(["B(aau)","aau()"])
C.ee5.prototype={
$1(d){return d.c===this.a},
$S:z+0}
C.ee6.prototype={
$0(){return D.a45},
$S:z+1}
C.f3F.prototype={
$3(d,e,f){var x=null
return A.G(A.b([A.dC(!1,x,B.e,x,A.u(A.d("fileStorageUsageTitle",x,x,!0),x,!1,!1,x,!1,x,!1,x,!1,!1,!0,!1,1,x,!1,!1,!1,16,x,x,!1,""),new C.f3D(d),new C.f3E(),!0,!0,!0,!1,x,x),new A.n(x,5,x,x),new A.F(B.js,A.u(A.d("fileStorageUsageSubtitle",x,x,!0),B.A,!1,!1,x,!1,x,!1,x,!1,!1,!0,!1,0.7,x,!1,!1,!1,14,x,x,!1,""),x),new C.cZF(e,x),new A.n(x,13,x,x),new C.cZI(e,x),new A.n(x,13,x,x),new C.cZH(e,x),new A.n(x,13,x,x),new C.cZG(e,x),new A.n(x,30,x,x)],y.e),B.e,x,B.d,B.j,x,B.f)},
$S:3025}
C.f3E.prototype={
$0(){},
$S:7}
C.f3D.prototype={
$0(){A.R(this.a,!1).H(null)
return null},
$S:0}
C.hPJ.prototype={
$0(){return C.dOL(this.a)},
$S:0}
C.hPK.prototype={
$0(){return A.aDd(this.a,2)},
$S:3};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.aau,A.hq)
w(A.aI,[C.ee5,C.f3F])
w(A.aH,[C.ee6,C.f3E,C.f3D,C.hPJ,C.hPK])
w(A.o,[C.coi,C.cZF,C.cZG,C.cZH,C.cZI])})()
A.av(b.typeUniverse,JSON.parse('{"coi":{"o":[],"e":[]},"cZF":{"o":[],"e":[]},"cZG":{"o":[],"e":[]},"cZH":{"o":[],"e":[]},"cZI":{"o":[],"e":[]}}'))
var y={l:A.t("hy"),e:A.t("z<e>"),f:A.t("w<a23>"),b:A.t("ag"),a:A.t("~")};(function constants(){var x=a.makeConstList
D.a45=new C.aau("other",4,"other")
D.clv=new A.af(61586,"MaterialIcons",null,!1)
D.egf=new A.aZ(B.vG,D.clv)
D.cm3=new A.af(62173,"MaterialIcons",null,!1)
D.egp=new A.aZ(B.H0,D.cm3)
D.efG=new A.aZ(B.H1,B.zj)
D.eh9=new A.aZ(B.H2,B.ws)
D.dls=x([D.egf,D.egp,D.efG,D.eh9],A.t("z<+(aav,af)>"))
D.am8=new C.aau("image",0,"image")
D.am9=new C.aau("pdf",1,"pdf")
D.ama=new C.aau("spreadsheet",2,"spreadsheet")
D.amb=new C.aau("video",3,"video")
D.dnx=x([D.am8,D.am9,D.ama,D.amb,D.a45],A.t("z<aau>"))
D.aWk=new A.A([B.vG,22,B.H0,17,B.H1,1,B.H2,10],A.t("A<aav,y>"))
D.dSu=new A.A([D.am8,B.ao1,D.am9,B.ap_,D.ama,B.aou,D.amb,B.anR,D.a45,B.aoP],A.t("A<aau,C>"))})()};
(a=>{a["bQ9k1RaWkFUHno97zdIdz5cKB5A="]=a.current})($__dart_deferred_initializers__);