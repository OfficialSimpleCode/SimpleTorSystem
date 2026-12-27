((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
jDr(d,e){var w,v,u,t,s,r,q,p,o=null
switch(d.a){case 0:w=new A.n_(45,120,2)
break
case 1:w=new A.n_(10,30,1)
break
case 2:w=new A.n_(15,45,2)
break
case 3:w=D.ehC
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
cat:function cat(d,e){this.a=d
this.b=e},
a0X:function a0X(d,e){this.a=d
this.b=e},
eta:function eta(d,e){this.a=d
this.b=e},
f3o:function f3o(){},
f3s:function f3s(){},
f3q:function f3q(){},
f3r:function f3r(){},
e0r:function e0r(){},
fde:function fde(){},
hYZ:function hYZ(){},
aWg:function aWg(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){var _=this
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
dhP:function dhP(){},
dhQ:function dhQ(){},
dhR:function dhR(){},
kCO(d){var w=0,v=A.k(x.I),u
var $async$kCO=A.f(function(e,f){if(e===1)return A.h(f,v)
for(;;)switch(w){case 0:u=null
w=1
break
case 1:return A.i(u,v)}})
return A.j($async$kCO,v)},
kEi(d){var w=0,v=A.k(x.K),u
var $async$kEi=A.f(function(e,f){if(e===1)return A.h(f,v)
for(;;)switch(w){case 0:u=null
w=1
break
case 1:return A.i(u,v)}})
return A.j($async$kEi,v)},
kEh(d){var w=0,v=A.k(x.K),u
var $async$kEh=A.f(function(e,f){if(e===1)return A.h(f,v)
for(;;)switch(w){case 0:u=null
w=1
break
case 1:return A.i(u,v)}})
return A.j($async$kEh,v)},
dKf(d,e){var w=0,v=A.k(x.R),u,t,s,r,q,p,o
var $async$dKf=A.f(function(f,g){if(f===1)return A.h(g,v)
for(;;)switch(w){case 0:w=3
return A.c(B.dIr(d,null,960,e),$async$dKf)
case 3:q=g
p=q.a
o=q.b
if(p==null){u=null
w=1
break}t=p.a.length
if(t<=e){u=p
w=1
break}s=C.i.aE(C.m.aM(o*e/t*0.8),48e3,3e5)
$.aD().cD("VideoCompress: output "+t+" B over target "+e+" B - final pass at "+s+" bps / 480px")
w=4
return A.c(B.dIr(d,s,480,e),$async$dKf)
case 4:r=g.a
if(r!=null&&r.a.length<t){u=r
w=1
break}u=p
w=1
break
case 1:return A.i(u,v)}})
return A.j($async$dKf,v)},
dIr(d,e,f,g){return B.lVR(d,e,f,g)},
lVR(d,e,f,a0){var w=0,v=A.k(x.s),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$dIr=A.f(function(a1,a2){if(a1===1)return A.h(a2,v)
for(;;)switch(w){case 0:h={}
g=d.length
if(g===0){u=D.b7Q
w=1
break}t=b.G
if(!t.MediaRecorder.isTypeSupported("video/mp4")){$.aD().dk(0,"VideoCompress: browser does not support MP4 output, skipping compression")
u=D.b7Q
w=1
break}s=new t.Blob(A.b([d],x.f),{type:"video/mp4"})
r=t.URL.createObjectURL(s)
q=A.crf()
q.src=r
q.muted=!0
q.setAttribute("playsinline","true")
t=new A.bE($.bZ,x.z)
p=new A.cG(t,x.B)
o=A.b([],x.O)
h.a=h.b=h.c=null
h.d=3e5
n=new B.jn0(r)
m=x.m
A.kA(q,"error",new B.jn1(p,n),!1,m)
h.b=A.dt(C.P,new B.jn2(p,n))
h.e=null
l=new B.jn6(h)
h.f=!1
A.kA(q,"canplay",new B.jn3(h,p,q,f,e,a0,o,l,n),!1,m)
A.kA(q,"ended",new B.jn4(h,l),!1,m)
q.load()
w=3
return A.c(t,$async$dIr)
case 3:k=a2
h.b.av(0)
t=h.a
if(t!=null)t.av(0)
j=g/1024|0
if(k==null)$.aD().cD("VideoCompress: failed | input: "+j+" KB")
else{t=k.a.length
i=g>0?C.m.aH(100*t/g,0):"0"
$.aD().cD("VideoCompress: input "+j+" KB -> output "+(t/1024|0)+" KB ("+i+"%), mimeType: "+k.b)}u=new A.aZ(k,h.d)
w=1
break
case 1:return A.i(u,v)}})
return A.j($async$dIr,v)},
jn0:function jn0(d){this.a=d},
jn1:function jn1(d,e){this.a=d
this.b=e},
jn2:function jn2(d,e){this.a=d
this.b=e},
jn6:function jn6(d){this.a=d},
jn3:function jn3(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
jn5:function jn5(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
jn_:function jn_(d){this.a=d},
jmW:function jmW(d){this.a=d},
jmX:function jmX(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
jmU:function jmU(d,e,f){this.a=d
this.b=e
this.c=f},
jmV:function jmV(d){this.a=d},
jmY:function jmY(d,e,f){this.a=d
this.b=e
this.c=f},
jmZ:function jmZ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
jn4:function jn4(d,e){this.a=d
this.b=e},
aoF(d){switch(d.toLowerCase()){case"jpg":case"jpeg":return"image/jpeg"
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
E=c[792]
B=a.updateHolder(c[788],B)
D=c[1420]
B.cat.prototype={
O(){return"CompressionMediaKind."+this.b}}
B.a0X.prototype={
gl5(){return this.a}}
B.eta.prototype={
O(){return"CompressedPickKind."+this.b}}
B.f3o.prototype={
a0M(d,e,f){return this.f7D(d,e,f)},
aXE(d,e){return this.a0M(d,e,!0)},
f7D(b5,b6,b7){var w=0,v=A.k(x.b),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4
var $async$a0M=A.f(function(b8,b9){if(b8===1){s.push(b9)
w=t}for(;;)switch(w){case 0:t=4
a3=$.aD()
a4=b6.a
a5=a4.m(0)
a6=a4===C.ch8
a7=a6?"media/gallery":"file browser"
a8=b6.b
a3.cD("[ImageCompression] pickFromFilePicker [fileType="+a5+", branch="+a7+", exts="+A.T(a8)+"]")
w=a6?7:8
break
case 7:q=r.dhu(b6)
a9=b6.x
if(a9==null)a9=b6.c?20:1
p=a9
o=!b7&&!q
a3.cD("[ImageCompression] media pick [allowVideo="+b7+", videosOnly="+A.T(q)+", alreadyResized="+A.T(o)+", compressImages="+b6.z+"]")
a3=$.a33()
a4=q?A.d("pickVideos",null,null,!0):A.d("addImagesAndFiles",null,null,!1)
a5=b6.d?b6.e:null
w=9
return A.c(a3.f7J(b7,b5,p,a5,a4,q),$async$a0M)
case 9:n=b9
if(J.c8(n)){u=null
w=1
break}m=A.b([],x.i)
l=0,a3=b6.r,a4=b6.y,a5=b6.as,a6=b6.at,a7=b6.w,a8=a7==null
case 10:if(!(l<J.aF(n))){w=12
break}b0=J.O(n,l)
b1=a8?0:a7
w=13
return A.c(r.a6y(b0,a4,b6,b5,a3,b1+l,a6,a5),$async$a0M)
case 13:k=b9
if(k!=null)J.cj(m,k)
case 11:++l
w=10
break
case 12:if(q)J.aEh(m,new B.f3s())
a3=J.aF(m)===0?null:m
u=a3
w=1
break
case 8:if(!b6.c){a3=b6.x
a3=a3!=null&&a3>1
b2=a3}else b2=!0
j=b2
w=14
return A.c($.kPr.p().aXD(j,a8,a4,!0),$async$a0M)
case 14:i=b9
if(i==null||J.c8(i.a)){u=null
w=1
break}a3=b6.x
h=a3!=null&&J.aF(i.a)>a3?J.avJ(i.a,a3).cG(0):i.a
g=A.b([],x.i)
a3=J.b7(h),a4=b6.r,a5=b6.w,a6=b6.d,a7=b6.y,a8=a5==null
case 15:if(!a3.B()){w=16
break}f=a3.gX(a3)
e=f.a
if(r.aBe(f.e,b6,b5)){w=15
break}d=f.c
if(d==null||d.length===0){w=15
break}b0=!1
if(a6){b0=C.c.gad(f.b.split("."))
b0=C.c.n(D.aN0,b0.toLowerCase())}w=b0?17:19
break
case 17:a0=J.aF(g)
w=20
return A.c(r.afL(b5,f,d,b6,a0),$async$a0M)
case 20:a1=b9
if(a1!=null)J.cj(g,a1)
w=18
break
case 19:b0=C.c.gad(f.b.split("."))
if(C.c.n(C.Kf,b0.toLowerCase())&&a7){b0=C.c.gad(f.b.split("."))
a2=r.afx(d,B.aoF(b0))
b0=a8?0:a5
J.cj(g,r.dVR(f,a2,a4,b0+J.aF(g)))}else{b0=a8?0:a5
J.cj(g,r.bc_(r.bYr(f,d,a4,b0+J.aF(g)),b6))}case 18:w=15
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
return A.j($async$a0M,v)},
aBe(d,e,f){var w,v,u=e.ax
if(u==null||d<=u)return!1
w=C.m.aM(u/1024)
v=A.d("simpleInvoiceFileExceedsMaxSize",null,null,!0)
new A.S(A.a1(v,"MAX_KB",""+w),C.r,C.t,C.u,f,!1,null).v()
return!0},
dFb(d){var w=C.c.gad(d.b.split(".")).toLowerCase()
return C.c.n(D.aN0,w)},
dFJ(d){var w=C.c.gad(d.b.split(".")).toLowerCase()
return C.c.n(C.Kf,w)},
dhu(d){var w,v,u=d.b
if(u==null||u.length===0)return!1
w=A.aa(u).j("a4<1,m>")
v=A.N(new A.a4(u,new B.f3q(),w),w.j("au.E"))
return C.c.dN(v,new B.f3r())},
afx(d,e){return this.dhc(d,e)},
dhc(d,e){var w=0,v=A.k(x.R),u,t=2,s=[],r=this,q,p,o,n
var $async$afx=A.f(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:o=null
t=4
w=7
return A.c(r.aOr(d).kn(0,B.jDr(D.bWN,d.length)),$async$afx)
case 7:o=g
t=2
w=6
break
case 4:t=3
n=s.pop()
q=A.ax(n)
$.aD().aR(0,"[VideoCompression] Web: failed or timed out: "+A.T(q))
o=null
w=6
break
case 3:w=2
break
case 6:if(o!=null&&C.k.bC(o.b.toLowerCase(),"video/mp4")&&o.a.length<d.length){u=o
w=1
break}u=new B.a0X(d,e)
w=1
break
case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$afx,v)},
afL(d,e,f,g,h){return this.dje(d,e,f,g,h)},
dje(d,e,f,g,h){var w=0,v=A.k(x.r),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$afL=A.f(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:k=g.w
j=(k==null?0:k)+h
t=4
k=e.b
C.c.gad(k.split("."))
m=B.aoF(C.c.gad(k.split(".")))
q=A.d5K(f,m,k)
w=7
return A.c($.a33().bla(d,g.e,q),$async$afL)
case 7:p=a1
w=p!=null?8:9
break
case 8:w=10
return A.c(r.aLg(p,d,g.r,j,g),$async$afL)
case 10:o=a1
if(o==null){u=null
w=1
break}k=r.bc_(o,g)
u=k
w=1
break
case 9:t=2
w=6
break
case 4:t=3
i=s.pop()
n=A.ax(i)
$.aD().aR(0,"FileService: Error cropping on web: "+A.T(n))
w=6
break
case 3:w=2
break
case 6:if(r.aBe(f.length,g,d)){u=null
w=1
break}u=r.bc_(r.bYr(e,f,g.r,j),g)
w=1
break
case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$afL,v)},
dVR(d,e,f,g){var w,v,u,t,s
switch(0){case 0:break}w=C.c.gad(d.b.split("."))
v=A.d("video",null,null,!0)
u=this.ahj(v,w.length!==0?w:"mp4",g)
t=new Uint8Array(0)
if(w.length!==0)s=B.aoF(w)
else{switch(0){case 0:break}s="video/mp4"}return new E.a5k(t,u,s,0,e,null)},
bYr(d,e,f,g){var w,v,u,t=this,s=null,r=C.c.gad(d.b.split(".")),q=t.dFb(d),p=t.dFJ(d)
if(q){w=A.d("image",s,s,!0)
v=t.ahj(w,r.length!==0?r:"jpg",g)}else if(p){w=A.d("video",s,s,!0)
v=t.ahj(w,r.length!==0?r:"mp4",g)}else v=t.drf(d)
u=r.length!==0?B.aoF(r):"application/octet-stream"
return new E.a5k(e,v,u,e.length,s,s)},
ahj(d,e,f){var w,v=C.k.a1(d)
if(C.k.n(v,"."))v=C.c.ga2(v.split("."))
w=f!=null?f+1:1
return v+"_"+w+"."+e},
drf(d){var w,v,u,t,s=d.b
if(s.length===0){w=d.a
w=w!=null&&w.length!==0}else w=!1
if(w){w=d.a
w.toString
v=C.k.lf(w,A.b6("[/\\\\]",!0,!1,!1,!1))
u=v.length!==0?C.c.gad(v):s}else u=s
if(u.length===0){t=C.c.gad(s.split("."))
s="file_"+Date.now()+"."+t}else s=u
return s},
e4L(d,e,f,g){$.cI()
$.aD().cD("[ImageCompression] \u2717 SKIP downscale [source="+g+", ext="+e+"] \u2192 web platform (web uses the bytes-based branch)")
return!1},
R6(d,e,f){return this.dha(d,e,f)},
dha(a4,a5,a6){var w=0,v=A.k(x.R),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$R6=A.f(function(a7,a8){if(a7===1){s.push(a8)
w=t}for(;;)switch(w){case 0:a0=null
a1=new A.ub()
$.a_I()
a1.kN(0)
q=a1
t=4
i=$.aD()
i.cD("[ImageCompression] \u25b6 start [path="+a5+", size="+C.m.aM(a6/1024)+"KB, mime="+a4+"]")
w=7
return A.c(B.kEi(a5),$async$R6)
case 7:a0=a8
if(a0==null||a0.length===0){i.aR(0,"[ImageCompression] \u2717 unreadable file \u2014 the item will be removed [path="+a5+"]")
u=null
w=1
break}p=B.jDr(D.a57,a6)
h=$.a33()
g=a0
f=$.cI()
e=f.b.to
w=8
return A.c(h.a7W(g,Math.min(e.a,e.e)).kn(0,p),$async$R6)
case 8:o=a8
if(o!=null){i.cD("[ImageCompression] \u2713 done in "+q.gkS()+"ms: "+C.m.aM(a0.length/1024)+"KB \u2192 "+C.m.aM(o.length/1024)+"KB")
u=new B.a0X(o,"image/jpeg")
w=1
break}w=9
return A.c(r.bw3(a5),$async$R6)
case 9:n=a8
w=n!=null?10:11
break
case 10:w=12
return A.c(B.kEh(n),$async$R6)
case 12:m=a8
w=m!=null&&!C.a0.gaj(m)?13:14
break
case 13:l=m
t=16
i=f.b.to
w=19
return A.c(h.a7W(m,Math.min(i.a,i.e)).kn(0,B.jDr(D.a57,m.length)),$async$R6)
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
case 18:if(J.aF(l)<a0.length){$.aD().cD("[ImageCompression] \u2713 native transcode in "+q.gkS()+"ms: "+C.m.aM(a0.length/1024)+"KB \u2192 "+C.m.aM(J.aF(l)/1024)+"KB")
i=l
u=new B.a0X(i,"image/jpeg")
w=1
break}case 14:case 11:$.aD().kp(0,y.c+q.gkS()+"ms ("+C.m.aM(a0.length/1024)+"KB) \u2014 see the reason logged above")
i=a0
u=new B.a0X(i,a4)
w=1
break
t=2
w=6
break
case 4:t=3
a3=s.pop()
j=A.ax(a3)
$.aD().aR(0,y.h+q.gkS()+"ms \u2192 "+A.T(j))
if(a0!=null&&!C.a0.gaj(a0)){u=new B.a0X(a0,a4)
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
return A.j($async$R6,v)},
aBX(d,e){return this.dh9(d,e)},
dh9(d,e){var w=0,v=A.k(x.R),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h
var $async$aBX=A.f(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:i=new A.ub()
$.a_I()
i.kN(0)
r=i
t=4
n=$.aD()
m=d.length
l=""+C.m.aM(m/1024)
n.cD("[ImageCompression] \u25b6 start (bytes) [size="+l+"KB, mime="+e+"]")
q=B.jDr(D.a57,m)
m=$.a33()
k=$.cI().b.to
w=7
return A.c(m.a7W(d,Math.min(k.a,k.e)).kn(0,q),$async$aBX)
case 7:p=g
if(p!=null){n.cD("[ImageCompression] \u2713 done in "+r.gkS()+"ms: "+l+"KB \u2192 "+C.m.aM(p.length/1024)+"KB")
u=new B.a0X(p,"image/jpeg")
w=1
break}n.kp(0,y.c+r.gkS()+"ms ("+l+"KB)")
u=new B.a0X(d,e)
w=1
break
t=2
w=6
break
case 4:t=3
h=s.pop()
o=A.ax(h)
$.aD().aR(0,y.h+r.gkS()+"ms \u2192 "+A.T(o))
u=new B.a0X(d,e)
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$aBX,v)},
bc_(d,e){var w,v,u,t,s
if(!e.z)return d
w=d.c
v=w.toLowerCase()
if(!C.k.bC(v,"image/")||v==="image/gif")return d
u=$.cI().b.to
u=Math.min(u.a,u.e)
t=d.a
s=t.length
if(s===0||s<=u)return d
u=d.b
$.aD().cD("[ImageCompression] \u2192 web deferred compression ["+C.m.aM(s/1024)+"KB, "+u+"]")
return new E.a5k(new Uint8Array(0),u,w,0,this.aBX(t,w),null)},
a6y(d,e,f,g,h,i,j,k){return this.ef5(d,e,f,g,h,i,j,k)},
ef5(d,e,a0,a1,a2,a3,a4,a5){var w=0,v=A.k(x.r),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$a6y=A.f(function(a6,a7){if(a6===1)return A.h(a7,v)
for(;;)switch(w){case 0:g=d.b
f=g.length
if(f===0||f<3||!C.k.n(g,".")){f=d.c
f===$&&A.a()
if(f.length!==0){s=C.k.lf(f,A.b6("[/\\\\]",!0,!1,!1,!1))
if(s.length!==0){r=C.c.gad(s)
if(C.k.n(r,".")||r.length!==0)g=r}}if(g.length===0||!C.k.n(g,"."))g="image_"+Date.now()+".jpg"}q=C.k.n(g,".")?C.c.gad(g.split(".")).toLowerCase():"jpg"
p=C.c.n(C.Kf,q)
if(q.length!==0)o=q
else o=p?"mp4":"jpg"
n=p?A.d("video",null,null,!0):A.d("image",null,null,!0)
m=t.ahj(n,o,a3)
w=p&&e?3:4
break
case 3:w=5
return A.c(d.lR(),$async$a6y)
case 5:l=t.afx(a7,B.aoF(o))
u=new E.a5k(new Uint8Array(0),m,B.aoF(o),0,l,null)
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
return A.c(B.kCO(f),$async$a6y)
case 8:k=a7
if(k==null)k=0
if(t.e4L(a0,q,k,"gallery")){f=new Uint8Array(0)
j=B.aoF(o)
i=d.c
u=new E.a5k(f,m,j,0,t.R6(B.aoF(o),i,k),null)
w=1
break}case 7:w=9
return A.c(d.lR(),$async$a6y)
case 9:h=a7
if(p){u=new E.a5k(h,m,B.aoF(o),h.length,null,null)
w=1
break}f=h.length
if(t.aBe(f,a0,a1)){u=null
w=1
break}u=new E.a5k(h,m,B.aoF(o),f,null,null)
w=1
break
case 1:return A.i(u,v)}})
return A.j($async$a6y,v)},
aLg(d,e,f,g,h){return this.ef6(d,e,f,g,h)},
ef6(d,e,f,g,h){var w=0,v=A.k(x.r),u,t=this,s,r,q,p,o,n,m
var $async$aLg=A.f(function(i,j){if(i===1)return A.h(j,v)
for(;;)switch(w){case 0:w=3
return A.c(d.lR(),$async$aLg)
case 3:n=j
m=t.aBe(n.length,h,e)
if(m){u=null
w=1
break}s=d.b
m=s.length
if(m===0||m<3||!C.k.n(s,".")){m=d.c
m===$&&A.a()
if(m.length!==0){r=C.k.lf(m,A.b6("[/\\\\]",!0,!1,!1,!1))
if(r.length!==0){q=C.c.gad(r)
if(C.k.n(q,".")||q.length!==0)s=q}}if(s.length===0||!C.k.n(s,"."))s="image_"+Date.now()+".jpg"}p=C.k.n(s,".")?C.c.gad(s.split(".")):"jpg"
o=A.d("image",null,null,!0)
u=new E.a5k(n,t.ahj(o,p,g),B.aoF(p),n.length,null,null)
w=1
break
case 1:return A.i(u,v)}})
return A.j($async$aLg,v)}}
B.e0r.prototype={}
B.fde.prototype={
bw3(d){var w=1024
return this.fhh(d)},
fhh(d){var w=0,v=A.k(x.T),u,t
var $async$bw3=A.f(function(e,f){if(e===1)return A.h(f,v)
for(;;)switch(w){case 0:t=1024
u=null
w=1
break
case 1:return A.i(u,v)}})
return A.j($async$bw3,v)}}
B.hYZ.prototype={
aOr(d){return this.erQ(d)},
erQ(d){var w=0,v=A.k(x.R),u,t=2,s=[],r,q,p,o,n
var $async$aOr=A.f(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:if(d.length===0){u=null
w=1
break}t=4
p=$.cI().b.to
w=7
return A.c(B.dKf(d,Math.min(p.c,p.r)),$async$aOr)
case 7:p=f
u=p
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
r=A.ax(n)
q=A.d8(n)
$.aD().aR(0,"[VideoCompression] compressVideoBytes failed: "+A.T(r)+"\n"+A.T(q))
u=null
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.i(u,v)
case 2:return A.h(s.at(-1),v)}})
return A.j($async$aOr,v)}}
B.aWg.prototype={
ev4(d,e,f){var w=this
return new B.aWg(w.a,w.b,w.c,w.d,w.e,w.f,w.r,w.w,w.x,w.y,w.z,!0,w.as,w.at,f)},
ccM(d){return this.ev4(null,null,d)}}
B.dhP.prototype={}
B.dhQ.prototype={}
B.dhR.prototype={}
var z=a.updateTypes(["B(a5k)"])
B.f3s.prototype={
$1(d){return!C.k.bC(d.c,"video/")},
$S:z+0}
B.f3q.prototype={
$1(d){return d.toLowerCase()},
$S:22}
B.f3r.prototype={
$1(d){return C.c.n(C.Kf,d)},
$S:14}
B.jn0.prototype={
$0(){b.G.URL.revokeObjectURL(this.a)},
$S:0}
B.jn1.prototype={
$1(d){var w=this.a
if((w.a.a&30)===0){this.b.$0()
w.e6(0,null)}},
$S:19}
B.jn2.prototype={
$0(){var w=this.a
if((w.a.a&30)!==0)return
$.aD().kp(0,"VideoCompress: metadata never arrived (10s) - keeping original")
this.b.$0()
w.e6(0,null)},
$S:0}
B.jn6.prototype={
$0(){var w=this.a,v=w.e
if(v!=null){b.G.window.cancelAnimationFrame(v)
w.e=null}},
$S:0}
B.jn3.prototype={
$1(d){return this.cBm(d)},
cBm(a9){var w=0,v=A.k(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8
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
if(s<=0||r<=0){a7.e6(0,null)
w=1
break}a0=t.d
q=s>a0?a0:s
p=C.m.aM(r*q/s)
a1=A.axW()
a1.width=q
a1.height=p
o=a1
a2=o.getContext("2d")
n=a2==null?A.jw(a2):a2
m=new B.jn5(e,a7,d,n,q,p)
l=o.captureStream(24)
k=3e5
j=d.duration
a2=t.e
if(a2!=null)k=a2
else if(isFinite(j)&&j>0)k=C.i.aE(C.m.aM(t.f*8*0.85/j),64e3,3e5)
e.d=k
i={mimeType:"video/mp4",videoBitsPerSecond:k}
h=null
try{h=new b.G.MediaRecorder(l,i)}catch(b0){a2=b.G.MediaRecorder
a4={videoBitsPerSecond:k}
h=new a2(l,a4)}e.c=h
a2=t.r
a4=x.m
A.kA(h,"dataavailable",new B.jmW(a2),!1,a4)
a5=t.w
a6=t.x
A.kA(h,"stop",new B.jmX(e,a7,a5,a6,a2),!1,a4)
A.kA(h,"error",new B.jmY(a7,a5,a6),!1,a4)
h.start(100)
A.hs(d.play(),x.X)
m.$0()
g=d.duration
f=isFinite(g)&&g>0?C.m.fc(g*1.5+10):90
e.a=A.dt(A.ac(0,0,0,0,0,f),new B.jmZ(e,a7,f,a5,a6))}catch(b0){t.w.$0()
t.x.$0()
if((a8.a&30)===0)a7.e6(0,null)}case 1:return A.i(u,v)}})
return A.j($async$$1,v)},
$S:924}
B.jn5.prototype={
$0(){var w,v=this
if((v.b.a.a&30)!==0)return
if(v.c.ended||v.c.paused)return
A.pd(v.d,"drawImage",[v.c,0,0,v.e,v.f])
w=b.G.window.requestAnimationFrame(A.jN(new B.jn_(v)))
v.a.e=w},
$S:0}
B.jn_.prototype={
$1(d){return this.a.$0()},
$S:60}
B.jmW.prototype={
$1(d){var w=d.data
if(w!=null&&w.size>0)this.a.push(w)},
$S:19}
B.jmX.prototype={
$1(d){var w,v,u,t,s,r,q=this,p=q.b
if((p.a.a&30)!==0)return
q.c.$0()
q.d.$0()
t=q.e
if(t.length===0){p.e6(0,null)
return}s=q.a.c
r=s==null?null:s.mimeType
w=r==null?"video/mp4":r
s=b.G
v=new s.Blob(t)
u=new s.FileReader()
s=x.m
A.kA(u,"loadend",new B.jmU(p,u,w),!1,s)
A.kA(u,"error",new B.jmV(p),!1,s)
u.readAsArrayBuffer(v)},
$S:19}
B.jmU.prototype={
$1(d){var w,v,u,t,s=this.a
if((s.a.a&30)!==0)return
u=this.b
if(J.H(u.readyState,2)&&u.result!=null)try{u=u.result
u.toString
w=u
if(!A.rF(w,"ArrayBuffer")){u=A.bj("FileReader result is not an ArrayBuffer")
throw A.P(u)}v=A.aZ3(x.a.a(w),0,null)
s.e6(0,new B.a0X(v,this.c))}catch(t){s.e6(0,null)}else s.e6(0,null)},
$S:19}
B.jmV.prototype={
$1(d){var w=this.a
if((w.a.a&30)===0)w.e6(0,null)},
$S:19}
B.jmY.prototype={
$1(d){var w=this.a
if((w.a.a&30)===0){this.b.$0()
this.c.$0()
w.e6(0,null)}},
$S:19}
B.jmZ.prototype={
$0(){var w,v,u,t=this,s=t.b
if((s.a.a&30)!==0)return
$.aD().kp(0,"VideoCompress: re-encode exceeded "+t.c+"s - keeping original")
t.d.$0()
try{w=t.a
v=w.c
if(v!=null&&J.H(v.state,"recording"))w.c.stop()}catch(u){}t.e.$0()
s.e6(0,null)},
$S:0}
B.jn4.prototype={
$1(d){var w,v
this.b.$0()
w=this.a
v=w.c
if(v!=null&&J.H(v.state,"recording"))w.c.stop()},
$S:19};(function inheritance(){var w=a.mixin,v=a.inheritMany,u=a.inherit
v(A.hq,[B.cat,B.eta])
v(A.ao,[B.a0X,B.dhP,B.e0r,B.fde,B.hYZ,B.aWg])
u(B.dhQ,B.dhP)
u(B.dhR,B.dhQ)
u(B.f3o,B.dhR)
v(A.aI,[B.f3s,B.f3q,B.f3r,B.jn1,B.jn3,B.jn_,B.jmW,B.jmX,B.jmU,B.jmV,B.jmY,B.jn4])
v(A.aH,[B.jn0,B.jn2,B.jn6,B.jn5,B.jmZ])
w(B.dhP,B.hYZ)
w(B.dhQ,B.e0r)
w(B.dhR,B.fde)})()
var y={c:"[ImageCompression] \u26a0 kept ORIGINAL after ",h:"[ImageCompression] \u2717 failed/timed out after "}
var x=(function rtii(){var w=A.t
return{O:w("z<c6>"),f:w("z<ao>"),i:w("z<a5k>"),m:w("c6"),a:w("arD"),s:w("+(a0X?,y)"),B:w("cG<a0X?>"),z:w("bE<a0X?>"),R:w("a0X?"),b:w("Z<a5k>?"),X:w("ao?"),r:w("a5k?"),T:w("m?"),K:w("ft?"),I:w("y?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.f87=new B.eta(0,"video")
D.a57=new B.cat(1,"image")
D.bWN=new B.cat(3,"webVideoOuter")
D.aN0=w(["jpg","jpeg","png","gif","webp","heic","heif","bmp","avif","tiff","tif"],A.t("z<m>"))
D.b7Q=new A.aZ(null,0)
D.ehC=new A.n_(120,360,0.5)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"mXj","dSR",()=>new B.f3o())})()};
(a=>{a["tUSMR/1WE3YTsaeegToepmX5l+0="]=a.current})($__dart_deferred_initializers__);