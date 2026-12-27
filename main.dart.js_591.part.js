((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,D,E,C={cf8:function cf8(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},eBh:function eBh(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
l6I(d,e,f,g){var x,w,v,u=f.b,t=u===""
if((t?f.a:u).length!==0)x=t?f.a:u
else{u=f.a
x=u.length!==0?u:"customer"}w=g.f
w=w.length!==0?w:"files"
v=C.lZ2(d.e)
return C.l5o(x)+"_"+C.l5o(w)+"_file_"+(e+1)+"."+v},
lZ2(d){var x=d.toLowerCase()
if(B.k.n(x,"jpeg")||B.k.n(x,"jpg"))return"jpg"
if(B.k.n(x,"png"))return"png"
if(B.k.n(x,"gif"))return"gif"
if(B.k.n(x,"webp"))return"webp"
if(B.k.n(x,"bmp"))return"bmp"
if(B.k.n(x,"svg"))return"svg"
if(B.k.n(x,"pdf"))return"pdf"
if(B.k.n(x,"msword")||B.k.n(x,"document"))return"doc"
if(B.k.n(x,"spreadsheet")||B.k.n(x,"excel"))return"xlsx"
if(B.k.n(x,"presentation")||B.k.n(x,"powerpoint"))return"pptx"
if(B.k.n(x,"zip"))return"zip"
if(B.k.n(x,"rar"))return"rar"
if(B.k.n(x,"7z"))return"7z"
if(B.k.n(x,"tar"))return"tar"
if(B.k.n(x,"gzip"))return"gz"
if(B.k.n(x,"csv"))return"csv"
if(B.k.n(x,"plain"))return"txt"
if(B.k.n(x,"json"))return"json"
if(B.k.n(x,"xml"))return"xml"
if(B.k.n(x,"html"))return"html"
if(B.k.n(x,"mp3")||B.k.n(x,"mpeg"))return"mp3"
if(B.k.n(x,"mp4"))return"mp4"
if(B.k.n(x,"wav"))return"wav"
return"bin"},
l5o(d){var x,w=A.b6('[/\\\\:*?"<>|]',!0,!1,!1,!1)
w=A.a1(d,w,"")
x=A.b6("\\s+",!0,!1,!1,!1)
return B.k.a1(A.a1(w,x,"_"))},
baI(d,e,f,g,h,i,j){return C.mNc(d,e,f,g,h,i,j)},
mNc(d,e,f,g,h,i,j){var x=0,w=A.k(y.f),v,u=2,t=[],s,r,q,p,o,n
var $async$baI=A.f(function(k,l){if(k===1){t.push(l)
x=u}for(;;)switch(x){case 0:o=C.l6I(d,e,h,i)
x=f!=null?3:4
break
case 3:x=5
return A.c(E.baH(f,g,o),$async$baI)
case 5:x=1
break
case 4:x=j.length!==0?6:7
break
case 6:u=9
r={}
r.a=null
q=A.R(g,!1)
x=12
return A.c(A.aN("assets/animations/success_animation.json.zip",g,!1,B.N,F.dIH(j).Y(new C.kfL(r),y.e),"",null,q,!0,null,!1,!0,null,!1,B.P,!1).ah(),$async$baI)
case 12:x=r.a!=null?13:15
break
case 13:x=16
return A.c($.aC.glG(),$async$baI)
case 16:if(g.e==null){x=1
break}r=r.a
r.toString
x=17
return A.c(E.baH(r,g,o),$async$baI)
case 17:x=14
break
case 15:if(g.e!=null)new A.S(A.d("failedToDownloadFile",null,null,!0),B.r,B.t,B.u,g,!1,null).v()
case 14:u=2
x=11
break
case 9:u=8
n=t.pop()
s=A.ax(n)
$.aD().aR(0,"Error fetching file: "+A.T(s))
if(g.e!=null)new A.S(A.d("failedToDownloadFile",null,null,!0),B.r,B.t,B.u,g,!1,null).v()
x=11
break
case 8:x=2
break
case 11:x=1
break
case 7:new A.S(A.d("fileNotAvailable",null,null,!0),B.r,B.t,B.u,g,!1,null).v()
case 1:return A.i(v,w)
case 2:return A.h(t.at(-1),w)}})
return A.j($async$baI,w)},
kfL:function kfL(d){this.a=d},
aR6(d,e,f,g,h,i,j){var x=0,w=A.k(y.b),v,u,t
var $async$aR6=A.f(function(k,l){if(k===1)return A.h(l,w)
for(;;)switch(x){case 0:t=i.Q.a
if(t===0){v=null
x=1
break}u=new C.cf8(f,i,B.i.aE(g,0,t-1),d,h,j,null)
t=A.eX($.a8,y.e)
x=6
return A.c(t,$async$aR6)
case 6:x=l?3:5
break
case 3:x=7
return A.c(A.e2(null,u,e,null),$async$aR6)
case 7:x=4
break
case 5:x=8
return A.c(A.ei(u,e,null,null,null),$async$aR6)
case 8:case 4:v=l
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$aR6,w)},
dRW(){var x=$.x().a,w=x.xr.d
return(w==null?x.ch.a:w)>1}},F
J=c[1]
A=c[0]
B=c[2]
D=c[819]
E=c[808]
C=a.updateHolder(c[682],C)
F=c[790]
C.cf8.prototype={
k(a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0=A.b([],y.a),a1=e.d,a2=a1.gIx()
for(x=e.w,w=e.c,v=e.r,u=e.f,t=0;t<a2.length;++t){s=a2[t]
r=u==null?d:u.h(0,t)
q=v.h(0,t)
if(q==null)q=s.x
p=s.gnd(0)
o=C.l6I(s,t,w,a1)
n=r!=null||q.length!==0
m=x==null?d:x.h(0,t)
if(m==null)m=s.at
l=p.length!==0
k=l?p:o
j=s.e
i=s.f
l=l?p:o
a0.push(new D.a_2(k,j,i,r,q,l,n,n?new C.eBh(e,s,t,r,q):d,d,m))}h=$.aJ()
g=h.n3(B.yE)
a1=J.b7(h.a.a)
for(;;){if(!a1.B()){f=!0
break}if(g.n(0,a1.gX(a1))){f=!1
break}}return new D.aHf(a0,e.e,f,!0,d)},
aJs(d,e,f,g,h){return this.e4A(d,e,f,g,h)},
e4A(d,e,f,g,h){var x=0,w=A.k(y.f),v=1,u=[],t=this,s,r,q
var $async$aJs=A.f(function(i,j){if(i===1){u.push(j)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.c(C.baI(e,f,g,d,t.c,t.d,h),$async$aJs)
case 6:v=1
x=5
break
case 3:v=2
q=u.pop()
s=A.ax(q)
$.aD().aR(0,"Error in share/download: "+A.T(s))
if(d.e!=null)new A.S(A.d("failedToShareFile",null,null,!0),B.r,B.t,B.u,d,!1,null).v()
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u.at(-1),w)}})
return A.j($async$aJs,w)}}
var z=a.updateTypes([])
C.eBh.prototype={
$1(d){var x=this
return x.a.aJs(d,x.b,x.c,x.d,x.e)},
$S:53}
C.kfL.prototype={
$1(d){this.a.a=d
return!0},
$S:1426};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.cf8,A.o)
w(A.aI,[C.eBh,C.kfL])})()
A.av(b.typeUniverse,JSON.parse('{"cf8":{"o":[],"e":[]}}'))
var y={a:A.t("z<a_2>"),e:A.t("B"),b:A.t("@"),f:A.t("~")}};
(a=>{a["CcAAmbwVIsyCrlsluXxBBpQXI5c="]=a.current})($__dart_deferred_initializers__);