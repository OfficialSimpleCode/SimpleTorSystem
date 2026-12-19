((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,B,F,C={
lny(d){return B.c.dL(D.dmc,new C.ecn(d),new C.eco())},
aao:function aao(d,e,f){this.c=d
this.a=e
this.b=f},
ecn:function ecn(d){this.a=d},
eco:function eco(){},
lun(d){return new C.cnc(d,null)},
cnc:function cnc(d,e){this.c=d
this.a=e},
f1F:function f1F(){},
f1E:function f1E(){},
f1D:function f1D(d){this.a=d},
cYv:function cYv(d,e){this.c=d
this.a=e},
hNu:function hNu(d){this.a=d},
cYw:function cYw(d,e){this.c=d
this.a=e},
cYx:function cYx(d,e){this.c=d
this.a=e},
cYy:function cYy(d,e){this.c=d
this.a=e},
hNv:function hNv(d){this.a=d},
l5t(d){var x
if(d>=1073741824)return B.m.aG(d/1073741824,1)+" GB"
if(d>=1048576)return B.m.aG(d/1048576,1)+" MB"
x=d/1024
return B.m.aG(x,x>=1?0:1)+" KB"},
l5w(d){if(d>=1048576)return B.m.aG(d/1048576,1)+" GB"
if(d>=1024)return B.m.aG(d/1024,1)+" MB"
return B.m.aG(d,d>=1?0:1)+" KB"},
m0F(d){var x,w,v,u,t,s,r,q=y.l,p=y.b,o=A.p(q,p)
for(x=d.gei(d),x=x.gam(x),w=0;x.C();){v=x.gY(x)
u=A.kIq(v.a)
t=v.b.a
if(t<=0)continue;++w
s=D.aVG.h(0,u)
r=s==null?B.bt:B.dn[B.i.al(s,23)]
o.i(0,new E.hv(r,!1,A.d("fileStorageSource_"+u.c,null,null,!0),!1,C.l5t(t)),t/1024)}if(w<2)return A.p(q,p)
return o},
m0s(d){var x,w,v,u,t,s,r=y.l,q=y.b,p=A.p(r,q)
for(x=d.gei(d),x=x.gam(x),w=0;x.C();){v=x.gY(x)
u=C.lny(v.a)
t=v.b.a
if(t<=0)continue;++w
s=D.dR5.h(0,u)
if(s==null)s=B.bt
p.i(0,new E.hv(s,!1,A.d("fileStorageType_"+u.c,null,null,!0),!1,C.l5t(t)),t/1024)}if(w<2)return A.p(r,q)
return p},
l43(d){var x,w
for(x=new A.bC(d,d.r,d.e,A.K(d).j("bC<2>")),w=0;x.C();)w+=x.d
return w},
dN4(d){var x=0,w=A.k(y.a),v
var $async$dN4=A.f(function(e,f){if(e===1)return A.h(f,w)
for(;;)switch(x){case 0:x=3
return A.c(A.aP(d,A.aO("storagePricingSheet","")),$async$dN4)
case 3:if(f!==!0){new A.S(A.d("thereIsProblem",null,null,!0),B.r,B.t,B.u,d,!1,null).v()
x=1
break}A.az("storagePricingSheet")
x=4
return A.c(A.bB(d,null,!0,0.85,!1,0.7,!1,null,!0,!0,null,!0,!0,F.lJc(),1,!0).b5(),$async$dN4)
case 4:v=f
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$dN4,w)}},D,G,E
A=c[0]
B=c[2]
F=c[349]
C=a.updateHolder(c[191],C)
D=c[1073]
G=c[658]
E=c[808]
C.aao.prototype={
O(){return"BusinessFileStorageFileType."+this.b}}
C.cnc.prototype={
k(d){var x=null,w=$.aa?$.dg.p():x
return new A.n(w,x,new A.w(this.c,new C.f1F(),x,x,y.f),x)}}
C.cYv.prototype={
k(d){var x,w,v,u,t,s,r,q,p=null,o=$.x().a.xr.gia(),n=$.cG().b,m=n.p3.h(0,o)
if(m==null)m=0
x=n.p4
w=this.c
v=w.a
u=Math.max(0,v/1048576-m)
t=A.q(d).ax
s=t.CW
t=s==null?t.y:s
s=A.u(A.aCZ(v,2),p,!1,!1,p,!1,p,!1,p,!1,!1,!0,!1,1,p,!1,!1,!1,28,p,p,!1,"")
r=A.d("fileStorageUsageObjectsCount",p,p,!0)
w=B.i.m(w.b)
q=y.e
w=A.b([new A.n(p,6,p,p),s,new A.n(p,4,p,p),A.u(A.a1(r,"COUNT",w),p,!1,!1,p,!1,p,!1,p,!1,!1,!0,!1,0.7,p,!1,!1,!1,12,p,p,!1,"")],q)
if(m>0)B.c.J(w,A.b([new A.n(p,16,p,p),new G.aB0(v,!0,!0,!0,!1,p)],q))
else B.c.J(w,A.b([new A.n(p,12,p,p),A.u(A.d("fileStorageLimitNotConfigured",p,p,!0),p,!1,!1,p,!1,p,!1,p,!1,!1,!0,!1,0.6,p,!1,!1,!1,12,p,p,!1,"")],q))
if(u>0)B.c.J(w,A.b([new A.n(p,16,p,p),this.da0(d,u,u*x)],q))
return A.a3(!0,B.q,p,p,B.G,p,new A.F(B.ft,A.G(w,B.e,p,B.d,B.j,p,B.f),p),t,0,"",!1,p,p,p,B.d,!1,p,p,!0,!0,p,p,p,p,!1,p,p,p,p,p)},
da0(d,e,f){var x=null,w=A.d("fileStorageOverLimitNoteWithCost",x,x,!1),v=A.aCZ(B.m.aL(e*1024*1024),2)
w=A.a1(w,"EXTRA_MB",v)
v=B.m.aG(f,2)
w=A.a1(w,"COST_ILS",v)
return A.a6(x,x,0.3,x,x,A.ej(!1,x,!0,!1,x,!1,A.d("viewPricing",x,x,!1),new C.hNu(d),!0,!1,0.7,B.b3,!1,13,w,x),B.o,x,x,0,!1,x,x,x,x,x,!1,x,x,x,x,x,!1,!1,!1,x)}}
C.cYw.prototype={
k(d){var x,w,v,u,t,s,r,q=null,p=C.m0s(this.c.d)
if(p.a===0)return A.fE()
x=C.l43(p)
w=C.l5w(x)
v=$.aa?650:$.hJ()
u=Math.min($.bf.p()*0.03,$.aq.p()*0.06)
t=Math.min($.bf.p()*0.05,$.aq.p()*0.07)
s=A.q(d).ax
r=s.CW
s=r==null?s.y:r
return E.a_N(!0,s,q,p,u,q,t,!1,13,q,q,q,q,!0,!1,!1,!1,q,25,new A.aX(B.az,q,q,A.G(A.b([A.u(A.d("fileStoragePieByTypeTitle",q,q,!0),q,!1,!1,q,!1,q,!1,q,!1,!1,!1,!0,1,q,!1,!1,!1,16,q,q,!1,"")],y.e),B.V,q,B.d,B.j,q,B.f),q),q,x,w,9,q,!1,!0,v)}}
C.cYx.prototype={
k(d){var x,w,v,u,t,s,r,q=null,p=C.m0F(this.c.c)
if(p.a===0)return A.fE()
x=C.l43(p)
w=C.l5w(x)
v=$.aa?650:$.hJ()
u=Math.min($.bf.p()*0.03,$.aq.p()*0.06)
t=Math.min($.bf.p()*0.05,$.aq.p()*0.07)
s=A.q(d).ax
r=s.CW
s=r==null?s.y:r
return E.a_N(!0,s,q,p,u,q,t,!1,13,q,q,q,q,!0,!1,!1,!1,q,25,new A.aX(B.az,q,q,A.G(A.b([A.u(A.d("fileStoragePieBySourceTitle",q,q,!0),q,!1,!1,q,!1,q,!1,q,!1,!1,!1,!0,1,q,!1,!1,!1,16,q,q,!1,"")],y.e),B.V,q,B.d,B.j,q,B.f),q),q,x,w,9,q,!1,!0,v)}}
C.cYy.prototype={
k(d){var x,w,v=null,u=$.aa?650:$.hJ(),t=A.q(d).ax,s=t.CW
t=s==null?t.y:s
s=y.e
s=A.b([new A.F(B.yS,A.G(A.b([A.u(A.d("fileStorageSourcesExplainTitle",v,v,!0),v,!1,!1,v,!1,v,!1,v,!1,!1,!1,!0,1,v,!1,!1,!1,16,v,v,!1,""),B.e7,A.u(A.d("fileStorageSourcesExplainSubtitle",v,v,!0),v,!1,!1,v,!1,v,!1,v,!1,!1,!1,!0,0.7,v,!1,!1,!1,13,v,v,!1,"")],s),B.V,v,B.d,B.j,v,B.f),v),B.cL],s)
for(x=0;x<4;++x){w=D.dk5[x]
s.push(this.e4F(w.a,w.b,x===0,x===3))}return A.a6(v,v,0.3,v,v,A.G(s,B.V,v,B.d,B.j,v,B.f),B.o,t,v,0,!1,v,v,v,v,v,!1,v,v,B.lx,v,v,!1,!1,!1,u)},
e4F(d,e,f,g){var x=null,w=d.c,v=this.c.c.h(0,w),u=v==null?x:v.a
if(u==null)u=0
v=D.aVG.h(0,d)
if(v==null)v=12
return new A.by(A.ab(!1,x,!0,!0,!0,!1,B.C,x,!0,!1,e,v,!0,x,f,g,x,x,x,A.d("fileStorageSource_"+w,x,x,!0),!1,!1,!1,!0,!1,x,x,x,x,!0,!1,x,!0,!1,x,x,!0,x,x,x,3,A.d("fileStorageSourceExplain_"+w,x,x,!1),!1,!1,x,B.b_,x,x,!1,A.bd(x,x,x,B.E,x,!1,new C.hNv(u),B.Z,x,!1),0.3,x),x,!1,x)}}
var z=a.updateTypes(["B(aao)","aao()"])
C.ecn.prototype={
$1(d){return d.c===this.a},
$S:z+0}
C.eco.prototype={
$0(){return D.a3P},
$S:z+1}
C.f1F.prototype={
$3(d,e,f){var x=null
return A.G(A.b([A.dz(!1,x,B.e,x,A.u(A.d("fileStorageUsageTitle",x,x,!0),x,!1,!1,x,!1,x,!1,x,!1,!1,!0,!1,1,x,!1,!1,!1,16,x,x,!1,""),new C.f1D(d),new C.f1E(),!0,!0,!0,!1,x,x),new A.n(x,5,x,x),new A.F(B.jn,A.u(A.d("fileStorageUsageSubtitle",x,x,!0),B.A,!1,!1,x,!1,x,!1,x,!1,!1,!0,!1,0.7,x,!1,!1,!1,14,x,x,!1,""),x),new C.cYv(e,x),new A.n(x,13,x,x),new C.cYy(e,x),new A.n(x,13,x,x),new C.cYx(e,x),new A.n(x,13,x,x),new C.cYw(e,x),new A.n(x,30,x,x)],y.e),B.e,x,B.d,B.j,x,B.f)},
$S:3008}
C.f1E.prototype={
$0(){},
$S:7}
C.f1D.prototype={
$0(){A.R(this.a,!1).H(null)
return null},
$S:0}
C.hNu.prototype={
$0(){return C.dN4(this.a)},
$S:0}
C.hNv.prototype={
$0(){return A.aCZ(this.a,2)},
$S:3};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.aao,A.ho)
w(A.aH,[C.ecn,C.f1F])
w(A.aG,[C.eco,C.f1E,C.f1D,C.hNu,C.hNv])
w(A.o,[C.cnc,C.cYv,C.cYw,C.cYx,C.cYy])})()
A.au(b.typeUniverse,JSON.parse('{"cnc":{"o":[],"e":[]},"cYv":{"o":[],"e":[]},"cYw":{"o":[],"e":[]},"cYx":{"o":[],"e":[]},"cYy":{"o":[],"e":[]}}'))
var y={l:A.t("hv"),e:A.t("z<e>"),f:A.t("w<a1U>"),b:A.t("ag"),a:A.t("~")};(function constants(){var x=a.makeConstList
D.a3P=new C.aao("other",4,"other")
D.ckg=new A.af(61586,"MaterialIcons",null,!1)
D.eeB=new A.b_(B.vx,D.ckg)
D.ckP=new A.af(62173,"MaterialIcons",null,!1)
D.eeK=new A.b_(B.GP,D.ckP)
D.ee8=new A.b_(B.GQ,B.zb)
D.eft=new A.b_(B.GR,B.wi)
D.dk5=x([D.eeB,D.eeK,D.ee8,D.eft],A.t("z<+(aap,af)>"))
D.alC=new C.aao("image",0,"image")
D.alD=new C.aao("pdf",1,"pdf")
D.alE=new C.aao("spreadsheet",2,"spreadsheet")
D.alF=new C.aao("video",3,"video")
D.dmc=x([D.alC,D.alD,D.alE,D.alF,D.a3P],A.t("z<aao>"))
D.aVG=new A.A([B.vx,22,B.GP,17,B.GQ,1,B.GR,10],A.t("A<aap,y>"))
D.dR5=new A.A([D.alC,B.anv,D.alD,B.aot,D.alE,B.anY,D.alF,B.ank,D.a3P,B.aoi],A.t("A<aao,C>"))})()};
(a=>{a["tsQml0VVWrffztbKV30D9pbV1NM="]=a.current})($__dart_deferred_initializers__);