((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,A,C={
a4X(d){var y=d.gaas()/255,x=d.ga2o()/255,w=d.ga6u()/255,v=Math.max(y,Math.max(x,w)),u=v-Math.min(y,Math.min(x,w)),t=d.gnP(d),s=B.l0P(y,x,w,v,u),r=v===0?0:u/v
return new C.alr(t/255,s,r,v)},
alr:function alr(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}}
B=c[0]
A=c[2]
C=a.updateHolder(c[499],C)
C.alr.prototype={
u2(){var y=this,x=y.d,w=y.c*x,v=y.b
return B.l00(y.a,v,w,w*(1-Math.abs(A.m.al(v/60,2)-1)),x-w)},
q(d,e){var y=this
if(e==null)return!1
if(y===e)return!0
return e instanceof C.alr&&e.a===y.a&&e.b===y.b&&e.c===y.c&&e.d===y.d},
gV(d){var y=this
return B.bf(y.a,y.b,y.c,y.d,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b,A.b)},
m(d){var y=this
return"HSVColor("+B.T(y.a)+", "+B.T(y.b)+", "+B.T(y.c)+", "+B.T(y.d)+")"}}
var z=a.updateTypes([]);(function inheritance(){var y=a.inherit
y(C.alr,B.ap)})()};
(a=>{a["rXNusOzSybdSfxZFYigmcxNA5I4="]=a.current})($__dart_deferred_initializers__);