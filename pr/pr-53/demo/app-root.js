(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const a of r)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const a={};return r.integrity&&(a.integrity=r.integrity),r.referrerPolicy&&(a.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?a.credentials="include":r.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(r){if(r.ep)return;r.ep=!0;const a=t(r);fetch(r.href,a)}})();function d(s,e,t,n){var r=arguments.length,a=r<3?e:n===null?n=Object.getOwnPropertyDescriptor(e,t):n,o;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")a=Reflect.decorate(s,e,t,n);else for(var f=s.length-1;f>=0;f--)(o=s[f])&&(a=(r<3?o(a):r>3?o(e,t,a):o(e,t))||a);return r>3&&a&&Object.defineProperty(e,t,a),a}function Bt(s,e,t,n){function r(a){return a instanceof t?a:new t(function(o){o(a)})}return new(t||(t=Promise))(function(a,o){function f(v){try{m(n.next(v))}catch(y){o(y)}}function c(v){try{m(n.throw(v))}catch(y){o(y)}}function m(v){v.done?a(v.value):r(v.value).then(f,c)}m((n=n.apply(s,e||[])).next())})}/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ut=window,cr=Ut.ShadowRoot&&(Ut.ShadyCSS===void 0||Ut.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,hr=Symbol(),Gr=new WeakMap;let Di=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==hr)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const t=this.t;if(cr&&e===void 0){const n=t!==void 0&&t.length===1;n&&(e=Gr.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&Gr.set(t,e))}return e}toString(){return this.cssText}};const Ks=s=>new Di(typeof s=="string"?s:s+"",void 0,hr),N=(s,...e)=>{const t=s.length===1?s[0]:e.reduce((n,r,a)=>n+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+s[a+1],s[0]);return new Di(t,s,hr)},Xs=(s,e)=>{cr?s.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet):e.forEach(t=>{const n=document.createElement("style"),r=Ut.litNonce;r!==void 0&&n.setAttribute("nonce",r),n.textContent=t.cssText,s.appendChild(n)})},Yr=cr?s=>s:s=>s instanceof CSSStyleSheet?(e=>{let t="";for(const n of e.cssRules)t+=n.cssText;return Ks(t)})(s):s;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Rn;const Ft=window,qr=Ft.trustedTypes,Zs=qr?qr.emptyScript:"",Kr=Ft.reactiveElementPolyfillSupport,Jn={toAttribute(s,e){switch(e){case Boolean:s=s?Zs:null;break;case Object:case Array:s=s==null?s:JSON.stringify(s)}return s},fromAttribute(s,e){let t=s;switch(e){case Boolean:t=s!==null;break;case Number:t=s===null?null:Number(s);break;case Object:case Array:try{t=JSON.parse(s)}catch{t=null}}return t}},Ii=(s,e)=>e!==s&&(e==e||s==s),xn={attribute:!0,type:String,converter:Jn,reflect:!1,hasChanged:Ii},Qn="finalized";let Ye=class extends HTMLElement{constructor(){super(),this._$Ei=new Map,this.isUpdatePending=!1,this.hasUpdated=!1,this._$El=null,this._$Eu()}static addInitializer(e){var t;this.finalize(),((t=this.h)!==null&&t!==void 0?t:this.h=[]).push(e)}static get observedAttributes(){this.finalize();const e=[];return this.elementProperties.forEach((t,n)=>{const r=this._$Ep(n,t);r!==void 0&&(this._$Ev.set(r,n),e.push(r))}),e}static createProperty(e,t=xn){if(t.state&&(t.attribute=!1),this.finalize(),this.elementProperties.set(e,t),!t.noAccessor&&!this.prototype.hasOwnProperty(e)){const n=typeof e=="symbol"?Symbol():"__"+e,r=this.getPropertyDescriptor(e,n,t);r!==void 0&&Object.defineProperty(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){return{get(){return this[t]},set(r){const a=this[e];this[t]=r,this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)||xn}static finalize(){if(this.hasOwnProperty(Qn))return!1;this[Qn]=!0;const e=Object.getPrototypeOf(this);if(e.finalize(),e.h!==void 0&&(this.h=[...e.h]),this.elementProperties=new Map(e.elementProperties),this._$Ev=new Map,this.hasOwnProperty("properties")){const t=this.properties,n=[...Object.getOwnPropertyNames(t),...Object.getOwnPropertySymbols(t)];for(const r of n)this.createProperty(r,t[r])}return this.elementStyles=this.finalizeStyles(this.styles),!0}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const n=new Set(e.flat(1/0).reverse());for(const r of n)t.unshift(Yr(r))}else e!==void 0&&t.push(Yr(e));return t}static _$Ep(e,t){const n=t.attribute;return n===!1?void 0:typeof n=="string"?n:typeof e=="string"?e.toLowerCase():void 0}_$Eu(){var e;this._$E_=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$Eg(),this.requestUpdate(),(e=this.constructor.h)===null||e===void 0||e.forEach(t=>t(this))}addController(e){var t,n;((t=this._$ES)!==null&&t!==void 0?t:this._$ES=[]).push(e),this.renderRoot!==void 0&&this.isConnected&&((n=e.hostConnected)===null||n===void 0||n.call(e))}removeController(e){var t;(t=this._$ES)===null||t===void 0||t.splice(this._$ES.indexOf(e)>>>0,1)}_$Eg(){this.constructor.elementProperties.forEach((e,t)=>{this.hasOwnProperty(t)&&(this._$Ei.set(t,this[t]),delete this[t])})}createRenderRoot(){var e;const t=(e=this.shadowRoot)!==null&&e!==void 0?e:this.attachShadow(this.constructor.shadowRootOptions);return Xs(t,this.constructor.elementStyles),t}connectedCallback(){var e;this.renderRoot===void 0&&(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),(e=this._$ES)===null||e===void 0||e.forEach(t=>{var n;return(n=t.hostConnected)===null||n===void 0?void 0:n.call(t)})}enableUpdating(e){}disconnectedCallback(){var e;(e=this._$ES)===null||e===void 0||e.forEach(t=>{var n;return(n=t.hostDisconnected)===null||n===void 0?void 0:n.call(t)})}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$EO(e,t,n=xn){var r;const a=this.constructor._$Ep(e,n);if(a!==void 0&&n.reflect===!0){const o=(((r=n.converter)===null||r===void 0?void 0:r.toAttribute)!==void 0?n.converter:Jn).toAttribute(t,n.type);this._$El=e,o==null?this.removeAttribute(a):this.setAttribute(a,o),this._$El=null}}_$AK(e,t){var n;const r=this.constructor,a=r._$Ev.get(e);if(a!==void 0&&this._$El!==a){const o=r.getPropertyOptions(a),f=typeof o.converter=="function"?{fromAttribute:o.converter}:((n=o.converter)===null||n===void 0?void 0:n.fromAttribute)!==void 0?o.converter:Jn;this._$El=a,this[a]=f.fromAttribute(t,o.type),this._$El=null}}requestUpdate(e,t,n){let r=!0;e!==void 0&&(((n=n||this.constructor.getPropertyOptions(e)).hasChanged||Ii)(this[e],t)?(this._$AL.has(e)||this._$AL.set(e,t),n.reflect===!0&&this._$El!==e&&(this._$EC===void 0&&(this._$EC=new Map),this._$EC.set(e,n))):r=!1),!this.isUpdatePending&&r&&(this._$E_=this._$Ej())}async _$Ej(){this.isUpdatePending=!0;try{await this._$E_}catch(t){Promise.reject(t)}const e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){var e;if(!this.isUpdatePending)return;this.hasUpdated,this._$Ei&&(this._$Ei.forEach((r,a)=>this[a]=r),this._$Ei=void 0);let t=!1;const n=this._$AL;try{t=this.shouldUpdate(n),t?(this.willUpdate(n),(e=this._$ES)===null||e===void 0||e.forEach(r=>{var a;return(a=r.hostUpdate)===null||a===void 0?void 0:a.call(r)}),this.update(n)):this._$Ek()}catch(r){throw t=!1,this._$Ek(),r}t&&this._$AE(n)}willUpdate(e){}_$AE(e){var t;(t=this._$ES)===null||t===void 0||t.forEach(n=>{var r;return(r=n.hostUpdated)===null||r===void 0?void 0:r.call(n)}),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$Ek(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$E_}shouldUpdate(e){return!0}update(e){this._$EC!==void 0&&(this._$EC.forEach((t,n)=>this._$EO(n,this[n],t)),this._$EC=void 0),this._$Ek()}updated(e){}firstUpdated(e){}};Ye[Qn]=!0,Ye.elementProperties=new Map,Ye.elementStyles=[],Ye.shadowRootOptions={mode:"open"},Kr==null||Kr({ReactiveElement:Ye}),((Rn=Ft.reactiveElementVersions)!==null&&Rn!==void 0?Rn:Ft.reactiveElementVersions=[]).push("1.6.3");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Cn;const zt=window,Ke=zt.trustedTypes,Xr=Ke?Ke.createPolicy("lit-html",{createHTML:s=>s}):void 0,er="$lit$",Ee=`lit$${(Math.random()+"").slice(9)}$`,Pi="?"+Ee,Js=`<${Pi}>`,Pe=document,Vt=()=>Pe.createComment(""),wt=s=>s===null||typeof s!="object"&&typeof s!="function",Bi=Array.isArray,Qs=s=>Bi(s)||typeof(s==null?void 0:s[Symbol.iterator])=="function",kn=`[ 	
\f\r]`,ct=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Zr=/-->/g,Jr=/>/g,Le=RegExp(`>|${kn}(?:([^\\s"'>=/]+)(${kn}*=${kn}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Qr=/'/g,ei=/"/g,Hi=/^(?:script|style|textarea|title)$/i,Xe=Symbol.for("lit-noChange"),W=Symbol.for("lit-nothing"),ti=new WeakMap,Oe=Pe.createTreeWalker(Pe,129,null,!1);function Ui(s,e){if(!Array.isArray(s)||!s.hasOwnProperty("raw"))throw Error("invalid template strings array");return Xr!==void 0?Xr.createHTML(e):e}const ea=(s,e)=>{const t=s.length-1,n=[];let r,a=e===2?"<svg>":"",o=ct;for(let f=0;f<t;f++){const c=s[f];let m,v,y=-1,T=0;for(;T<c.length&&(o.lastIndex=T,v=o.exec(c),v!==null);)T=o.lastIndex,o===ct?v[1]==="!--"?o=Zr:v[1]!==void 0?o=Jr:v[2]!==void 0?(Hi.test(v[2])&&(r=RegExp("</"+v[2],"g")),o=Le):v[3]!==void 0&&(o=Le):o===Le?v[0]===">"?(o=r??ct,y=-1):v[1]===void 0?y=-2:(y=o.lastIndex-v[2].length,m=v[1],o=v[3]===void 0?Le:v[3]==='"'?ei:Qr):o===ei||o===Qr?o=Le:o===Zr||o===Jr?o=ct:(o=Le,r=void 0);const k=o===Le&&s[f+1].startsWith("/>")?" ":"";a+=o===ct?c+Js:y>=0?(n.push(m),c.slice(0,y)+er+c.slice(y)+Ee+k):c+Ee+(y===-2?(n.push(void 0),f):k)}return[Ui(s,a+(s[t]||"<?>")+(e===2?"</svg>":"")),n]};let tr=class Fi{constructor({strings:e,_$litType$:t},n){let r;this.parts=[];let a=0,o=0;const f=e.length-1,c=this.parts,[m,v]=ea(e,t);if(this.el=Fi.createElement(m,n),Oe.currentNode=this.el.content,t===2){const y=this.el.content,T=y.firstChild;T.remove(),y.append(...T.childNodes)}for(;(r=Oe.nextNode())!==null&&c.length<f;){if(r.nodeType===1){if(r.hasAttributes()){const y=[];for(const T of r.getAttributeNames())if(T.endsWith(er)||T.startsWith(Ee)){const k=v[o++];if(y.push(T),k!==void 0){const nt=r.getAttribute(k.toLowerCase()+er).split(Ee),te=/([.?@])?(.*)/.exec(k);c.push({type:1,index:a,name:te[2],strings:nt,ctor:te[1]==="."?na:te[1]==="?"?ia:te[1]==="@"?sa:Xt})}else c.push({type:6,index:a})}for(const T of y)r.removeAttribute(T)}if(Hi.test(r.tagName)){const y=r.textContent.split(Ee),T=y.length-1;if(T>0){r.textContent=Ke?Ke.emptyScript:"";for(let k=0;k<T;k++)r.append(y[k],Vt()),Oe.nextNode(),c.push({type:2,index:++a});r.append(y[T],Vt())}}}else if(r.nodeType===8)if(r.data===Pi)c.push({type:2,index:a});else{let y=-1;for(;(y=r.data.indexOf(Ee,y+1))!==-1;)c.push({type:7,index:a}),y+=Ee.length-1}a++}}static createElement(e,t){const n=Pe.createElement("template");return n.innerHTML=e,n}};function Ze(s,e,t=s,n){var r,a,o,f;if(e===Xe)return e;let c=n!==void 0?(r=t._$Co)===null||r===void 0?void 0:r[n]:t._$Cl;const m=wt(e)?void 0:e._$litDirective$;return(c==null?void 0:c.constructor)!==m&&((a=c==null?void 0:c._$AO)===null||a===void 0||a.call(c,!1),m===void 0?c=void 0:(c=new m(s),c._$AT(s,t,n)),n!==void 0?((o=(f=t)._$Co)!==null&&o!==void 0?o:f._$Co=[])[n]=c:t._$Cl=c),c!==void 0&&(e=Ze(s,c._$AS(s,e.values),c,n)),e}let ta=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){var t;const{el:{content:n},parts:r}=this._$AD,a=((t=e==null?void 0:e.creationScope)!==null&&t!==void 0?t:Pe).importNode(n,!0);Oe.currentNode=a;let o=Oe.nextNode(),f=0,c=0,m=r[0];for(;m!==void 0;){if(f===m.index){let v;m.type===2?v=new zi(o,o.nextSibling,this,e):m.type===1?v=new m.ctor(o,m.name,m.strings,this,e):m.type===6&&(v=new aa(o,this,e)),this._$AV.push(v),m=r[++c]}f!==(m==null?void 0:m.index)&&(o=Oe.nextNode(),f++)}return Oe.currentNode=Pe,a}v(e){let t=0;for(const n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(e,n,t),t+=n.strings.length-2):n._$AI(e[t])),t++}},zi=class Vi{constructor(e,t,n,r){var a;this.type=2,this._$AH=W,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cp=(a=r==null?void 0:r.isConnected)===null||a===void 0||a}get _$AU(){var e,t;return(t=(e=this._$AM)===null||e===void 0?void 0:e._$AU)!==null&&t!==void 0?t:this._$Cp}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return t!==void 0&&(e==null?void 0:e.nodeType)===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=Ze(this,e,t),wt(e)?e===W||e==null||e===""?(this._$AH!==W&&this._$AR(),this._$AH=W):e!==this._$AH&&e!==Xe&&this._(e):e._$litType$!==void 0?this.g(e):e.nodeType!==void 0?this.$(e):Qs(e)?this.T(e):this._(e)}k(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}$(e){this._$AH!==e&&(this._$AR(),this._$AH=this.k(e))}_(e){this._$AH!==W&&wt(this._$AH)?this._$AA.nextSibling.data=e:this.$(Pe.createTextNode(e)),this._$AH=e}g(e){var t;const{values:n,_$litType$:r}=e,a=typeof r=="number"?this._$AC(e):(r.el===void 0&&(r.el=tr.createElement(Ui(r.h,r.h[0]),this.options)),r);if(((t=this._$AH)===null||t===void 0?void 0:t._$AD)===a)this._$AH.v(n);else{const o=new ta(a,this),f=o.u(this.options);o.v(n),this.$(f),this._$AH=o}}_$AC(e){let t=ti.get(e.strings);return t===void 0&&ti.set(e.strings,t=new tr(e)),t}T(e){Bi(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let n,r=0;for(const a of e)r===t.length?t.push(n=new Vi(this.k(Vt()),this.k(Vt()),this,this.options)):n=t[r],n._$AI(a),r++;r<t.length&&(this._$AR(n&&n._$AB.nextSibling,r),t.length=r)}_$AR(e=this._$AA.nextSibling,t){var n;for((n=this._$AP)===null||n===void 0||n.call(this,!1,!0,t);e&&e!==this._$AB;){const r=e.nextSibling;e.remove(),e=r}}setConnected(e){var t;this._$AM===void 0&&(this._$Cp=e,(t=this._$AP)===null||t===void 0||t.call(this,e))}},Xt=class{constructor(e,t,n,r,a){this.type=1,this._$AH=W,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=a,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=W}get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}_$AI(e,t=this,n,r){const a=this.strings;let o=!1;if(a===void 0)e=Ze(this,e,t,0),o=!wt(e)||e!==this._$AH&&e!==Xe,o&&(this._$AH=e);else{const f=e;let c,m;for(e=a[0],c=0;c<a.length-1;c++)m=Ze(this,f[n+c],t,c),m===Xe&&(m=this._$AH[c]),o||(o=!wt(m)||m!==this._$AH[c]),m===W?e=W:e!==W&&(e+=(m??"")+a[c+1]),this._$AH[c]=m}o&&!r&&this.j(e)}j(e){e===W?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},na=class extends Xt{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===W?void 0:e}};const ra=Ke?Ke.emptyScript:"";let ia=class extends Xt{constructor(){super(...arguments),this.type=4}j(e){e&&e!==W?this.element.setAttribute(this.name,ra):this.element.removeAttribute(this.name)}},sa=class extends Xt{constructor(e,t,n,r,a){super(e,t,n,r,a),this.type=5}_$AI(e,t=this){var n;if((e=(n=Ze(this,e,t,0))!==null&&n!==void 0?n:W)===Xe)return;const r=this._$AH,a=e===W&&r!==W||e.capture!==r.capture||e.once!==r.once||e.passive!==r.passive,o=e!==W&&(r===W||a);a&&this.element.removeEventListener(this.name,this,r),o&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){var t,n;typeof this._$AH=="function"?this._$AH.call((n=(t=this.options)===null||t===void 0?void 0:t.host)!==null&&n!==void 0?n:this.element,e):this._$AH.handleEvent(e)}},aa=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){Ze(this,e)}};const ni=zt.litHtmlPolyfillSupport;ni==null||ni(tr,zi),((Cn=zt.litHtmlVersions)!==null&&Cn!==void 0?Cn:zt.litHtmlVersions=[]).push("2.8.0");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Mn;const jt=window,Je=jt.trustedTypes,ri=Je?Je.createPolicy("lit-html",{createHTML:s=>s}):void 0,nr="$lit$",$e=`lit$${(Math.random()+"").slice(9)}$`,ji="?"+$e,oa=`<${ji}>`,Be=document,vt=()=>Be.createComment(""),bt=s=>s===null||typeof s!="object"&&typeof s!="function",Wi=Array.isArray,la=s=>Wi(s)||typeof(s==null?void 0:s[Symbol.iterator])=="function",Ln=`[ 	
\f\r]`,ht=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ii=/-->/g,si=/>/g,Ne=RegExp(`>|${Ln}(?:([^\\s"'>=/]+)(${Ln}*=${Ln}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),ai=/'/g,oi=/"/g,Gi=/^(?:script|style|textarea|title)$/i,Yi=s=>(e,...t)=>({_$litType$:s,strings:e,values:t}),E=Yi(1),Zt=Yi(2),Qe=Symbol.for("lit-noChange"),S=Symbol.for("lit-nothing"),li=new WeakMap,De=Be.createTreeWalker(Be,129,null,!1);function qi(s,e){if(!Array.isArray(s)||!s.hasOwnProperty("raw"))throw Error("invalid template strings array");return ri!==void 0?ri.createHTML(e):e}const ua=(s,e)=>{const t=s.length-1,n=[];let r,a=e===2?"<svg>":"",o=ht;for(let f=0;f<t;f++){const c=s[f];let m,v,y=-1,T=0;for(;T<c.length&&(o.lastIndex=T,v=o.exec(c),v!==null);)T=o.lastIndex,o===ht?v[1]==="!--"?o=ii:v[1]!==void 0?o=si:v[2]!==void 0?(Gi.test(v[2])&&(r=RegExp("</"+v[2],"g")),o=Ne):v[3]!==void 0&&(o=Ne):o===Ne?v[0]===">"?(o=r??ht,y=-1):v[1]===void 0?y=-2:(y=o.lastIndex-v[2].length,m=v[1],o=v[3]===void 0?Ne:v[3]==='"'?oi:ai):o===oi||o===ai?o=Ne:o===ii||o===si?o=ht:(o=Ne,r=void 0);const k=o===Ne&&s[f+1].startsWith("/>")?" ":"";a+=o===ht?c+oa:y>=0?(n.push(m),c.slice(0,y)+nr+c.slice(y)+$e+k):c+$e+(y===-2?(n.push(void 0),f):k)}return[qi(s,a+(s[t]||"<?>")+(e===2?"</svg>":"")),n]};class _t{constructor({strings:e,_$litType$:t},n){let r;this.parts=[];let a=0,o=0;const f=e.length-1,c=this.parts,[m,v]=ua(e,t);if(this.el=_t.createElement(m,n),De.currentNode=this.el.content,t===2){const y=this.el.content,T=y.firstChild;T.remove(),y.append(...T.childNodes)}for(;(r=De.nextNode())!==null&&c.length<f;){if(r.nodeType===1){if(r.hasAttributes()){const y=[];for(const T of r.getAttributeNames())if(T.endsWith(nr)||T.startsWith($e)){const k=v[o++];if(y.push(T),k!==void 0){const nt=r.getAttribute(k.toLowerCase()+nr).split($e),te=/([.?@])?(.*)/.exec(k);c.push({type:1,index:a,name:te[2],strings:nt,ctor:te[1]==="."?ca:te[1]==="?"?fa:te[1]==="@"?pa:Jt})}else c.push({type:6,index:a})}for(const T of y)r.removeAttribute(T)}if(Gi.test(r.tagName)){const y=r.textContent.split($e),T=y.length-1;if(T>0){r.textContent=Je?Je.emptyScript:"";for(let k=0;k<T;k++)r.append(y[k],vt()),De.nextNode(),c.push({type:2,index:++a});r.append(y[T],vt())}}}else if(r.nodeType===8)if(r.data===ji)c.push({type:2,index:a});else{let y=-1;for(;(y=r.data.indexOf($e,y+1))!==-1;)c.push({type:7,index:a}),y+=$e.length-1}a++}}static createElement(e,t){const n=Be.createElement("template");return n.innerHTML=e,n}}function et(s,e,t=s,n){var r,a,o,f;if(e===Qe)return e;let c=n!==void 0?(r=t._$Co)===null||r===void 0?void 0:r[n]:t._$Cl;const m=bt(e)?void 0:e._$litDirective$;return(c==null?void 0:c.constructor)!==m&&((a=c==null?void 0:c._$AO)===null||a===void 0||a.call(c,!1),m===void 0?c=void 0:(c=new m(s),c._$AT(s,t,n)),n!==void 0?((o=(f=t)._$Co)!==null&&o!==void 0?o:f._$Co=[])[n]=c:t._$Cl=c),c!==void 0&&(e=et(s,c._$AS(s,e.values),c,n)),e}class da{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){var t;const{el:{content:n},parts:r}=this._$AD,a=((t=e==null?void 0:e.creationScope)!==null&&t!==void 0?t:Be).importNode(n,!0);De.currentNode=a;let o=De.nextNode(),f=0,c=0,m=r[0];for(;m!==void 0;){if(f===m.index){let v;m.type===2?v=new Et(o,o.nextSibling,this,e):m.type===1?v=new m.ctor(o,m.name,m.strings,this,e):m.type===6&&(v=new ma(o,this,e)),this._$AV.push(v),m=r[++c]}f!==(m==null?void 0:m.index)&&(o=De.nextNode(),f++)}return De.currentNode=Be,a}v(e){let t=0;for(const n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(e,n,t),t+=n.strings.length-2):n._$AI(e[t])),t++}}class Et{constructor(e,t,n,r){var a;this.type=2,this._$AH=S,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cp=(a=r==null?void 0:r.isConnected)===null||a===void 0||a}get _$AU(){var e,t;return(t=(e=this._$AM)===null||e===void 0?void 0:e._$AU)!==null&&t!==void 0?t:this._$Cp}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return t!==void 0&&(e==null?void 0:e.nodeType)===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=et(this,e,t),bt(e)?e===S||e==null||e===""?(this._$AH!==S&&this._$AR(),this._$AH=S):e!==this._$AH&&e!==Qe&&this._(e):e._$litType$!==void 0?this.g(e):e.nodeType!==void 0?this.$(e):la(e)?this.T(e):this._(e)}k(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}$(e){this._$AH!==e&&(this._$AR(),this._$AH=this.k(e))}_(e){this._$AH!==S&&bt(this._$AH)?this._$AA.nextSibling.data=e:this.$(Be.createTextNode(e)),this._$AH=e}g(e){var t;const{values:n,_$litType$:r}=e,a=typeof r=="number"?this._$AC(e):(r.el===void 0&&(r.el=_t.createElement(qi(r.h,r.h[0]),this.options)),r);if(((t=this._$AH)===null||t===void 0?void 0:t._$AD)===a)this._$AH.v(n);else{const o=new da(a,this),f=o.u(this.options);o.v(n),this.$(f),this._$AH=o}}_$AC(e){let t=li.get(e.strings);return t===void 0&&li.set(e.strings,t=new _t(e)),t}T(e){Wi(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let n,r=0;for(const a of e)r===t.length?t.push(n=new Et(this.k(vt()),this.k(vt()),this,this.options)):n=t[r],n._$AI(a),r++;r<t.length&&(this._$AR(n&&n._$AB.nextSibling,r),t.length=r)}_$AR(e=this._$AA.nextSibling,t){var n;for((n=this._$AP)===null||n===void 0||n.call(this,!1,!0,t);e&&e!==this._$AB;){const r=e.nextSibling;e.remove(),e=r}}setConnected(e){var t;this._$AM===void 0&&(this._$Cp=e,(t=this._$AP)===null||t===void 0||t.call(this,e))}}class Jt{constructor(e,t,n,r,a){this.type=1,this._$AH=S,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=a,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=S}get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}_$AI(e,t=this,n,r){const a=this.strings;let o=!1;if(a===void 0)e=et(this,e,t,0),o=!bt(e)||e!==this._$AH&&e!==Qe,o&&(this._$AH=e);else{const f=e;let c,m;for(e=a[0],c=0;c<a.length-1;c++)m=et(this,f[n+c],t,c),m===Qe&&(m=this._$AH[c]),o||(o=!bt(m)||m!==this._$AH[c]),m===S?e=S:e!==S&&(e+=(m??"")+a[c+1]),this._$AH[c]=m}o&&!r&&this.j(e)}j(e){e===S?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class ca extends Jt{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===S?void 0:e}}const ha=Je?Je.emptyScript:"";class fa extends Jt{constructor(){super(...arguments),this.type=4}j(e){e&&e!==S?this.element.setAttribute(this.name,ha):this.element.removeAttribute(this.name)}}class pa extends Jt{constructor(e,t,n,r,a){super(e,t,n,r,a),this.type=5}_$AI(e,t=this){var n;if((e=(n=et(this,e,t,0))!==null&&n!==void 0?n:S)===Qe)return;const r=this._$AH,a=e===S&&r!==S||e.capture!==r.capture||e.once!==r.once||e.passive!==r.passive,o=e!==S&&(r===S||a);a&&this.element.removeEventListener(this.name,this,r),o&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){var t,n;typeof this._$AH=="function"?this._$AH.call((n=(t=this.options)===null||t===void 0?void 0:t.host)!==null&&n!==void 0?n:this.element,e):this._$AH.handleEvent(e)}}class ma{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){et(this,e)}}const ui=jt.litHtmlPolyfillSupport;ui==null||ui(_t,Et),((Mn=jt.litHtmlVersions)!==null&&Mn!==void 0?Mn:jt.litHtmlVersions=[]).push("2.8.0");const ga=(s,e,t)=>{var n,r;const a=(n=t==null?void 0:t.renderBefore)!==null&&n!==void 0?n:e;let o=a._$litPart$;if(o===void 0){const f=(r=t==null?void 0:t.renderBefore)!==null&&r!==void 0?r:null;a._$litPart$=o=new Et(e.insertBefore(vt(),f),f,void 0,t??{})}return o._$AI(s),o};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Nn,On;class me extends Ye{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var e,t;const n=super.createRenderRoot();return(e=(t=this.renderOptions).renderBefore)!==null&&e!==void 0||(t.renderBefore=n.firstChild),n}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=ga(t,this.renderRoot,this.renderOptions)}connectedCallback(){var e;super.connectedCallback(),(e=this._$Do)===null||e===void 0||e.setConnected(!0)}disconnectedCallback(){var e;super.disconnectedCallback(),(e=this._$Do)===null||e===void 0||e.setConnected(!1)}render(){return Qe}}me.finalized=!0,me._$litElement$=!0,(Nn=globalThis.litElementHydrateSupport)===null||Nn===void 0||Nn.call(globalThis,{LitElement:me});const di=globalThis.litElementPolyfillSupport;di==null||di({LitElement:me});((On=globalThis.litElementVersions)!==null&&On!==void 0?On:globalThis.litElementVersions=[]).push("3.3.3");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const $t=s=>e=>typeof e=="function"?((t,n)=>(customElements.define(t,n),n))(s,e):((t,n)=>{const{kind:r,elements:a}=n;return{kind:r,elements:a,finisher(o){customElements.define(t,o)}}})(s,e);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ya=(s,e)=>e.kind==="method"&&e.descriptor&&!("value"in e.descriptor)?{...e,finisher(t){t.createProperty(e.key,s)}}:{kind:"field",key:Symbol(),placement:"own",descriptor:{},originalKey:e.key,initializer(){typeof e.initializer=="function"&&(this[e.key]=e.initializer.call(this))},finisher(t){t.createProperty(e.key,s)}},wa=(s,e,t)=>{e.constructor.createProperty(t,s)};function $(s){return(e,t)=>t!==void 0?wa(s,e,t):ya(s,e)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function H(s){return $({...s,state:!0})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ki=({finisher:s,descriptor:e})=>(t,n)=>{var r;if(n===void 0){const a=(r=t.originalKey)!==null&&r!==void 0?r:t.key,o=e!=null?{kind:"method",placement:"prototype",key:a,descriptor:e(t.key)}:{...t,key:a};return s!=null&&(o.finisher=function(f){s(f,a)}),o}{const a=t.constructor;e!==void 0&&Object.defineProperty(t,n,e(n)),s==null||s(a,n)}};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function Qt(s,e){return Ki({descriptor:t=>({get(){var r,a;return(a=(r=this.renderRoot)===null||r===void 0?void 0:r.querySelector(s))!==null&&a!==void 0?a:null},enumerable:!0,configurable:!0})})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function va(s){return Ki({descriptor:e=>({get(){var t,n;return(n=(t=this.renderRoot)===null||t===void 0?void 0:t.querySelectorAll(s))!==null&&n!==void 0?n:[]},enumerable:!0,configurable:!0})})}/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Dn;((Dn=window.HTMLSlotElement)===null||Dn===void 0?void 0:Dn.prototype.assignedElements)!=null;function w(s){let e,t,n;return e=s,(r,a,o)=>{if(o.value!=null)o.value=ci(o.value,e,t,n);else if(o.get!=null)o.get=ci(o.get,e,t,n);else throw"Only put a Memoize() decorator on a method or get accessor."}}const In=new Map;function ci(s,e,t=0,n){const r=Symbol("__memoized_map__");return function(...a){let o;this.hasOwnProperty(r)||Object.defineProperty(this,r,{configurable:!1,enumerable:!1,writable:!1,value:new Map});let f=this[r];if(Array.isArray(n))for(const c of n)In.has(c)?In.get(c).push(f):In.set(c,[f]);if(e||a.length>0||t>0){let c;e===!0?c=a.map(y=>y.toString()).join("!"):e?c=e.apply(this,a):c=a[0];const m=`${c}__timestamp`;let v=!1;if(t>0)if(!f.has(m))v=!0;else{let y=f.get(m);v=Date.now()-y>t}f.has(c)&&!v?o=f.get(c):(o=s.apply(this,a),f.set(c,o),t>0&&f.set(m,Date.now()))}else{const c=this;f.has(c)?o=f.get(c):(o=s.apply(this,a),f.set(c,o))}return o}}class rr{parseValue(e){return typeof e=="string"&&(e==="false"||e==="0")?!1:!!e}}rr.shared=new rr;class Te{parseValue(e){if(typeof e=="number")return e;if(typeof e=="boolean")return;const t=parseFloat(e);if(!Number.isNaN(t))return t}}Te.shared=new Te;class Wt{parseValue(e){return Te.shared.parseValue(e)}}Wt.shared=new Wt;class At{parseValue(e){return this.parseJSDate(e)||this.parseBracketDate(e)}parseBracketDate(e){if(typeof e!="string")return;const t=e.match(/\[([0-9]{4})\]/);if(!(!t||t.length<2))return this.parseJSDate(t[1])}parseJSDate(e){if(typeof e!="string")return;let t=e;t.match(/^[0-9]{4}-[0-9]{2}-[0-9]{2}\s{1}[0-9]{2}:[0-9]{2}:[0-9]{2}$/)&&(t=t.replace(" ","T"));const n=Date.parse(t);if(Number.isNaN(n))return;let r=new Date(t);return(t.indexOf("Z")>-1||t.indexOf("+")>-1||t.match(/^[0-9]{4}$/)||t.match(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)||t.match(/^.*?-[0-9]{2}:[0-9]{2}$/)||t.match(/^.*?-[0-9]{4}$/))&&(r=new Date(r.getTime()+r.getTimezoneOffset()*1e3*60)),r}}At.shared=new At;class Gt{parseValue(e){if(typeof e=="number")return e;if(typeof e=="boolean")return;const t=e.split(":");let n;return t.length===1?n=this.parseNumberFormat(t[0]):n=this.parseColonSeparatedFormat(t),n}parseNumberFormat(e){let t=parseFloat(e);return Number.isNaN(t)&&(t=void 0),t}parseColonSeparatedFormat(e){let t=!1;const n=e.map((r,a)=>{const o=parseFloat(r);if(Number.isNaN(o))return t=!0,0;const c=60**(e.length-1-a);return o*Math.floor(c)}).reduce((r,a)=>r+a,0);return t?void 0:n}}Gt.shared=new Gt;class ir{parseValue(e){if(typeof e=="string")return e}}ir.shared=new ir;class ba{constructor(e,t){this.separators=[";",","],this.parser=e,t&&t.separators&&(this.separators=t.separators)}parseValue(e){const t=String(e);let n=[];for(const r of this.separators)if(n=t.split(r),n.length>1)break;return this.parseListValues(n)}parseListValues(e){const n=e.map(a=>a.trim()).map(a=>this.parser.parseValue(a)),r=[];return n.forEach(a=>{a!==void 0&&r.push(a)}),r}}class sr{parseValue(e){if(typeof e=="string")return e}}sr.shared=new sr;class Yt{parseValue(e){return String(e)}}Yt.shared=new Yt;class re{get values(){return this.parseRawValue()}get value(){return this.values[0]}constructor(e,t){this.parser=e,this.rawValue=t}parseRawValue(){const e=Array.isArray(this.rawValue)?this.rawValue:[this.rawValue],t=[];return e.forEach(n=>{const r=this.parser.parseValue(n);Array.isArray(r)?t.push(...r):r!==void 0&&t.push(r)}),t}}d([w()],re.prototype,"values",null);d([w()],re.prototype,"value",null);class _a extends re{constructor(e){super(rr.shared,e)}}class be extends re{constructor(e){super(At.shared,e)}}class Pn extends re{constructor(e){super(Gt.shared,e)}}class Z extends re{constructor(e){super(Te.shared,e)}}class L extends re{constructor(e){super(Yt.shared,e)}}class Aa extends re{constructor(e){super(sr.shared,e)}}class hi extends re{constructor(e){super(Wt.shared,e)}}class Ea extends re{constructor(e){super(ir.shared,e)}}class $a extends re{constructor(e,t){super(t,e)}}class Ta extends $a{constructor(e){const t=new ba(Yt.shared);super(e,t)}}class b{get identifier(){return this.rawMetadata.identifier}get addeddate(){return this.rawMetadata.addeddate!=null?new be(this.rawMetadata.addeddate):void 0}get audio_codec(){return this.rawMetadata.audio_codec!=null?new L(this.rawMetadata.audio_codec):void 0}get audio_sample_rate(){return this.rawMetadata.audio_sample_rate!=null?new Z(this.rawMetadata.audio_sample_rate):void 0}get avg_rating(){return this.rawMetadata.avg_rating!=null?new Z(this.rawMetadata.avg_rating):void 0}get collection(){return this.rawMetadata.collection!=null?new L(this.rawMetadata.collection):void 0}get collections_raw(){return this.rawMetadata.collections_raw!=null?new L(this.rawMetadata.collections_raw):void 0}get collection_size(){return this.rawMetadata.collection_size!=null?new hi(this.rawMetadata.collection_size):void 0}get contributor(){return this.rawMetadata.contributor!=null?new L(this.rawMetadata.contributor):void 0}get coverage(){return this.rawMetadata.coverage!=null?new L(this.rawMetadata.coverage):void 0}get creator(){return this.rawMetadata.creator!=null?new L(this.rawMetadata.creator):void 0}get collection_layout(){return this.rawMetadata.collection_layout!=null?new L(this.rawMetadata.collection_layout):void 0}get date(){return this.rawMetadata.date!=null?new be(this.rawMetadata.date):void 0}get description(){return this.rawMetadata.description!=null?new L(this.rawMetadata.description):void 0}get downloads(){return this.rawMetadata.downloads!=null?new Z(this.rawMetadata.downloads):void 0}get duration(){return this.rawMetadata.duration!=null?new Pn(this.rawMetadata.duration):void 0}get external_identifier(){return this.rawMetadata["external-identifier"]!=null?new L(this.rawMetadata["external-identifier"]):void 0}get files_count(){return this.rawMetadata.files_count!=null?new Z(this.rawMetadata.files_count):void 0}get indexdate(){return this.rawMetadata.indexdate!=null?new be(this.rawMetadata.indexdate):void 0}get isbn(){return this.rawMetadata.isbn!=null?new L(this.rawMetadata.isbn):void 0}get issue(){return this.rawMetadata.issue!=null?new L(this.rawMetadata.issue):void 0}get item_count(){return this.rawMetadata.item_count!=null?new Z(this.rawMetadata.item_count):void 0}get item_size(){return this.rawMetadata.item_size!=null?new hi(this.rawMetadata.item_size):void 0}get language(){return this.rawMetadata.language!=null?new L(this.rawMetadata.language):void 0}get length(){return this.rawMetadata.length!=null?new Pn(this.rawMetadata.length):void 0}get lineage(){return this.rawMetadata.lineage!=null?new L(this.rawMetadata.lineage):void 0}get month(){return this.rawMetadata.month!=null?new Z(this.rawMetadata.month):void 0}get mediatype(){return this.rawMetadata.mediatype!=null?new Ea(this.rawMetadata.mediatype):void 0}get noindex(){return this.rawMetadata.noindex!=null?new _a(this.rawMetadata.noindex):void 0}get notes(){return this.rawMetadata.notes!=null?new L(this.rawMetadata.notes):void 0}get num_favorites(){return this.rawMetadata.num_favorites!=null?new Z(this.rawMetadata.num_favorites):void 0}get num_reviews(){return this.rawMetadata.num_reviews!=null?new Z(this.rawMetadata.num_reviews):void 0}get openlibrary_edition(){return this.rawMetadata.openlibrary_edition!=null?new L(this.rawMetadata.openlibrary_edition):void 0}get openlibrary_work(){return this.rawMetadata.openlibrary_work!=null?new L(this.rawMetadata.openlibrary_work):void 0}get page_progression(){return this.rawMetadata.page_progression!=null?new Aa(this.rawMetadata.page_progression):void 0}get partner(){return this.rawMetadata.partner!=null?new L(this.rawMetadata.partner):void 0}get ppi(){return this.rawMetadata.ppi!=null?new Z(this.rawMetadata.ppi):void 0}get publicdate(){return this.rawMetadata.publicdate!=null?new be(this.rawMetadata.publicdate):void 0}get publisher(){return this.rawMetadata.publisher!=null?new L(this.rawMetadata.publisher):void 0}get reviewdate(){return this.rawMetadata.reviewdate!=null?new be(this.rawMetadata.reviewdate):void 0}get runtime(){return this.rawMetadata.runtime!=null?new Pn(this.rawMetadata.runtime):void 0}get scanner(){return this.rawMetadata.scanner!=null?new L(this.rawMetadata.scanner):void 0}get source(){return this.rawMetadata.source!=null?new L(this.rawMetadata.source):void 0}get start_localtime(){return this.rawMetadata.start_localtime!=null?new be(this.rawMetadata.start_localtime):void 0}get start_time(){return this.rawMetadata.start_time!=null?new be(this.rawMetadata.start_time):void 0}get stop_time(){return this.rawMetadata.stop_time!=null?new be(this.rawMetadata.stop_time):void 0}get subject(){return this.rawMetadata.subject!=null?new Ta(this.rawMetadata.subject):void 0}get taper(){return this.rawMetadata.taper!=null?new L(this.rawMetadata.taper):void 0}get title(){return this.rawMetadata.title!=null?new L(this.rawMetadata.title):void 0}get transferer(){return this.rawMetadata.transferer!=null?new L(this.rawMetadata.transferer):void 0}get track(){return this.rawMetadata.track!=null?new Z(this.rawMetadata.track):void 0}get type(){return this.rawMetadata.type!=null?new L(this.rawMetadata.type):void 0}get uploader(){return this.rawMetadata.uploader!=null?new L(this.rawMetadata.uploader):void 0}get utc_offset(){return this.rawMetadata.utc_offset!=null?new Z(this.rawMetadata.utc_offset):void 0}get venue(){return this.rawMetadata.venue!=null?new L(this.rawMetadata.venue):void 0}get volume(){return this.rawMetadata.volume!=null?new L(this.rawMetadata.volume):void 0}get week(){return this.rawMetadata.week!=null?new Z(this.rawMetadata.week):void 0}get year(){return this.rawMetadata.year!=null?new Z(this.rawMetadata.year):void 0}constructor(e={}){this.rawMetadata=e}}d([w()],b.prototype,"addeddate",null);d([w()],b.prototype,"audio_codec",null);d([w()],b.prototype,"audio_sample_rate",null);d([w()],b.prototype,"avg_rating",null);d([w()],b.prototype,"collection",null);d([w()],b.prototype,"collections_raw",null);d([w()],b.prototype,"collection_size",null);d([w()],b.prototype,"contributor",null);d([w()],b.prototype,"coverage",null);d([w()],b.prototype,"creator",null);d([w()],b.prototype,"collection_layout",null);d([w()],b.prototype,"date",null);d([w()],b.prototype,"description",null);d([w()],b.prototype,"downloads",null);d([w()],b.prototype,"duration",null);d([w()],b.prototype,"external_identifier",null);d([w()],b.prototype,"files_count",null);d([w()],b.prototype,"indexdate",null);d([w()],b.prototype,"isbn",null);d([w()],b.prototype,"issue",null);d([w()],b.prototype,"item_count",null);d([w()],b.prototype,"item_size",null);d([w()],b.prototype,"language",null);d([w()],b.prototype,"length",null);d([w()],b.prototype,"lineage",null);d([w()],b.prototype,"month",null);d([w()],b.prototype,"mediatype",null);d([w()],b.prototype,"noindex",null);d([w()],b.prototype,"notes",null);d([w()],b.prototype,"num_favorites",null);d([w()],b.prototype,"num_reviews",null);d([w()],b.prototype,"openlibrary_edition",null);d([w()],b.prototype,"openlibrary_work",null);d([w()],b.prototype,"page_progression",null);d([w()],b.prototype,"partner",null);d([w()],b.prototype,"ppi",null);d([w()],b.prototype,"publicdate",null);d([w()],b.prototype,"publisher",null);d([w()],b.prototype,"reviewdate",null);d([w()],b.prototype,"runtime",null);d([w()],b.prototype,"scanner",null);d([w()],b.prototype,"source",null);d([w()],b.prototype,"start_localtime",null);d([w()],b.prototype,"start_time",null);d([w()],b.prototype,"stop_time",null);d([w()],b.prototype,"subject",null);d([w()],b.prototype,"taper",null);d([w()],b.prototype,"title",null);d([w()],b.prototype,"transferer",null);d([w()],b.prototype,"track",null);d([w()],b.prototype,"type",null);d([w()],b.prototype,"uploader",null);d([w()],b.prototype,"utc_offset",null);d([w()],b.prototype,"venue",null);d([w()],b.prototype,"volume",null);d([w()],b.prototype,"week",null);d([w()],b.prototype,"year",null);class tt{get name(){return this.rawValue.name}get source(){return this.rawValue.source}get btih(){return this.rawValue.btih}get md5(){return this.rawValue.md5}get format(){return this.rawValue.format}get mtime(){return this.rawValue.mtime}get crc32(){return this.rawValue.crc32}get sha1(){return this.rawValue.sha1}get original(){return this.rawValue.original}get size(){return this.rawValue.size!=null?Wt.shared.parseValue(this.rawValue.size):void 0}get title(){return this.rawValue.title}get length(){return this.rawValue.length!=null?Gt.shared.parseValue(this.rawValue.length):void 0}get height(){return this.rawValue.height!=null?Te.shared.parseValue(this.rawValue.height):void 0}get width(){return this.rawValue.width!=null?Te.shared.parseValue(this.rawValue.width):void 0}get track(){return this.rawValue.track!=null?Te.shared.parseValue(this.rawValue.track):void 0}get external_identifier(){return this.rawValue.external_identifier}get creator(){return this.rawValue.creator}get album(){return this.rawValue.album}constructor(e={}){this.rawValue=e}}d([w()],tt.prototype,"size",null);d([w()],tt.prototype,"length",null);d([w()],tt.prototype,"height",null);d([w()],tt.prototype,"width",null);d([w()],tt.prototype,"track",null);class ee{get reviewbody(){return this.rawValue.reviewbody}get reviewtitle(){return this.rawValue.reviewtitle}get reviewer(){return this.rawValue.reviewer}get reviewer_itemname(){return this.rawValue.reviewer_itemname}get reviewdate(){return this.rawValue.reviewdate!=null?At.shared.parseValue(this.rawValue.reviewdate):void 0}get createdate(){return this.rawValue.createdate!=null?At.shared.parseValue(this.rawValue.createdate):void 0}get stars(){return this.rawValue.stars!=null?Te.shared.parseValue(this.rawValue.stars):void 0}constructor(e={}){this.rawValue=e}}d([w()],ee.prototype,"reviewdate",null);d([w()],ee.prototype,"createdate",null);d([w()],ee.prototype,"stars",null);class Sa{constructor(e){var t,n;this.rawResponse=e,this.created=e.created,this.d1=e.d1,this.d2=e.d2,this.dir=e.dir,this.files=(t=e.files)===null||t===void 0?void 0:t.map(r=>new tt(r)),this.files_count=e.files_count,this.item_last_updated=e.item_last_updated,this.item_size=e.item_size,this.metadata=new b(e.metadata),this.server=e.server,this.uniq=e.uniq,this.workable_servers=e.workable_servers,this.speech_vs_music_asr=e.speech_vs_music_asr,this.reviews=(n=e.reviews)===null||n===void 0?void 0:n.map(r=>new ee(r))}}var Ie;(function(s){s.networkError="MetadataService.NetworkError",s.itemNotFound="MetadataService.ItemNotFound",s.decodingError="MetadataService.DecodingError",s.searchEngineError="MetadataService.SearchEngineError"})(Ie||(Ie={}));class ar extends Error{constructor(e,t,n){super(t),this.name=e,this.type=e,this.details=n}}class Ra{constructor(e){var t;if(this.baseUrl=(t=e==null?void 0:e.baseUrl)!==null&&t!==void 0?t:"archive.org",(e==null?void 0:e.includeCredentials)!==void 0?this.includeCredentials=e.includeCredentials:this.includeCredentials=window.location.href.match(/^https?:\/\/.*archive\.org(:[0-9]+)?/)!==null,(e==null?void 0:e.scope)!==void 0)this.requestScope=e.scope;else{const r=new URL(window.location.href).searchParams.get("scope");r&&(this.requestScope=r)}}async fetchMetadata(e,t){const n=t?`/${t}`:"",r=`https://${this.baseUrl}/metadata/${e}${n}`;return this.fetchUrl(r,{requestOptions:{credentials:"omit"}})}async fetchUrl(e,t){var n;const r=new URL(e);this.requestScope&&r.searchParams.set("scope",this.requestScope);let a;try{const o=(n=t==null?void 0:t.requestOptions)!==null&&n!==void 0?n:{credentials:this.includeCredentials?"include":"same-origin"};a=await fetch(r.href,o)}catch(o){const f=o instanceof Error?o.message:typeof o=="string"?o:"Unknown error";return this.getErrorResult(Ie.networkError,f)}try{const o=await a.json(),f=o.error;if(f){const c=o.forensics;return this.getErrorResult(Ie.searchEngineError,f,c)}else return{success:o}}catch(o){const f=o instanceof Error?o.message:typeof o=="string"?o:"Unknown error";return this.getErrorResult(Ie.decodingError,f)}}getErrorResult(e,t,n){return{error:new ar(e,t,n)}}}class fi{constructor(e){this.backend=e}async fetchMetadata(e){var t;const n=await this.backend.fetchMetadata(e);return n.error?n:((t=n.success)===null||t===void 0?void 0:t.metadata)===void 0?{error:new ar(Ie.itemNotFound)}:{success:new Sa(n.success)}}async fetchMetadataValue(e,t){var n;const r=await this.backend.fetchMetadata(e,t);return r.error?r:((n=r.success)===null||n===void 0?void 0:n.result)===void 0?{error:new ar(Ie.itemNotFound)}:{success:r.success.result}}}fi.default=new fi(new Ra);let xa=()=>({events:{},emit(s,...e){(this.events[s]||[]).forEach(t=>t(...e))},on(s,e){return(this.events[s]=this.events[s]||[]).push(e),()=>this.events[s]=(this.events[s]||[]).filter(t=>t!==e)}});function Ca(s){return new Promise(e=>setTimeout(e,s))}var de;(function(s){s.retryNumber="retryNumber",s.owner="owner",s.dynamicImportLoaded="dynamicImportLoaded",s.hasBeenRetried="hasBeenRetried"})(de||(de={}));const pi="lazyLoaderService";class ka{constructor(e){var t,n,r;this.emitter=xa(),this.container=(t=e==null?void 0:e.container)!==null&&t!==void 0?t:document.head,this.retryCount=(n=e==null?void 0:e.retryCount)!==null&&n!==void 0?n:2,this.retryInterval=(r=e==null?void 0:e.retryInterval)!==null&&r!==void 0?r:1}on(e,t){return this.emitter.on(e,t)}loadBundle(e){return Bt(this,void 0,void 0,function*(){let t,n;return e.module&&(t=this.loadScript({src:e.module,bundleType:"module"})),e.nomodule&&(n=this.loadScript({src:e.nomodule,bundleType:"nomodule"})),Promise.race([t,n])})}loadScript(e){return Bt(this,void 0,void 0,function*(){return this.doLoad(e)})}doLoad(e){var t;return Bt(this,void 0,void 0,function*(){const n=(t=e.retryNumber)!==null&&t!==void 0?t:0,r=`script[src='${e.src}'][async][${de.owner}='${pi}'][${de.retryNumber}='${n}']`;let a=this.container.querySelector(r);return a||(a=this.getScriptTag(Object.assign(Object.assign({},e),{retryNumber:n})),this.container.appendChild(a)),new Promise((o,f)=>{if(a.getAttribute(de.dynamicImportLoaded)){o();return}const c=e.scriptBeingRetried,m=a.onload||(c==null?void 0:c.onload);a.onload=y=>{m==null||m(y),a.setAttribute(de.dynamicImportLoaded,"true"),o()};const v=a.onerror||(c==null?void 0:c.onerror);a.onerror=y=>Bt(this,void 0,void 0,function*(){const T=a.getAttribute(de.hasBeenRetried);if(n<this.retryCount&&!T){a.setAttribute(de.hasBeenRetried,"true"),yield Ca(this.retryInterval*1e3);const k=n+1;this.emitter.emit("scriptLoadRetried",e.src,k),this.doLoad(Object.assign(Object.assign({},e),{retryNumber:k,scriptBeingRetried:a}))}else T||this.emitter.emit("scriptLoadFailed",e.src,y),v==null||v(y),f(y)})})})}getScriptTag(e){var t;const n=e.src.replace("'",'"'),r=document.createElement("script"),a=e.retryNumber;r.setAttribute(de.owner,pi),r.setAttribute("src",n),r.setAttribute(de.retryNumber,a.toString()),r.async=!0;const o=(t=e.attributes)!==null&&t!==void 0?t:{};switch(Object.keys(o).forEach(f=>{r.setAttribute(f,o[f])}),e.bundleType){case"module":r.setAttribute("type",e.bundleType);break;case"nomodule":r.setAttribute(e.bundleType,"");break}return r}}class Ma{constructor(e,t){this.widgetId=null,this.isExecuting=!1,this.siteKey=e.siteKey,this.grecaptchaLibrary=e.grecaptchaLibrary;const n=this.createContainer();this.setup(n,t)}async execute(){const{widgetId:e}=this;if(e===null)throw new Error("Recaptcha is not setup");return this.isExecuting&&this.finishExecution(),this.isExecuting=!0,new Promise((t,n)=>{this.executionSuccessBlock=r=>{this.finishExecution(),t(r)},this.executionExpiredBlock=()=>{this.finishExecution(),n(new Error("expired"))},this.executionErrorBlock=()=>{this.finishExecution(),n(new Error("error"))},this.grecaptchaLibrary.execute(e)})}finishExecution(){this.isExecuting=!1;const{widgetId:e}=this;e!==null&&this.grecaptchaLibrary.reset(e)}setup(e,t){var n;this.widgetId=this.grecaptchaLibrary.render(e,{callback:this.responseHandler.bind(this),"expired-callback":this.expiredHandler.bind(this),"error-callback":this.errorHandler.bind(this),sitekey:this.siteKey,tabindex:t==null?void 0:t.tabindex,theme:t==null?void 0:t.theme,type:t==null?void 0:t.type,size:(n=t==null?void 0:t.size)!==null&&n!==void 0?n:"invisible",badge:t==null?void 0:t.badge})}createContainer(e){const t=`recaptchaManager-${this.siteKey}`;let n=document.getElementById(t);return n||(n=document.createElement("div"),n.id=t,n.style.position="fixed",n.style.top="50%",n.style.left="50%",n.style.zIndex=e?`${e}`:"10",document.body.appendChild(n)),n}responseHandler(e){this.executionSuccessBlock&&(this.executionSuccessBlock(e),this.executionSuccessBlock=void 0)}expiredHandler(){this.executionExpiredBlock&&(this.executionExpiredBlock(),this.executionExpiredBlock=void 0)}errorHandler(){this.executionErrorBlock&&(this.executionErrorBlock(),this.executionErrorBlock=void 0)}}class La{constructor(e){var t;this.recaptchaCache={},this.defaultSiteKey=e==null?void 0:e.defaultSiteKey,this.lazyLoader=(t=e==null?void 0:e.lazyLoader)!==null&&t!==void 0?t:new ka,this.grecaptchaLibraryCache=e==null?void 0:e.grecaptchaLibrary}async getRecaptchaWidget(e){var t;const n=(t=e==null?void 0:e.siteKey)!==null&&t!==void 0?t:this.defaultSiteKey;if(!n)throw new Error("The reCaptcha widget requires a site key");const r=this.recaptchaCache[n];if(r)return r;const a=await this.getRecaptchaLibrary(),o=new Ma({siteKey:n,grecaptchaLibrary:a},e==null?void 0:e.recaptchaParams);return this.recaptchaCache[n]=o,o}async getRecaptchaLibrary(){return this.grecaptchaLibraryCache?this.grecaptchaLibraryCache:new Promise(e=>{window.grecaptchaLoadedCallback=()=>{setTimeout(()=>{delete window.grecaptchaLoadedCallback},10),this.grecaptchaLibraryCache=window.grecaptcha,e(window.grecaptcha)},this.lazyLoader.loadScript({src:"https://www.google.com/recaptcha/api.js?onload=grecaptchaLoadedCallback&render=explicit"})})}}/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Na=(s,...e)=>({strTag:!0,strings:s,values:e}),Oa=Na,Da=s=>typeof s!="string"&&"strTag"in s,Ia=(s,e,t)=>{let n=s[0];for(let r=1;r<s.length;r++)n+=e[r-1],n+=s[r];return n};/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Pa=s=>Da(s)?Ia(s.strings,s.values):s;let x=Pa;/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class Ba{constructor(){this.settled=!1,this.promise=new Promise((e,t)=>{this._resolve=e,this._reject=t})}resolve(e){this.settled=!0,this._resolve(e)}reject(e){this.settled=!0,this._reject(e)}}/**
 * @license
 * Copyright 2014 Travis Webb
 * SPDX-License-Identifier: MIT
 */for(let s=0;s<256;s++)(s>>4&15).toString(16)+(s&15).toString(16);/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */let Ha=new Ba;Ha.resolve();/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ua={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Fa=s=>(...e)=>({_$litDirective$:s,values:e});class za{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class or extends za{constructor(e){if(super(e),this.et=W,e.type!==Ua.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(e){if(e===W||e==null)return this.ft=void 0,this.et=e;if(e===Xe)return e;if(typeof e!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(e===this.et)return this.ft;this.et=e;const t=[e];return t.raw=t,this.ft={_$litType$:this.constructor.resultType,strings:t,values:[]}}}or.directiveName="unsafeHTML",or.resultType=1;const Xi=Fa(or);/*! @license DOMPurify 3.5.0 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.5.0/LICENSE */function mi(s,e){(e==null||e>s.length)&&(e=s.length);for(var t=0,n=Array(e);t<e;t++)n[t]=s[t];return n}function Va(s){if(Array.isArray(s))return s}function ja(s,e){var t=s==null?null:typeof Symbol<"u"&&s[Symbol.iterator]||s["@@iterator"];if(t!=null){var n,r,a,o,f=[],c=!0,m=!1;try{if(a=(t=t.call(s)).next,e!==0)for(;!(c=(n=a.call(t)).done)&&(f.push(n.value),f.length!==e);c=!0);}catch(v){m=!0,r=v}finally{try{if(!c&&t.return!=null&&(o=t.return(),Object(o)!==o))return}finally{if(m)throw r}}return f}}function Wa(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */function Ga(s,e){return Va(s)||ja(s,e)||Ya(s,e)||Wa()}function Ya(s,e){if(s){if(typeof s=="string")return mi(s,e);var t={}.toString.call(s).slice(8,-1);return t==="Object"&&s.constructor&&(t=s.constructor.name),t==="Map"||t==="Set"?Array.from(s):t==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?mi(s,e):void 0}}const Zi=Object.entries,qa=Object.keys,gi=Object.setPrototypeOf,Ka=Object.isFrozen,Ji=Object.getPrototypeOf,Qi=Object.getOwnPropertyDescriptor;let G=Object.freeze,B=Object.seal,Ae=Object.create,es=typeof Reflect<"u"&&Reflect,qt=es.apply,lr=es.construct;G||(G=function(e){return e});B||(B=function(e){return e});qt||(qt=function(e,t){for(var n=arguments.length,r=new Array(n>2?n-2:0),a=2;a<n;a++)r[a-2]=arguments[a];return e.apply(t,r)});lr||(lr=function(e){for(var t=arguments.length,n=new Array(t>1?t-1:0),r=1;r<t;r++)n[r-1]=arguments[r];return new e(...n)});const ne=O(Array.prototype.forEach),Xa=O(Array.prototype.lastIndexOf),yi=O(Array.prototype.pop),ft=O(Array.prototype.push),wi=O(Array.prototype.slice),Za=O(Array.prototype.splice),qe=Array.isArray,Bn=fr(Set),Hn=O(Set.prototype.add),pt=O(Set.prototype.has),Ja=O(Set.prototype.delete),Qa=fr(Map),vi=O(Map.prototype.get),bi=O(Map.prototype.set),pe=O(String.prototype.toLowerCase),Un=O(String.prototype.toString),eo=O(String.prototype.match),mt=O(String.prototype.replace),Fn=O(String.prototype.indexOf),to=O(String.prototype.trim),no=O(Number.prototype.toString),ro=O(Boolean.prototype.toString),_i=typeof BigInt>"u"?null:O(BigInt.prototype.toString),Ai=typeof Symbol>"u"?null:O(Symbol.prototype.toString),Y=O(Object.prototype.hasOwnProperty),gt=O(Object.prototype.toString),io=RegExp.prototype.test,j=function(e,t){return e instanceof RegExp&&(e.lastIndex=0),qt(io,e,[t])},ue=fr(TypeError);function O(s){return function(e){for(var t=arguments.length,n=new Array(t>1?t-1:0),r=1;r<t;r++)n[r-1]=arguments[r];return qt(s,e,n)}}function fr(s){return function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return lr(s,t)}}function R(s,e){let t=arguments.length>2&&arguments[2]!==void 0?arguments[2]:pe;if(gi&&gi(s,null),!qe(e))return s;let n=e.length;for(;n--;){let r=e[n];if(typeof r=="string"){const a=t(r);a!==r&&(Ka(e)||(e[n]=a),r=a)}s[r]=!0}return s}function so(s){for(let e=0;e<s.length;e++)Y(s,e)||(s[e]=null);return s}function Kt(s){const e=Ae(null);for(const n of Zi(s)){var t=Ga(n,2);const r=t[0],a=t[1];Y(s,r)&&(qe(a)?e[r]=so(a):a&&typeof a=="object"&&a.constructor===Object?e[r]=Kt(a):e[r]=a)}return e}function yt(s){const e=Ae(null),t=qa(s);let n=t.length;for(;n--;)e[t[n]]=s[t[n]];return e}function ao(s){switch(typeof s){case"string":return s;case"number":return no(s);case"boolean":return ro(s);case"bigint":return _i?_i(s):"0";case"symbol":return Ai?Ai(s):"Symbol()";case"undefined":return gt(s);case"function":case"object":{if(s===null)return gt(s);const e=s,t=J(e,"toString");if(typeof t=="function"){const n=t(e);return typeof n=="string"?n:gt(n)}return gt(s)}default:return gt(s)}}function J(s,e){for(;s!==null;){const n=Qi(s,e);if(n){if(n.get)return O(n.get);if(typeof n.value=="function")return O(n.value)}s=Ji(s)}function t(){return null}return t}function oo(s,e){for(;s!==null;){const t=Qi(s,e);if(t)return t.get?O(t.get):null;s=Ji(s)}return null}function lo(s){if(!s)return!1;try{return j(s,""),!0}catch{return!1}}const Ei=G(["a","abbr","acronym","address","area","article","aside","audio","b","bdi","bdo","big","blink","blockquote","body","br","button","canvas","caption","center","cite","code","col","colgroup","content","data","datalist","dd","decorator","del","details","dfn","dialog","dir","div","dl","dt","element","em","fieldset","figcaption","figure","font","footer","form","h1","h2","h3","h4","h5","h6","head","header","hgroup","hr","html","i","img","input","ins","kbd","label","legend","li","main","map","mark","marquee","menu","menuitem","meter","nav","nobr","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","shadow","slot","small","source","spacer","span","strike","strong","style","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","track","tt","u","ul","var","video","wbr"]),zn=G(["svg","a","altglyph","altglyphdef","altglyphitem","animatecolor","animatemotion","animatetransform","circle","clippath","defs","desc","ellipse","filter","font","g","glyph","glyphref","hkern","image","line","lineargradient","marker","mask","metadata","mpath","path","pattern","polygon","polyline","radialgradient","rect","stop","style","switch","symbol","text","textpath","title","tref","tspan","view","vkern"]),Vn=G(["feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence"]),uo=G(["animate","color-profile","cursor","discard","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","foreignobject","hatch","hatchpath","mesh","meshgradient","meshpatch","meshrow","missing-glyph","script","set","solidcolor","unknown","use"]),jn=G(["math","menclose","merror","mfenced","mfrac","mglyph","mi","mlabeledtr","mmultiscripts","mn","mo","mover","mpadded","mphantom","mroot","mrow","ms","mspace","msqrt","mstyle","msub","msup","msubsup","mtable","mtd","mtext","mtr","munder","munderover","mprescripts"]),co=G(["maction","maligngroup","malignmark","mlongdiv","mscarries","mscarry","msgroup","mstack","msline","msrow","semantics","annotation","annotation-xml","mprescripts","none"]),$i=G(["#text"]),Ti=G(["accept","action","align","alt","autocapitalize","autocomplete","autopictureinpicture","autoplay","background","bgcolor","border","capture","cellpadding","cellspacing","checked","cite","class","clear","color","cols","colspan","command","commandfor","controls","controlslist","coords","crossorigin","datetime","decoding","default","dir","disabled","disablepictureinpicture","disableremoteplayback","download","draggable","enctype","enterkeyhint","exportparts","face","for","headers","height","hidden","high","href","hreflang","id","inert","inputmode","integrity","ismap","kind","label","lang","list","loading","loop","low","max","maxlength","media","method","min","minlength","multiple","muted","name","nonce","noshade","novalidate","nowrap","open","optimum","part","pattern","placeholder","playsinline","popover","popovertarget","popovertargetaction","poster","preload","pubdate","radiogroup","readonly","rel","required","rev","reversed","role","rows","rowspan","spellcheck","scope","selected","shape","size","sizes","slot","span","srclang","start","src","srcset","step","style","summary","tabindex","title","translate","type","usemap","valign","value","width","wrap","xmlns"]),Wn=G(["accent-height","accumulate","additive","alignment-baseline","amplitude","ascent","attributename","attributetype","azimuth","basefrequency","baseline-shift","begin","bias","by","class","clip","clippathunits","clip-path","clip-rule","color","color-interpolation","color-interpolation-filters","color-profile","color-rendering","cx","cy","d","dx","dy","diffuseconstant","direction","display","divisor","dominant-baseline","dur","edgemode","elevation","end","exponent","fill","fill-opacity","fill-rule","filter","filterunits","flood-color","flood-opacity","font-family","font-size","font-size-adjust","font-stretch","font-style","font-variant","font-weight","fx","fy","g1","g2","glyph-name","glyphref","gradientunits","gradienttransform","height","href","id","image-rendering","in","in2","intercept","k","k1","k2","k3","k4","kerning","keypoints","keysplines","keytimes","lang","lengthadjust","letter-spacing","kernelmatrix","kernelunitlength","lighting-color","local","marker-end","marker-mid","marker-start","markerheight","markerunits","markerwidth","maskcontentunits","maskunits","max","mask","mask-type","media","method","mode","min","name","numoctaves","offset","operator","opacity","order","orient","orientation","origin","overflow","paint-order","path","pathlength","patterncontentunits","patterntransform","patternunits","pointer-events","points","preservealpha","preserveaspectratio","primitiveunits","r","rx","ry","radius","refx","refy","repeatcount","repeatdur","restart","result","rotate","scale","seed","shape-rendering","slope","specularconstant","specularexponent","spreadmethod","startoffset","stddeviation","stitchtiles","stop-color","stop-opacity","stroke-dasharray","stroke-dashoffset","stroke-linecap","stroke-linejoin","stroke-miterlimit","stroke-opacity","stroke","stroke-width","style","surfacescale","systemlanguage","tabindex","tablevalues","targetx","targety","transform","transform-origin","text-anchor","text-decoration","text-orientation","text-rendering","textlength","type","u1","u2","unicode","values","vector-effect","viewbox","visibility","version","vert-adv-y","vert-origin-x","vert-origin-y","width","word-spacing","wrap","writing-mode","xchannelselector","ychannelselector","x","x1","x2","xmlns","y","y1","y2","z","zoomandpan"]),Si=G(["accent","accentunder","align","bevelled","close","columnalign","columnlines","columnspacing","columnspan","denomalign","depth","dir","display","displaystyle","encoding","fence","frame","height","href","id","largeop","length","linethickness","lquote","lspace","mathbackground","mathcolor","mathsize","mathvariant","maxsize","minsize","movablelimits","notation","numalign","open","rowalign","rowlines","rowspacing","rowspan","rspace","rquote","scriptlevel","scriptminsize","scriptsizemultiplier","selection","separator","separators","stretchy","subscriptshift","supscriptshift","symmetric","voffset","width","xmlns"]),Ht=G(["xlink:href","xml:id","xlink:title","xml:space","xmlns:xlink"]),ho=B(/{{[\w\W]*|^[\w\W]*}}/g),fo=B(/<%[\w\W]*|^[\w\W]*%>/g),po=B(/\${[\w\W]*/g),Ri=B(/{{|}}|\${|<%|%>/),mo=B(/[^\t\n\f\r ]/),xi=B(/\u0000/g),go=B(/^data-[\-\w.\u00B7-\uFFFF]+$/),yo=B(/^aria-[\-\w]+$/),Ci=B(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),wo=B(/^(?:\w+script|data):/i),vo=B(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),bo=B(/^html$/i),_o=B(/^[a-z][.\w]*(-[.\w]+)+$/i),Gn=B(/<[/\w!]/g),Ao=B(/<[/\w]/g),Eo=B(/<[/\w]|^-?>|--!?>|<!-$/g),$o=B(/<\/no(script|embed|frames)/i),ki=B(/\/>/i),To=B(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i),So=B(/^[\r\n\t ]+/),D={element:1,text:3,processingInstruction:7,comment:8,document:9,documentFragment:11},Ro=G(R({},["style","script","xmp","iframe","noembed","noframes","plaintext","noscript"])),xo=G(R({},["textarea","title"])),Co=G(R({},["area","base","basefont","bgsound","br","col","embed","frame","hr","img","input","keygen","link","meta","param","source","track","wbr"])),ko=function(){return typeof window>"u"?null:window},Mo=function(e,t){if(typeof e!="object"||typeof e.createPolicy!="function")return null;let n=null;const r="data-tt-policy-suffix";t&&t.hasAttribute(r)&&(n=t.getAttribute(r));const a="dompurify"+(n?"#"+n:"");try{return e.createPolicy(a,{createHTML(o){return o},createScriptURL(o){return o}})}catch{return console.warn("TrustedTypes policy "+a+" could not be created."),null}},Mi=function(){return{afterSanitizeAttributes:[],afterSanitizeElements:[],afterSanitizeShadowDOM:[],beforeSanitizeAttributes:[],beforeSanitizeElements:[],beforeSanitizeShadowDOM:[],uponSanitizeAttribute:[],uponSanitizeElement:[],uponSanitizeShadowNode:[]}},_e=function(e,t,n,r){return Y(e,t)&&qe(e[t])?R(r.base?yt(r.base):{},e[t],r.transform):n},Yn=function(e,t,n){const r=Y(e,t)?e[t]:void 0;return r&&typeof r=="object"?Kt(r):n};function ts(){let s=arguments.length>0&&arguments[0]!==void 0?arguments[0]:ko();const e=p=>ts(p);if(e.version="3.5.0",e.removed=[],!s||!s.document||s.document.nodeType!==D.document||!s.Element)return e.isSupported=!1,e;let t=s.document;const n=t,r=n.currentScript,a=s.HTMLTemplateElement,o=s.Node,f=s.Element,c=s.NodeFilter,m=s.DOMParser,v=s.trustedTypes,y=f.prototype,T=J(y,"cloneNode"),k=J(y,"remove"),nt=J(y,"removeChild"),te=J(y,"removeAttributeNode"),rs=J(y,"nextSibling"),He=J(y,"childNodes"),ge=J(y,"parentNode"),en=J(y,"shadowRoot"),tn=J(y,"attributes"),rt=o&&o.prototype?J(o.prototype,"nodeType"):null,Ue=o&&o.prototype?J(o.prototype,"nodeName"):null,pr=o&&o.prototype?J(o.prototype,"ownerDocument"):null,q=function(i){return rt?rt(i):i.nodeType},ye=function(i){return Ue?Ue(i):i.nodeName},mr=oo(y,"namespaceURI"),nn=function(i){return mr?mr(i):i.namespaceURI},is=function(i){return q(i)===D.element?tn(i):null};if(typeof a=="function"){const p=t.createElement("template");p.content&&p.content.ownerDocument&&(t=p.content.ownerDocument)}let X,Se="",rn,gr=!1,it=0;const yr=function(){if(it>0)throw ue('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.')},st=function(i){yr(),it++;try{return X.createHTML(i)}finally{it--}},wr=function(i){return X&&cn?st(i):i},ss=function(i){yr(),it++;try{return X.createScriptURL(i)}finally{it--}},as=function(){return gr||(rn=Mo(v,r),gr=!0),rn},Tt=t,sn=Tt.implementation,os=Tt.createNodeIterator,ls=Tt.createDocumentFragment,us=Tt.getElementsByTagName,ds=n.importNode;let F=Mi();e.isSupported=typeof Zi=="function"&&typeof ge=="function"&&sn&&sn.createHTMLDocument!==void 0;const cs=ho,hs=fo,fs=po,ps=go,ms=yo,gs=wo,ys=vo,ws=_o;let vr=Ci,I=null;const an=R({},[...Ei,...zn,...Vn,...jn,...$i]);let P=null;const on=R({},[...Ti,...Wn,...Si,...Ht]);let ie=null,at=null,br=null;const we=Object.seal(Ae(null,{tagCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},attributeCheck:{writable:!0,configurable:!1,enumerable:!0,value:null}}));let _r=!0,ln=!0,Ar=!1,un=!0,ce=!1,Re=!0,xe=!1,St=!1,Rt=null,xt=null,dn=!1,Fe=!1,Ct=!1,cn=!1,Er=!0,$r=!1;const Tr="user-content-";let hn=!0,fn=!1,he=null,Ce=null,ze=!1,ke=null;const Sr=R({},["annotation-xml","audio","colgroup","desc","foreignobject","head","iframe","math","mi","mn","mo","ms","mtext","noembed","noframes","noscript","plaintext","script","selectedcontent","style","svg","template","thead","title","video","xmp"]);let Rr=null;const xr=R({},["audio","video","img","source","image","track"]);let Cr=null;const kr=R({},["alt","class","for","id","label","name","pattern","placeholder","role","summary","title","value","style","xmlns"]),kt="http://www.w3.org/1998/Math/MathML",Mt="http://www.w3.org/2000/svg",se="http://www.w3.org/1999/xhtml";let Ve=se,pn=!1,Mr=null;const vs=R({},[kt,Mt,se],Un),bs=G(R({},["mi","mo","mn","ms","mtext"]));let mn=null;const _s=G(R({},["annotation-xml"]));let gn=null;const As=G(Ae(null)),Es=R({},["title","style","font","a","script"]);let je=null;const $s=["application/xhtml+xml","text/html"],Ts="text/html";let z=null,ot=null,Lt=null;const Ss=t.createElement("form"),Lr=function(i){return i instanceof RegExp||i instanceof Function},Nt=function(){let i=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};(!i||typeof i!="object")&&(i={}),i=Kt(i),je=$s.indexOf(i.PARSER_MEDIA_TYPE)===-1?Ts:i.PARSER_MEDIA_TYPE,z=je==="application/xhtml+xml"?Un:pe,I=_e(i,"ALLOWED_TAGS",an,{transform:z}),P=_e(i,"ALLOWED_ATTR",on,{transform:z}),Mr=_e(i,"ALLOWED_NAMESPACES",vs,{transform:Un}),Cr=_e(i,"ADD_URI_SAFE_ATTR",kr,{transform:z,base:kr}),Rr=_e(i,"ADD_DATA_URI_TAGS",xr,{transform:z,base:xr}),ke=_e(i,"FORBID_CONTENTS",Sr,{transform:z}),at=_e(i,"FORBID_TAGS",Ae(null),{transform:z}),br=_e(i,"FORBID_ATTR",Ae(null),{transform:z}),ze=Y(i,"USE_PROFILES")?i.USE_PROFILES&&typeof i.USE_PROFILES=="object"?Kt(i.USE_PROFILES):i.USE_PROFILES:!1,_r=i.ALLOW_ARIA_ATTR!==!1,ln=i.ALLOW_DATA_ATTR!==!1,Ar=i.ALLOW_UNKNOWN_PROTOCOLS||!1,un=i.ALLOW_SELF_CLOSE_IN_ATTR!==!1,ce=i.SAFE_FOR_TEMPLATES||!1,Re=i.SAFE_FOR_XML!==!1,xe=i.WHOLE_DOCUMENT||!1,Fe=i.RETURN_DOM||!1,Ct=i.RETURN_DOM_FRAGMENT||!1,cn=i.RETURN_TRUSTED_TYPE||!1,dn=i.FORCE_BODY||!1,Er=i.SANITIZE_DOM!==!1,$r=i.SANITIZE_NAMED_PROPS||!1,hn=i.KEEP_CONTENT!==!1,fn=i.IN_PLACE||!1,vr=lo(i.ALLOWED_URI_REGEXP)?i.ALLOWED_URI_REGEXP:Ci,Ve=typeof i.NAMESPACE=="string"?i.NAMESPACE:se,mn=Yn(i,"MATHML_TEXT_INTEGRATION_POINTS",bs),gn=Yn(i,"HTML_INTEGRATION_POINTS",_s);const l=Yn(i,"CUSTOM_ELEMENT_HANDLING",As);if(ie=Ae(null),Y(l,"tagNameCheck")&&Lr(l.tagNameCheck)&&(ie.tagNameCheck=l.tagNameCheck),Y(l,"attributeNameCheck")&&Lr(l.attributeNameCheck)&&(ie.attributeNameCheck=l.attributeNameCheck),Y(l,"allowCustomizedBuiltInElements")&&typeof l.allowCustomizedBuiltInElements=="boolean"&&(ie.allowCustomizedBuiltInElements=l.allowCustomizedBuiltInElements),B(ie),ce&&(ln=!1),Ct&&(Fe=!0),ze&&((Y(i,"ALLOWED_TAGS")||Y(i,"ALLOWED_ATTR"))&&typeof console<"u"&&typeof console.warn=="function"&&console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."),I=R({},$i),P=Ae(null),ze.html===!0&&(R(I,Ei),R(P,Ti)),ze.svg===!0&&(R(I,zn),R(P,Wn),R(P,Ht)),ze.svgFilters===!0&&(R(I,Vn),R(P,Wn),R(P,Ht)),ze.mathMl===!0&&(R(I,jn),R(P,Si),R(P,Ht))),we.tagCheck=null,we.attributeCheck=null,Y(i,"ADD_TAGS")&&(typeof i.ADD_TAGS=="function"?we.tagCheck=i.ADD_TAGS:qe(i.ADD_TAGS)&&(I===an&&(I=yt(I)),R(I,i.ADD_TAGS,z))),Y(i,"ADD_ATTR")&&(typeof i.ADD_ATTR=="function"?we.attributeCheck=i.ADD_ATTR:qe(i.ADD_ATTR)&&(P===on&&(P=yt(P)),R(P,i.ADD_ATTR,z))),Y(i,"ADD_FORBID_CONTENTS")&&qe(i.ADD_FORBID_CONTENTS)&&(ke===Sr&&(ke=yt(ke)),R(ke,i.ADD_FORBID_CONTENTS,z)),hn&&(I["#text"]=!0),xe&&R(I,["html","head","body"]),I.table&&(I.tbody=!0,delete at.tbody),i.TRUSTED_TYPES_POLICY){if(typeof i.TRUSTED_TYPES_POLICY.createHTML!="function")throw ue('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');if(typeof i.TRUSTED_TYPES_POLICY.createScriptURL!="function")throw ue('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');const u=X;X=i.TRUSTED_TYPES_POLICY;try{Se=st("")}catch(h){throw X=u,h}}else i.TRUSTED_TYPES_POLICY===null?(X=void 0,Se=""):(X===void 0&&(X=as()),X&&typeof Se=="string"&&(Se=st("")));ot=G(i)},Nr=R({},[...zn,...Vn,...uo]),Or=R({},[...jn,...co]),Rs=function(i,l,u){return l===se?i==="svg":l===kt?i==="svg"&&(u==="annotation-xml"||mn[u]):!!Nr[i]},xs=function(i,l,u){return l===se?i==="math":l===Mt?i==="math"&&gn[u]:!!Or[i]},Cs=function(i,l,u){return l===Mt&&!gn[u]||l===kt&&!mn[u]?!1:!Or[i]&&(Es[i]||!Nr[i])},ks=function(i){const l=nn(i),u=pe(ye(i)),h=ge(i);let g=Ve,_="template";return h&&q(h)===D.element&&(g=nn(h),_=pe(ye(h))),Mr[l]?l===Mt?Rs(u,g,_):l===kt?xs(u,g,_):l===se?Cs(u,g,_):je==="application/xhtml+xml":!1},ve=function(i){ft(e.removed,{element:i}),Br(i);try{ge(i).removeChild(i)}catch{if(k(i),!ge(i))throw ue("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place")}},Dr=function(i,l,u){try{te(i,l)}catch{try{i.removeAttribute(u)}catch{}}},Ms=function(i){vn(i);const l=He(i);l&&ne(wi(l),u=>{try{nt(i,u)}catch{}}),q(i)===D.element&&yn(i,!1)},We=function(i,l,u){if(!u)try{u=l.getAttributeNode(i)}catch{u=null}if(ft(e.removed,{attribute:u||null,from:l}),u)Dr(l,u,i);else try{l.removeAttribute(i)}catch{}if(i==="is")if(Fe||Ct)try{ve(l)}catch{}else try{l.setAttribute(i,"")}catch{}},yn=function(i,l){const u=tn(i);if(u)for(let h=u.length-1;h>=0;--h){const g=u[h],_=g&&g.name;typeof _=="string"&&!(l&&P[z(_)])&&Dr(i,g,_)}},wn=function(i,l){let u=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!1;const h=[i];for(;h.length>0;){const g=h.pop();if(l(g)===!1)continue;if(u&&q(g)===D.element){const A=en(g);Ge(A)&&h.push(A)}const _=He(g);if(_)for(let A=_.length-1;A>=0;--A)h.push(_[A])}},vn=function(i){wn(i,l=>{q(l)===D.element&&yn(l,!0)})},bn=function(i){const l=[];return wn(i,u=>{l.push(u)},!0),l},Ls=function(i,l){const u=Bn();ne(bn(i),h=>{q(h)===D.element&&Hn(u,h)}),ne(l,h=>{q(h)===D.element&&!pt(u,h)&&yn(h,!0)})},Ir=function(i,l){let u=!1;return ne(e.removed,h=>{h.element&&(u=u||h.element===i,vn(h.element))}),Ls(i,l),u},_n=function(i,l){Ms(i),Ir(i,l)},Pr=8,Ns=function(i,l){const u=he;let h=null;const g=()=>(h||(h=Bn(),ne(l,_=>{Hn(h,_)})),h);for(let _=0;;_++){const A=bn(i),M=[i];let fe=!1;if(ne(A,oe=>{q(oe)===D.documentFragment?ft(M,oe):!fe&&!pt(u,oe)&&(fe=pt(g(),oe))}),!fe)return;if(_>=Pr)throw ue("the tree kept changing during in-place sanitization; refusing to return it");ne(M,(oe,le)=>{Os(oe,le>0,i,g())})}},Os=function(i,l,u,h){const g=Ot(i);let _;for(;_=g.nextNode();)!pt(h,_)||pt(he,_)||(l&&ae(F.uponSanitizeShadowNode,_,null),$n(_,u))},Ds=function(i){if(!he)return;Hn(he,i);const l=vi(Ce,i);if(l!==void 0){if(l>=Pr)throw ue("the tree kept changing during in-place sanitization; refusing to return it");bi(Ce,i,l+1)}},Br=function(i){he&&(Ja(he,i),vi(Ce,i)===void 0&&bi(Ce,i,0))},Hr=function(i,l){return Re?i==="patchsrc"?!0:i==="for"&&l!=="label"&&l!=="output":!1},Is=function(i){Re&&wn(i,l=>{const u=q(l);if(u===D.processingInstruction||u===D.comment&&j(Ao,l.data)){try{k(l)}catch{}return!1}if(u===D.element){const h=l,g=z(ye(l));try{h.hasAttribute&&h.hasAttribute("patchsrc")&&h.removeAttribute("patchsrc"),h.hasAttribute&&h.hasAttribute("for")&&Hr("for",g)&&h.removeAttribute("for")}catch{}}return!0})},Ur=function(i){let l=null,u=null;if(dn)i="<remove></remove>"+i;else{const _=eo(i,So);u=_&&_[0]}je==="application/xhtml+xml"&&Ve===se&&(i='<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>'+i+"</body></html>");const h=X?st(i):i;if(Ve===se)try{l=new m().parseFromString(h,je)}catch{}if(!l||!l.documentElement){l=sn.createDocument(Ve,"template",null);try{l.documentElement.innerHTML=pn?Se:h}catch{}}const g=l.body||l.documentElement;return i&&u&&g.insertBefore(t.createTextNode(u),g.childNodes[0]||null),Ve===se?us.call(l,xe?"html":"body")[0]:xe?l.documentElement:g},Ot=function(i){let l=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1;const u=pr?pr(i):i.ownerDocument;return os.call(u||i,i,(l?0:c.SHOW_ELEMENT)|c.SHOW_COMMENT|c.SHOW_TEXT|c.SHOW_PROCESSING_INSTRUCTION|c.SHOW_CDATA_SECTION,null)},Dt=function(i){return i=mt(i,cs," "),i=mt(i,hs," "),i=mt(i,fs," "),i},An=function(i){var l;En(i);const u=(l=i.querySelectorAll)===null||l===void 0?void 0:l.call(i,"template");u&&ne(u,h=>{Ge(h.content)&&An(h.content)})},Ps="table,tbody,thead,tfoot,tr,colgroup",Bs=R({},["caption","colgroup","col","thead","tbody","tfoot","tr","td","th","style","script","template"]),Hs=function(i){var l;if(je==="application/xhtml+xml")return;const u=(l=i.querySelectorAll)===null||l===void 0?void 0:l.call(i,Ps);!u||u.length===0||ne(u,h=>{ne(wi(He(h)),g=>{const _=q(g);if(!(_===D.text?j(mo,g.data):_===D.element&&!Bs[pe(ye(g))]))return;let A=h;for(;A&&pe(ye(A))!=="table";)A=A===i?null:ge(A);const M=A&&A!==i?ge(A):null;if(M)try{M.insertBefore(g,A)}catch{}})})},En=function(i){Hs(i),i.normalize();const l=Ot(i,!0);let u=null,h=l.nextNode();for(;h;){let g=h.data;if(j(xi,g)&&(g=mt(g,xi,""),h.data=g),j(Ri,g)&&(g=Dt(g),h.data=g),g&&q(h)===D.text){if(u){const _=u.data,A=_[_.length-1]+g[0];j(Ri,A)&&(u.data=Dt(_+g[0]))}u=h}h=l.nextNode()}},It=function(i){const l=Ue?Ue(i):null;return typeof l!="string"||z(l)!=="form"?!1:typeof i.nodeName!="string"||typeof i.textContent!="string"||typeof i.removeChild!="function"||i.attributes!==tn(i)||typeof i.removeAttribute!="function"||typeof i.removeAttributeNode!="function"||typeof i.getAttributeNode!="function"||typeof i.setAttribute!="function"||typeof i.namespaceURI!="string"||typeof i.insertBefore!="function"||typeof i.hasChildNodes!="function"||i.nodeType!==rt(i)||i.childNodes!==He(i)},Fr=function(i){if(!rt||typeof i!="object"||i===null)return null;try{const l=rt(i);return typeof l=="number"?l:null}catch{return null}},Ge=function(i){return Fr(i)===D.documentFragment},lt=function(i){return Fr(i)!==null};function ae(p,i,l){p.length!==0&&ne(p,u=>{u.call(e,i,l,ot)})}const Us=function(i,l){const u=!!Co[l],h=!!Ro[l];return!u&&!h&&!xo[l]||nn(i)!==se?!1:u?i.hasChildNodes():lt(i.firstElementChild)?!0:h&&typeof i.textContent=="string"&&j(Gn,i.textContent)},Fs=function(i,l,u){return!!(Re&&u===D.element&&i.hasChildNodes()&&!lt(i.firstElementChild)&&j(Gn,i.textContent)&&j(Gn,i.innerHTML)||Re&&u===D.element&&Us(i,l)||u===D.processingInstruction||Re&&u===D.comment&&j(Eo,i.data))},Pt=function(i,l){if(i instanceof RegExp)return j(i,l);if(i instanceof Function){for(var u=arguments.length,h=new Array(u>2?u-2:0),g=2;g<u;g++)h[g-2]=arguments[g];return!!i(l,...h)}return!1},zs=function(i,l,u){if(!at[l]&&jr(l)&&Pt(ie.tagNameCheck,l))return!1;if(hn&&!ke[l]&&!ke[pe(l)]){const h=ge(i),g=He(i);if(g&&h){const _=g.length;for(let A=_-1;A>=0;--A){const M=i===u?T(g[A],!0):g[A];h.insertBefore(M,rs(i))}}}return ve(i),!0},zr=function(i,l,u,h){return i.length===0?l:l===u||l===h?yt(l):l},ut=function(i,l){return i===l||ge(i)!==null?!1:(fn&&vn(i),Br(i),!0)},Vs=function(i,l){if(Ds(i),ae(F.beforeSanitizeElements,i,null),ut(i,l))return!0;if(It(i))return ve(i),!0;const u=z(ye(i)),h=q(i);if(I=zr(F.uponSanitizeElement,I,an,Rt),ae(F.uponSanitizeElement,i,{tagName:u,allowedTags:I}),ut(i,l))return!0;if(Fs(i,u,h))return ve(i),!0;if((at[u]||!(we.tagCheck instanceof Function&&we.tagCheck(u))&&!I[u])&&zs(i,u,l))return!0;if(h===D.element&&!ks(i)||(u==="noscript"||u==="noembed"||u==="noframes")&&j($o,i.innerHTML))return ve(i),!0;if(ce&&h===D.text){const g=i.textContent,_=Dt(g);g!==_&&(ft(e.removed,{element:i.cloneNode()}),i.textContent=_)}return ae(F.afterSanitizeElements,i,null),ut(i,l)},Vr=function(i,l,u){if(br[l]||Hr(l,i)||Er&&(l==="id"||l==="name")&&(u in t||u in Ss))return!1;const h=P[l]||we.attributeCheck instanceof Function&&we.attributeCheck(l,i);if(ln&&j(ps,l)||_r&&j(ms,l))return!0;if(!h)return jr(i)&&Pt(ie.tagNameCheck,i)&&Pt(ie.attributeNameCheck,l,i)||l==="is"&&ie.allowCustomizedBuiltInElements&&Pt(ie.tagNameCheck,u);if(Cr[l])return!0;const g=mt(u,ys,"");return j(vr,g)||(l==="src"||l==="xlink:href"||l==="href")&&i!=="script"&&Fn(u,"data:")===0&&Rr[i]||Ar&&!j(gs,g)?!0:!u},js=R({},["annotation-xml","color-profile","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","missing-glyph"]),jr=function(i){return!js[pe(i)]&&j(ws,i)},Ws=function(i,l,u,h){if(X&&typeof v=="object"&&typeof v.getAttributeType=="function"&&!u)switch(v.getAttributeType(i,l)){case"TrustedHTML":return st(h);case"TrustedScriptURL":return ss(h)}return h},Gs=function(i,l,u,h){try{return u?i.setAttributeNS(u,l,h):i.setAttribute(l,h),It(i)?(ve(i),!1):!0}catch{return We(l,i),!1}},Wr=function(i,l){return Re&&j(To,l)?!0:pe(i)==="attributename"&&Fn(l,"href")!==-1},Ys=function(i,l){if(ae(F.beforeSanitizeAttributes,i,null),ut(i,l))return;const u=is(i);if(!u||It(i))return;P=zr(F.uponSanitizeAttribute,P,on,xt);const h={attrName:"",attrValue:"",keepAttr:!0,allowedAttributes:P,forceKeepAttr:void 0};let g=u.length;const _=z(ye(i));for(;g--;){const A=u[g];if(!A)continue;const M=A.name,fe=A.namespaceURI,oe=A.value,le=z(M),Me=oe;let V=M==="value"?Me:to(Me),dt=!1;if(h.attrName=le,h.attrValue=V,h.keepAttr=!0,h.forceKeepAttr=void 0,ae(F.uponSanitizeAttribute,i,h),V=h.attrValue,$r&&(le==="id"||le==="name")&&Fn(V,Tr)!==0&&(We(M,i,A),V=Tr+V,dt=!0),Wr(M,V)){We(M,i,A);continue}if(!h.forceKeepAttr){if(!h.keepAttr){We(M,i,A);continue}if(!un&&j(ki,V)){We(M,i,A);continue}if(ce&&(V=Dt(V)),!Vr(_,le,V)){We(M,i,A);continue}V=Ws(_,le,fe,V),V!==Me&&Gs(i,M,fe,V)&&dt&&yi(e.removed)}}ae(F.afterSanitizeAttributes,i,null),ut(i,l)},$n=function(i,l){Vs(i,l),Ys(i,l),Ge(i.content)&&Tn(i.content)},Tn=function(i){let l=null;const u=Ot(i);for(ae(F.beforeSanitizeShadowDOM,i,null);l=u.nextNode();)if(ae(F.uponSanitizeShadowNode,l,null),$n(l,i),q(l)===D.element){const h=en(l);Ge(h)&&(Sn(h),Tn(h))}ce&&En(i),ae(F.afterSanitizeShadowDOM,i,null)},Sn=function(i){const l=[{node:i,shadow:null}];for(;l.length>0;){const u=l.pop();if(u.shadow){Tn(u.shadow);continue}const h=u.node,g=q(h)===D.element,_=He(h);if(_)for(let A=_.length-1;A>=0;--A)l.push({node:_[A],shadow:null});if(g){const A=Ue?Ue(h):null;if(typeof A=="string"&&z(A)==="template"){const M=h.content;Ge(M)&&l.push({node:M,shadow:null})}}if(g){const A=en(h);Ge(A)&&l.push({node:null,shadow:A},{node:A,shadow:null})}}},qs=function(i){let l=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},u=null,h=null,g=null,_=null;if(pn=!i,pn&&(i="<!-->"),typeof i!="string"&&!lt(i)&&(i=ao(i),typeof i!="string"))throw ue("dirty is not a string, aborting");if(!e.isSupported)return i;St?(I=Rt,P=xt):Nt(l),Lt=ot,e.removed=[];const A=fn&&typeof i!="string"&&lt(i);let M=[];const fe=he,oe=Ce;if(A){Is(i),M=bn(i);const V=ye(i);if(typeof V=="string"){const dt=z(V);if(!I[dt]||at[dt])throw _n(i,M),ue("root node is forbidden and cannot be sanitized in-place")}if(It(i))throw _n(i,M),ue("root node is clobbered and cannot be sanitized in-place");he=Bn(),Ce=Qa()}else if(lt(i))u=Ur("<!---->"),h=u.ownerDocument.importNode(i,!0),h.nodeType===D.element&&h.nodeName==="BODY"||h.nodeName==="HTML"?u=h:u.appendChild(h),Sn(u);else{if(!Fe&&!ce&&!xe&&i.indexOf("<")===-1)return wr(i);if(u=Ur(i),!u)return Fe?null:cn?Se:""}u&&dn&&ve(u.firstChild);const le=A?i:u;try{A&&Sn(i);const V=Ot(le);for(;g=V.nextNode();)$n(g,le);A&&Ns(i,M)}catch(V){throw A&&_n(i,M),V}finally{he=fe,Ce=oe}if(A){if(Ir(i,M))throw ue("a node selected for removal could not be safely returned; refusing to sanitize in place");return ce&&An(i),i}if(Fe){if(ce&&An(u),Ct)for(_=ls.call(u.ownerDocument);u.firstChild;)_.appendChild(u.firstChild);else _=u;return(P.shadowroot||P.shadowrootmode)&&(_=ds.call(n,_,!0)),_}ce&&En(u);let Me=xe?u.outerHTML:u.innerHTML;return xe&&I["!doctype"]&&u.ownerDocument&&u.ownerDocument.doctype&&u.ownerDocument.doctype.name&&j(bo,u.ownerDocument.doctype.name)&&(Me="<!DOCTYPE "+u.ownerDocument.doctype.name+`>
`+Me),wr(Me)};return e.sanitize=function(p){let i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};const l=Lt,u=I,h=P,g=e.removed;Lt=null;try{return qs(p,i)}finally{Lt=l,l&&(St||Nt(l),I=u,P=h,e.removed=g)}},e.setConfig=function(){let p=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};Nt(p),St=!0,Rt=I,xt=P},e.clearConfig=function(){ot=null,St=!1,Rt=null,xt=null,X=rn,Se=""},e.isValidAttribute=function(p,i,l){ot||Nt({});const u=z(p),h=z(i);return typeof l=="string"&&(Wr(i,l)||!un&&j(ki,l))?!1:Vr(u,h,l)},e.addHook=function(p,i){typeof i=="function"&&Y(F,p)&&ft(F[p],i)},e.removeHook=function(p,i){if(Y(F,p)){if(i!==void 0){const l=Xa(F[p],i);return l===-1?void 0:Za(F[p],l,1)[0]}return yi(F[p])}},e.removeHooks=function(p){Y(F,p)&&(F[p]=[])},e.removeAllHooks=function(){F=Mi()},e}var ur=ts();const Li=N`var(--white, #fff)`,Lo=N`var(--ia-theme-link-color, #4b64ff)`,No=N`var(--primaryDisableCTAFill, #767676)`,Oo=N`var(--secondaryCTABorder, #999)`,Do=N`var(--primaryCTAFill, #194880)`,qn=N`var(--primaryCTAFillRGB, 25, 72, 128)`,Io=N`var(--primaryCTABorder, #c5d1df)`,Po=N`var(--primaryErrorCTAFill, #d9534f)`,Kn=N`var(--primaryErrorCTAFillRGB, 229, 28, 38)`,Bo=N`var(--primaryErrorCTABorder, #d43f3a)`,Ho=N`var(--secondaryCTAFill, #333)`,Xn=N`var(--secondaryCTAFillRGB, 51, 51, 51)`,Uo=N`var(--primaryCTABorder, #979797)`,Fo=N`var(---primaryWarningFill, #ee8950)`,Zn=N`var(--primaryWarningFillRGB, 238, 137, 80)`,zo=N`var(--primaryWarningBorder, #ec7939)`,ns=N`
  .ia-button {
    min-height: 3rem;
    cursor: pointer;
    color: ${Li};
    line-height: normal;
    border-radius: 0.4rem;
    font-size: 1.4rem;
    font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
    border: 1px solid transparent;
    white-space: nowrap;
    appearance: auto;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    transition: all 0.1s ease 0s;
    vertical-align: middle;
    padding: 0 3rem;
    outline-color: ${Li};
    outline-offset: -4px;
    user-select: none;
    text-decoration: none;
    width: fit-content;
    -webkit-user-select: none;
    -moz-user-select: none;
    -ms-user-select: none;
    -o-user-select: none;
  }
  .ia-button:focus-visible {
    outline-style: double;
  }
  .ia-button:disabled {
    cursor: not-allowed;
    background-color: ${No};
    border: 1px solid ${Oo};
  }
  .ia-button.transparent {
    background-color: transparent;
  }

  .ia-button.primary:disabled,
  .ia-button.danger:disabled,
  .ia-button.warning:disabled,
  .ia-button.dark:disabled {
    opacity: 0.5;
  }

  .ia-button.primary {
    background-color: ${Do};
    border-color: ${Io};
  }
  .ia-button.primary:hover {
    background-color: rgba(${qn}, 0.9);
  }
  .ia-button.primary:focus-visible {
    background-color: rgba(${qn}, 0.8);
  }
  .ia-button.primary:active {
    background-color: rgba(${qn}, 0.7);
  }

  .ia-button.danger {
    background-color: ${Po};
    border-color: ${Bo};
  }
  .ia-button.danger:hover {
    background-color: rgba(${Kn}, 0.9);
  }
  .ia-button.danger:focus-visible {
    background-color: rgba(${Kn}, 0.8);
  }
  .ia-button.danger:active {
    background-color: rgba(${Kn}, 0.7);
  }

  .ia-button.warning {
    background-color: ${Fo};
    border-color: ${zo};
  }
  .ia-button.warning:hover {
    background-color: rgba(${Zn}, 0.9);
  }
  .ia-button.warning:focus-visible {
    background-color: rgba(${Zn}, 0.8);
  }
  .ia-button.warning:active {
    background-color: rgba(${Zn}, 0.7);
  }

  .ia-button.dark {
    background-color: ${Ho};
    border-color: ${Uo};
  }
  .ia-button.dark:hover {
    background-color: rgba(${Xn}, 0.9);
  }
  .ia-button.dark:focus-visible {
    background-color: rgba(${Xn}, 0.8);
  }
  .ia-button.dark:active {
    background-color: rgba(${Xn}, 0.7);
  }

  .ia-button.link {
    margin: 0;
    padding: 6px;
    border: 0;
    appearance: none;
    background: none;
    color: ${Lo};
    text-decoration: none;
    cursor: pointer;
  }
  .ia-button.link:hover {
    text-decoration: underline;
  }
`;N`
  .sr-only {
    position: absolute !important;
    width: 1px !important;
    height: 1px !important;
    margin: -1px !important;
    padding: 0 !important;
    border: 0 !important;
    overflow: hidden !important;
    white-space: nowrap !important;
    clip: rect(1px, 1px, 1px, 1px) !important;
    -webkit-clip-path: inset(50%) !important;
    clip-path: inset(50%) !important;
    user-select: none !important;
  }
`;var Ni;(function(s){s.processing="processing",s.complete="complete"})(Ni||(Ni={}));let dr=class extends me{constructor(){super(...arguments),this.mode="processing"}render(){return E`
      <div class="${this.mode}">
        <svg
          viewBox="0 0 120 120"
          preserveAspectRatio="none"
          version="1.1"
          xmlns="http://www.w3.org/2000/svg"
          xmlns:xlink="http://www.w3.org/1999/xlink"
          aria-labelledby="indicatorTitle indicatorDescription"
        >
          <title id="indicatorTitle">Activity Indicator</title>
          <desc id="indicatorDescription">
            A rotating activity indicator with three dots in the middle.
          </desc>
          <g
            id="icons/check-ring---squared"
            stroke="none"
            stroke-width="1"
            fill="none"
            fill-rule="evenodd"
          >
            <path
              id="completed-ring"
              class="loaded-indicator"
              d="M60,10 C70.5816709,10 80.3955961,13.2871104 88.4763646,18.8959201 L78.3502633,29.0214223 C72.9767592,25.8315427 66.7022695,24 60,24 C40.117749,24 24,40.117749 24,60 C24,79.882251 40.117749,96 60,96 C79.882251,96 96,79.882251 96,60 L95.995,59.46 L108.327675,47.128668 C109.350926,50.9806166 109.925886,55.015198 109.993301,59.1731586 L110,60 C110,87.6142375 87.6142375,110 60,110 C32.3857625,110 10,87.6142375 10,60 C10,32.3857625 32.3857625,10 60,10 Z"
            ></path>
            <polygon
              id="check"
              class="loaded-indicator"
              transform="translate(75.000000, 41.500000) rotate(44.000000) translate(-75.000000, -41.500000) "
              points="96 85 54 85 54 65 76 64.999 76 -2 96 -2"
            ></polygon>
            <path
              id="activity-ring"
              class="activity-indicator"
              d="M60,10 C69.8019971,10 78.9452178,12.8205573 86.6623125,17.6943223 L76.4086287,27.9484118 C71.4880919,25.4243078 65.9103784,24 60,24 C40.117749,24 24,40.117749 24,60 C24,79.882251 40.117749,96 60,96 C79.882251,96 96,79.882251 96,60 C96,53.3014663 94.1704984,47.0302355 90.9839104,41.6587228 L101.110332,31.5326452 C106.715332,39.6116982 110,49.4222615 110,60 C110,87.6142375 87.6142375,110 60,110 C32.3857625,110 10,87.6142375 10,60 C10,32.3857625 32.3857625,10 60,10 Z"
            ></path>
            <g
              id="activity-dots"
              class="activity-indicator"
              transform="translate(40.000000, 55.000000)"
            >
              <circle id="left-dot" cx="5" cy="5" r="5"></circle>
              <circle id="middle-dot" cx="20" cy="5" r="5"></circle>
              <circle id="right-dot" cx="35" cy="5" r="5"></circle>
            </g>
          </g>
        </svg>
      </div>
    `}static get styles(){const e=N`var(--activityIndicatorCheckmarkColor, #31A481)`,t=N`var(--activityIndicatorCompletedRingColor, #31A481)`,n=N`var(--activityIndicatorLoadingRingColor, #333333)`,r=N`var(--activityIndicatorLoadingDotColor, #333333)`;return N`
      #completed-ring {
        fill: ${t};
      }

      #check {
        fill: ${e};
      }

      #activity-ring {
        fill: ${n};
      }

      #activity-dots {
        fill: ${r};
      }

      .activity-indicator {
        opacity: 0;
        transition: opacity 0.25s ease-out;
      }

      .processing .activity-indicator {
        opacity: 1;
      }

      .loaded-indicator {
        opacity: 1;
        transition: opacity 0.25s ease-out;
      }

      .processing .loaded-indicator {
        opacity: 0;
      }

      .image {
        border: 1px solid red;
        display: inline-block;
      }

      .processing #activity-ring {
        animation: rotate 1.3s infinite linear;
        transform-origin: 50px 50px;
        transform-box: fill-box;
      }

      .processing #left-dot {
        opacity: 0;
        animation: dot 1.3s infinite;
        animation-delay: 0.2s;
      }

      .processing #middle-dot {
        opacity: 0;
        animation: dot 1.3s infinite;
        animation-delay: 0.4s;
      }

      .processing #right-dot {
        opacity: 0;
        animation: dot 1.3s infinite;
        animation-delay: 0.6s;
      }

      @keyframes rotate {
        0% {
          transform: rotate(-360deg);
        }
        100% {
          /* This frame is supposed to be inferred, but Safari doesn't rotate it unless we're explicit */
          transform: rotate(0deg);
        }
      }

      @keyframes dot {
        0% {
          opacity: 0;
        }
        25% {
          opacity: 1;
        }
        100% {
          opacity: 0;
        }
      }
    `}};d([$({type:String})],dr.prototype,"mode",void 0);dr=d([$t("ia-activity-indicator")],dr);const Vo=Zt`
  <svg class="star-selected" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <path
    d="m81.0388846 100-30.9636029-22.5595033-30.7410319 22.5595033 10.6670595-37.3922042-30.0013093-25.2155916h37.5556428l12.5196389-37.3922042 12.3690754 37.3922042h37.5556429l-29.7034563 25.2155916z"
    fill="#c2820a"
    stroke="#c2820a"
    stroke-width="3px"
  />
</svg>`,jo=Zt`
  <svg class="star-unselected" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <path
    d="m81.0388846 100-30.9636029-22.5595033-30.7410319 22.5595033 10.6670595-37.3922042-30.0013093-25.2155916h37.5556428l12.5196389-37.3922042 12.3690754 37.3922042h37.5556429l-29.7034563 25.2155916z"
    fill="#ffffff"
    stroke="#c2820a"
    stroke-width="3px"
  />
</svg>`;/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Wo=s=>s??W,Go=Zt`
  <svg class="star-basic" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <path
    d="m81.0388846 100-30.9636029-22.5595033-30.7410319 22.5595033 10.6670595-37.3922042-30.0013093-25.2155916h37.5556428l12.5196389-37.3922042 12.3690754 37.3922042h37.5556429l-29.7034563 25.2155916z"
    fill="2C2C2C"
  />
</svg>`;function Oi(s=""){if(s.length<=40)return s;const t=s.substring(0,40)+"...";return E`<span title="${s}">${t}</span>`}const Yo=["a"];function qo(s){return ur.addHook("afterSanitizeAttributes",e=>{e.nodeName.toLowerCase()==="a"&&(e.setAttribute("rel","ugc nofollow"),e.setAttribute("target","_blank"))}),ur.sanitize(s,{ALLOWED_TAGS:Yo})}function Ko(s,e=100,t=!0){if(s.length<e)return s;let n=e;if(t){const r=s.indexOf(" ",e),a=r-e<=20;if(a&&r===s.length-1)return s;r!==-1&&a&&(n=r)}return Xo(s,n,e)}function Xo(s,e,t){let n=s.slice(0,e);const r=n.match(/<a/gi);if(r){const a=n.match(/<\/a/gi);if(!a||a.length<r.length){const o=s.indexOf("</a>",e),f=o-t<=20;if(f&&s.length===o+4)return s;if(o!==-1&&f)n=s.slice(0,o+4);else{const c=n.lastIndexOf("<a");n=s.slice(0,c)}}}return n.concat("...")}const Zo=/(http(s)?)?(:\/\/)?([a-zA-Z][-a-z0-9]*(\.[-a-z0-9]+)+(\/[^\s?#<>"']*)*(\?[^\s#<>"']*)?(#[^\s<>"']*)?)/;function Jo(s){return s.replace(/href="([^"]+)"/,(n,r)=>`href="${r.replace(".","__DOT__")}"`).replace(Zo,n=>`<a href="${(n.match(/^(https|http)/)?n:`https://${n}`).replace(/"/g,"&quot;")}" rel="ugc nofollow" target="_blank">${n}</a>`).replace("__DOT__",".")}function Qo(s){return s.trim().replace(/[ |\t]+/g," ").replace(/[\n|\r\n]+/g,"<br />").replace(/(<br[^>]*>(<\/br>)?)+/g,"<br />")}const el=Zt`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" class="delete-icon">
    <rect width="24" height="24" fill="white"/>
    <path d="M5 7.5H19L18 21H6L5 7.5Z" stroke="#000000" stroke-linejoin="round"/>
    <path d="M15.5 9.5L15 19" stroke="#000000" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M12 9.5V19" stroke="#000000" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M8.5 9.5L9 19" stroke="#000000" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M16 5H19C20.1046 5 21 5.89543 21 7V7.5H3V7C3 5.89543 3.89543 5 5 5H8M16 5L15 3H9L8 5M16 5H8" stroke="#000000" stroke-linejoin="round"/>
  </svg>
`;let K=class extends me{constructor(){super(...arguments),this.maxSubjectLength=100,this.maxBodyLength=150,this.baseHost="https://archive.org",this.csrfToken="",this.canDelete=!1,this.bypassTruncation=!1,this.showTruncatedContent=!1,this.deleteMsg=""}render(){return this.review?E`
          <article
            class="review"
            id=${this.generateDomId()}
            tabindex=${Wo(this.hasReviewerLink?void 0:"-1")}
          >
            ${this.canDelete?E`
                  <button
                    class="delete-btn"
                    title="Delete this review"
                    @click=${this.deleteReview}
                  >
                    ${el}
                  </button>
                `:S}
            <div class="top-line">
              <b>${x("Reviewer:")}</b> ${this.reviewerTemplate} -
              ${this.starsTemplate}${this.createDateTemplate}
            </div>
            <div class="subject">
              <b>${x("Subject: ")}</b>${this.subjectTemplate}
            </div>
            <div class="body">
              ${this.deleteMsg?E`<i>${x(this.deleteMsg)}</i>`:this.bodyTemplate}
            </div>
            ${this.truncationButtonsTemplate}
          </article>
        `:E`
          <div class="error">
            ${x("This review cannot be displayed at this time.")}
          </div>
        `}focus(e){var t,n;(n=(t=this.reviewerLink)!==null&&t!==void 0?t:this.reviewArticle)===null||n===void 0||n.focus(e)}get hasReviewerLink(){var e;return!!(!((e=this.review)===null||e===void 0)&&e.reviewer_itemname)}get subjectTemplate(){var e;const t=(e=this.review)===null||e===void 0?void 0:e.reviewtitle;return this.truncateContent(t??"",this.maxSubjectLength)}get bodyTemplate(){var e;const t=(e=this.review)===null||e===void 0?void 0:e.reviewbody;if(!t)return S;const n=qo(t),r=this.truncateContent(n,this.maxBodyLength);return E`${Xi(this.prepReview(r))}`}get truncationButtonsTemplate(){var e,t,n,r,a,o;return this.bypassTruncation||((n=(t=(e=this.review)===null||e===void 0?void 0:e.reviewtitle)===null||t===void 0?void 0:t.length)!==null&&n!==void 0?n:0)<=this.maxSubjectLength&&((o=(a=(r=this.review)===null||r===void 0?void 0:r.reviewbody)===null||a===void 0?void 0:a.length)!==null&&o!==void 0?o:0)<=this.maxBodyLength?S:this.showTruncatedContent?this.lessButtonTemplate:this.moreButtonTemplate}get moreButtonTemplate(){return E`
      <button
        class="simple-link more-btn"
        @click=${()=>this.showTruncatedContent=!0}
      >
        ${x("More...")}
      </button>
    `}get lessButtonTemplate(){return E`<button
      class="simple-link less-btn"
      @click=${()=>this.showTruncatedContent=!1}
    >
      ${x("...Less")}
    </button>`}get reviewerTemplate(){return this.review?this.hasReviewerLink?E`
            <a
              href="${this.baseHost}/details/${this.review.reviewer_itemname}"
              class="reviewer-link simple-link"
              data-event-click-tracking="ItemReviews|ReviewerLink"
            >
              ${Oi(this.review.reviewer)}
            </a>
          `:E`${Oi(this.review.reviewer)}`:S}get starsTemplate(){return!this.review||!this.review.stars?S:E`
      <div
        class="review-stars"
        title="${x(`${this.review.stars} out of 5 stars`)}"
      >
        ${new Array(Number(this.review.stars)).fill(null).map(()=>E`<div class="review-star">${Go}</div>`)}
      </div>
      -
    `}get createDateTemplate(){var e,t;if(!(!((e=this.review)===null||e===void 0)&&e.createdate)||!(!((t=this.review)===null||t===void 0)&&t.reviewdate))return S;const n=new Date(this.review.reviewdate),r=new Date(this.review.createdate),a=r.toLocaleString("en-us",{month:"long",day:"numeric",year:"numeric"}),o=n.getTime()!==r.getTime()?"(edited)":"";return x(`${a} ${o}`)}generateDomId(){var e;return!((e=this.review)===null||e===void 0)&&e.createdate?`review-${Date.parse(this.review.createdate.toString())}`:""}truncateContent(e,t){return this.showTruncatedContent||this.bypassTruncation?e:Ko(e,t)}prepReview(e){return Qo(Jo(e))}async deleteReview(){if(!this.review||!this.identifier||!confirm(x("Are you sure you want to delete this review?")))return;const e=`${this.baseHost}/edit-reviews.php?identifier=${this.identifier}&deleteReviewer=${this.review.reviewer}&deleteReviewerItemname=${this.review.reviewer_itemname}&csrf_token=${this.csrfToken}`;try{await fetch(e,{method:"POST"}),this.deleteMsg="This review has been queued for deletion."}catch{this.deleteMsg="Sorry, we were unable to delete this review."}}static get styles(){return N`
      :host {
        font-family: var(
          --ia-font-stack,
          'Helvetica Neue',
          Helvetica,
          Arial,
          sans-serif
        );

        font-size: inherit;
        --container-bg-color: #fbfbfd;
        --container-border-color: #999999;
      }

      .review {
        position: relative;
        padding-right: 30px;
      }

      .error {
        color: var(--error-color, #cc0000);
      }

      .top-line {
        margin-bottom: 0.5rem;
      }

      .top-line > * {
        display: inline-block;
      }

      .review-star {
        width: 1rem;
        display: inline-block;
      }

      .simple-link,
      .body a {
        color: var(--link-color, #4b64ff);
        text-decoration: none;
        background: transparent;
        border: none;
        padding: 0px;
      }

      .simple-link:hover,
      .body a:hover {
        cursor: pointer;
        text-decoration: underline;
      }

      .subject {
        margin-bottom: 0.5rem;
      }

      .delete-btn {
        position: absolute;
        top: 0;
        right: 0;
        padding: 0;
        background: none;
        border: 0;
      }

      .delete-btn:hover {
        cursor: pointer;
      }

      .delete-icon {
        width: 20px;
        mix-blend-mode: multiply;
      }
    `}};d([$({type:Object})],K.prototype,"review",void 0);d([$({type:String})],K.prototype,"identifier",void 0);d([$({type:Number})],K.prototype,"maxSubjectLength",void 0);d([$({type:Number})],K.prototype,"maxBodyLength",void 0);d([$({type:String})],K.prototype,"baseHost",void 0);d([$({type:String})],K.prototype,"csrfToken",void 0);d([$({type:Boolean})],K.prototype,"canDelete",void 0);d([$({type:Boolean})],K.prototype,"bypassTruncation",void 0);d([H()],K.prototype,"showTruncatedContent",void 0);d([H()],K.prototype,"deleteMsg",void 0);d([Qt(".reviewer-link")],K.prototype,"reviewerLink",void 0);d([Qt("article.review")],K.prototype,"reviewArticle",void 0);K=d([$t("ia-review")],K);let U=class extends me{constructor(){super(...arguments),this.token="",this.baseHost="https://archive.org",this.endpointPath="/write-review.php",this.submitterScreenname="Anonymous",this.bypassRecaptcha=!1,this.currentStars=0,this.currentSubjectLength=0,this.currentBodyLength=0,this.formCanSubmit=!1,this.submissionInProgress=!1,this.RECAPTCHA_ERROR_MESSAGE="Could not validate review. Please try again later.",this.GENERIC_ERROR_MESSAGE="There's been a temporary error. Please wait a moment and try again."}render(){return E`<form id="review-form" @submit=${this.handleSubmit}>
      ${this.unrecoverableError?this.unrecoverableErrorTemplate:E`
            <span class="inputs">
              ${this.starsInputTemplate} ${this.subjectInputTemplate}
              ${this.bodyInputTemplate} ${this.hiddenInputsTemplate}
            </span>
          `}
      ${this.recaptchaMessageTemplate} ${this.recoverableErrorTemplate}
      ${this.actionButtonsTemplate}
    </form>`}willUpdate(e){var t,n,r,a,o,f,c,m;e.has("oldReview")&&(this.currentStars=(n=(t=this.oldReview)===null||t===void 0?void 0:t.stars)!==null&&n!==void 0?n:0,this.currentSubjectLength=(o=(a=(r=this.oldReview)===null||r===void 0?void 0:r.reviewtitle)===null||a===void 0?void 0:a.length)!==null&&o!==void 0?o:0,this.currentBodyLength=(m=(c=(f=this.oldReview)===null||f===void 0?void 0:f.reviewbody)===null||c===void 0?void 0:c.length)!==null&&m!==void 0?m:0),e.has("recaptchaManager")&&!this.bypassRecaptcha&&this.recaptchaManager&&this.setupRecaptcha(),e.has("unrecoverableError")&&(this.formCanSubmit=this.checkSubmissionAllowed()),(e.has("currentSubjectLength")||e.has("currentBodyLength")||e.has("maxSubjectLength")||e.has("maxBodyLength"))&&(this.formCanSubmit=this.checkSubmissionAllowed())}get unrecoverableErrorTemplate(){return this.unrecoverableError?E`
          <div class="unrecoverable-error">
            <span class="error-msg">${x(this.unrecoverableError)}</span>
          </div>
        `:S}get recoverableErrorTemplate(){return this.recoverableError?E`
          <div class="recoverable-error">
            ${Xi(this.sanitizeErrorMsg(x(this.recoverableError)))}
          </div>
        `:S}get recaptchaMessageTemplate(){return this.bypassRecaptcha?S:E`
      <span class="recaptcha-disclaimer"
        >${x(E`This site is protected by reCAPTCHA and the Google
            <a
              target="_blank"
              class="inline-link"
              href="https://policies.google.com/privacy"
              >Privacy Policy</a
            >
            and
            <a
              target="_blank"
              class="inline-link"
              href="https://policies.google.com/terms"
              >Terms of Service</a
            >
            apply.`)}</span
      >
    `}get starsInputTemplate(){return E`
      <div class="form-heading rating">
        <label for="stars-field">${x("Rating (optional)")}</label>
      </div>
      <input
        type="hidden"
        name="field_stars"
        id="stars-input"
        .value=${this.currentStars.toString()}
        required
      />
      <div class="stars">
        ${[1,2,3,4,5].map(e=>this.renderStar(e))}
        <button
          type="button"
          class="clear-stars-btn"
          @click=${this.handleClearBtnClicked}
        >
          ${x("Clear")}
        </button>
      </div>
    `}get subjectInputTemplate(){var e,t;return E`
      <span id="subject-input" class="input-box ${this.maxSubjectLength&&this.currentSubjectLength>this.maxSubjectLength?"error":""}"
      ><div class="form-heading">
        <label for="field_reviewtitle">${x("Subject")}</label>
        ${this.maxSubjectLength?E`<div class="char-count subject">
                ${this.currentSubjectLength}/${this.maxSubjectLength}
              </div>`:S}
      </div>
      <input
        type="text"
        name="field_reviewtitle"
        id="field_reviewtitle"
        .value=${(t=(e=this.oldReview)===null||e===void 0?void 0:e.reviewtitle)!==null&&t!==void 0?t:""}
        @input=${this.handleSubjectChanged}
        required
    />${this.maxSubjectLength?E`
            <div class="input-error">
              ${x(`Subject may only have ${this.maxSubjectLength} characters`)}
            </div>
          `:S}</div></span>
    `}get bodyInputTemplate(){var e,t;return E`
      <span
        id="body-input"
        class="input-box ${this.maxBodyLength&&this.currentBodyLength>this.maxBodyLength?"error":""}"
        ><div class="form-heading">
          <label for="field_reviewbody">${x("Review")}</label>
          ${this.maxBodyLength?E`<div class="char-count body">
                ${this.currentBodyLength}/${this.maxBodyLength}
              </div>`:S}
        </div>
        <textarea
          name="field_reviewbody"
          id="field_reviewbody"
          .value=${(t=(e=this.oldReview)===null||e===void 0?void 0:e.reviewbody)!==null&&t!==void 0?t:""}
          rows="10"
          cols="50"
          required
          @input=${this.handleBodyChanged}
        ></textarea>
        ${this.maxBodyLength?E`
              <div class="input-error">
                ${x(`Review may only have ${this.maxBodyLength} characters`)}
              </div>
            `:S}
      </span>
    `}get hiddenInputsTemplate(){return E`
      <input type="hidden" name="field_reviewtoken" .value=${this.token} />
      ${this.identifier?E`<input
            type="hidden"
            name="identifier"
            .value=${this.identifier}
          />`:S}
    `}get actionButtonsTemplate(){return E`<div class="action-btns">
      <button
        type="button"
        class="ia-button dark"
        data-testid="cancel-btn"
        @click=${this.cancelReviewEdit}
      >
        ${x("Cancel")}
      </button>
      <button
        type="submit"
        class="ia-button primary"
        name="submit"
        ?disabled=${!this.formCanSubmit||this.submissionInProgress}
      >
        ${this.submissionInProgress?E`
              <span class="loading-indicator" alt="Loading indicator">
                <ia-activity-indicator></ia-activity-indicator>
              </span>
            `:x("Submit review")}
      </button>
    </div>`}renderStar(e){const t=e===this.currentStars,n=x(`Rate ${e>1?`${e} stars`:"1 star"}`);return E`
      <button
        class="star star-${e}"
        title=${t?x("Clear rating"):n}
        @click=${r=>this.handleStarClicked(r,e)}
      >
        ${e<=this.currentStars?Vo:jo}
      </button>
    `}async setupRecaptcha(){var e;try{this.recaptchaWidget=await((e=this.recaptchaManager)===null||e===void 0?void 0:e.getRecaptchaWidget())}catch{this.unrecoverableError=this.RECAPTCHA_ERROR_MESSAGE}}sanitizeErrorMsg(e){return ur.sanitize(e,{ALLOWED_TAGS:["a","b","br"]})}async handleSubmit(e){var t;if(e.preventDefault(),!(!this.formCanSubmit||this.submissionInProgress)){if(this.submissionInProgress=!0,this.recoverableError="",!this.reviewForm.reportValidity())return this.stopSubmission();if(!this.fetchHandler)return this.recoverableError=this.GENERIC_ERROR_MESSAGE,this.stopSubmission();try{const n=new URLSearchParams;if(!this.bypassRecaptcha){const a=await this.getRecaptchaToken();if(!a)return this.handleRecaptchaError();n.append("g-recaptcha-response",a??"")}for(const a of new FormData(this.reviewForm))n.append(a[0],a[1]);n.append("submitter","review-form");const r=await this.fetchHandler.fetchApiResponse(`${this.baseHost}${this.endpointPath}`,{method:"POST",includeCredentials:!0,body:n});if((r==null?void 0:r.success)===!0){this.submissionInProgress=!1;const a=this.generateSubmittedReview(),o=new CustomEvent("reviewUpdated",{detail:a});this.dispatchEvent(o)}else this.recoverableError=(t=r.error)!==null&&t!==void 0?t:this.GENERIC_ERROR_MESSAGE,this.stopSubmission()}catch(n){console.error(n),this.recoverableError=this.GENERIC_ERROR_MESSAGE,this.stopSubmission()}}}generateSubmittedReview(){var e,t,n,r,a,o;const f=new Date().toDateString();return new ee({reviewtitle:this.reviewForm.field_reviewtitle.value,reviewbody:this.reviewForm.field_reviewbody.value,stars:this.reviewForm.field_stars.value,reviewdate:f,reviewer:(t=(e=this.oldReview)===null||e===void 0?void 0:e.reviewer)!==null&&t!==void 0?t:this.submitterScreenname,reviewer_itemname:(r=(n=this.oldReview)===null||n===void 0?void 0:n.reviewer_itemname)!==null&&r!==void 0?r:this.submitterItemname,createdate:(o=this.dateToString((a=this.oldReview)===null||a===void 0?void 0:a.createdate))!==null&&o!==void 0?o:f})}dateToString(e){return e instanceof Date?e.toDateString():e}async getRecaptchaToken(){if(!this.recaptchaWidget){this.handleRecaptchaError();return}try{return await this.recaptchaWidget.execute()}catch{this.handleRecaptchaError();return}}handleRecaptchaError(){this.recoverableError=this.RECAPTCHA_ERROR_MESSAGE,this.stopSubmission()}stopSubmission(){this.submissionInProgress&&(this.submissionInProgress=!1)}cancelReviewEdit(){const e=new CustomEvent("reviewEditCanceled");this.dispatchEvent(e)}handleStarClicked(e,t){e.preventDefault(),this.setStars(t)}handleClearBtnClicked(e){e.preventDefault(),this.currentStars=0}setStars(e){this.currentStars=e===this.currentStars?0:e}handleSubjectChanged(e){const t=e.target;this.currentSubjectLength=t.value.length}handleBodyChanged(e){const t=e.target;this.currentBodyLength=t.value.length}checkSubmissionAllowed(){return!(this.unrecoverableError||!this.currentBodyLength||!this.currentSubjectLength||this.maxSubjectLength&&this.currentSubjectLength>this.maxSubjectLength||this.maxBodyLength&&this.currentBodyLength>this.maxBodyLength)}static get styles(){return[ns,N`
        .form-heading {
          display: flex;
          flex-direction: row;
          justify-content: space-between;
          padding-top: 15px;
        }

        .form-heading.rating {
          padding-top: 0;
        }

        .form-heading label {
          font-size: 1.6rem;
          font-weight: bold;
        }

        label {
          display: inline-block;
          margin-bottom: 5px;
        }

        textarea,
        input[type='text'],
        .unrecoverable-error {
          padding: 5px;
          width: calc(100% - 10px);
          font-family: inherit;
          border-radius: 5px;
          border: 1px solid var(--container-border-color, #999999);
        }

        .input-box.error input,
        .input-box.error textarea {
          border: 2px solid var(--container-error-color, #ea0202);
        }

        .input-box.error .char-count,
        .input-error,
        .unrecoverable-error,
        .recoverable-error {
          color: var(--container-error-color, #ea0202);
        }

        .input-error {
          display: none;
        }

        .input-box.error .input-error {
          display: block;
          text-align: right;
          padding-top: 5px;
        }

        .inline-link {
          color: var(--container-link-color, #4f65f5);
          text-decoration: none;
        }

        .inline-link:hover {
          text-decoration: underline;
        }

        .stars {
          display: flex;
          flex-direction: row;
          gap: 2px;
          align-items: center;
        }

        .star {
          all: unset;
          height: 30px;
          width: 30px;
        }

        .star:hover {
          cursor: pointer;
        }

        .clear-stars-btn,
        .recoverable-error a {
          padding: 0 5px;
          color: var(--container-link-color, #4f65f5);
          font-family: inherit;
          border: none;
          background: transparent;
          display: inline-block;
          padding-top: 5px;
        }

        .clear-stars-btn:hover,
        .recoverable-error a:hover {
          cursor: pointer;
          text-decoration: underline;
        }

        .action-btns {
          width: 100%;
          display: flex;
          justify-content: flex-end;
          gap: 10px;
          padding-top: 15px;
        }

        .ia-button:disabled {
          opacity: 0.75;
        }

        .ia-button:disabled:hover {
          cursor: not-allowed;
        }

        .unrecoverable-error {
          min-height: 50px;
          padding: 5px;
          text-align: center;
          display: flex;
          flex-direction: column;
          justify-content: center;
          background-color: var(--container-bg-color, #fbfbfd);
        }

        .loading-indicator {
          display: block;
          width: 20px;
          height: 20px;
          margin-top: 2px;
          --activityIndicatorLoadingRingColor: #fff;
          --activityIndicatorLoadingDotColor: #fff;
        }

        .recaptcha-disclaimer {
          font-size: 1.2rem;
        }

        @media only screen and (max-width: 350px) {
          .action-btns {
            flex-direction: column-reverse;
            align-items: center;
          }
        }
      `]}};d([$({type:String})],U.prototype,"identifier",void 0);d([$({type:String})],U.prototype,"token",void 0);d([$({type:String})],U.prototype,"baseHost",void 0);d([$({type:String})],U.prototype,"endpointPath",void 0);d([$({type:String})],U.prototype,"submitterScreenname",void 0);d([$({type:String})],U.prototype,"submitterItemname",void 0);d([$({type:Object})],U.prototype,"oldReview",void 0);d([$({type:String})],U.prototype,"unrecoverableError",void 0);d([$({type:Number})],U.prototype,"maxSubjectLength",void 0);d([$({type:Number})],U.prototype,"maxBodyLength",void 0);d([$({type:Object})],U.prototype,"fetchHandler",void 0);d([$({type:Object})],U.prototype,"recaptchaManager",void 0);d([$({type:Boolean})],U.prototype,"bypassRecaptcha",void 0);d([H()],U.prototype,"currentStars",void 0);d([H()],U.prototype,"currentSubjectLength",void 0);d([H()],U.prototype,"currentBodyLength",void 0);d([H()],U.prototype,"recoverableError",void 0);d([H()],U.prototype,"formCanSubmit",void 0);d([H()],U.prototype,"submissionInProgress",void 0);d([Qt("#review-form")],U.prototype,"reviewForm",void 0);U=d([$t("ia-review-form")],U);class tl{constructor(e){var t,n,r,a;this.ARCHIVE_ANALYTICS_VERSION=2,this.DEFAULT_SERVICE="ao_2",this.NO_SAMPLING_SERVICE="ao_no_sampling",this.DEFAULT_IMAGE_URL="https://athena.archive.org/0.gif",this.defaultService=(t=e==null?void 0:e.defaultService)!==null&&t!==void 0?t:this.DEFAULT_SERVICE,this.imageUrl=(n=e==null?void 0:e.imageUrl)!==null&&n!==void 0?n:this.DEFAULT_IMAGE_URL,this.imageContainer=(r=e==null?void 0:e.imageContainer)!==null&&r!==void 0?r:document.body,this.requireImagePing=(a=e==null?void 0:e.requireImagePing)!==null&&a!==void 0?a:!1}sendPing(e){const t=this.generateTrackingUrl(e).toString();if(this.requireImagePing){this.sendPingViaImage(t);return}const n=navigator.sendBeacon&&navigator.sendBeacon.bind(navigator);try{n(t)}catch{this.sendPingViaImage(t)}}sendEvent(e){const t=e.label&&e.label.trim().length>0?e.label:window.location.pathname,n={kind:"event",ec:e.category,ea:e.action,el:t,cache_bust:Math.random(),...e.eventConfiguration};this.sendPing(n)}sendEventNoSampling(e){const t=e.eventConfiguration||{};t.service=this.NO_SAMPLING_SERVICE;const n=e;n.eventConfiguration=t,this.sendEvent(n)}sendPingViaImage(e){const t=new Image(1,1);t.src=e,t.alt="",this.imageContainer.appendChild(t)}generateTrackingUrl(e){var t;const n=e??{};n.service=(t=n.service)!==null&&t!==void 0?t:this.defaultService;const r=new URL(this.imageUrl),a=Object.keys(n);return a.forEach(o=>{const f=n[o];r.searchParams.append(o,f)}),r.searchParams.append("version",`${this.ARCHIVE_ANALYTICS_VERSION}`),r.searchParams.append("count",`${a.length+2}`),r}}class nl{constructor(e){this.analyticsManager=e}trackIaxParameter(e){const n=new URL(e).searchParams.get("iax");if(!n)return;const r=n.split("|"),a=r.length>=1?r[1]:"",o=r.length>=2?r[2]:"";this.analyticsManager.sendEventNoSampling({category:r[0],action:a,label:o})}trackPageView(e){const t={};t.kind="pageview",t.timediff=new Date().getTimezoneOffset()/60*-1,t.locale=navigator.language,t.referrer=document.referrer===""?"-":document.referrer;const{domInteractive:n,defaultFontSize:r}=this;n&&(t.loadtime=n),r&&(t.iaprop_fontSize=r),"devicePixelRatio"in window&&(t.iaprop_devicePixelRatio=window.devicePixelRatio),e!=null&&e.mediaType&&(t.iaprop_mediaType=e.mediaType),e!=null&&e.mediaLanguage&&(t.iaprop_mediaLanguage=e.mediaLanguage),e!=null&&e.primaryCollection&&(t.iaprop_primaryCollection=e.primaryCollection),e!=null&&e.page&&(t.page=e.page),this.analyticsManager.sendPing(t)}get defaultFontSize(){const e=window.getComputedStyle(document.documentElement);if(!e)return null;const t=e.fontSize,n=parseFloat(t)*1.6,r=t.replace(/(\d*\.\d+)|\d+/,"");return`${n}${r}`}get domInteractive(){if(!window.performance||!window.performance.getEntriesByType)return;const e=window.performance.getEntriesByType("navigation");return e.length===0?void 0:e[0].domInteractive}}class rl{constructor(e){e.enableAnalytics&&(this.analyticsBackend=new tl,this.analyticsHelpers=new nl(this.analyticsBackend))}sendPing(e){var t;(t=this.analyticsBackend)===null||t===void 0||t.sendPing(e)}sendEvent(e){var t;(t=this.analyticsBackend)===null||t===void 0||t.sendEvent(e)}send_event(e,t,n,r){this.sendEvent({category:e,action:t,label:n,eventConfiguration:r})}sendEventNoSampling(e){var t;(t=this.analyticsBackend)===null||t===void 0||t.sendEventNoSampling(e)}trackIaxParameter(e){var t;(t=this.analyticsHelpers)===null||t===void 0||t.trackIaxParameter(e)}trackPageView(e){var t;(t=this.analyticsHelpers)===null||t===void 0||t.trackPageView(e)}}function il(s){return new Promise(e=>setTimeout(e,s))}class sl{constructor(e){this.analyticsHandler=new rl({enableAnalytics:!0}),this.sleep=il,this.retryCount=2,this.retryDelay=1e3,this.eventCategory="offshootFetchRetry",e!=null&&e.analyticsHandler&&(this.analyticsHandler=e.analyticsHandler),e!=null&&e.retryCount&&(this.retryCount=e.retryCount),e!=null&&e.retryDelay&&(this.retryDelay=e.retryDelay),e!=null&&e.sleepFn&&(this.sleep=e.sleepFn)}async fetchRetry(e,t,n=this.retryCount){const r=typeof e=="string"?e:e.url,a=this.retryCount-n+1;try{const o=await fetch(e,t);return o.ok?o:o.status===404?(this.log404Event(r),o):n>0?(await this.sleep(this.retryDelay),this.logRetryEvent(r,a,o.statusText,o.status),this.fetchRetry(e,t,n-1)):(this.logFailureEvent(r,o.status),o)}catch(o){if(this.isContentBlockerError(o))throw this.logContentBlockingEvent(r,o),o;if(n>0)return await this.sleep(this.retryDelay),this.logRetryEvent(r,a,o,o),this.fetchRetry(e,t,n-1);throw this.logFailureEvent(r,o),o}}isContentBlockerError(e){return e instanceof TypeError?e.message.toLowerCase().includes("content blocker"):!1}logRetryEvent(e,t,n,r){this.analyticsHandler.sendEvent({category:this.eventCategory,action:"retryingFetch",label:`retryNumber: ${t} / ${this.retryCount}, code: ${r}, status: ${n}, url: ${e}`})}logFailureEvent(e,t){this.analyticsHandler.sendEvent({category:this.eventCategory,action:"fetchFailed",label:`error: ${t}, url: ${e}`})}log404Event(e){this.analyticsHandler.sendEvent({category:this.eventCategory,action:"status404NotRetrying",label:`url: ${e}`})}logContentBlockingEvent(e,t){this.analyticsHandler.sendEvent({category:this.eventCategory,action:"contentBlockerDetectedNotRetrying",label:`error: ${t}, url: ${e}`})}}class al{constructor(e){this.fetchRetrier=new sl,e!=null&&e.iaApiBaseUrl&&(this.iaApiBaseUrl=e.iaApiBaseUrl),e!=null&&e.fetchRetrier&&(this.fetchRetrier=e.fetchRetrier),e!=null&&e.searchParams?this.searchParams=e.searchParams:this.searchParams=window.location.search}async fetchIAApiResponse(e,t){const n=`${this.iaApiBaseUrl}${e}`;return this.fetchApiResponse(n,t)}async fetchApiResponse(e,t){const n={};return t!=null&&t.includeCredentials&&(n.credentials="include"),t!=null&&t.method&&(n.method=t.method),t!=null&&t.body&&(n.body=t.body),t!=null&&t.headers&&(n.headers=t.headers),await(await this.fetch(e,n)).json()}async fetch(e,t){let n=e;return new URLSearchParams(this.searchParams).get("reCache")==="1"&&(n=this.addSearchParams(e,{reCache:"1"})),this.fetchRetrier.fetchRetry(n,t)}addSearchParams(e,t){const n=typeof e=="string"?e:e.url,r=new URL(n,window.location.href);for(const[a,o]of Object.entries(t))r.searchParams.set(a,o);return typeof e=="string"?r.href:new Request(r.href,e)}}let C=class extends me{constructor(){super(...arguments),this.reviews=[],this.reviewsDisabled=!1,this.reviewsFrozen=!1,this.canDelete=!1,this.displayReviewsByDefault=!1,this.maxInitialReviews=5,this.baseHost="https://archive.org",this.token="",this.endpointPath="/write-review.php",this.submitterScreenname="Anonymous",this.bypassRecaptcha=!1,this.reviewAddEditRequested=!1,this.fetchHandler=new al,this.displayReviewForm=!1,this.showAllReviews=!1,this.filteredReviews=[],this.reviewsCount=0,this.recaptchaActivated=!1}render(){return this.reviewsDisabled?this.reviewsDisabledTemplate:this.reviewsCount===0&&!this.displayReviewForm?this.noReviewsMsgTemplate:E`
      <div class="reviews-list">
        ${this.reviewsFrozen?E`<div class="message">
              ${x("Reviews can no longer be added to this item.")}
            </div>`:S}
        ${this.editableCurrentReviewTemplate}
        ${this.visibleReviews.map(e=>this.renderReview(e))}
        ${this.showMoreButtonTemplate}
      </div>
    `}willUpdate(e){(e.has("reviews")||e.has("submitterItemname"))&&(this.reviewsCount=this.reviews.length,this.sortFilterReviews()),e.has("displayReviewForm")&&this.displayReviewForm===!0&&!this.bypassRecaptcha&&!this.recaptchaActivated&&(this.recaptchaActivated=!0)}get visibleReviews(){return this.showAllReviews||this.displayReviewsByDefault?this.filteredReviews:this.filteredReviews.slice(0,this.maxInitialReviews)}get reviewsDisabledTemplate(){return E`<div class="message">
      ${x("Reviews have been disabled for this item.")}
    </div>`}get noReviewsMsgTemplate(){return this.reviewsFrozen?E`
        <div class="message">
          ${x("Reviews cannot be added to this item.")}
        </div>
      `:E`
      <div class="message">
        ${x("There are no reviews yet.")}
        ${x(E`
          Be the first one to
          <button
            class="ia-button link no-reviews-btn"
            @click=${this.addEditReview}
          >
            write a review</button
          >.
        `)}
      </div>
    `}get showMoreButtonTemplate(){const e=this.filteredReviews.length-this.visibleReviews.length;return e<=0?S:E`
      <button
        class="ia-button link show-more-btn"
        @click=${this.showMoreReviews}
      >
        ${x(e===1?"Show 1 more review":Oa`Show ${e} more reviews`)}
      </button>
    `}get editableCurrentReviewTemplate(){return!this.displayReviewForm&&!this.currentReview?S:E`<div class="own-review-container">
      ${this.displayReviewForm?E`<ia-review-form
            .identifier=${this.identifier}
            .oldReview=${this.currentReview}
            .baseHost=${this.baseHost}
            .endpointPath=${this.endpointPath}
            .submitterItemname=${this.submitterItemname}
            .submitterScreenname=${this.submitterScreenname}
            .maxSubjectLength=${this.maxSubjectLength}
            .maxBodyLength=${this.maxBodyLength}
            .token=${this.token}
            .unrecoverableError=${this.reviewSubmissionError}
            .fetchHandler=${this.fetchHandler}
            .recaptchaManager=${this.recaptchaActivated?this.recaptchaManager:void 0}
            ?bypassRecaptcha=${this.bypassRecaptcha}
            @reviewUpdated=${this.handleReviewUpdate}
            @reviewEditCanceled=${this.handleEditCanceled}
          ></ia-review-form>`:this.renderReview(this.currentReview)}
    </div>`}sortFilterReviews(){let e;const t=[];this.reviews.forEach(n=>{n.reviewer_itemname!==this.submitterItemname?t.push(n):e||(e=n)}),this.currentReview=e,this.filteredReviews=this.sortReviews(t)}sortReviews(e){return[...e].sort((n,r)=>n.createdate&&r.createdate?new Date(r.createdate).getTime()-new Date(n.createdate).getTime():0)}renderReview(e){return e?E`<ia-review
      .review=${e}
      .identifier=${this.identifier}
      .baseHost=${this.baseHost}
      .csrfToken=${this.token}
      ?canDelete=${this.canDelete}
      ?bypassTruncation=${this.displayReviewsByDefault}
    ></ia-review>`:S}async showMoreReviews(){var e;const t=this.visibleReviews.length;this.showAllReviews=!0,await this.updateComplete;const n=(e=this.listedReviews)===null||e===void 0?void 0:e[t];await(n==null?void 0:n.updateComplete),n==null||n.focus()}addEditReview(){this.bypassRecaptcha||(this.recaptchaActivated=!0),this.displayReviewForm=!0}handleReviewUpdate(e){!this.currentReview&&e.detail&&(this.dispatchEvent(new CustomEvent("newReviewAdded")),this.reviewsCount+=1),this.currentReview=e.detail,this.displayReviewForm=!1}handleEditCanceled(){this.displayReviewForm=!1}static get styles(){return[ns,N`
        :host {
          font-family: var(
            --ia-font-stack,
            'Helvetica Neue',
            Helvetica,
            Arial,
            sans-serif
          );

          color: var(--ia-text-color, #2c2c2c);
        }

        .reviews-list {
          display: flex;
          flex-direction: column;
          gap: 2rem;
          width: 100%;
        }

        .own-review-container {
          --error-color: var(--container-error-color, #ea0202);
          --link-color: var(--container-link-color, #4f65f5);
          --container-error-color: #ea0202;
          --container-link-color: #4f65f5;
          --container-bg-color: #fbfbfd;
          --container-border-color: #999999;

          border: 2px solid var(--container-border-color, #999999);
          border-radius: 5px;
          background-color: var(--container-bg-color, #fbfbfd);
          padding: 10px;
        }

        .message {
          font-weight: 200;
        }

        .message .ia-button {
          display: inline;
          vertical-align: baseline;
          padding: 0;
          font-weight: 600;
        }

        /* Two classes, to outrank .ia-button.link's padding */
        .reviews-list .show-more-btn {
          padding: 0;
          font-weight: 600;
          outline-color: currentColor;
          outline-offset: 2px;
        }
      `]}};d([$({type:String})],C.prototype,"identifier",void 0);d([$({type:Array})],C.prototype,"reviews",void 0);d([$({type:Boolean})],C.prototype,"reviewsDisabled",void 0);d([$({type:Boolean})],C.prototype,"reviewsFrozen",void 0);d([$({type:Boolean})],C.prototype,"canDelete",void 0);d([$({type:Boolean})],C.prototype,"displayReviewsByDefault",void 0);d([$({type:Number})],C.prototype,"maxInitialReviews",void 0);d([$({type:Number})],C.prototype,"maxSubjectLength",void 0);d([$({type:Number})],C.prototype,"maxBodyLength",void 0);d([$({type:String})],C.prototype,"baseHost",void 0);d([$({type:String})],C.prototype,"token",void 0);d([$({type:String})],C.prototype,"endpointPath",void 0);d([$({type:String})],C.prototype,"submitterScreenname",void 0);d([$({type:String})],C.prototype,"submitterItemname",void 0);d([$({type:Object})],C.prototype,"recaptchaManager",void 0);d([$({type:Boolean})],C.prototype,"bypassRecaptcha",void 0);d([$({type:String})],C.prototype,"reviewSubmissionError",void 0);d([$({type:Boolean})],C.prototype,"reviewAddEditRequested",void 0);d([$({type:Object})],C.prototype,"fetchHandler",void 0);d([H()],C.prototype,"displayReviewForm",void 0);d([H()],C.prototype,"showAllReviews",void 0);d([H()],C.prototype,"filteredReviews",void 0);d([H()],C.prototype,"currentReview",void 0);d([H()],C.prototype,"reviewsCount",void 0);d([H()],C.prototype,"recaptchaActivated",void 0);d([va(".reviews-list > ia-review")],C.prototype,"listedReviews",void 0);C=d([$t("ia-reviews")],C);class ol{async fetchApiResponse(){return{success:!0}}async fetchIAApiResponse(){return{}}async fetch(){return new Response}}let Q=class extends me{constructor(){super(...arguments),this.mockOldReview=new ee({stars:5,reviewtitle:"What a cool book!",reviewbody:"I loved it.",reviewer:"Foo Bar",reviewdate:"03/20/2025",createdate:"02/07/2025",reviewer_itemname:"@foo-bar"}),this.longReview=new ee({stars:5,reviewtitle:"What a cool book! What a cool book! What a cool book! What a cool book! What a cool book! What a cool book! What a cool book! What a cool book! What a cool book! What a cool book! ",reviewbody:new Array(100).fill("I loved it.").join(" "),reviewer:"Foo Bar",reviewdate:"03/20/2025",createdate:"02/07/2025",reviewer_itemname:"@foo-bar"}),this.reviewWithLink=new ee({stars:5,reviewtitle:"What a cool book!",reviewbody:'I loved it. You can <a href="https://archive.org/details/goody">read it here.</a>',reviewer:"Foo Bar",reviewdate:"03/20/2025",createdate:"02/07/2025",reviewer_itemname:"@foo-bar"}),this.reviewWithTextLink=new ee({stars:5,reviewtitle:"What a cool book!",reviewbody:"I loved it. You can read it here: archive.org/details/goody",reviewer:"Foo Bar",reviewdate:"03/20/2025",createdate:"02/07/2025",reviewer_itemname:"@foo-bar"}),this.reviews=[new ee({stars:2,reviewtitle:"Eh, just ok",reviewbody:"It was fine.",reviewer:"Bar Baz",reviewdate:"04/20/2025",createdate:"04/07/2025",reviewer_itemname:"@bar-baz"}),new ee({stars:5,reviewtitle:"My favorite book!!!!!",reviewbody:"Wow, what a great read",reviewer:"Bar Foo",reviewdate:"04/19/2025",createdate:"04/19/2025",reviewer_itemname:"@bar-foo"})],this.manyReviews=Array.from({length:8},(e,t)=>new ee({stars:t%5+1,reviewtitle:`Extra review ${t+1}`,reviewbody:"Here are some more thoughts on this item.",reviewer:`Reviewer ${t+1}`,reviewdate:`03/${String(28-t).padStart(2,"0")}/2025`,createdate:`03/${String(28-t).padStart(2,"0")}/2025`,reviewer_itemname:`@reviewer-${t+1}`})),this.fetchHandler=new ol,this.mockRecaptchaManager=new La({defaultSiteKey:"demo-key"}),this.bypassRecaptcha=!0,this.unrecoverableError=!1,this.useCharCounts=!0,this.allowDeletion=!1,this.useExistingReviews=!0,this.useManyReviews=!1,this.review=this.mockOldReview,this.reviewsDisabled=!1,this.reviewsFrozen=!1}render(){return E` <h2>General settings</h2>
      <button
        @click=${()=>this.useExistingReviews=!this.useExistingReviews}
      >
        ${this.useExistingReviews?"Remove":"Show"} existing reviews
      </button>
      <button @click=${()=>this.useManyReviews=!this.useManyReviews}>
        ${this.useManyReviews?"Use few":"Use many"} reviews
      </button>
      <button @click=${()=>this.reviewsDisabled=!this.reviewsDisabled}>
        ${this.reviewsDisabled?"Enable":"Disable"} reviews
      </button>
      <button @click=${()=>this.reviewsFrozen=!this.reviewsFrozen}>
        ${this.reviewsFrozen?"Unfreeze":"Freeze"} reviews
      </button>
      <button @click=${()=>this.allowDeletion=!this.allowDeletion}>
        ${this.allowDeletion?"Prevent":"Allow"} deletion
      </button>
      <h2>Review form settings</h2>
      <button
        @click=${()=>this.unrecoverableError=!this.unrecoverableError}
      >
        ${this.unrecoverableError?"Hide":"Show"} unrecoverable error
      </button>
      <button @click=${()=>this.useCharCounts=!this.useCharCounts}>
        ${this.useCharCounts?"Remove":"Use"} char count limits
      </button>
      <button @click=${()=>this.bypassRecaptcha=!this.bypassRecaptcha}>
        ${this.bypassRecaptcha?"Enable":"Bypass"} ReCaptcha
      </button>
      <h2>Own review settings</h2>
      ${this.renderReviewToggle(this.longReview,"long review")}
      ${this.renderReviewToggle(this.reviewWithLink,"review with link")}
      ${this.renderReviewToggle(this.reviewWithTextLink,"review with text link")}
      <br />
      <br />
      <hr />
      <button @click=${()=>this.reviewsComponent.displayReviewForm=!0}>
        Add or edit review
      </button>
      <div class="container">
        <ia-reviews
          .identifier=${"goody"}
          .reviews=${this.existingReviews}
          .recaptchaManager=${this.mockRecaptchaManager}
          .submitterItemname=${"@foo-bar"}
          .submitterScreenname=${"Foo Bar"}
          .reviewSubmissionError=${this.unrecoverableError?"You must be logged in to write reviews.":void 0}
          .maxSubjectLength=${this.useCharCounts?100:void 0}
          .maxBodyLength=${this.useCharCounts?1e3:void 0}
          .fetchHandler=${this.fetchHandler}
          ?canDelete=${this.allowDeletion}
          ?bypassRecaptcha=${this.bypassRecaptcha}
          ?reviewsDisabled=${this.reviewsDisabled}
          ?reviewsFrozen=${this.reviewsFrozen}
        ></ia-reviews>
      </div>`}get existingReviews(){return this.useExistingReviews?(this.useManyReviews?this.reviews.concat(this.manyReviews):this.reviews).concat(this.review):[]}renderReviewToggle(e,t){return E`
      <button
        @click=${()=>{this.switchInOutReview(e)}}
      >
        ${this.review!==e?"Prefill":"Remove"} ${t}
      </button>
    `}switchInOutReview(e){this.useExistingReviews=!0,this.review!==e?this.review=e:this.review=this.mockOldReview}};Q.styles=N`
    .container {
      max-width: 750px;
      margin: 10px auto;
      font-size: 1.4rem;
      margin-top: 50px;
    }

    h2,
    textarea {
      font-family: 'Helvetica', sans-serif;
    }

    .review-body-form {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 10px;
    }

    .review-body-form textarea {
      width: 400px;
      height: 100px;
    }
  `;d([H()],Q.prototype,"bypassRecaptcha",void 0);d([H()],Q.prototype,"unrecoverableError",void 0);d([H()],Q.prototype,"useCharCounts",void 0);d([H()],Q.prototype,"allowDeletion",void 0);d([H()],Q.prototype,"useExistingReviews",void 0);d([H()],Q.prototype,"useManyReviews",void 0);d([H()],Q.prototype,"review",void 0);d([H()],Q.prototype,"reviewsDisabled",void 0);d([H()],Q.prototype,"reviewsFrozen",void 0);d([Qt("ia-reviews")],Q.prototype,"reviewsComponent",void 0);Q=d([$t("app-root")],Q);
