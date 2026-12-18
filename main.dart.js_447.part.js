((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,G,E,H,F,B={
bVc(d,e,f){var x=0,w=A.k(y.y),v,u,t,s,r,q,p
var $async$bVc=A.f(function(g,h){if(g===1)return A.h(h,w)
for(;;)switch(x){case 0:q=A.d("deleteHealthStatement",null,null,!1)
p=J
x=3
return A.c(A.ha(null,A.u(A.d("deleteHealthStatementExplain",null,null,!1),C.A,!1,!1,null,!1,null,!1,null,!1,!1,!1,!1,1,null,!1,!1,!1,14,null,null,!1,""),d,null,new B.jEi(),new B.jEj(),!0,q),$async$bVc)
case 3:if(!p.H(h,!0)||d.e==null){v=!1
x=1
break}q=A.R(d,!1)
u=A.d("healthStatementDeleted",null,null,!1)
p=J
x=4
return A.c(A.aN("assets/animations/delete_animation.json.zip",d,!1,C.N,$.bU().AU($.x().a.rx,e.d,f.a),u,null,q,!0,null,!1,!0,null,!0,C.P,!1).ag(),$async$bVc)
case 4:if(!p.H(h,!0)){v=!1
x=1
break}t=$.afV()
if(t.c){q=t.a
q===$&&A.a()
q=q.a
if(q==null)q=A.b([],y.u)
q=J.h7(q,new B.jEk(f))
s=A.N(q,q.$ti.j("U.E"))}else s=A.b([],y.u)
if(t.c){q=t.a
q===$&&A.a()
q.sl(0,s)}r=e.k4-f.Q
e.k4=r<0?0:r
q=e.k1
u=q==null
q=u?null:q.e
if(q===f.a||u){e.k1=null
t=$.ib()
if(t.box(e.d)){q=t.d
q.a.k1=null
q.t()}A.jWP(e,s)}v=!0
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$bVc,w)},
jEi:function jEi(){},
jEj:function jEj(){},
jEk:function jEk(d){this.a=d},
k1U(d,e,f,g,h){var x=0,w=A.k(y.H),v,u,t,s,r,q,p,o,n,m,l
var $async$k1U=A.f(function(i,j){if(i===1)return A.h(j,w)
for(;;)switch(x){case 0:q=h.r.kh()
p=C.k.cw(C.i.m(A.cP(q)),4,"0")
o=C.k.cw(C.i.m(A.cZ(q)),2,"0")
n=C.k.cw(C.i.m(A.dm(q)),2,"0")
m=f.b
l=m===""
if((l?f.a:m).length!==0)v=l?f.a:m
else{m=f.a
v=m.length!==0?m:"customer"}m=h.e
m=m.length!==0?m:A.d("healthStatement",null,null,!1)
l=A.b6('[/\\\\:*?"<>|]',!0,!1,!1,!1)
l=A.a1(v,l,"")
u=A.b6("\\s+",!0,!1,!1,!1)
l=C.k.a2(A.a1(l,u,"_"))
t=$.aI()
s=t.mU(C.yw)
u=J.pf(t.a.a,s.gfZ(s))
r=!d?null:new B.k1V(f,h,g)
x=2
return A.c(H.b9G(!u,e,l+"_health_statement_"+(p+"-"+o+"-"+n)+".pdf",r,new B.k1W(f,h),m),$async$k1U)
case 2:return A.i(null,w)}})
return A.j($async$k1U,w)},
k1V:function k1V(d,e,f){this.a=d
this.b=e
this.c=f},
k1W:function k1W(d,e){this.a=d
this.b=e},
f1J:function f1J(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.e=d
_.f=!1},
luo(d,e,f){return new B.blY(d,f,e,null)},
blY:function blY(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
dgy:function dgy(){this.c=this.a=null},
iFR:function iFR(){},
jtu(d,e){return B.m_h(d,e)},
m_h(d,e){var x=0,w=A.k(y.H),v,u,t,s,r,q,p,o
var $async$jtu=A.f(function(f,g){if(f===1)return A.h(g,w)
for(;;)switch(x){case 0:r={}
q=$.a5X()
p=q.b
p===$&&A.a()
u=p.a
r.a=null
t=$.bU()
p=$.x().a.rx
s=q.a
s===$&&A.a()
o=J
x=3
return A.c(A.aN("assets/animations/success_animation.json.zip",d,!1,C.N,t.xk$.Sj(p,s.d,e,u.a).Z(new B.jtv(r),y.y),"",null,null,!0,null,!0,!0,null,!1,C.P,!1).ag(),$async$jtu)
case 3:if(!o.H(g,!0)||r.a==null){x=1
break}r=r.a
r.toString
q.eh8(r)
case 1:return A.i(v,w)}})
return A.j($async$jtu,w)},
jtv:function jtv(d){this.a=d},
m7j(d){var x,w,v,u=null,t="healthStatementFilledNoAnswer",s=C.k.a2(d.e)
switch(d.b){case C.mG:x=d.c
if(x==null)return s.length===0?A.d(t,u,u,!1):s
w=A.d(x?"yes":"no",u,u,!1)
return s.length===0?w:w+" \xb7 "+s
case C.nB:x=d.r
x=new A.a4(x,new B.jR3(),A.a9(x).j("a4<1,m>")).wQ(0,new B.jR4())
v=A.N(x,x.$ti.j("U.E"))
return v.length===0?A.d(t,u,u,!1):C.c.bq(v,", ")
case C.xB:return A.d(d.d===!0?"healthStatementFilledChecked":"healthStatementFilledNotChecked",u,u,!1)
default:return s.length===0?A.d(t,u,u,!1):s}},
l7R(d,e){var x,w,v,u,t,s,r,q,p,o=A.b([],y.n),n=A.al(y.N)
if(e==null)x=null
else{w=J.eH(J.c6(e.f))
C.c.aP(w,A.afK())
x=w}if(x==null)x=C.bW
v=x.length
u=y.E
t=0
for(;t<x.length;x.length===v||(0,A.a5)(x),++t){s=x[t]
r=J.fL(s)
q=d.ax.h(0,r.gbp(s))
if(q==null||!n.A(0,r.gbp(s)))continue
o.push(new A.aQ(r.gbp(s),q,u))}for(x=d.ax,x=new A.bw(x,A.K(x).j("bw<1,2>")).gam(0);x.C();){p=x.d
if(n.A(0,p.a))o.push(p)}return o},
mbO(d,e){var x,w,v,u,t,s,r=A.b([],y._),q=A.al(y.N),p=e==null?null:e.gb3T()
if(p==null)p=C.bW
x=p.length
w=0
for(;w<p.length;p.length===x||(0,A.a5)(p),++w){v=p[w]
u=J.fL(v)
t=d.ay.h(0,u.gbp(v))
if(t==null||!q.A(0,u.gbp(v)))continue
r.push(t)}for(p=d.ay,p=new A.bw(p,A.K(p).j("bw<1,2>")).gam(0);p.C();){s=p.d
if(q.A(0,s.a))r.push(s.b)}return r},
m7i(d){var x=A.d("healthStatementFilledAgeUnder",null,null,!1),w=d==null?null:d.c
if(w==null)w=0
return A.a1(x,"NUMBER",""+w)},
m7k(d){var x,w=null,v="DATE",u=d.r,t=u==null?w:u.kh(),s=t==null?"":A.L("dd-MM-yyyy",w).E(t)+" "+A.L("HH:mm",w).E(t),r=C.k.a2(d.f)
if(r.length===0){if(s.length===0)u=A.d("approved",w,w,!1)
else{u=A.d("healthStatementFilledApprovedOn",w,w,!1)
u=A.a1(u,v,s)}return u}u=A.d("healthStatementFilledApprovedBy",w,w,!1)
x=A.a1(u,"NAME",r)
if(s.length===0){u=A.a1(x," \xb7 DATE","")
u=A.a1(u,v,"")}else u=A.a1(x,v,s)
return u},
jR3:function jR3(){},
jR4:function jR4(){},
k1x(d){var x=0,w=A.k(y.H),v,u,t
var $async$k1x=A.f(function(e,f){if(e===1)return A.h(f,w)
for(;;)switch(x){case 0:u=$.a5X()
t=u.b
t===$&&A.a()
v=t.a
t=u.a
t===$&&A.a()
x=2
return A.c(B.k1U(B.l3F(v),d,t,new B.k1y(u),v),$async$k1x)
case 2:if(u.d&&d.e!=null)A.R(d,!1).H(null)
return A.i(null,w)}})
return A.j($async$k1x,w)},
k1y:function k1y(d){this.a=d},
cne:function cne(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
cnf:function cnf(d){this.a=d},
f1G:function f1G(d){this.a=d},
cng:function cng(d,e){this.c=d
this.a=e},
f1H:function f1H(d,e){this.a=d
this.b=e},
cnh:function cnh(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
cni:function cni(d){this.a=d},
f1I:function f1I(d){this.a=d},
cnk:function cnk(d){this.a=d},
f1L:function f1L(d){this.a=d},
cnj:function cnj(d){this.a=d},
f1K:function f1K(d){this.a=d},
cnl:function cnl(d){this.a=d},
f1M:function f1M(d){this.a=d},
blZ:function blZ(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
cnm:function cnm(d){this.a=d},
f1P:function f1P(d){this.a=d},
f1N:function f1N(d){this.a=d},
f1O:function f1O(d,e){this.a=d
this.b=e},
m18(d,e,f,g){if(f||g.length===0)return!0
return d.n(0,g)&&!e.n(0,g)},
l3F(d){var x,w=d.b,v=$.x(),u=v.a.U,t=$.aY().x1$.a.gaY()
t=u.a.n(0,t)
u=v.gdJ()
x=A.K(u).j("ay<1>")
return B.m18(A.cw(new A.ay(u,x),x.j("U.E")),$.aI().mU(C.qC),t,w)},
jEh(d){var x=0,w=A.k(y.H),v,u,t,s
var $async$jEh=A.f(function(e,f){if(e===1)return A.h(f,w)
for(;;)switch(x){case 0:t=$.a5X()
s=t.a
s===$&&A.a()
u=t.b
u===$&&A.a()
x=3
return A.c(B.bVc(d,s,u.a),$async$jEh)
case 3:if(!f||d.e==null){x=1
break}t.d=!0
A.R(d,!1).H(null)
case 1:return A.i(v,w)}})
return A.j($async$jEh,w)}},D,I,K,L,M
J=c[1]
A=c[0]
C=c[2]
G=c[894]
E=c[1297]
H=c[646]
F=c[1298]
B=a.updateHolder(c[151],B)
D=c[1296]
I=c[1243]
K=c[1163]
L=c[696]
M=c[998]
B.f1J.prototype={
glP(){var x=$.x().b,w=this.b
w===$&&A.a()
w=x.h(0,w.a.b)
return w==null?null:w.aB},
axl(d){return this.cMv(d)},
cMv(d){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p,o
var $async$axl=A.f(function(e,f){if(e===1)return A.h(f,w)
for(;;)switch(x){case 0:p=u.e.h(0,d)
o=p==null?null:$.aE.aI$.x.h(0,p)
if(o==null){x=1
break}t=o.gb9()
p=A.rM(o,null)
if(p==null)s=null
else{p=p.d
p.toString
s=p}if(!(t instanceof A.aw)||s==null){x=1
break}r=o.h2(y.j)!=null?0:A.ky()
q=s.ghh()-t.gW(0).b
x=3
return A.c(A.a0c(o,q<=0?0:C.m.aM(r/q,0,1),C.iL,C.bH,C.hS),$async$axl)
case 3:case 1:return A.i(v,w)}})
return A.j($async$axl,w)},
eh8(d){var x,w,v,u=this,t=u.b
t===$&&A.a()
x=t.a
t=d.a
if(t.length!==0&&t!==x.a)return
A.ld(0,0,!0)
t=y.N
w=y.V
v=new A.lp(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,x.x,x.y,x.z,x.Q,x.as,x.at,A.ce(x.ax,t,y.W),A.ce(x.ay,t,y.Q),x.ch,A.ce(x.CW,t,w),x.cx)
v.CW=A.ce(d.d,t,w)
v.cx=d.c
if(u.f){u.b.sl(0,v)
t=u.c
if(t!=null)t.$1(v)}t=u.a
t===$&&A.a()
A.l32(t,v)}}
B.blY.prototype={
R(){return new B.dgy()}}
B.dgy.prototype={
a6(){var x,w,v,u
this.a9()
x=$.a5X()
w=this.a
v=w.c
u=w.d
w=w.e
x.a=v
x.c=w
x.d=!1
x.e.ab(0)
x.b=new A.I(u,$.a_(),y.T)
x.f=!0},
u(){var x,w=$.a5X()
w.f=!1
w.c=null
x=w.b
x===$&&A.a()
x.T$=$.a_()
x.P$=0
this.ae()},
k(d){var x=null,w=this.a.d.e
return A.bX(A.cD(x,x,x,x,x,!1,x,!0,A.u(w.length!==0?w:A.d("healthStatement",x,x,!1),x,!1,!1,x,!1,x,!1,x,!1,!1,!1,!1,1,x,!1,!1,!1,16,x,x,!1,""),!0),x,new A.f3(new B.iFR(),D.cg_,!0,C.e,x),x,!1,x,23,!1,!1,x,!0,!1,x,!0)}}
B.cne.prototype={
k(d){var x,w,v,u,t,s=this,r=null,q=s.d
if(q.length!==0)x=!s.c.d||s.e
else x=!1
w=s.c
v=w.d
u=v?C.aX:C.bM
t=A.b([],y.p)
if(x)t.push(A.kK(!1,u,!0,r,v?C.j2:E.a9p,13,r,q,1,!1,r,C.cx,8,r,!1,r,11.5,!1,0.2,!0))
if(v)t.push(A.u(B.m7k(w),r,!1,!1,r,!1,r,!1,r,!1,!1,!0,!1,0.7,r,!1,!1,!1,12,r,r,!1,""))
return A.e0(C.ai,t,C.Gm,C.a9,C.ai,5,8,r)}}
B.cnf.prototype={
k(d){var x=$.a5X().b
x===$&&A.a()
return new A.w(x,new B.f1G(this),null,null,y.i)}}
B.cng.prototype={
k(d){var x=null
return A.kK(!1,x,!1,x,C.j2,15,x,A.d("healthStatementFilledApprove",x,x,!1),1,!1,new B.f1H(this,d),K.CL,999,x,!1,x,13,!1,0.15,!1)}}
B.cnh.prototype={
k(d){var x=null,w=this.e,v=this.c,u=v.c,t=u?D.clC:D.clB
u=u?0.85:0.45
return A.G(A.b([A.b3(!1,!1,!1,C.d,C.e,x,!0,this.d,w,!1,x,x,8,!1,!0,!0,!1,!0,x,!1,D.auv,new A.ak(t,22,!0,u,!1,!1,!1,x,x),10,x,x,!1,x,!1,x,x,x,13,x,x,x,"",15,x,0,A.u(v.b,x,!1,!1,x,!1,x,!1,x,!1,!1,!0,!1,1,x,!1,!1,!1,14,x,x,!1,"")),new A.h0(47,!w,x,x)],y.p),C.e,x,C.d,C.j,x,C.f)}}
B.cni.prototype={
k(d){var x=$.a5X().b
x===$&&A.a()
return new A.w(x,new B.f1I(this),null,null,y.i)}}
B.cnk.prototype={
k(d){var x=$.a5X().b
x===$&&A.a()
return new A.w(x,new B.f1L(this),null,null,y.i)},
d7X(d){var x,w,v,u=null
if(d==null)return"-"
x=new A.Y(Date.now(),0,!1)
w=A.cP(x)-A.cP(d)
if(A.cZ(x)>=A.cZ(d))x=A.cZ(x)===A.cZ(d)&&A.dm(x)<A.dm(d)
else x=!0
if(x)--w
if(w<0)w=u
v=A.L("dd-MM-yyyy",u).E(d)
if(w==null)x=v
else{x=A.d("healthStatementFilledAge",u,u,!1)
x=v+" \xb7 "+A.a1(x,"NUMBER",A.T(w))}return x}}
B.cnj.prototype={
k(d){var x,w=null,v=$.a5X().b
v===$&&A.a()
x=B.l3F(v.a)
if(!x)return C.b_
return A.a3(!0,C.q,w,w,A.b([A.ab(!1,w,!1,!1,!1,!0,C.C,w,!0,!1,w,0,!0,w,!1,!1,w,w,w,"deleteHealthStatement",!1,!1,!1,!0,!1,w,w,w,new B.f1K(d),!1,!1,w,!1,!1,w,w,!0,w,w,w,w,w,!0,!0,w,C.b_,C.a1,w,!0,w,0.3,w)],y.D),w,w,w,0,"",!1,w,w,w,C.d,!1,w,w,!0,!0,w,w,w,w,!1,w,w,w,w,w)}}
B.cnl.prototype={
k(d){var x=null
return new A.kC(A.eO(x,I.a9b,!1,0.7,!0,x,x,new B.f1M(d),x,x,x,x,A.d("healthStatementFilledViewPdf",x,x,!1)),x,x)}}
B.blZ.prototype={
k(d){var x,w=this,v=null,u=w.e,t=u==null,s=!t,r=s&&!u.d,q=w.x,p=w.y,o=A.u(w.c,v,!1,!1,v,!1,v,!1,v,!1,!1,!1,!1,0.65,v,!1,!1,!1,13,v,v,!1,""),n=y.p,m=A.b([A.u(w.d,v,!1,!1,v,!1,v,!1,v,!1,!1,!0,!1,1,v,!1,!1,!1,15,v,v,!1,"")],n)
if(s)s=u.d||w.r.length!==0
else s=!1
if(s)C.c.J(m,A.b([M.FY,new B.cne(u,w.r,w.w,v)],n))
s=A.G(m,C.V,v,C.d,C.j,v,C.f)
if(t)t=v
else t=u.d?D.e73:new A.F(C.j1,new B.cng(w.f,v),v)
x=A.b3(!1,!1,!1,C.d,C.e,v,!0,q,p,!1,v,v,8,!1,!0,!0,!1,!0,v,!1,D.auv,v,5,v,v,!1,v,!1,v,v,s,13,t,v,v,"",15,v,3,o)
o=A.b([],n)
if(!r)o.push(x)
else o.push(new A.ly(A.W(A.b([new L.aT3(15,A.a6(v,v,0.3,v,v,C.b_,C.o,C.bM,v,0,!1,v,v,v,D.ezR,v,!1,v,v,v,0,v,!1,!1,!1,6),q,p,v),A.aB(x,1)],n),C.bA,v,C.d,C.j,0,v,v,C.f),v))
o.push(new A.h0(15,!p,v,v))
return A.G(o,C.e,v,C.d,C.j,v,C.f)}}
B.cnm.prototype={
k(d){var x=$.a5X().b
x===$&&A.a()
return new A.w(x,new B.f1P(this),null,null,y.i)},
dSu(d){var x,w,v,u,t,s=d.CW,r=new B.f1N(s),q=s.h(0,"age"),p=A.b([],y.D)
if(r.$1("age")){x=A.d("birthDate",null,null,!1)
p.push(this.c2g("age",B.m7i(q),x))}for(x=B.l7R(d,$.a5X().glP()),w=x.length,v=0;v<x.length;x.length===w||(0,A.a5)(x),++v){u=x[v]
t=u.a
if(r.$1(t))p.push(this.e5c(t,u.b.a))}return p},
c2g(d,e,f){var x=null
return A.ab(!1,x,!0,!0,!0,!1,C.C,D.c06,!0,!1,x,0,!0,x,!1,!1,x,x,x,f,!1,!1,!1,!0,!1,x,x,x,new B.f1O(this,d),!1,!1,x,!0,!1,x,x,!0,x,x,x,x,e,!1,!1,x,x,x,1,!1,x,0.3,x)},
e5c(d,e){return this.c2g(d,null,e)}}
var z=a.updateTypes([])
B.jEi.prototype={
$1(d){A.R(d,!1).H(!1)
return null},
$S:4}
B.jEj.prototype={
$1(d){A.R(d,!1).H(!0)
return null},
$S:4}
B.jEk.prototype={
$1(d){return d.a!==this.a.a},
$S:1288}
B.k1V.prototype={
$1(d){return this.cDa(d)},
cDa(d){var x=0,w=A.k(y.y),v,u=this,t
var $async$$1=A.f(function(e,f){if(e===1)return A.h(f,w)
for(;;)switch(x){case 0:x=3
return A.c(B.bVc(d,u.a,u.b),$async$$1)
case 3:t=f
if(t)u.c.$0()
v=t
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$$1,w)},
$S:348}
B.k1W.prototype={
$0(){return $.bU().Kw($.x().a.rx,this.a.d,this.b.a)},
$S:301}
B.iFR.prototype={
$2(d,e){var x=d.h2(y.j)!=null?0:A.ky()
return A.cT(!1,D.dcJ,!0,C.aB,null,new A.D(0,x,0,30+e),!1,null,!1)},
$S:56}
B.jtv.prototype={
$1(d){this.a.a=d
return!0},
$S:3857}
B.jR3.prototype={
$1(d){return C.k.a2(d)},
$S:22}
B.jR4.prototype={
$1(d){return d.length!==0},
$S:14}
B.k1y.prototype={
$0(){return this.a.d=!0},
$S:0}
B.f1G.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=B.l7R(e,$.a5X().glP())
if(l.length===0)return C.b_
x=A.d("healthStatementQuestions",m,m,!1)
w=A.b([],y.p)
for(v=A.tO(l,0,y.E),u=J.b8(v.a),t=v.b,v=new A.le(u,t,A.K(v).j("le<1>")),s=y.O;v.C();){r=v.c
r=r>=0?new A.b_(t+r,u.gY(u)):A.ai(A.fA())
q=r.a
p=r.b
r=p.a
o=e.CW.h(0,r)
n=p.b
n=new B.blZ(n.a,B.m7j(n),e.CW.h(0,r),r,"",!1,q===0,q===l.length-1,new A.aL("health-answer-"+r,s))
w.push(o==null?n:new A.jo(n,$.a5X().e.cW(0,r,F.vA)))}return A.a3(!0,C.q,m,m,C.G,x,A.G(w,C.e,m,C.d,C.j,m,C.f),m,0,"",!1,m,m,m,C.d,!1,m,m,!0,!0,m,m,m,m,!1,m,m,m,m,m)},
$S:596}
B.f1H.prototype={
$0(){return B.jtu(this.b,this.a.c)},
$S:2}
B.f1I.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q=null,p=B.mbO(e,$.a5X().glP())
if(p.length===0)return C.b_
x=A.d("healthStatementConfirmations",q,q,!1)
w=A.b([],y.p)
for(v=A.tO(p,0,y.Q),u=J.b8(v.a),t=v.b,v=new A.le(u,t,A.K(v).j("le<1>"));v.C();){s=v.c
s=s>=0?new A.b_(t+s,u.gY(u)):A.ai(A.fA())
r=s.a
w.push(new B.cnh(s.b,r===0,r===p.length-1,q))}return A.a3(!0,C.q,q,q,C.G,x,A.G(w,C.e,q,C.d,C.j,q,C.f),q,0,"",!1,q,q,q,C.d,!1,q,q,!0,!0,q,q,q,q,!1,q,q,q,q,q)},
$S:596}
B.f1L.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=null,k=e.ch,j=e.CW.h(0,"age"),i=k.gejd(),h=A.b([],y.P),g=k.a
if(C.k.a2(g).length!==0)h.push(new A.aPf(!1,A.d("fullName",l,l,!1),g))
g=k.b
if(C.k.a2(g).length!==0)h.push(new A.aPf(!1,A.d("idNumber",l,l,!1),g))
if(i!=null||j!=null)h.push(new A.aPf(!0,A.d("birthDate",l,l,!1),this.a.d7X(i)))
g=k.d
if(C.k.a2(g).length!==0)h.push(new A.aPf(!1,A.d("address",l,l,!1),g))
if(h.length===0)return C.b_
g=A.d("customerDetails",l,l,!1)
x=A.b([],y.p)
for(w=A.tO(h,0,y.a),v=J.b8(w.a),u=w.b,w=new A.le(v,u,A.K(w).j("le<1>")),t=j==null,s=!t;w.C();){r=w.c
r=r>=0?new A.b_(u+r,v.gY(v)):A.ai(A.fA())
q=r.a
p=r.b
r=p.a
o=r&&s?$.a5X().e.cW(0,"age",F.vA):l
r=r?j:l
n=A.d("healthStatementFilledAgeUnder",l,l,!1)
m=t?l:j.c
if(m==null)m=0
x.push(new A.jo(new B.blZ(p.b,p.c,r,"age",A.a1(n,"NUMBER",""+m),!0,q===0,q===h.length-1,l),o))}return A.a3(!0,C.q,l,l,C.G,g,A.G(x,C.e,l,C.d,C.j,l,C.f),l,0,"",!1,l,l,l,C.d,!1,l,l,!0,!0,l,l,l,l,!1,l,l,l,l,l)},
$S:596}
B.f1K.prototype={
$0(){var x=0,w=A.k(y.H),v,u=this
var $async$$0=A.f(function(d,e){if(d===1)return A.h(e,w)
for(;;)switch(x){case 0:x=3
return A.c(B.jEh(u.a),$async$$0)
case 3:v=e
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$$0,w)},
$S:2}
B.f1M.prototype={
$0(){return B.k1x(this.a)},
$S:2}
B.f1P.prototype={
$3(d,e,f){var x,w,v,u=null
if(e.cx===C.wa)return C.b_
x=this.a.dSu(e)
if(x.length===0)return A.a3(!0,C.q,u,u,C.G,u,A.ej(!1,u,!0,!1,u,!1,u,u,!0,!1,0.7,C.b3,!1,14,A.d("healthStatementFilledAllApproved",u,u,!1),u),u,0,"",!1,u,u,u,C.d,!1,u,u,!0,!0,u,u,u,u,!1,u,u,u,u,u)
w=e.gf4O()
if(w===1)w=A.d("healthStatementFilledBannerOne",u,u,!1)
else{v=A.d("healthStatementFilledBanner",u,u,!1)
w=A.a1(v,"NUMBER",""+w)}return A.a3(!0,C.q,u,u,x,w,u,u,0,"",!1,u,u,u,C.d,!1,u,u,!0,!0,u,u,u,u,!1,u,u,u,u,u)},
$S:596}
B.f1N.prototype={
$1(d){var x=this.a.h(0,d)
return(x==null?null:x.d)===!1},
$S:14}
B.f1O.prototype={
$0(){return $.a5X().axl(this.b)},
$S:2};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.aH,[B.jEi,B.jEj,B.jEk,B.k1V,B.jtv,B.jR3,B.jR4,B.f1G,B.f1I,B.f1L,B.f1P,B.f1N])
x(A.aG,[B.k1W,B.k1y,B.f1H,B.f1K,B.f1M,B.f1O])
w(B.f1J,A.ap)
w(B.blY,A.V)
w(B.dgy,A.X)
w(B.iFR,A.bj)
x(A.o,[B.cne,B.cnf,B.cng,B.cnh,B.cni,B.cnk,B.cnj,B.cnl,B.blZ,B.cnm])})()
A.au(b.typeUniverse,JSON.parse('{"blY":{"V":[],"e":[]},"dgy":{"X":["blY"]},"cne":{"o":[],"e":[]},"cnf":{"o":[],"e":[]},"cng":{"o":[],"e":[]},"cnh":{"o":[],"e":[]},"cni":{"o":[],"e":[]},"cnk":{"o":[],"e":[]},"cnj":{"o":[],"e":[]},"cnl":{"o":[],"e":[]},"blZ":{"o":[],"e":[]},"cnm":{"o":[],"e":[]}}'))
var y=(function rtii(){var x=A.t
return{j:x("mT"),V:x("aHu"),W:x("aHw"),Q:x("aWG"),_:x("z<aWG>"),u:x("z<lp>"),n:x("z<aQ<m,aHw>>"),P:x("z<+isAge,label,value(B,m,m)>"),D:x("z<cA>"),p:x("z<e>"),E:x("aQ<m,aHw>"),a:x("+isAge,label,value(B,m,m)"),N:x("m"),O:x("aL<m>"),i:x("w<lp>"),T:x("I<lp>"),y:x("B"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.c06=new A.ak(E.a9p,20,!1,1,!1,!1,!1,C.bM,null)
D.auv=new A.D(15,11,15,11)
D.cg_=new B.cnl(null)
D.clB=new A.af(63026,"MaterialIcons",null,!1)
D.clC=new A.af(63027,"MaterialIcons",null,!1)
D.cg0=new B.cnm(null)
D.cfZ=new B.cnk(null)
D.cfW=new B.cnf(null)
D.cfX=new B.cni(null)
D.cfY=new B.cnj(null)
D.dcJ=x([D.cg0,D.cfZ,D.cfW,D.cfX,D.cfY,G.f8],y.p)
D.c0l=new A.ak(C.d8,22,!1,1,!1,!1,!1,C.aX,null)
D.e73=new A.F(C.j1,D.c0l,null)
D.ezR=new A.aL("health-answer-attention-strip",y.O)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"mTC","a5X",()=>new B.f1J(A.p(y.N,A.t("jE<X<V>>"))))})()};
(a=>{a["fLoxY0hhIWFQVH+ZeYiE/9WMaVk="]=a.current})($__dart_deferred_initializers__);