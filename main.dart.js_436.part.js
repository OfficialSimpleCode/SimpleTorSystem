((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
jAl(d,e){var w,v,u,t,s,r,q,p,o=null
switch(d.a){case 0:w=new A.mZ(45,120,2)
break
case 1:w=new A.mZ(10,30,1)
break
case 2:w=new A.mZ(15,45,2)
break
case 3:w=D.efW
break
default:w=o}v=w.a
u=o
t=o
s=w.b
r=w.c
t=r
u=s
q=v
p=q+C.m.cs(e/1048576/t)
if(p>u)return A.ac(0,0,0,0,0,u)
return A.ac(0,0,0,0,0,p)},
c9x:function c9x(d,e){this.a=d
this.b=e},
a0Q:function a0Q(d,e){this.a=d
this.b=e},
ern:function ern(d,e){this.a=d
this.b=e},
f1o:function f1o(){},
f1s:function f1s(){},
f1q:function f1q(){},
f1r:function f1r(){},
dZJ:function dZJ(){},
fbb:function fbb(){},
hWK:function hWK(){},
aVW:function aVW(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n
_.Q=o
_.as=p
_.at=q
_.ax=r},
dgu:function dgu(){},
dgv:function dgv(){},
dgw:function dgw(){},
kzA(d){var w=0,v=A.k(x.I),u
var $async$kzA=A.f(function(e,f){if(e===1)return A.h(f,v)
for(;;)switch(w){case 0:u=null
w=1
break
case 1:return A.i(u,v)}})
return A.j($async$kzA,v)},
kB2(d){var w=0,v=A.k(x.K),u
var $async$kB2=A.f(function(e,f){if(e===1)return A.h(f,v)
for(;;)switch(w){case 0:u=null
w=1
break
case 1:return A.i(u,v)}})
return A.j($async$kB2,v)},
kB1(d){var w=0,v=A.k(x.K),u
var $async$kB1=A.f(function(e,f){if(e===1)return A.h(f,v)
for(;;)switch(w){case 0:u=null
w=1
break
case 1:return A.i(u,v)}})
return A.j($async$kB1,v)},
dIy(d,e){var w=0,v=A.k(x.R),u,t,s,r,q,p,o
var $async$dIy=A.f(function(f,g){if(f===1)return A.h(g,v)
for(;;)switch(w){case 0:w=3
return A.c(B.dGM(d,null,960,e),$async$dIy)
case 3:q=g
p=q.a
o=q.b
if(p==null){u=null
w=1
break}t=p.a.length
if(t<=e){u=p
w=1
break}s=C.i.aM(C.m.aL(o*e/t*0.8),48e3,3e5)
$.aC().cF("VideoCompress: output "+t+" B over target "+e+" B - final pass at "+s+" bps / 480px")
w=4
return A.c(B.dGM(d,s,480,e),$async$dIy)
case 4:r=g.a
if(r!=null&&r.a.length<t){u=r
w=1
break}u=p
w=1
break
case 1:return A.i(u,v)}})
return A.j($async$dIy,v)},
dGM(d,e,f,g){return B.lSf(d,e,f,g)},
lSf(d,e,f,a0){var w=0,v=A.k(x.s),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$dGM=A.f(function(a1,a2){if(a1===1)return A.h(a2,v)
for(;;)switch(w){case 0:h={}
g=d.length
if(g===0){u=D.b7a
w=1
break}t=b.G
if(!t.MediaRecorder.isTypeSupported("video/mp4")){$.aC().dk(0,"VideoCompress: browser does not support MP4 output, skipping compression")
u=D.b7a
w=1
break}s=new t.Blob(A.b([d],x.f),{type:"video/mp4"})
r=t.URL.createObjectURL(s)
q=A.cq8()
q.src=r
q.muted=!0
q.setAttribute("playsinline","true")
t=new A.bF($.c_,x.z)
p=new A.cF(t,x.B)
o=A.b([],x.O)
h.a=h.b=h.c=null
h.d=3e5
n=new B.jk1(r)
m=x.m
A.kw(q,"error",new B.jk2(p,n),!1,m)
h.b=A.dr(C.P,new B.jk3(p,n))
h.e=null
l=new B.jk7(h)
h.f=!1
A.kw(q,"canplay",new B.jk4(h,p,q,f,e,a0,o,l,n),!1,m)
A.kw(q,"ended",new B.jk5(h,l),!1,m)
q.load()
w=3
return A.c(t,$async$dGM)
case 3:k=a2
h.b.av(0)
t=h.a
if(t!=null)t.av(0)
j=g/1024|0
if(k==null)$.aC().cF("VideoCompress: failed | input: "+j+" KB")
else{t=k.a.length
i=g>0?C.m.aG(100*t/g,0):"0"
$.aC().cF("VideoCompress: input "+j+" KB -> output "+(t/1024|0)+" KB ("+i+"%), mimeType: "+k.b)}u=new A.b_(k,h.d)
w=1
break
case 1:return A.i(u,v)}})
return A.j($async$dGM,v)},
jk1:function jk1(d){this.a=d},
jk2:function jk2(d,e){this.a=d
this.b=e},
jk3:function jk3(d,e){this.a=d
this.b=e},
jk7:function jk7(d){this.a=d},
jk4:function jk4(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
jk6:function jk6(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
jk0:function jk0(d){this.a=d},
jjX:function jjX(d){this.a=d},
jjY:function jjY(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
jjV:function jjV(d,e,f){this.a=d
this.b=e
this.c=f},
jjW:function jjW(d){this.a=d},
jjZ:function jjZ(d,e,f){this.a=d
this.b=e
this.c=f},
jk_:function jk_(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
jk5:function jk5(d,e){this.a=d
this.b=e},
aop(d){switch(d.toLowerCase()){case"jpg":case"jpeg":return"image/jpeg"
case"png":return"image/png"
case"gif":return"image/gif"
case"webp":return"image/webp"
case"heic":return"image/heic"
case"heif":return"image/heif"
case"bmp":return"image/bmp"
case"avif":return"image/avif"
case"tiff":case"tif":return"image/tiff"
case"mp4":return"video/mp4"
case"mov":return"video/quicktime"
case"avi":return"video/x-msvideo"
case"webm":return"video/webm"
case"mkv":return"video/x-matroska"
case"m4v":return"video/x-m4v"
case"3gp":return"video/3gpp"
case"m4a":return"audio/mp4"
case"aac":return"audio/aac"
case"mp3":return"audio/mpeg"
case"wav":return"audio/wav"
case"ogg":return"audio/ogg"
case"pdf":return"application/pdf"
case"doc":return"application/msword"
case"docx":return"application/vnd.openxmlformats-officedocument.wordprocessingml.document"
case"xls":return"application/vnd.ms-excel"
case"xlsx":return"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
case"csv":return"text/csv"
case"txt":return"text/plain"
default:return"application/octet-stream"}}},D
J=c[1]
A=c[0]
C=c[2]
E=c[791]
B=a.updateHolder(c[787],B)
D=c[1420]
B.c9x.prototype={
O(){return"CompressionMediaKind."+this.b}}
B.a0Q.prototype={
gl2(){return this.a}}
B.ern.prototype={
O(){return"CompressedPickKind."+this.b}}
B.f1o.prototype={
a0p(d,e,f){return this.f5d(d,e,f)},
aWV(d,e){return this.a0p(d,e,!0)},
f5d(b5,b6,b7){var w=0,v=A.k(x.b),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4
var $async$a0p=A.f(function(b8,b9){if(b8===1){s.push(b9)
w=t}for(;;)switch(w){case 0:t=4
a3=$.aC()
a4=b6.a
a5=a4.m(0)
a6=a4===C.cfS
a7=a6?"media/gallery":"file browser"
a8=b6.b
a3.cF("[ImageCompression] pickFromFilePicker [fileType="+a5+", branch="+a7+", exts="+A.T(a8)+"]")
w=a6?7:8
break
case 7:q=r.dfH(b6)
a9=b6.x
if(a9==null)a9=b6.c?20:1
p=a9
o=!b7&&!q
a3.cF("[ImageCompression] media pick [allowVideo="+b7+", videosOnly="+A.T(q)+", alreadyResized="+A.T(o)+", compressImages="+b6.z+"]")
a3=$.a2S()
a4=q?A.d("pickVideos",null,null,!0):A.d("addImagesAndFiles",null,null,!1)
a5=b6.d?b6.e:null
w=9
return A.c(a3.f5j(b7,b5,p,a5,a4,q),$async$a0p)
case 9:n=b9
if(J.c8(n)){u=null
w=1
break}m=A.b([],x.i)
l=0,a3=b6.r,a4=b6.y,a5=b6.as,a6=b6.at,a7=b6.w,a8=a7==null
case 10:if(!(l<J.aF(n))){w=12
break}b0=J.O(n,l)
b1=a8?0:a7
w=13
return A.c(r.a66(b0,a4,b6,b5,a3,b1+l,a6,a5),$async$a0p)
case 13:k=b9
if(k!=null)J.cj(m,k)
case 11:++l
w=10
break
case 12:if(q)J.aDZ(m,new B.f1s())
a3=J.aF(m)===0?null:m
u=a3
w=1
break
case 8:if(!b6.c){a3=b6.x
a3=a3!=null&&a3>1
b2=a3}else b2=!0
j=b2
w=14
return A.c($.kMc.p().aWU(j,a8,a4,!0),$async$a0p)
case 14:i=b9
if(i==null||J.c8(i.a)){u=null
w=1
break}a3=b6.x
h=a3!=null&&J.aF(i.a)>a3?J.avu(i.a,a3).cG(0):i.a
g=A.b([],x.i)
a3=J.b8(h),a4=b6.r,a5=b6.w,a6=b6.d,a7=b6.y,a8=a5==null
case 15:if(!a3.C()){w=16
break}f=a3.gY(a3)
e=f.a
if(r.aAE(f.e,b6,b5)){w=15
break}d=f.c
if(d==null||d.length===0){w=15
break}b0=!1
if(a6){b0=C.c.gad(f.b.split("."))
b0=C.c.n(D.aMn,b0.toLowerCase())}w=b0?17:19
break
case 17:a0=J.aF(g)
w=20
return A.c(r.afi(b5,f,d,b6,a0),$async$a0p)
case 20:a1=b9
if(a1!=null)J.cj(g,a1)
w=18
break
case 19:b0=C.c.gad(f.b.split("."))
if(C.c.n(C.K5,b0.toLowerCase())&&a7){b0=C.c.gad(f.b.split("."))
a2=r.af4(d,B.aop(b0))
b0=a8?0:a5
J.cj(g,r.dTM(f,a2,a4,b0+J.aF(g)))}else{b0=a8?0:a5
J.cj(g,r.bbb(r.bXl(f,d,a4,b0+J.aF(g)),b6))}case 18:w=15
break
case 16:a3=J.aF(g)===0?null:g
u=a3
w=1
break
t=2
w=6
break
case 4:t=3
b4=s.pop()
u=null
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$a0p,v)},
aAE(d,e,f){var w,v,u=e.ax
if(u==null||d<=u)return!1
w=C.m.aL(u/1024)
v=A.d("simpleInvoiceFileExceedsMaxSize",null,null,!0)
new A.S(A.a1(v,"MAX_KB",""+w),C.r,C.t,C.u,f,!1,null).v()
return!0},
dDe(d){var w=C.c.gad(d.b.split(".")).toLowerCase()
return C.c.n(D.aMn,w)},
dDM(d){var w=C.c.gad(d.b.split(".")).toLowerCase()
return C.c.n(C.K5,w)},
dfH(d){var w,v,u=d.b
if(u==null||u.length===0)return!1
w=A.a9(u).j("a4<1,m>")
v=A.N(new A.a4(u,new B.f1q(),w),w.j("at.E"))
return C.c.dN(v,new B.f1r())},
af4(d,e){return this.dfp(d,e)},
dfp(d,e){var w=0,v=A.k(x.R),u,t=2,s=[],r=this,q,p,o,n
var $async$af4=A.f(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:o=null
t=4
w=7
return A.c(r.aNP(d).kG(0,B.jAl(D.bVP,d.length)),$async$af4)
case 7:o=g
t=2
w=6
break
case 4:t=3
n=s.pop()
q=A.av(n)
$.aC().aS(0,"[VideoCompression] Web: failed or timed out: "+A.T(q))
o=null
w=6
break
case 3:w=2
break
case 6:if(o!=null&&C.k.bC(o.b.toLowerCase(),"video/mp4")&&o.a.length<d.length){u=o
w=1
break}u=new B.a0Q(d,e)
w=1
break
case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$af4,v)},
afi(d,e,f,g,h){return this.dhp(d,e,f,g,h)},
dhp(d,e,f,g,h){var w=0,v=A.k(x.r),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$afi=A.f(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:k=g.w
j=(k==null?0:k)+h
t=4
k=e.b
C.c.gad(k.split("."))
m=B.aop(C.c.gad(k.split(".")))
q=A.d4x(f,m,k)
w=7
return A.c($.a2S().bkk(d,g.e,q),$async$afi)
case 7:p=a1
w=p!=null?8:9
break
case 8:w=10
return A.c(r.aKE(p,d,g.r,j,g),$async$afi)
case 10:o=a1
if(o==null){u=null
w=1
break}k=r.bbb(o,g)
u=k
w=1
break
case 9:t=2
w=6
break
case 4:t=3
i=s.pop()
n=A.av(i)
$.aC().aS(0,"FileService: Error cropping on web: "+A.T(n))
w=6
break
case 3:w=2
break
case 6:if(r.aAE(f.length,g,d)){u=null
w=1
break}u=r.bbb(r.bXl(e,f,g.r,j),g)
w=1
break
case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$afi,v)},
dTM(d,e,f,g){var w,v,u,t,s
switch(0){case 0:break}w=C.c.gad(d.b.split("."))
v=A.d("video",null,null,!0)
u=this.agQ(v,w.length!==0?w:"mp4",g)
t=new Uint8Array(0)
if(w.length!==0)s=B.aop(w)
else{switch(0){case 0:break}s="video/mp4"}return new E.a5d(t,u,s,0,e,null)},
bXl(d,e,f,g){var w,v,u,t=this,s=null,r=C.c.gad(d.b.split(".")),q=t.dDe(d),p=t.dDM(d)
if(q){w=A.d("image",s,s,!0)
v=t.agQ(w,r.length!==0?r:"jpg",g)}else if(p){w=A.d("video",s,s,!0)
v=t.agQ(w,r.length!==0?r:"mp4",g)}else v=t.dpq(d)
u=r.length!==0?B.aop(r):"application/octet-stream"
return new E.a5d(e,v,u,e.length,s,s)},
agQ(d,e,f){var w,v=C.k.a2(d)
if(C.k.n(v,"."))v=C.c.ga3(v.split("."))
w=f!=null?f+1:1
return v+"_"+w+"."+e},
dpq(d){var w,v,u,t,s=d.b
if(s.length===0){w=d.a
w=w!=null&&w.length!==0}else w=!1
if(w){w=d.a
w.toString
v=C.k.lc(w,A.b6("[/\\\\]",!0,!1,!1,!1))
u=v.length!==0?C.c.gad(v):s}else u=s
if(u.length===0){t=C.c.gad(s.split("."))
s="file_"+Date.now()+"."+t}else s=u
return s},
e2H(d,e,f,g){$.cG()
$.aC().cF("[ImageCompression] \u2717 SKIP downscale [source="+g+", ext="+e+"] \u2192 web platform (web uses the bytes-based branch)")
return!1},
QS(d,e,f){return this.dfn(d,e,f)},
dfn(a4,a5,a6){var w=0,v=A.k(x.R),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$QS=A.f(function(a7,a8){if(a7===1){s.push(a8)
w=t}for(;;)switch(w){case 0:a0=null
a1=new A.uR()
$.a0C()
a1.kY(0)
q=a1
t=4
i=$.aC()
i.cF("[ImageCompression] \u25b6 start [path="+a5+", size="+C.m.aL(a6/1024)+"KB, mime="+a4+"]")
w=7
return A.c(B.kB2(a5),$async$QS)
case 7:a0=a8
if(a0==null||a0.length===0){i.aS(0,"[ImageCompression] \u2717 unreadable file \u2014 the item will be removed [path="+a5+"]")
u=null
w=1
break}p=B.jAl(D.a4R,a6)
h=$.a2S()
g=a0
f=$.cG()
e=f.b.to
w=8
return A.c(h.a7u(g,Math.min(e.a,e.e)).kG(0,p),$async$QS)
case 8:o=a8
if(o!=null){i.cF("[ImageCompression] \u2713 done in "+q.gkO()+"ms: "+C.m.aL(a0.length/1024)+"KB \u2192 "+C.m.aL(o.length/1024)+"KB")
u=new B.a0Q(o,"image/jpeg")
w=1
break}w=9
return A.c(r.bv_(a5),$async$QS)
case 9:n=a8
w=n!=null?10:11
break
case 10:w=12
return A.c(B.kB1(n),$async$QS)
case 12:m=a8
w=m!=null&&!C.a0.gaj(m)?13:14
break
case 13:l=m
t=16
i=f.b.to
w=19
return A.c(h.a7u(m,Math.min(i.a,i.e)).kG(0,B.jAl(D.a4R,m.length)),$async$QS)
case 19:k=a8
if(k!=null&&k.length<J.aF(l))l=k
t=4
w=18
break
case 16:t=15
a2=s.pop()
w=18
break
case 15:w=4
break
case 18:if(J.aF(l)<a0.length){$.aC().cF("[ImageCompression] \u2713 native transcode in "+q.gkO()+"ms: "+C.m.aL(a0.length/1024)+"KB \u2192 "+C.m.aL(J.aF(l)/1024)+"KB")
i=l
u=new B.a0Q(i,"image/jpeg")
w=1
break}case 14:case 11:$.aC().kt(0,y.c+q.gkO()+"ms ("+C.m.aL(a0.length/1024)+"KB) \u2014 see the reason logged above")
i=a0
u=new B.a0Q(i,a4)
w=1
break
t=2
w=6
break
case 4:t=3
a3=s.pop()
j=A.av(a3)
$.aC().aS(0,y.h+q.gkO()+"ms \u2192 "+A.T(j))
if(a0!=null&&!C.a0.gaj(a0)){u=new B.a0Q(a0,a4)
w=1
break}u=null
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$QS,v)},
aBn(d,e){return this.dfm(d,e)},
dfm(d,e){var w=0,v=A.k(x.R),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h
var $async$aBn=A.f(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:i=new A.uR()
$.a0C()
i.kY(0)
r=i
t=4
n=$.aC()
m=d.length
l=""+C.m.aL(m/1024)
n.cF("[ImageCompression] \u25b6 start (bytes) [size="+l+"KB, mime="+e+"]")
q=B.jAl(D.a4R,m)
m=$.a2S()
k=$.cG().b.to
w=7
return A.c(m.a7u(d,Math.min(k.a,k.e)).kG(0,q),$async$aBn)
case 7:p=g
if(p!=null){n.cF("[ImageCompression] \u2713 done in "+r.gkO()+"ms: "+l+"KB \u2192 "+C.m.aL(p.length/1024)+"KB")
u=new B.a0Q(p,"image/jpeg")
w=1
break}n.kt(0,y.c+r.gkO()+"ms ("+l+"KB)")
u=new B.a0Q(d,e)
w=1
break
t=2
w=6
break
case 4:t=3
h=s.pop()
o=A.av(h)
$.aC().aS(0,y.h+r.gkO()+"ms \u2192 "+A.T(o))
u=new B.a0Q(d,e)
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$aBn,v)},
bbb(d,e){var w,v,u,t,s
if(!e.z)return d
w=d.c
v=w.toLowerCase()
if(!C.k.bC(v,"image/")||v==="image/gif")return d
u=$.cG().b.to
u=Math.min(u.a,u.e)
t=d.a
s=t.length
if(s===0||s<=u)return d
u=d.b
$.aC().cF("[ImageCompression] \u2192 web deferred compression ["+C.m.aL(s/1024)+"KB, "+u+"]")
return new E.a5d(new Uint8Array(0),u,w,0,this.aBn(t,w),null)},
a66(d,e,f,g,h,i,j,k){return this.ecQ(d,e,f,g,h,i,j,k)},
ecQ(d,e,a0,a1,a2,a3,a4,a5){var w=0,v=A.k(x.r),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$a66=A.f(function(a6,a7){if(a6===1)return A.h(a7,v)
for(;;)switch(w){case 0:g=d.b
f=g.length
if(f===0||f<3||!C.k.n(g,".")){f=d.c
f===$&&A.a()
if(f.length!==0){s=C.k.lc(f,A.b6("[/\\\\]",!0,!1,!1,!1))
if(s.length!==0){r=C.c.gad(s)
if(C.k.n(r,".")||r.length!==0)g=r}}if(g.length===0||!C.k.n(g,"."))g="image_"+Date.now()+".jpg"}q=C.k.n(g,".")?C.c.gad(g.split(".")).toLowerCase():"jpg"
p=C.c.n(C.K5,q)
if(q.length!==0)o=q
else o=p?"mp4":"jpg"
n=p?A.d("video",null,null,!0):A.d("image",null,null,!0)
m=t.agQ(n,o,a3)
w=p&&e?3:4
break
case 3:w=5
return A.c(d.lM(),$async$a66)
case 5:l=t.af4(a7,B.aop(o))
u=new E.a5d(new Uint8Array(0),m,B.aop(o),0,l,null)
w=1
break
case 4:if(!p){f=d.c
f===$&&A.a()
f=f.length!==0}else f=!1
w=f?6:7
break
case 6:f=d.c
f===$&&A.a()
w=8
return A.c(B.kzA(f),$async$a66)
case 8:k=a7
if(k==null)k=0
if(t.e2H(a0,q,k,"gallery")){f=new Uint8Array(0)
j=B.aop(o)
i=d.c
u=new E.a5d(f,m,j,0,t.QS(B.aop(o),i,k),null)
w=1
break}case 7:w=9
return A.c(d.lM(),$async$a66)
case 9:h=a7
if(p){u=new E.a5d(h,m,B.aop(o),h.length,null,null)
w=1
break}f=h.length
if(t.aAE(f,a0,a1)){u=null
w=1
break}u=new E.a5d(h,m,B.aop(o),f,null,null)
w=1
break
case 1:return A.i(u,v)}})
return A.j($async$a66,v)},
aKE(d,e,f,g,h){return this.ecR(d,e,f,g,h)},
ecR(d,e,f,g,h){var w=0,v=A.k(x.r),u,t=this,s,r,q,p,o,n,m
var $async$aKE=A.f(function(i,j){if(i===1)return A.h(j,v)
for(;;)switch(w){case 0:w=3
return A.c(d.lM(),$async$aKE)
case 3:n=j
m=t.aAE(n.length,h,e)
if(m){u=null
w=1
break}s=d.b
m=s.length
if(m===0||m<3||!C.k.n(s,".")){m=d.c
m===$&&A.a()
if(m.length!==0){r=C.k.lc(m,A.b6("[/\\\\]",!0,!1,!1,!1))
if(r.length!==0){q=C.c.gad(r)
if(C.k.n(q,".")||q.length!==0)s=q}}if(s.length===0||!C.k.n(s,"."))s="image_"+Date.now()+".jpg"}p=C.k.n(s,".")?C.c.gad(s.split(".")):"jpg"
o=A.d("image",null,null,!0)
u=new E.a5d(n,t.agQ(o,p,g),B.aop(p),n.length,null,null)
w=1
break
case 1:return A.i(u,v)}})
return A.j($async$aKE,v)}}
B.dZJ.prototype={}
B.fbb.prototype={
bv_(d){var w=1024
return this.feN(d)},
feN(d){var w=0,v=A.k(x.T),u,t
var $async$bv_=A.f(function(e,f){if(e===1)return A.h(f,v)
for(;;)switch(w){case 0:t=1024
u=null
w=1
break
case 1:return A.i(u,v)}})
return A.j($async$bv_,v)}}
B.hWK.prototype={
aNP(d){return this.epB(d)},
epB(d){var w=0,v=A.k(x.R),u,t=2,s=[],r,q,p,o,n
var $async$aNP=A.f(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:if(d.length===0){u=null
w=1
break}t=4
p=$.cG().b.to
w=7
return A.c(B.dIy(d,Math.min(p.c,p.r)),$async$aNP)
case 7:p=f
u=p
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
r=A.av(n)
q=A.d8(n)
$.aC().aS(0,"[VideoCompression] compressVideoBytes failed: "+A.T(r)+"\n"+A.T(q))
u=null
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$aNP,v)}}
B.aVW.prototype={
esQ(d,e,f){var w=this
return new B.aVW(w.a,w.b,w.c,w.d,w.e,w.f,w.r,w.w,w.x,w.y,w.z,!0,w.as,w.at,f)},
cbm(d){return this.esQ(null,null,d)}}
B.dgu.prototype={}
B.dgv.prototype={}
B.dgw.prototype={}
var z=a.updateTypes(["B(a5d)"])
B.f1s.prototype={
$1(d){return!C.k.bC(d.c,"video/")},
$S:z+0}
B.f1q.prototype={
$1(d){return d.toLowerCase()},
$S:22}
B.f1r.prototype={
$1(d){return C.c.n(C.K5,d)},
$S:14}
B.jk1.prototype={
$0(){b.G.URL.revokeObjectURL(this.a)},
$S:0}
B.jk2.prototype={
$1(d){var w=this.a
if((w.a.a&30)===0){this.b.$0()
w.e2(0,null)}},
$S:19}
B.jk3.prototype={
$0(){var w=this.a
if((w.a.a&30)!==0)return
$.aC().kt(0,"VideoCompress: metadata never arrived (10s) - keeping original")
this.b.$0()
w.e2(0,null)},
$S:0}
B.jk7.prototype={
$0(){var w=this.a,v=w.e
if(v!=null){b.G.window.cancelAnimationFrame(v)
w.e=null}},
$S:0}
B.jk4.prototype={
$1(d){return this.czO(d)},
czO(a9){var w=0,v=A.k(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8
var $async$$1=A.f(function(b1,b2){if(b1===1)return A.h(b2,v)
for(;;)switch(w){case 0:a7=t.b
a8=a7.a
if((a8.a&30)!==0||t.a.f){w=1
break}e=t.a
e.f=!0
d=e.b
if(d!=null)d.av(0)
try{d=t.c
s=d.videoWidth
r=d.videoHeight
if(s<=0||r<=0){a7.e2(0,null)
w=1
break}a0=t.d
q=s>a0?a0:s
p=C.m.aL(r*q/s)
a1=A.axG()
a1.width=q
a1.height=p
o=a1
a2=o.getContext("2d")
n=a2==null?A.ju(a2):a2
m=new B.jk6(e,a7,d,n,q,p)
l=o.captureStream(24)
k=3e5
j=d.duration
a2=t.e
if(a2!=null)k=a2
else if(isFinite(j)&&j>0)k=C.i.aM(C.m.aL(t.f*8*0.85/j),64e3,3e5)
e.d=k
i={mimeType:"video/mp4",videoBitsPerSecond:k}
h=null
try{h=new b.G.MediaRecorder(l,i)}catch(b0){a2=b.G.MediaRecorder
a4={videoBitsPerSecond:k}
h=new a2(l,a4)}e.c=h
a2=t.r
a4=x.m
A.kw(h,"dataavailable",new B.jjX(a2),!1,a4)
a5=t.w
a6=t.x
A.kw(h,"stop",new B.jjY(e,a7,a5,a6,a2),!1,a4)
A.kw(h,"error",new B.jjZ(a7,a5,a6),!1,a4)
h.start(100)
A.hq(d.play(),x.X)
m.$0()
g=d.duration
f=isFinite(g)&&g>0?C.m.fa(g*1.5+10):90
e.a=A.dr(A.ac(0,0,0,0,0,f),new B.jk_(e,a7,f,a5,a6))}catch(b0){t.w.$0()
t.x.$0()
if((a8.a&30)===0)a7.e2(0,null)}case 1:return A.i(u,v)}})
return A.j($async$$1,v)},
$S:1095}
B.jk6.prototype={
$0(){var w,v=this
if((v.b.a.a&30)!==0)return
if(v.c.ended||v.c.paused)return
A.p9(v.d,"drawImage",[v.c,0,0,v.e,v.f])
w=b.G.window.requestAnimationFrame(A.jK(new B.jk0(v)))
v.a.e=w},
$S:0}
B.jk0.prototype={
$1(d){return this.a.$0()},
$S:60}
B.jjX.prototype={
$1(d){var w=d.data
if(w!=null&&w.size>0)this.a.push(w)},
$S:19}
B.jjY.prototype={
$1(d){var w,v,u,t,s,r,q=this,p=q.b
if((p.a.a&30)!==0)return
q.c.$0()
q.d.$0()
t=q.e
if(t.length===0){p.e2(0,null)
return}s=q.a.c
r=s==null?null:s.mimeType
w=r==null?"video/mp4":r
s=b.G
v=new s.Blob(t)
u=new s.FileReader()
s=x.m
A.kw(u,"loadend",new B.jjV(p,u,w),!1,s)
A.kw(u,"error",new B.jjW(p),!1,s)
u.readAsArrayBuffer(v)},
$S:19}
B.jjV.prototype={
$1(d){var w,v,u,t,s=this.a
if((s.a.a&30)!==0)return
u=this.b
if(J.H(u.readyState,2)&&u.result!=null)try{u=u.result
u.toString
w=u
if(!A.rz(w,"ArrayBuffer")){u=A.bk("FileReader result is not an ArrayBuffer")
throw A.P(u)}v=A.aYL(x.a.a(w),0,null)
s.e2(0,new B.a0Q(v,this.c))}catch(t){s.e2(0,null)}else s.e2(0,null)},
$S:19}
B.jjW.prototype={
$1(d){var w=this.a
if((w.a.a&30)===0)w.e2(0,null)},
$S:19}
B.jjZ.prototype={
$1(d){var w=this.a
if((w.a.a&30)===0){this.b.$0()
this.c.$0()
w.e2(0,null)}},
$S:19}
B.jk_.prototype={
$0(){var w,v,u,t=this,s=t.b
if((s.a.a&30)!==0)return
$.aC().kt(0,"VideoCompress: re-encode exceeded "+t.c+"s - keeping original")
t.d.$0()
try{w=t.a
v=w.c
if(v!=null&&J.H(v.state,"recording"))w.c.stop()}catch(u){}t.e.$0()
s.e2(0,null)},
$S:0}
B.jk5.prototype={
$1(d){var w,v
this.b.$0()
w=this.a
v=w.c
if(v!=null&&J.H(v.state,"recording"))w.c.stop()},
$S:19};(function inheritance(){var w=a.mixin,v=a.inheritMany,u=a.inherit
v(A.ho,[B.c9x,B.ern])
v(A.ap,[B.a0Q,B.dgu,B.dZJ,B.fbb,B.hWK,B.aVW])
u(B.dgv,B.dgu)
u(B.dgw,B.dgv)
u(B.f1o,B.dgw)
v(A.aH,[B.f1s,B.f1q,B.f1r,B.jk2,B.jk4,B.jk0,B.jjX,B.jjY,B.jjV,B.jjW,B.jjZ,B.jk5])
v(A.aG,[B.jk1,B.jk3,B.jk7,B.jk6,B.jk_])
w(B.dgu,B.hWK)
w(B.dgv,B.dZJ)
w(B.dgw,B.fbb)})()
var y={c:"[ImageCompression] \u26a0 kept ORIGINAL after ",h:"[ImageCompression] \u2717 failed/timed out after "}
var x=(function rtii(){var w=A.t
return{O:w("z<c4>"),f:w("z<ap>"),i:w("z<a5d>"),m:w("c4"),a:w("arj"),s:w("+(a0Q?,y)"),B:w("cF<a0Q?>"),z:w("bF<a0Q?>"),R:w("a0Q?"),b:w("Z<a5d>?"),X:w("ap?"),r:w("a5d?"),T:w("m?"),K:w("ft?"),I:w("y?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.f6_=new B.ern(0,"video")
D.a4R=new B.c9x(1,"image")
D.bVP=new B.c9x(3,"webVideoOuter")
D.aMn=w(["jpg","jpeg","png","gif","webp","heic","heif","bmp","avif","tiff","tif"],A.t("z<m>"))
D.b7a=new A.b_(null,0)
D.efW=new A.mZ(120,360,0.5)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"mTB","dR7",()=>new B.f1o())})()};
(a=>{a["OyvPhew8EaEr6JIK9wt6i6wfWQU="]=a.current})($__dart_deferred_initializers__);