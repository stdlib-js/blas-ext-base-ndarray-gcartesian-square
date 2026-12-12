"use strict";var n=function(a,r){return function(){try{return r||a((r={exports:{}}).exports,r),r.exports}catch(e){throw (r=0, e)}};};var v=n(function(x,s){
var q=require('@stdlib/ndarray-base-numel-dimension/dist'),o=require('@stdlib/ndarray-base-strides/dist'),d=require('@stdlib/ndarray-base-stride/dist'),i=require('@stdlib/ndarray-base-offset/dist'),u=require('@stdlib/ndarray-base-data-buffer/dist'),g=require('@stdlib/blas-ext-base-gcartesian-square/dist').ndarray;function c(a){var r,e,t;return t=a[0],r=a[1],e=o(r,!1),g(q(t,0),u(t),d(t,0),i(t),u(r),e[0],e[1],i(r)),r}s.exports=c
});var f=v();module.exports=f;
/** @license Apache-2.0 */
//# sourceMappingURL=index.js.map
