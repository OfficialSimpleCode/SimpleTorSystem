((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,B,F,C={
lfO(d){return B.c.dH(D.dlC,new C.e9l(d),new C.e9m())},
aa8:function aa8(d,e,f){this.c=d
this.a=e
this.b=f},
e9l:function e9l(d){this.a=d},
e9m:function e9m(){},
lmA(d){return new C.clR(d,null)},
clR:function clR(d,e){this.c=d
this.a=e},
eZp:function eZp(){},
eZo:function eZo(){},
eZn:function eZn(d){this.a=d},
cWT:function cWT(d,e){this.c=d
this.a=e},
hJK:function hJK(d){this.a=d},
cWU:function cWU(d,e){this.c=d
this.a=e},
cWV:function cWV(d,e){this.c=d
this.a=e},
cWW:function cWW(d,e){this.c=d
this.a=e},
hJL:function hJL(d){this.a=d},
kZc(d){var x
if(d>=1073741824)return B.m.aG(d/1073741824,1)+" GB"
if(d>=1048576)return B.m.aG(d/1048576,1)+" MB"
x=d/1024
return B.m.aG(x,x>=1?0:1)+" KB"},
kZf(d){if(d>=1048576)return B.m.aG(d/1048576,1)+" GB"
if(d>=1024)return B.m.aG(d/1024,1)+" MB"
return B.m.aG(d,d>=1?0:1)+" KB"},
lTs(d){var x,w,v,u,t,s,r,q=y.l,p=y.b,o=A.p(q,p)
for(x=d.gek(d),x=x.gap(x),w=0;x.C();){v=x.gZ(x)
u=A.kBJ(v.a)
t=v.b.a
if(t<=0)continue;++w
s=D.aVe.h(0,u)
r=s==null?B.bs:B.dm[B.i.ak(s,23)]
o.i(0,new E.hv(r,!1,A.d("fileStorageSource_"+u.c,null,null,!0),!1,C.kZc(t)),t/1024)}if(w<2)return A.p(q,p)
return o},
lTf(d){var x,w,v,u,t,s,r=y.l,q=y.b,p=A.p(r,q)
for(x=d.gek(d),x=x.gap(x),w=0;x.C();){v=x.gZ(x)
u=C.lfO(v.a)
t=v.b.a
if(t<=0)continue;++w
s=D.dQl.h(0,u)
if(s==null)s=B.bs
p.i(0,new E.hv(s,!1,A.d("fileStorageType_"+u.c,null,null,!0),!1,C.kZc(t)),t/1024)}if(w<2)return A.p(r,q)
return p},
kXS(d){var x,w
for(x=new A.bD(d,d.r,d.e,A.K(d).j("bD<2>")),w=0;x.C();)w+=x.d
return w},
dLh(d){var x=0,w=A.k(y.a),v
var $async$dLh=A.f(function(e,f){if(e===1)return A.h(f,w)
for(;;)switch(x){case 0:x=3
return A.c(A.aP(d,A.aO("storagePricingSheet","")),$async$dLh)
case 3:if(f!==!0){new A.S(A.d("thereIsProblem",null,null,!0),B.r,B.t,B.u,d).v()
x=1
break}A.ay("storagePricingSheet")
x=4
return A.c(A.bB(d,null,!0,0.85,!1,0.7,!1,null,!0,!0,null,!0,!0,F.lBe(),1,!0).b3(),$async$dLh)
case 4:v=f
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$dLh,w)}},D,G,E
A=c[0]
B=c[2]
F=c[349]
C=a.updateHolder(c[191],C)
D=c[1066]
G=c[658]
E=c[804]
C.aa8.prototype={
R(){return"BusinessFileStorageFileType."+this.b}}
C.clR.prototype={
k(d){var x=null,w=$.aa?$.df.p():x
return new A.n(w,x,new A.w(this.c,new C.eZp(),x,x,y.f),x)}}
C.cWT.prototype={
k(d){var x,w,v,u,t,s,r,q,p=null,o=$.x().a.y1.giX(),n=$.cJ().b,m=n.k3.h(0,o)
if(m==null)m=0
x=n.k4
w=this.c
v=w.a
u=Math.max(0,v/1048576-m)
t=A.q(d).ax
s=t.CW
t=s==null?t.y:s
s=A.u(A.aCs(v,2),p,!1,!1,p,!1,p,!1,p,!1,!1,!0,!1,1,p,!1,!1,!1,28,p,p,!1,"")
r=A.d("fileStorageUsageObjectsCount",p,p,!0)
w=B.i.m(w.b)
q=y.e
w=A.b([new A.n(p,6,p,p),s,new A.n(p,4,p,p),A.u(A.a1(r,"COUNT",w),p,!1,!1,p,!1,p,!1,p,!1,!1,!0,!1,0.7,p,!1,!1,!1,12,p,p,!1,"")],q)
if(m>0)B.c.J(w,A.b([new A.n(p,16,p,p),new G.aAC(v,!0,!0,!0,!1,p)],q))
else B.c.J(w,A.b([new A.n(p,12,p,p),A.u(A.d("fileStorageLimitNotConfigured",p,p,!0),p,!1,!1,p,!1,p,!1,p,!1,!1,!0,!1,0.6,p,!1,!1,!1,12,p,p,!1,"")],q))
if(u>0)B.c.J(w,A.b([new A.n(p,16,p,p),this.d7O(d,u,u*x)],q))
return A.a3(!0,B.q,p,p,B.G,p,new A.F(B.fr,A.G(w,B.e,p,B.d,B.j,p,B.f),p),t,0,"",!1,p,p,p,B.d,!1,p,p,!0,!0,p,p,p,p,!1,p,p,p,p,p)},
d7O(d,e,f){var x=null,w=A.d("fileStorageOverLimitNoteWithCost",x,x,!1),v=A.aCs(B.m.aJ(e*1024*1024),2)
w=A.a1(w,"EXTRA_MB",v)
v=B.m.aG(f,2)
w=A.a1(w,"COST_ILS",v)
return A.a5(x,x,0.3,x,x,A.eo(!1,x,!0,!1,x,x,!1,A.d("viewPricing",x,x,!1),new C.hJK(d),!0,!1,0.7,B.b5,!1,13,w,x),B.o,x,x,0,!1,x,x,x,x,x,!1,x,x,x,x,x,!1,!1,!1,x)}}
C.cWU.prototype={
k(d){var x,w,v,u,t,s,r,q=null,p=C.lTf(this.c.d)
if(p.a===0)return A.fE()
x=C.kXS(p)
w=C.kZf(x)
v=$.aa?650:$.hE()
u=Math.min($.bf.p()*0.03,$.aq.p()*0.06)
t=Math.min($.bf.p()*0.05,$.aq.p()*0.07)
s=A.q(d).ax
r=s.CW
s=r==null?s.y:r
return E.a_D(!0,s,q,p,u,q,t,!1,13,q,q,q,q,!0,!1,!1,!1,q,25,new A.aW(B.az,q,q,A.G(A.b([A.u(A.d("fileStoragePieByTypeTitle",q,q,!0),q,!1,!1,q,!1,q,!1,q,!1,!1,!1,!0,1,q,!1,!1,!1,16,q,q,!1,"")],y.e),B.V,q,B.d,B.j,q,B.f),q),q,x,w,9,q,!1,!0,v)}}
C.cWV.prototype={
k(d){var x,w,v,u,t,s,r,q=null,p=C.lTs(this.c.c)
if(p.a===0)return A.fE()
x=C.kXS(p)
w=C.kZf(x)
v=$.aa?650:$.hE()
u=Math.min($.bf.p()*0.03,$.aq.p()*0.06)
t=Math.min($.bf.p()*0.05,$.aq.p()*0.07)
s=A.q(d).ax
r=s.CW
s=r==null?s.y:r
return E.a_D(!0,s,q,p,u,q,t,!1,13,q,q,q,q,!0,!1,!1,!1,q,25,new A.aW(B.az,q,q,A.G(A.b([A.u(A.d("fileStoragePieBySourceTitle",q,q,!0),q,!1,!1,q,!1,q,!1,q,!1,!1,!1,!0,1,q,!1,!1,!1,16,q,q,!1,"")],y.e),B.V,q,B.d,B.j,q,B.f),q),q,x,w,9,q,!1,!0,v)}}
C.cWW.prototype={
k(d){var x,w,v=null,u=$.aa?650:$.hE(),t=A.q(d).ax,s=t.CW
t=s==null?t.y:s
s=y.e
s=A.b([new A.F(B.yH,A.G(A.b([A.u(A.d("fileStorageSourcesExplainTitle",v,v,!0),v,!1,!1,v,!1,v,!1,v,!1,!1,!1,!0,1,v,!1,!1,!1,16,v,v,!1,""),B.e4,A.u(A.d("fileStorageSourcesExplainSubtitle",v,v,!0),v,!1,!1,v,!1,v,!1,v,!1,!1,!1,!0,0.7,v,!1,!1,!1,13,v,v,!1,"")],s),B.V,v,B.d,B.j,v,B.f),v),B.cO],s)
for(x=0;x<4;++x){w=D.djw[x]
s.push(this.e1R(w.a,w.b,x===0,x===3))}return A.a5(v,v,0.3,v,v,A.G(s,B.V,v,B.d,B.j,v,B.f),B.o,t,v,0,!1,v,v,v,v,v,!1,v,v,B.lu,v,v,!1,!1,!1,u)},
e1R(d,e,f,g){var x=null,w=d.c,v=this.c.c.h(0,w),u=v==null?x:v.a
if(u==null)u=0
v=D.aVe.h(0,d)
if(v==null)v=12
return new A.by(A.ab(!1,x,!0,!0,!0,!1,B.C,x,!0,!1,e,v,!0,x,f,g,x,x,x,A.d("fileStorageSource_"+w,x,x,!0),!1,!1,!1,!0,!1,x,x,x,x,!0,!1,x,!0,!1,x,x,!0,x,x,x,3,A.d("fileStorageSourceExplain_"+w,x,x,!1),!1,!1,x,B.b2,x,x,!1,A.bd(x,x,B.E,x,!1,new C.hJL(u),B.Z,x,!1),0.3,x),x,!1,x)}}
var z=a.updateTypes(["B(aa8)","aa8()"])
C.e9l.prototype={
$1(d){return d.c===this.a},
$S:z+0}
C.e9m.prototype={
$0(){return D.a3z},
$S:z+1}
C.eZp.prototype={
$3(d,e,f){var x=null
return A.G(A.b([A.dr(!1,x,B.e,x,A.u(A.d("fileStorageUsageTitle",x,x,!0),x,!1,!1,x,!1,x,!1,x,!1,!1,!0,!1,1,x,!1,!1,!1,16,x,x,!1,""),new C.eZn(d),new C.eZo(),!0,!0,!0,!1,x,x),new A.n(x,5,x,x),new A.F(B.jm,A.u(A.d("fileStorageUsageSubtitle",x,x,!0),B.A,!1,!1,x,!1,x,!1,x,!1,!1,!0,!1,0.7,x,!1,!1,!1,14,x,x,!1,""),x),new C.cWT(e,x),new A.n(x,13,x,x),new C.cWW(e,x),new A.n(x,13,x,x),new C.cWV(e,x),new A.n(x,13,x,x),new C.cWU(e,x),new A.n(x,30,x,x)],y.e),B.e,x,B.d,B.j,x,B.f)},
$S:2940}
C.eZo.prototype={
$0(){},
$S:7}
C.eZn.prototype={
$0(){A.R(this.a,!1).I(null)
return null},
$S:0}
C.hJK.prototype={
$0(){return C.dLh(this.a)},
$S:0}
C.hJL.prototype={
$0(){return A.aCs(this.a,2)},
$S:3};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.aa8,A.hu)
w(A.aH,[C.e9l,C.eZp])
w(A.aF,[C.e9m,C.eZo,C.eZn,C.hJK,C.hJL])
w(A.o,[C.clR,C.cWT,C.cWU,C.cWV,C.cWW])})()
A.at(b.typeUniverse,JSON.parse('{"clR":{"o":[],"e":[]},"cWT":{"o":[],"e":[]},"cWU":{"o":[],"e":[]},"cWV":{"o":[],"e":[]},"cWW":{"o":[],"e":[]}}'))
var y={l:A.t("hv"),e:A.t("A<e>"),f:A.t("w<a1L>"),b:A.t("ag"),a:A.t("~")};(function constants(){var x=a.makeConstList
D.a3z=new C.aa8("other",4,"other")
D.cjJ=new A.af(61586,"MaterialIcons",null,!1)
D.edy=new A.b_(B.vz,D.cjJ)
D.ckh=new A.af(62173,"MaterialIcons",null,!1)
D.edH=new A.b_(B.GB,D.ckh)
D.ed5=new A.b_(B.GC,B.z0)
D.eeq=new A.b_(B.GD,B.wj)
D.djw=x([D.edy,D.edH,D.ed5,D.eeq],A.t("A<+(aa9,af)>"))
D.alf=new C.aa8("image",0,"image")
D.alg=new C.aa8("pdf",1,"pdf")
D.alh=new C.aa8("spreadsheet",2,"spreadsheet")
D.ali=new C.aa8("video",3,"video")
D.dlC=x([D.alf,D.alg,D.alh,D.ali,D.a3z],A.t("A<aa8>"))
D.aVe=new A.z([B.vz,22,B.GB,17,B.GC,1,B.GD,10],A.t("z<aa9,y>"))
D.dQl=new A.z([D.alf,B.an6,D.alg,B.ao3,D.alh,B.any,D.ali,B.amW,D.a3z,B.anT],A.t("z<aa8,C>"))})()};
(a=>{a["VcY4wE4WjTbdqptx/NavhMljGM8="]=a.current})($__dart_deferred_initializers__);