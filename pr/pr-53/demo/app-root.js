(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const a of r)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const a={};return r.integrity&&(a.integrity=r.integrity),r.referrerPolicy&&(a.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?a.credentials="include":r.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(r){if(r.ep)return;r.ep=!0;const a=t(r);fetch(r.href,a)}})();function u(i,e,t,n){var r=arguments.length,a=r<3?e:n===null?n=Object.getOwnPropertyDescriptor(e,t):n,o;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")a=Reflect.decorate(i,e,t,n);else for(var p=i.length-1;p>=0;p--)(o=i[p])&&(a=(r<3?o(a):r>3?o(e,t,a):o(e,t))||a);return r>3&&a&&Object.defineProperty(e,t,a),a}function Mt(i,e,t,n){function r(a){return a instanceof t?a:new t(function(o){o(a)})}return new(t||(t=Promise))(function(a,o){function p(y){try{m(n.next(y))}catch(g){o(g)}}function d(y){try{m(n.throw(y))}catch(g){o(g)}}function m(y){y.done?a(y.value):r(y.value).then(p,d)}m((n=n.apply(i,e||[])).next())})}/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ot=window,or=Ot.ShadowRoot&&(Ot.ShadyCSS===void 0||Ot.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,lr=Symbol(),Fr=new WeakMap;let Ti=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==lr)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const t=this.t;if(or&&e===void 0){const n=t!==void 0&&t.length===1;n&&(e=Fr.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&Fr.set(t,e))}return e}toString(){return this.cssText}};const Os=i=>new Ti(typeof i=="string"?i:i+"",void 0,lr),L=(i,...e)=>{const t=i.length===1?i[0]:e.reduce((n,r,a)=>n+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+i[a+1],i[0]);return new Ti(t,i,lr)},Ds=(i,e)=>{or?i.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet):e.forEach(t=>{const n=document.createElement("style"),r=Ot.litNonce;r!==void 0&&n.setAttribute("nonce",r),n.textContent=t.cssText,i.appendChild(n)})},zr=or?i=>i:i=>i instanceof CSSStyleSheet?(e=>{let t="";for(const n of e.cssRules)t+=n.cssText;return Os(t)})(i):i;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var $n;const Dt=window,Vr=Dt.trustedTypes,Is=Vr?Vr.emptyScript:"",jr=Dt.reactiveElementPolyfillSupport,qn={toAttribute(i,e){switch(e){case Boolean:i=i?Is:null;break;case Object:case Array:i=i==null?i:JSON.stringify(i)}return i},fromAttribute(i,e){let t=i;switch(e){case Boolean:t=i!==null;break;case Number:t=i===null?null:Number(i);break;case Object:case Array:try{t=JSON.parse(i)}catch{t=null}}return t}},Ri=(i,e)=>e!==i&&(e==e||i==i),En={attribute:!0,type:String,converter:qn,reflect:!1,hasChanged:Ri},Kn="finalized";let We=class extends HTMLElement{constructor(){super(),this._$Ei=new Map,this.isUpdatePending=!1,this.hasUpdated=!1,this._$El=null,this._$Eu()}static addInitializer(e){var t;this.finalize(),((t=this.h)!==null&&t!==void 0?t:this.h=[]).push(e)}static get observedAttributes(){this.finalize();const e=[];return this.elementProperties.forEach((t,n)=>{const r=this._$Ep(n,t);r!==void 0&&(this._$Ev.set(r,n),e.push(r))}),e}static createProperty(e,t=En){if(t.state&&(t.attribute=!1),this.finalize(),this.elementProperties.set(e,t),!t.noAccessor&&!this.prototype.hasOwnProperty(e)){const n=typeof e=="symbol"?Symbol():"__"+e,r=this.getPropertyDescriptor(e,n,t);r!==void 0&&Object.defineProperty(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){return{get(){return this[t]},set(r){const a=this[e];this[t]=r,this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)||En}static finalize(){if(this.hasOwnProperty(Kn))return!1;this[Kn]=!0;const e=Object.getPrototypeOf(this);if(e.finalize(),e.h!==void 0&&(this.h=[...e.h]),this.elementProperties=new Map(e.elementProperties),this._$Ev=new Map,this.hasOwnProperty("properties")){const t=this.properties,n=[...Object.getOwnPropertyNames(t),...Object.getOwnPropertySymbols(t)];for(const r of n)this.createProperty(r,t[r])}return this.elementStyles=this.finalizeStyles(this.styles),!0}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const n=new Set(e.flat(1/0).reverse());for(const r of n)t.unshift(zr(r))}else e!==void 0&&t.push(zr(e));return t}static _$Ep(e,t){const n=t.attribute;return n===!1?void 0:typeof n=="string"?n:typeof e=="string"?e.toLowerCase():void 0}_$Eu(){var e;this._$E_=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$Eg(),this.requestUpdate(),(e=this.constructor.h)===null||e===void 0||e.forEach(t=>t(this))}addController(e){var t,n;((t=this._$ES)!==null&&t!==void 0?t:this._$ES=[]).push(e),this.renderRoot!==void 0&&this.isConnected&&((n=e.hostConnected)===null||n===void 0||n.call(e))}removeController(e){var t;(t=this._$ES)===null||t===void 0||t.splice(this._$ES.indexOf(e)>>>0,1)}_$Eg(){this.constructor.elementProperties.forEach((e,t)=>{this.hasOwnProperty(t)&&(this._$Ei.set(t,this[t]),delete this[t])})}createRenderRoot(){var e;const t=(e=this.shadowRoot)!==null&&e!==void 0?e:this.attachShadow(this.constructor.shadowRootOptions);return Ds(t,this.constructor.elementStyles),t}connectedCallback(){var e;this.renderRoot===void 0&&(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),(e=this._$ES)===null||e===void 0||e.forEach(t=>{var n;return(n=t.hostConnected)===null||n===void 0?void 0:n.call(t)})}enableUpdating(e){}disconnectedCallback(){var e;(e=this._$ES)===null||e===void 0||e.forEach(t=>{var n;return(n=t.hostDisconnected)===null||n===void 0?void 0:n.call(t)})}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$EO(e,t,n=En){var r;const a=this.constructor._$Ep(e,n);if(a!==void 0&&n.reflect===!0){const o=(((r=n.converter)===null||r===void 0?void 0:r.toAttribute)!==void 0?n.converter:qn).toAttribute(t,n.type);this._$El=e,o==null?this.removeAttribute(a):this.setAttribute(a,o),this._$El=null}}_$AK(e,t){var n;const r=this.constructor,a=r._$Ev.get(e);if(a!==void 0&&this._$El!==a){const o=r.getPropertyOptions(a),p=typeof o.converter=="function"?{fromAttribute:o.converter}:((n=o.converter)===null||n===void 0?void 0:n.fromAttribute)!==void 0?o.converter:qn;this._$El=a,this[a]=p.fromAttribute(t,o.type),this._$El=null}}requestUpdate(e,t,n){let r=!0;e!==void 0&&(((n=n||this.constructor.getPropertyOptions(e)).hasChanged||Ri)(this[e],t)?(this._$AL.has(e)||this._$AL.set(e,t),n.reflect===!0&&this._$El!==e&&(this._$EC===void 0&&(this._$EC=new Map),this._$EC.set(e,n))):r=!1),!this.isUpdatePending&&r&&(this._$E_=this._$Ej())}async _$Ej(){this.isUpdatePending=!0;try{await this._$E_}catch(t){Promise.reject(t)}const e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){var e;if(!this.isUpdatePending)return;this.hasUpdated,this._$Ei&&(this._$Ei.forEach((r,a)=>this[a]=r),this._$Ei=void 0);let t=!1;const n=this._$AL;try{t=this.shouldUpdate(n),t?(this.willUpdate(n),(e=this._$ES)===null||e===void 0||e.forEach(r=>{var a;return(a=r.hostUpdate)===null||a===void 0?void 0:a.call(r)}),this.update(n)):this._$Ek()}catch(r){throw t=!1,this._$Ek(),r}t&&this._$AE(n)}willUpdate(e){}_$AE(e){var t;(t=this._$ES)===null||t===void 0||t.forEach(n=>{var r;return(r=n.hostUpdated)===null||r===void 0?void 0:r.call(n)}),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$Ek(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$E_}shouldUpdate(e){return!0}update(e){this._$EC!==void 0&&(this._$EC.forEach((t,n)=>this._$EO(n,this[n],t)),this._$EC=void 0),this._$Ek()}updated(e){}firstUpdated(e){}};We[Kn]=!0,We.elementProperties=new Map,We.elementStyles=[],We.shadowRootOptions={mode:"open"},jr==null||jr({ReactiveElement:We}),(($n=Dt.reactiveElementVersions)!==null&&$n!==void 0?$n:Dt.reactiveElementVersions=[]).push("1.6.3");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Sn;const It=window,Ye=It.trustedTypes,Wr=Ye?Ye.createPolicy("lit-html",{createHTML:i=>i}):void 0,Xn="$lit$",be=`lit$${(Math.random()+"").slice(9)}$`,xi="?"+be,Ps=`<${xi}>`,Oe=document,Pt=()=>Oe.createComment(""),pt=i=>i===null||typeof i!="object"&&typeof i!="function",Ci=Array.isArray,Bs=i=>Ci(i)||typeof(i==null?void 0:i[Symbol.iterator])=="function",Tn=`[ 	
\f\r]`,lt=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Gr=/-->/g,Yr=/>/g,xe=RegExp(`>|${Tn}(?:([^\\s"'>=/]+)(${Tn}*=${Tn}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),qr=/'/g,Kr=/"/g,ki=/^(?:script|style|textarea|title)$/i,qe=Symbol.for("lit-noChange"),F=Symbol.for("lit-nothing"),Xr=new WeakMap,Me=Oe.createTreeWalker(Oe,129,null,!1);function Mi(i,e){if(!Array.isArray(i)||!i.hasOwnProperty("raw"))throw Error("invalid template strings array");return Wr!==void 0?Wr.createHTML(e):e}const Hs=(i,e)=>{const t=i.length-1,n=[];let r,a=e===2?"<svg>":"",o=lt;for(let p=0;p<t;p++){const d=i[p];let m,y,g=-1,E=0;for(;E<d.length&&(o.lastIndex=E,y=o.exec(d),y!==null);)E=o.lastIndex,o===lt?y[1]==="!--"?o=Gr:y[1]!==void 0?o=Yr:y[2]!==void 0?(ki.test(y[2])&&(r=RegExp("</"+y[2],"g")),o=xe):y[3]!==void 0&&(o=xe):o===xe?y[0]===">"?(o=r??lt,g=-1):y[1]===void 0?g=-2:(g=o.lastIndex-y[2].length,m=y[1],o=y[3]===void 0?xe:y[3]==='"'?Kr:qr):o===Kr||o===qr?o=xe:o===Gr||o===Yr?o=lt:(o=xe,r=void 0);const C=o===xe&&i[p+1].startsWith("/>")?" ":"";a+=o===lt?d+Ps:g>=0?(n.push(m),d.slice(0,g)+Xn+d.slice(g)+be+C):d+be+(g===-2?(n.push(void 0),p):C)}return[Mi(i,a+(i[t]||"<?>")+(e===2?"</svg>":"")),n]};let Zn=class Li{constructor({strings:e,_$litType$:t},n){let r;this.parts=[];let a=0,o=0;const p=e.length-1,d=this.parts,[m,y]=Hs(e,t);if(this.el=Li.createElement(m,n),Me.currentNode=this.el.content,t===2){const g=this.el.content,E=g.firstChild;E.remove(),g.append(...E.childNodes)}for(;(r=Me.nextNode())!==null&&d.length<p;){if(r.nodeType===1){if(r.hasAttributes()){const g=[];for(const E of r.getAttributeNames())if(E.endsWith(Xn)||E.startsWith(be)){const C=y[o++];if(g.push(E),C!==void 0){const et=r.getAttribute(C.toLowerCase()+Xn).split(be),te=/([.?@])?(.*)/.exec(C);d.push({type:1,index:a,name:te[2],strings:et,ctor:te[1]==="."?Fs:te[1]==="?"?Vs:te[1]==="@"?js:jt})}else d.push({type:6,index:a})}for(const E of g)r.removeAttribute(E)}if(ki.test(r.tagName)){const g=r.textContent.split(be),E=g.length-1;if(E>0){r.textContent=Ye?Ye.emptyScript:"";for(let C=0;C<E;C++)r.append(g[C],Pt()),Me.nextNode(),d.push({type:2,index:++a});r.append(g[E],Pt())}}}else if(r.nodeType===8)if(r.data===xi)d.push({type:2,index:a});else{let g=-1;for(;(g=r.data.indexOf(be,g+1))!==-1;)d.push({type:7,index:a}),g+=be.length-1}a++}}static createElement(e,t){const n=Oe.createElement("template");return n.innerHTML=e,n}};function Ke(i,e,t=i,n){var r,a,o,p;if(e===qe)return e;let d=n!==void 0?(r=t._$Co)===null||r===void 0?void 0:r[n]:t._$Cl;const m=pt(e)?void 0:e._$litDirective$;return(d==null?void 0:d.constructor)!==m&&((a=d==null?void 0:d._$AO)===null||a===void 0||a.call(d,!1),m===void 0?d=void 0:(d=new m(i),d._$AT(i,t,n)),n!==void 0?((o=(p=t)._$Co)!==null&&o!==void 0?o:p._$Co=[])[n]=d:t._$Cl=d),d!==void 0&&(e=Ke(i,d._$AS(i,e.values),d,n)),e}let Us=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){var t;const{el:{content:n},parts:r}=this._$AD,a=((t=e==null?void 0:e.creationScope)!==null&&t!==void 0?t:Oe).importNode(n,!0);Me.currentNode=a;let o=Me.nextNode(),p=0,d=0,m=r[0];for(;m!==void 0;){if(p===m.index){let y;m.type===2?y=new Ni(o,o.nextSibling,this,e):m.type===1?y=new m.ctor(o,m.name,m.strings,this,e):m.type===6&&(y=new Ws(o,this,e)),this._$AV.push(y),m=r[++d]}p!==(m==null?void 0:m.index)&&(o=Me.nextNode(),p++)}return Me.currentNode=Oe,a}v(e){let t=0;for(const n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(e,n,t),t+=n.strings.length-2):n._$AI(e[t])),t++}},Ni=class Oi{constructor(e,t,n,r){var a;this.type=2,this._$AH=F,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cp=(a=r==null?void 0:r.isConnected)===null||a===void 0||a}get _$AU(){var e,t;return(t=(e=this._$AM)===null||e===void 0?void 0:e._$AU)!==null&&t!==void 0?t:this._$Cp}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return t!==void 0&&(e==null?void 0:e.nodeType)===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=Ke(this,e,t),pt(e)?e===F||e==null||e===""?(this._$AH!==F&&this._$AR(),this._$AH=F):e!==this._$AH&&e!==qe&&this._(e):e._$litType$!==void 0?this.g(e):e.nodeType!==void 0?this.$(e):Bs(e)?this.T(e):this._(e)}k(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}$(e){this._$AH!==e&&(this._$AR(),this._$AH=this.k(e))}_(e){this._$AH!==F&&pt(this._$AH)?this._$AA.nextSibling.data=e:this.$(Oe.createTextNode(e)),this._$AH=e}g(e){var t;const{values:n,_$litType$:r}=e,a=typeof r=="number"?this._$AC(e):(r.el===void 0&&(r.el=Zn.createElement(Mi(r.h,r.h[0]),this.options)),r);if(((t=this._$AH)===null||t===void 0?void 0:t._$AD)===a)this._$AH.v(n);else{const o=new Us(a,this),p=o.u(this.options);o.v(n),this.$(p),this._$AH=o}}_$AC(e){let t=Xr.get(e.strings);return t===void 0&&Xr.set(e.strings,t=new Zn(e)),t}T(e){Ci(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let n,r=0;for(const a of e)r===t.length?t.push(n=new Oi(this.k(Pt()),this.k(Pt()),this,this.options)):n=t[r],n._$AI(a),r++;r<t.length&&(this._$AR(n&&n._$AB.nextSibling,r),t.length=r)}_$AR(e=this._$AA.nextSibling,t){var n;for((n=this._$AP)===null||n===void 0||n.call(this,!1,!0,t);e&&e!==this._$AB;){const r=e.nextSibling;e.remove(),e=r}}setConnected(e){var t;this._$AM===void 0&&(this._$Cp=e,(t=this._$AP)===null||t===void 0||t.call(this,e))}},jt=class{constructor(e,t,n,r,a){this.type=1,this._$AH=F,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=a,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=F}get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}_$AI(e,t=this,n,r){const a=this.strings;let o=!1;if(a===void 0)e=Ke(this,e,t,0),o=!pt(e)||e!==this._$AH&&e!==qe,o&&(this._$AH=e);else{const p=e;let d,m;for(e=a[0],d=0;d<a.length-1;d++)m=Ke(this,p[n+d],t,d),m===qe&&(m=this._$AH[d]),o||(o=!pt(m)||m!==this._$AH[d]),m===F?e=F:e!==F&&(e+=(m??"")+a[d+1]),this._$AH[d]=m}o&&!r&&this.j(e)}j(e){e===F?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},Fs=class extends jt{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===F?void 0:e}};const zs=Ye?Ye.emptyScript:"";let Vs=class extends jt{constructor(){super(...arguments),this.type=4}j(e){e&&e!==F?this.element.setAttribute(this.name,zs):this.element.removeAttribute(this.name)}},js=class extends jt{constructor(e,t,n,r,a){super(e,t,n,r,a),this.type=5}_$AI(e,t=this){var n;if((e=(n=Ke(this,e,t,0))!==null&&n!==void 0?n:F)===qe)return;const r=this._$AH,a=e===F&&r!==F||e.capture!==r.capture||e.once!==r.once||e.passive!==r.passive,o=e!==F&&(r===F||a);a&&this.element.removeEventListener(this.name,this,r),o&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){var t,n;typeof this._$AH=="function"?this._$AH.call((n=(t=this.options)===null||t===void 0?void 0:t.host)!==null&&n!==void 0?n:this.element,e):this._$AH.handleEvent(e)}},Ws=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){Ke(this,e)}};const Zr=It.litHtmlPolyfillSupport;Zr==null||Zr(Zn,Ni),((Sn=It.litHtmlVersions)!==null&&Sn!==void 0?Sn:It.litHtmlVersions=[]).push("2.8.0");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Rn;const Bt=window,Xe=Bt.trustedTypes,Jr=Xe?Xe.createPolicy("lit-html",{createHTML:i=>i}):void 0,Jn="$lit$",_e=`lit$${(Math.random()+"").slice(9)}$`,Di="?"+_e,Gs=`<${Di}>`,De=document,mt=()=>De.createComment(""),gt=i=>i===null||typeof i!="object"&&typeof i!="function",Ii=Array.isArray,Ys=i=>Ii(i)||typeof(i==null?void 0:i[Symbol.iterator])=="function",xn=`[ 	
\f\r]`,ut=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Qr=/-->/g,ei=/>/g,Ce=RegExp(`>|${xn}(?:([^\\s"'>=/]+)(${xn}*=${xn}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),ti=/'/g,ni=/"/g,Pi=/^(?:script|style|textarea|title)$/i,Bi=i=>(e,...t)=>({_$litType$:i,strings:e,values:t}),A=Bi(1),Wt=Bi(2),Ze=Symbol.for("lit-noChange"),T=Symbol.for("lit-nothing"),ri=new WeakMap,Le=De.createTreeWalker(De,129,null,!1);function Hi(i,e){if(!Array.isArray(i)||!i.hasOwnProperty("raw"))throw Error("invalid template strings array");return Jr!==void 0?Jr.createHTML(e):e}const qs=(i,e)=>{const t=i.length-1,n=[];let r,a=e===2?"<svg>":"",o=ut;for(let p=0;p<t;p++){const d=i[p];let m,y,g=-1,E=0;for(;E<d.length&&(o.lastIndex=E,y=o.exec(d),y!==null);)E=o.lastIndex,o===ut?y[1]==="!--"?o=Qr:y[1]!==void 0?o=ei:y[2]!==void 0?(Pi.test(y[2])&&(r=RegExp("</"+y[2],"g")),o=Ce):y[3]!==void 0&&(o=Ce):o===Ce?y[0]===">"?(o=r??ut,g=-1):y[1]===void 0?g=-2:(g=o.lastIndex-y[2].length,m=y[1],o=y[3]===void 0?Ce:y[3]==='"'?ni:ti):o===ni||o===ti?o=Ce:o===Qr||o===ei?o=ut:(o=Ce,r=void 0);const C=o===Ce&&i[p+1].startsWith("/>")?" ":"";a+=o===ut?d+Gs:g>=0?(n.push(m),d.slice(0,g)+Jn+d.slice(g)+_e+C):d+_e+(g===-2?(n.push(void 0),p):C)}return[Hi(i,a+(i[t]||"<?>")+(e===2?"</svg>":"")),n]};class wt{constructor({strings:e,_$litType$:t},n){let r;this.parts=[];let a=0,o=0;const p=e.length-1,d=this.parts,[m,y]=qs(e,t);if(this.el=wt.createElement(m,n),Le.currentNode=this.el.content,t===2){const g=this.el.content,E=g.firstChild;E.remove(),g.append(...E.childNodes)}for(;(r=Le.nextNode())!==null&&d.length<p;){if(r.nodeType===1){if(r.hasAttributes()){const g=[];for(const E of r.getAttributeNames())if(E.endsWith(Jn)||E.startsWith(_e)){const C=y[o++];if(g.push(E),C!==void 0){const et=r.getAttribute(C.toLowerCase()+Jn).split(_e),te=/([.?@])?(.*)/.exec(C);d.push({type:1,index:a,name:te[2],strings:et,ctor:te[1]==="."?Xs:te[1]==="?"?Js:te[1]==="@"?Qs:Gt})}else d.push({type:6,index:a})}for(const E of g)r.removeAttribute(E)}if(Pi.test(r.tagName)){const g=r.textContent.split(_e),E=g.length-1;if(E>0){r.textContent=Xe?Xe.emptyScript:"";for(let C=0;C<E;C++)r.append(g[C],mt()),Le.nextNode(),d.push({type:2,index:++a});r.append(g[E],mt())}}}else if(r.nodeType===8)if(r.data===Di)d.push({type:2,index:a});else{let g=-1;for(;(g=r.data.indexOf(_e,g+1))!==-1;)d.push({type:7,index:a}),g+=_e.length-1}a++}}static createElement(e,t){const n=De.createElement("template");return n.innerHTML=e,n}}function Je(i,e,t=i,n){var r,a,o,p;if(e===Ze)return e;let d=n!==void 0?(r=t._$Co)===null||r===void 0?void 0:r[n]:t._$Cl;const m=gt(e)?void 0:e._$litDirective$;return(d==null?void 0:d.constructor)!==m&&((a=d==null?void 0:d._$AO)===null||a===void 0||a.call(d,!1),m===void 0?d=void 0:(d=new m(i),d._$AT(i,t,n)),n!==void 0?((o=(p=t)._$Co)!==null&&o!==void 0?o:p._$Co=[])[n]=d:t._$Cl=d),d!==void 0&&(e=Je(i,d._$AS(i,e.values),d,n)),e}class Ks{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){var t;const{el:{content:n},parts:r}=this._$AD,a=((t=e==null?void 0:e.creationScope)!==null&&t!==void 0?t:De).importNode(n,!0);Le.currentNode=a;let o=Le.nextNode(),p=0,d=0,m=r[0];for(;m!==void 0;){if(p===m.index){let y;m.type===2?y=new vt(o,o.nextSibling,this,e):m.type===1?y=new m.ctor(o,m.name,m.strings,this,e):m.type===6&&(y=new ea(o,this,e)),this._$AV.push(y),m=r[++d]}p!==(m==null?void 0:m.index)&&(o=Le.nextNode(),p++)}return Le.currentNode=De,a}v(e){let t=0;for(const n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(e,n,t),t+=n.strings.length-2):n._$AI(e[t])),t++}}class vt{constructor(e,t,n,r){var a;this.type=2,this._$AH=T,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cp=(a=r==null?void 0:r.isConnected)===null||a===void 0||a}get _$AU(){var e,t;return(t=(e=this._$AM)===null||e===void 0?void 0:e._$AU)!==null&&t!==void 0?t:this._$Cp}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return t!==void 0&&(e==null?void 0:e.nodeType)===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=Je(this,e,t),gt(e)?e===T||e==null||e===""?(this._$AH!==T&&this._$AR(),this._$AH=T):e!==this._$AH&&e!==Ze&&this._(e):e._$litType$!==void 0?this.g(e):e.nodeType!==void 0?this.$(e):Ys(e)?this.T(e):this._(e)}k(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}$(e){this._$AH!==e&&(this._$AR(),this._$AH=this.k(e))}_(e){this._$AH!==T&&gt(this._$AH)?this._$AA.nextSibling.data=e:this.$(De.createTextNode(e)),this._$AH=e}g(e){var t;const{values:n,_$litType$:r}=e,a=typeof r=="number"?this._$AC(e):(r.el===void 0&&(r.el=wt.createElement(Hi(r.h,r.h[0]),this.options)),r);if(((t=this._$AH)===null||t===void 0?void 0:t._$AD)===a)this._$AH.v(n);else{const o=new Ks(a,this),p=o.u(this.options);o.v(n),this.$(p),this._$AH=o}}_$AC(e){let t=ri.get(e.strings);return t===void 0&&ri.set(e.strings,t=new wt(e)),t}T(e){Ii(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let n,r=0;for(const a of e)r===t.length?t.push(n=new vt(this.k(mt()),this.k(mt()),this,this.options)):n=t[r],n._$AI(a),r++;r<t.length&&(this._$AR(n&&n._$AB.nextSibling,r),t.length=r)}_$AR(e=this._$AA.nextSibling,t){var n;for((n=this._$AP)===null||n===void 0||n.call(this,!1,!0,t);e&&e!==this._$AB;){const r=e.nextSibling;e.remove(),e=r}}setConnected(e){var t;this._$AM===void 0&&(this._$Cp=e,(t=this._$AP)===null||t===void 0||t.call(this,e))}}class Gt{constructor(e,t,n,r,a){this.type=1,this._$AH=T,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=a,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=T}get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}_$AI(e,t=this,n,r){const a=this.strings;let o=!1;if(a===void 0)e=Je(this,e,t,0),o=!gt(e)||e!==this._$AH&&e!==Ze,o&&(this._$AH=e);else{const p=e;let d,m;for(e=a[0],d=0;d<a.length-1;d++)m=Je(this,p[n+d],t,d),m===Ze&&(m=this._$AH[d]),o||(o=!gt(m)||m!==this._$AH[d]),m===T?e=T:e!==T&&(e+=(m??"")+a[d+1]),this._$AH[d]=m}o&&!r&&this.j(e)}j(e){e===T?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class Xs extends Gt{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===T?void 0:e}}const Zs=Xe?Xe.emptyScript:"";class Js extends Gt{constructor(){super(...arguments),this.type=4}j(e){e&&e!==T?this.element.setAttribute(this.name,Zs):this.element.removeAttribute(this.name)}}class Qs extends Gt{constructor(e,t,n,r,a){super(e,t,n,r,a),this.type=5}_$AI(e,t=this){var n;if((e=(n=Je(this,e,t,0))!==null&&n!==void 0?n:T)===Ze)return;const r=this._$AH,a=e===T&&r!==T||e.capture!==r.capture||e.once!==r.once||e.passive!==r.passive,o=e!==T&&(r===T||a);a&&this.element.removeEventListener(this.name,this,r),o&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){var t,n;typeof this._$AH=="function"?this._$AH.call((n=(t=this.options)===null||t===void 0?void 0:t.host)!==null&&n!==void 0?n:this.element,e):this._$AH.handleEvent(e)}}class ea{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){Je(this,e)}}const ii=Bt.litHtmlPolyfillSupport;ii==null||ii(wt,vt),((Rn=Bt.litHtmlVersions)!==null&&Rn!==void 0?Rn:Bt.litHtmlVersions=[]).push("2.8.0");const ta=(i,e,t)=>{var n,r;const a=(n=t==null?void 0:t.renderBefore)!==null&&n!==void 0?n:e;let o=a._$litPart$;if(o===void 0){const p=(r=t==null?void 0:t.renderBefore)!==null&&r!==void 0?r:null;a._$litPart$=o=new vt(e.insertBefore(mt(),p),p,void 0,t??{})}return o._$AI(i),o};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Cn,kn;class pe extends We{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var e,t;const n=super.createRenderRoot();return(e=(t=this.renderOptions).renderBefore)!==null&&e!==void 0||(t.renderBefore=n.firstChild),n}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=ta(t,this.renderRoot,this.renderOptions)}connectedCallback(){var e;super.connectedCallback(),(e=this._$Do)===null||e===void 0||e.setConnected(!0)}disconnectedCallback(){var e;super.disconnectedCallback(),(e=this._$Do)===null||e===void 0||e.setConnected(!1)}render(){return Ze}}pe.finalized=!0,pe._$litElement$=!0,(Cn=globalThis.litElementHydrateSupport)===null||Cn===void 0||Cn.call(globalThis,{LitElement:pe});const si=globalThis.litElementPolyfillSupport;si==null||si({LitElement:pe});((kn=globalThis.litElementVersions)!==null&&kn!==void 0?kn:globalThis.litElementVersions=[]).push("3.3.3");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const bt=i=>e=>typeof e=="function"?((t,n)=>(customElements.define(t,n),n))(i,e):((t,n)=>{const{kind:r,elements:a}=n;return{kind:r,elements:a,finisher(o){customElements.define(t,o)}}})(i,e);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const na=(i,e)=>e.kind==="method"&&e.descriptor&&!("value"in e.descriptor)?{...e,finisher(t){t.createProperty(e.key,i)}}:{kind:"field",key:Symbol(),placement:"own",descriptor:{},originalKey:e.key,initializer(){typeof e.initializer=="function"&&(this[e.key]=e.initializer.call(this))},finisher(t){t.createProperty(e.key,i)}},ra=(i,e,t)=>{e.constructor.createProperty(t,i)};function $(i){return(e,t)=>t!==void 0?ra(i,e,t):na(i,e)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function O(i){return $({...i,state:!0})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ui=({finisher:i,descriptor:e})=>(t,n)=>{var r;if(n===void 0){const a=(r=t.originalKey)!==null&&r!==void 0?r:t.key,o=e!=null?{kind:"method",placement:"prototype",key:a,descriptor:e(t.key)}:{...t,key:a};return i!=null&&(o.finisher=function(p){i(p,a)}),o}{const a=t.constructor;e!==void 0&&Object.defineProperty(t,n,e(n)),i==null||i(a,n)}};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function Yt(i,e){return Ui({descriptor:t=>({get(){var r,a;return(a=(r=this.renderRoot)===null||r===void 0?void 0:r.querySelector(i))!==null&&a!==void 0?a:null},enumerable:!0,configurable:!0})})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function ia(i){return Ui({descriptor:e=>({get(){var t,n;return(n=(t=this.renderRoot)===null||t===void 0?void 0:t.querySelectorAll(i))!==null&&n!==void 0?n:[]},enumerable:!0,configurable:!0})})}/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Mn;((Mn=window.HTMLSlotElement)===null||Mn===void 0?void 0:Mn.prototype.assignedElements)!=null;function w(i){let e,t,n;return e=i,(r,a,o)=>{if(o.value!=null)o.value=ai(o.value,e,t,n);else if(o.get!=null)o.get=ai(o.get,e,t,n);else throw"Only put a Memoize() decorator on a method or get accessor."}}const Ln=new Map;function ai(i,e,t=0,n){const r=Symbol("__memoized_map__");return function(...a){let o;this.hasOwnProperty(r)||Object.defineProperty(this,r,{configurable:!1,enumerable:!1,writable:!1,value:new Map});let p=this[r];if(Array.isArray(n))for(const d of n)Ln.has(d)?Ln.get(d).push(p):Ln.set(d,[p]);if(e||a.length>0||t>0){let d;e===!0?d=a.map(g=>g.toString()).join("!"):e?d=e.apply(this,a):d=a[0];const m=`${d}__timestamp`;let y=!1;if(t>0)if(!p.has(m))y=!0;else{let g=p.get(m);y=Date.now()-g>t}p.has(d)&&!y?o=p.get(d):(o=i.apply(this,a),p.set(d,o),t>0&&p.set(m,Date.now()))}else{const d=this;p.has(d)?o=p.get(d):(o=i.apply(this,a),p.set(d,o))}return o}}class Qn{parseValue(e){return typeof e=="string"&&(e==="false"||e==="0")?!1:!!e}}Qn.shared=new Qn;class Ae{parseValue(e){if(typeof e=="number")return e;if(typeof e=="boolean")return;const t=parseFloat(e);if(!Number.isNaN(t))return t}}Ae.shared=new Ae;class Ht{parseValue(e){return Ae.shared.parseValue(e)}}Ht.shared=new Ht;class yt{parseValue(e){return this.parseJSDate(e)||this.parseBracketDate(e)}parseBracketDate(e){if(typeof e!="string")return;const t=e.match(/\[([0-9]{4})\]/);if(!(!t||t.length<2))return this.parseJSDate(t[1])}parseJSDate(e){if(typeof e!="string")return;let t=e;t.match(/^[0-9]{4}-[0-9]{2}-[0-9]{2}\s{1}[0-9]{2}:[0-9]{2}:[0-9]{2}$/)&&(t=t.replace(" ","T"));const n=Date.parse(t);if(Number.isNaN(n))return;let r=new Date(t);return(t.indexOf("Z")>-1||t.indexOf("+")>-1||t.match(/^[0-9]{4}$/)||t.match(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)||t.match(/^.*?-[0-9]{2}:[0-9]{2}$/)||t.match(/^.*?-[0-9]{4}$/))&&(r=new Date(r.getTime()+r.getTimezoneOffset()*1e3*60)),r}}yt.shared=new yt;class Ut{parseValue(e){if(typeof e=="number")return e;if(typeof e=="boolean")return;const t=e.split(":");let n;return t.length===1?n=this.parseNumberFormat(t[0]):n=this.parseColonSeparatedFormat(t),n}parseNumberFormat(e){let t=parseFloat(e);return Number.isNaN(t)&&(t=void 0),t}parseColonSeparatedFormat(e){let t=!1;const n=e.map((r,a)=>{const o=parseFloat(r);if(Number.isNaN(o))return t=!0,0;const d=60**(e.length-1-a);return o*Math.floor(d)}).reduce((r,a)=>r+a,0);return t?void 0:n}}Ut.shared=new Ut;class er{parseValue(e){if(typeof e=="string")return e}}er.shared=new er;class sa{constructor(e,t){this.separators=[";",","],this.parser=e,t&&t.separators&&(this.separators=t.separators)}parseValue(e){const t=String(e);let n=[];for(const r of this.separators)if(n=t.split(r),n.length>1)break;return this.parseListValues(n)}parseListValues(e){const n=e.map(a=>a.trim()).map(a=>this.parser.parseValue(a)),r=[];return n.forEach(a=>{a!==void 0&&r.push(a)}),r}}class tr{parseValue(e){if(typeof e=="string")return e}}tr.shared=new tr;class Ft{parseValue(e){return String(e)}}Ft.shared=new Ft;class se{get values(){return this.parseRawValue()}get value(){return this.values[0]}constructor(e,t){this.parser=e,this.rawValue=t}parseRawValue(){const e=Array.isArray(this.rawValue)?this.rawValue:[this.rawValue],t=[];return e.forEach(n=>{const r=this.parser.parseValue(n);Array.isArray(r)?t.push(...r):r!==void 0&&t.push(r)}),t}}u([w()],se.prototype,"values",null);u([w()],se.prototype,"value",null);class aa extends se{constructor(e){super(Qn.shared,e)}}class we extends se{constructor(e){super(yt.shared,e)}}class Nn extends se{constructor(e){super(Ut.shared,e)}}class Z extends se{constructor(e){super(Ae.shared,e)}}class M extends se{constructor(e){super(Ft.shared,e)}}class oa extends se{constructor(e){super(tr.shared,e)}}class oi extends se{constructor(e){super(Ht.shared,e)}}class la extends se{constructor(e){super(er.shared,e)}}class ua extends se{constructor(e,t){super(t,e)}}class da extends ua{constructor(e){const t=new sa(Ft.shared);super(e,t)}}class b{get identifier(){return this.rawMetadata.identifier}get addeddate(){return this.rawMetadata.addeddate!=null?new we(this.rawMetadata.addeddate):void 0}get audio_codec(){return this.rawMetadata.audio_codec!=null?new M(this.rawMetadata.audio_codec):void 0}get audio_sample_rate(){return this.rawMetadata.audio_sample_rate!=null?new Z(this.rawMetadata.audio_sample_rate):void 0}get avg_rating(){return this.rawMetadata.avg_rating!=null?new Z(this.rawMetadata.avg_rating):void 0}get collection(){return this.rawMetadata.collection!=null?new M(this.rawMetadata.collection):void 0}get collections_raw(){return this.rawMetadata.collections_raw!=null?new M(this.rawMetadata.collections_raw):void 0}get collection_size(){return this.rawMetadata.collection_size!=null?new oi(this.rawMetadata.collection_size):void 0}get contributor(){return this.rawMetadata.contributor!=null?new M(this.rawMetadata.contributor):void 0}get coverage(){return this.rawMetadata.coverage!=null?new M(this.rawMetadata.coverage):void 0}get creator(){return this.rawMetadata.creator!=null?new M(this.rawMetadata.creator):void 0}get collection_layout(){return this.rawMetadata.collection_layout!=null?new M(this.rawMetadata.collection_layout):void 0}get date(){return this.rawMetadata.date!=null?new we(this.rawMetadata.date):void 0}get description(){return this.rawMetadata.description!=null?new M(this.rawMetadata.description):void 0}get downloads(){return this.rawMetadata.downloads!=null?new Z(this.rawMetadata.downloads):void 0}get duration(){return this.rawMetadata.duration!=null?new Nn(this.rawMetadata.duration):void 0}get external_identifier(){return this.rawMetadata["external-identifier"]!=null?new M(this.rawMetadata["external-identifier"]):void 0}get files_count(){return this.rawMetadata.files_count!=null?new Z(this.rawMetadata.files_count):void 0}get indexdate(){return this.rawMetadata.indexdate!=null?new we(this.rawMetadata.indexdate):void 0}get isbn(){return this.rawMetadata.isbn!=null?new M(this.rawMetadata.isbn):void 0}get issue(){return this.rawMetadata.issue!=null?new M(this.rawMetadata.issue):void 0}get item_count(){return this.rawMetadata.item_count!=null?new Z(this.rawMetadata.item_count):void 0}get item_size(){return this.rawMetadata.item_size!=null?new oi(this.rawMetadata.item_size):void 0}get language(){return this.rawMetadata.language!=null?new M(this.rawMetadata.language):void 0}get length(){return this.rawMetadata.length!=null?new Nn(this.rawMetadata.length):void 0}get lineage(){return this.rawMetadata.lineage!=null?new M(this.rawMetadata.lineage):void 0}get month(){return this.rawMetadata.month!=null?new Z(this.rawMetadata.month):void 0}get mediatype(){return this.rawMetadata.mediatype!=null?new la(this.rawMetadata.mediatype):void 0}get noindex(){return this.rawMetadata.noindex!=null?new aa(this.rawMetadata.noindex):void 0}get notes(){return this.rawMetadata.notes!=null?new M(this.rawMetadata.notes):void 0}get num_favorites(){return this.rawMetadata.num_favorites!=null?new Z(this.rawMetadata.num_favorites):void 0}get num_reviews(){return this.rawMetadata.num_reviews!=null?new Z(this.rawMetadata.num_reviews):void 0}get openlibrary_edition(){return this.rawMetadata.openlibrary_edition!=null?new M(this.rawMetadata.openlibrary_edition):void 0}get openlibrary_work(){return this.rawMetadata.openlibrary_work!=null?new M(this.rawMetadata.openlibrary_work):void 0}get page_progression(){return this.rawMetadata.page_progression!=null?new oa(this.rawMetadata.page_progression):void 0}get partner(){return this.rawMetadata.partner!=null?new M(this.rawMetadata.partner):void 0}get ppi(){return this.rawMetadata.ppi!=null?new Z(this.rawMetadata.ppi):void 0}get publicdate(){return this.rawMetadata.publicdate!=null?new we(this.rawMetadata.publicdate):void 0}get publisher(){return this.rawMetadata.publisher!=null?new M(this.rawMetadata.publisher):void 0}get reviewdate(){return this.rawMetadata.reviewdate!=null?new we(this.rawMetadata.reviewdate):void 0}get runtime(){return this.rawMetadata.runtime!=null?new Nn(this.rawMetadata.runtime):void 0}get scanner(){return this.rawMetadata.scanner!=null?new M(this.rawMetadata.scanner):void 0}get source(){return this.rawMetadata.source!=null?new M(this.rawMetadata.source):void 0}get start_localtime(){return this.rawMetadata.start_localtime!=null?new we(this.rawMetadata.start_localtime):void 0}get start_time(){return this.rawMetadata.start_time!=null?new we(this.rawMetadata.start_time):void 0}get stop_time(){return this.rawMetadata.stop_time!=null?new we(this.rawMetadata.stop_time):void 0}get subject(){return this.rawMetadata.subject!=null?new da(this.rawMetadata.subject):void 0}get taper(){return this.rawMetadata.taper!=null?new M(this.rawMetadata.taper):void 0}get title(){return this.rawMetadata.title!=null?new M(this.rawMetadata.title):void 0}get transferer(){return this.rawMetadata.transferer!=null?new M(this.rawMetadata.transferer):void 0}get track(){return this.rawMetadata.track!=null?new Z(this.rawMetadata.track):void 0}get type(){return this.rawMetadata.type!=null?new M(this.rawMetadata.type):void 0}get uploader(){return this.rawMetadata.uploader!=null?new M(this.rawMetadata.uploader):void 0}get utc_offset(){return this.rawMetadata.utc_offset!=null?new Z(this.rawMetadata.utc_offset):void 0}get venue(){return this.rawMetadata.venue!=null?new M(this.rawMetadata.venue):void 0}get volume(){return this.rawMetadata.volume!=null?new M(this.rawMetadata.volume):void 0}get week(){return this.rawMetadata.week!=null?new Z(this.rawMetadata.week):void 0}get year(){return this.rawMetadata.year!=null?new Z(this.rawMetadata.year):void 0}constructor(e={}){this.rawMetadata=e}}u([w()],b.prototype,"addeddate",null);u([w()],b.prototype,"audio_codec",null);u([w()],b.prototype,"audio_sample_rate",null);u([w()],b.prototype,"avg_rating",null);u([w()],b.prototype,"collection",null);u([w()],b.prototype,"collections_raw",null);u([w()],b.prototype,"collection_size",null);u([w()],b.prototype,"contributor",null);u([w()],b.prototype,"coverage",null);u([w()],b.prototype,"creator",null);u([w()],b.prototype,"collection_layout",null);u([w()],b.prototype,"date",null);u([w()],b.prototype,"description",null);u([w()],b.prototype,"downloads",null);u([w()],b.prototype,"duration",null);u([w()],b.prototype,"external_identifier",null);u([w()],b.prototype,"files_count",null);u([w()],b.prototype,"indexdate",null);u([w()],b.prototype,"isbn",null);u([w()],b.prototype,"issue",null);u([w()],b.prototype,"item_count",null);u([w()],b.prototype,"item_size",null);u([w()],b.prototype,"language",null);u([w()],b.prototype,"length",null);u([w()],b.prototype,"lineage",null);u([w()],b.prototype,"month",null);u([w()],b.prototype,"mediatype",null);u([w()],b.prototype,"noindex",null);u([w()],b.prototype,"notes",null);u([w()],b.prototype,"num_favorites",null);u([w()],b.prototype,"num_reviews",null);u([w()],b.prototype,"openlibrary_edition",null);u([w()],b.prototype,"openlibrary_work",null);u([w()],b.prototype,"page_progression",null);u([w()],b.prototype,"partner",null);u([w()],b.prototype,"ppi",null);u([w()],b.prototype,"publicdate",null);u([w()],b.prototype,"publisher",null);u([w()],b.prototype,"reviewdate",null);u([w()],b.prototype,"runtime",null);u([w()],b.prototype,"scanner",null);u([w()],b.prototype,"source",null);u([w()],b.prototype,"start_localtime",null);u([w()],b.prototype,"start_time",null);u([w()],b.prototype,"stop_time",null);u([w()],b.prototype,"subject",null);u([w()],b.prototype,"taper",null);u([w()],b.prototype,"title",null);u([w()],b.prototype,"transferer",null);u([w()],b.prototype,"track",null);u([w()],b.prototype,"type",null);u([w()],b.prototype,"uploader",null);u([w()],b.prototype,"utc_offset",null);u([w()],b.prototype,"venue",null);u([w()],b.prototype,"volume",null);u([w()],b.prototype,"week",null);u([w()],b.prototype,"year",null);class Qe{get name(){return this.rawValue.name}get source(){return this.rawValue.source}get btih(){return this.rawValue.btih}get md5(){return this.rawValue.md5}get format(){return this.rawValue.format}get mtime(){return this.rawValue.mtime}get crc32(){return this.rawValue.crc32}get sha1(){return this.rawValue.sha1}get original(){return this.rawValue.original}get size(){return this.rawValue.size!=null?Ht.shared.parseValue(this.rawValue.size):void 0}get title(){return this.rawValue.title}get length(){return this.rawValue.length!=null?Ut.shared.parseValue(this.rawValue.length):void 0}get height(){return this.rawValue.height!=null?Ae.shared.parseValue(this.rawValue.height):void 0}get width(){return this.rawValue.width!=null?Ae.shared.parseValue(this.rawValue.width):void 0}get track(){return this.rawValue.track!=null?Ae.shared.parseValue(this.rawValue.track):void 0}get external_identifier(){return this.rawValue.external_identifier}get creator(){return this.rawValue.creator}get album(){return this.rawValue.album}constructor(e={}){this.rawValue=e}}u([w()],Qe.prototype,"size",null);u([w()],Qe.prototype,"length",null);u([w()],Qe.prototype,"height",null);u([w()],Qe.prototype,"width",null);u([w()],Qe.prototype,"track",null);class ee{get reviewbody(){return this.rawValue.reviewbody}get reviewtitle(){return this.rawValue.reviewtitle}get reviewer(){return this.rawValue.reviewer}get reviewer_itemname(){return this.rawValue.reviewer_itemname}get reviewdate(){return this.rawValue.reviewdate!=null?yt.shared.parseValue(this.rawValue.reviewdate):void 0}get createdate(){return this.rawValue.createdate!=null?yt.shared.parseValue(this.rawValue.createdate):void 0}get stars(){return this.rawValue.stars!=null?Ae.shared.parseValue(this.rawValue.stars):void 0}constructor(e={}){this.rawValue=e}}u([w()],ee.prototype,"reviewdate",null);u([w()],ee.prototype,"createdate",null);u([w()],ee.prototype,"stars",null);class ca{constructor(e){var t,n;this.rawResponse=e,this.created=e.created,this.d1=e.d1,this.d2=e.d2,this.dir=e.dir,this.files=(t=e.files)===null||t===void 0?void 0:t.map(r=>new Qe(r)),this.files_count=e.files_count,this.item_last_updated=e.item_last_updated,this.item_size=e.item_size,this.metadata=new b(e.metadata),this.server=e.server,this.uniq=e.uniq,this.workable_servers=e.workable_servers,this.speech_vs_music_asr=e.speech_vs_music_asr,this.reviews=(n=e.reviews)===null||n===void 0?void 0:n.map(r=>new ee(r))}}var Ne;(function(i){i.networkError="MetadataService.NetworkError",i.itemNotFound="MetadataService.ItemNotFound",i.decodingError="MetadataService.DecodingError",i.searchEngineError="MetadataService.SearchEngineError"})(Ne||(Ne={}));class nr extends Error{constructor(e,t,n){super(t),this.name=e,this.type=e,this.details=n}}class ha{constructor(e){var t;if(this.baseUrl=(t=e==null?void 0:e.baseUrl)!==null&&t!==void 0?t:"archive.org",(e==null?void 0:e.includeCredentials)!==void 0?this.includeCredentials=e.includeCredentials:this.includeCredentials=window.location.href.match(/^https?:\/\/.*archive\.org(:[0-9]+)?/)!==null,(e==null?void 0:e.scope)!==void 0)this.requestScope=e.scope;else{const r=new URL(window.location.href).searchParams.get("scope");r&&(this.requestScope=r)}}async fetchMetadata(e,t){const n=t?`/${t}`:"",r=`https://${this.baseUrl}/metadata/${e}${n}`;return this.fetchUrl(r,{requestOptions:{credentials:"omit"}})}async fetchUrl(e,t){var n;const r=new URL(e);this.requestScope&&r.searchParams.set("scope",this.requestScope);let a;try{const o=(n=t==null?void 0:t.requestOptions)!==null&&n!==void 0?n:{credentials:this.includeCredentials?"include":"same-origin"};a=await fetch(r.href,o)}catch(o){const p=o instanceof Error?o.message:typeof o=="string"?o:"Unknown error";return this.getErrorResult(Ne.networkError,p)}try{const o=await a.json(),p=o.error;if(p){const d=o.forensics;return this.getErrorResult(Ne.searchEngineError,p,d)}else return{success:o}}catch(o){const p=o instanceof Error?o.message:typeof o=="string"?o:"Unknown error";return this.getErrorResult(Ne.decodingError,p)}}getErrorResult(e,t,n){return{error:new nr(e,t,n)}}}class li{constructor(e){this.backend=e}async fetchMetadata(e){var t;const n=await this.backend.fetchMetadata(e);return n.error?n:((t=n.success)===null||t===void 0?void 0:t.metadata)===void 0?{error:new nr(Ne.itemNotFound)}:{success:new ca(n.success)}}async fetchMetadataValue(e,t){var n;const r=await this.backend.fetchMetadata(e,t);return r.error?r:((n=r.success)===null||n===void 0?void 0:n.result)===void 0?{error:new nr(Ne.itemNotFound)}:{success:r.success.result}}}li.default=new li(new ha);let fa=()=>({events:{},emit(i,...e){(this.events[i]||[]).forEach(t=>t(...e))},on(i,e){return(this.events[i]=this.events[i]||[]).push(e),()=>this.events[i]=(this.events[i]||[]).filter(t=>t!==e)}});function pa(i){return new Promise(e=>setTimeout(e,i))}var ue;(function(i){i.retryNumber="retryNumber",i.owner="owner",i.dynamicImportLoaded="dynamicImportLoaded",i.hasBeenRetried="hasBeenRetried"})(ue||(ue={}));const ui="lazyLoaderService";class ma{constructor(e){var t,n,r;this.emitter=fa(),this.container=(t=e==null?void 0:e.container)!==null&&t!==void 0?t:document.head,this.retryCount=(n=e==null?void 0:e.retryCount)!==null&&n!==void 0?n:2,this.retryInterval=(r=e==null?void 0:e.retryInterval)!==null&&r!==void 0?r:1}on(e,t){return this.emitter.on(e,t)}loadBundle(e){return Mt(this,void 0,void 0,function*(){let t,n;return e.module&&(t=this.loadScript({src:e.module,bundleType:"module"})),e.nomodule&&(n=this.loadScript({src:e.nomodule,bundleType:"nomodule"})),Promise.race([t,n])})}loadScript(e){return Mt(this,void 0,void 0,function*(){return this.doLoad(e)})}doLoad(e){var t;return Mt(this,void 0,void 0,function*(){const n=(t=e.retryNumber)!==null&&t!==void 0?t:0,r=`script[src='${e.src}'][async][${ue.owner}='${ui}'][${ue.retryNumber}='${n}']`;let a=this.container.querySelector(r);return a||(a=this.getScriptTag(Object.assign(Object.assign({},e),{retryNumber:n})),this.container.appendChild(a)),new Promise((o,p)=>{if(a.getAttribute(ue.dynamicImportLoaded)){o();return}const d=e.scriptBeingRetried,m=a.onload||(d==null?void 0:d.onload);a.onload=g=>{m==null||m(g),a.setAttribute(ue.dynamicImportLoaded,"true"),o()};const y=a.onerror||(d==null?void 0:d.onerror);a.onerror=g=>Mt(this,void 0,void 0,function*(){const E=a.getAttribute(ue.hasBeenRetried);if(n<this.retryCount&&!E){a.setAttribute(ue.hasBeenRetried,"true"),yield pa(this.retryInterval*1e3);const C=n+1;this.emitter.emit("scriptLoadRetried",e.src,C),this.doLoad(Object.assign(Object.assign({},e),{retryNumber:C,scriptBeingRetried:a}))}else E||this.emitter.emit("scriptLoadFailed",e.src,g),y==null||y(g),p(g)})})})}getScriptTag(e){var t;const n=e.src.replace("'",'"'),r=document.createElement("script"),a=e.retryNumber;r.setAttribute(ue.owner,ui),r.setAttribute("src",n),r.setAttribute(ue.retryNumber,a.toString()),r.async=!0;const o=(t=e.attributes)!==null&&t!==void 0?t:{};switch(Object.keys(o).forEach(p=>{r.setAttribute(p,o[p])}),e.bundleType){case"module":r.setAttribute("type",e.bundleType);break;case"nomodule":r.setAttribute(e.bundleType,"");break}return r}}class ga{constructor(e,t){this.widgetId=null,this.isExecuting=!1,this.siteKey=e.siteKey,this.grecaptchaLibrary=e.grecaptchaLibrary;const n=this.createContainer();this.setup(n,t)}async execute(){const{widgetId:e}=this;if(e===null)throw new Error("Recaptcha is not setup");return this.isExecuting&&this.finishExecution(),this.isExecuting=!0,new Promise((t,n)=>{this.executionSuccessBlock=r=>{this.finishExecution(),t(r)},this.executionExpiredBlock=()=>{this.finishExecution(),n(new Error("expired"))},this.executionErrorBlock=()=>{this.finishExecution(),n(new Error("error"))},this.grecaptchaLibrary.execute(e)})}finishExecution(){this.isExecuting=!1;const{widgetId:e}=this;e!==null&&this.grecaptchaLibrary.reset(e)}setup(e,t){var n;this.widgetId=this.grecaptchaLibrary.render(e,{callback:this.responseHandler.bind(this),"expired-callback":this.expiredHandler.bind(this),"error-callback":this.errorHandler.bind(this),sitekey:this.siteKey,tabindex:t==null?void 0:t.tabindex,theme:t==null?void 0:t.theme,type:t==null?void 0:t.type,size:(n=t==null?void 0:t.size)!==null&&n!==void 0?n:"invisible",badge:t==null?void 0:t.badge})}createContainer(e){const t=`recaptchaManager-${this.siteKey}`;let n=document.getElementById(t);return n||(n=document.createElement("div"),n.id=t,n.style.position="fixed",n.style.top="50%",n.style.left="50%",n.style.zIndex=e?`${e}`:"10",document.body.appendChild(n)),n}responseHandler(e){this.executionSuccessBlock&&(this.executionSuccessBlock(e),this.executionSuccessBlock=void 0)}expiredHandler(){this.executionExpiredBlock&&(this.executionExpiredBlock(),this.executionExpiredBlock=void 0)}errorHandler(){this.executionErrorBlock&&(this.executionErrorBlock(),this.executionErrorBlock=void 0)}}class wa{constructor(e){var t;this.recaptchaCache={},this.defaultSiteKey=e==null?void 0:e.defaultSiteKey,this.lazyLoader=(t=e==null?void 0:e.lazyLoader)!==null&&t!==void 0?t:new ma,this.grecaptchaLibraryCache=e==null?void 0:e.grecaptchaLibrary}async getRecaptchaWidget(e){var t;const n=(t=e==null?void 0:e.siteKey)!==null&&t!==void 0?t:this.defaultSiteKey;if(!n)throw new Error("The reCaptcha widget requires a site key");const r=this.recaptchaCache[n];if(r)return r;const a=await this.getRecaptchaLibrary(),o=new ga({siteKey:n,grecaptchaLibrary:a},e==null?void 0:e.recaptchaParams);return this.recaptchaCache[n]=o,o}async getRecaptchaLibrary(){return this.grecaptchaLibraryCache?this.grecaptchaLibraryCache:new Promise(e=>{window.grecaptchaLoadedCallback=()=>{setTimeout(()=>{delete window.grecaptchaLoadedCallback},10),this.grecaptchaLibraryCache=window.grecaptcha,e(window.grecaptcha)},this.lazyLoader.loadScript({src:"https://www.google.com/recaptcha/api.js?onload=grecaptchaLoadedCallback&render=explicit"})})}}/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ya=(i,...e)=>({strTag:!0,strings:i,values:e}),va=ya,ba=i=>typeof i!="string"&&"strTag"in i,_a=(i,e,t)=>{let n=i[0];for(let r=1;r<i.length;r++)n+=e[r-1],n+=i[r];return n};/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Aa=i=>ba(i)?_a(i.strings,i.values):i;let x=Aa;/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class $a{constructor(){this.settled=!1,this.promise=new Promise((e,t)=>{this._resolve=e,this._reject=t})}resolve(e){this.settled=!0,this._resolve(e)}reject(e){this.settled=!0,this._reject(e)}}/**
 * @license
 * Copyright 2014 Travis Webb
 * SPDX-License-Identifier: MIT
 */for(let i=0;i<256;i++)(i>>4&15).toString(16)+(i&15).toString(16);/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */let Ea=new $a;Ea.resolve();/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Sa={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Ta=i=>(...e)=>({_$litDirective$:i,values:e});class Ra{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class rr extends Ra{constructor(e){if(super(e),this.et=F,e.type!==Sa.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(e){if(e===F||e==null)return this.ft=void 0,this.et=e;if(e===qe)return e;if(typeof e!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(e===this.et)return this.ft;this.et=e;const t=[e];return t.raw=t,this.ft={_$litType$:this.constructor.resultType,strings:t,values:[]}}}rr.directiveName="unsafeHTML",rr.resultType=1;const Fi=Ta(rr);/*! @license DOMPurify 3.4.18 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.4.18/LICENSE */function di(i,e){(e==null||e>i.length)&&(e=i.length);for(var t=0,n=Array(e);t<e;t++)n[t]=i[t];return n}function xa(i){if(Array.isArray(i))return i}function Ca(i,e){var t=i==null?null:typeof Symbol<"u"&&i[Symbol.iterator]||i["@@iterator"];if(t!=null){var n,r,a,o,p=[],d=!0,m=!1;try{if(a=(t=t.call(i)).next,e!==0)for(;!(d=(n=a.call(t)).done)&&(p.push(n.value),p.length!==e);d=!0);}catch(y){m=!0,r=y}finally{try{if(!d&&t.return!=null&&(o=t.return(),Object(o)!==o))return}finally{if(m)throw r}}return p}}function ka(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */function Ma(i,e){return xa(i)||Ca(i,e)||La(i,e)||ka()}function La(i,e){if(i){if(typeof i=="string")return di(i,e);var t={}.toString.call(i).slice(8,-1);return t==="Object"&&i.constructor&&(t=i.constructor.name),t==="Map"||t==="Set"?Array.from(i):t==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?di(i,e):void 0}}const zi=Object.entries,Na=Object.keys,ci=Object.setPrototypeOf,Oa=Object.isFrozen,Vi=Object.getPrototypeOf,ji=Object.getOwnPropertyDescriptor;let W=Object.freeze,z=Object.seal,ve=Object.create,Wi=typeof Reflect<"u"&&Reflect,zt=Wi.apply,ir=Wi.construct;W||(W=function(e){return e});z||(z=function(e){return e});zt||(zt=function(e,t){for(var n=arguments.length,r=new Array(n>2?n-2:0),a=2;a<n;a++)r[a-2]=arguments[a];return e.apply(t,r)});ir||(ir=function(e){for(var t=arguments.length,n=new Array(t>1?t-1:0),r=1;r<t;r++)n[r-1]=arguments[r];return new e(...n)});const he=N(Array.prototype.forEach),Da=N(Array.prototype.lastIndexOf),hi=N(Array.prototype.pop),dt=N(Array.prototype.push),Ia=N(Array.prototype.slice),Pa=N(Array.prototype.splice),Ge=Array.isArray,On=Gi(Set),Dn=N(Set.prototype.add),ct=N(Set.prototype.has),ke=N(String.prototype.toLowerCase),In=N(String.prototype.toString),Ba=N(String.prototype.match),Lt=N(String.prototype.replace),Pn=N(String.prototype.indexOf),Ha=N(String.prototype.trim),Ua=N(Number.prototype.toString),Fa=N(Boolean.prototype.toString),fi=typeof BigInt>"u"?null:N(BigInt.prototype.toString),pi=typeof Symbol>"u"?null:N(Symbol.prototype.toString),Y=N(Object.prototype.hasOwnProperty),ht=N(Object.prototype.toString),za=RegExp.prototype.test,j=function(e,t){return e instanceof RegExp&&(e.lastIndex=0),zt(za,e,[t])},fe=Gi(TypeError);function N(i){return function(e){for(var t=arguments.length,n=new Array(t>1?t-1:0),r=1;r<t;r++)n[r-1]=arguments[r];return zt(i,e,n)}}function Gi(i){return function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return ir(i,t)}}function R(i,e){let t=arguments.length>2&&arguments[2]!==void 0?arguments[2]:ke;if(ci&&ci(i,null),!Ge(e))return i;let n=e.length;for(;n--;){let r=e[n];if(typeof r=="string"){const a=t(r);a!==r&&(Oa(e)||(e[n]=a),r=a)}i[r]=!0}return i}function Va(i){for(let e=0;e<i.length;e++)Y(i,e)||(i[e]=null);return i}function Vt(i){const e=ve(null);for(const n of zi(i)){var t=Ma(n,2);const r=t[0],a=t[1];Y(i,r)&&(Ge(a)?e[r]=Va(a):a&&typeof a=="object"&&a.constructor===Object?e[r]=Vt(a):e[r]=a)}return e}function ft(i){const e=ve(null),t=Na(i);let n=t.length;for(;n--;)e[t[n]]=i[t[n]];return e}function ja(i){switch(typeof i){case"string":return i;case"number":return Ua(i);case"boolean":return Fa(i);case"bigint":return fi?fi(i):"0";case"symbol":return pi?pi(i):"Symbol()";case"undefined":return ht(i);case"function":case"object":{if(i===null)return ht(i);const e=i,t=Q(e,"toString");if(typeof t=="function"){const n=t(e);return typeof n=="string"?n:ht(n)}return ht(i)}default:return ht(i)}}function Q(i,e){for(;i!==null;){const n=ji(i,e);if(n){if(n.get)return N(n.get);if(typeof n.value=="function")return N(n.value)}i=Vi(i)}function t(){return null}return t}function Wa(i,e){for(;i!==null;){const t=ji(i,e);if(t)return t.get?N(t.get):null;i=Vi(i)}return null}function Ga(i){if(!i)return!1;try{return j(i,""),!0}catch{return!1}}const mi=W(["a","abbr","acronym","address","area","article","aside","audio","b","bdi","bdo","big","blink","blockquote","body","br","button","canvas","caption","center","cite","code","col","colgroup","content","data","datalist","dd","decorator","del","details","dfn","dialog","dir","div","dl","dt","element","em","fieldset","figcaption","figure","font","footer","form","h1","h2","h3","h4","h5","h6","head","header","hgroup","hr","html","i","img","input","ins","kbd","label","legend","li","main","map","mark","marquee","menu","menuitem","meter","nav","nobr","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","shadow","slot","small","source","spacer","span","strike","strong","style","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","track","tt","u","ul","var","video","wbr"]),Bn=W(["svg","a","altglyph","altglyphdef","altglyphitem","animatecolor","animatemotion","animatetransform","circle","clippath","defs","desc","ellipse","filter","font","g","glyph","glyphref","hkern","image","line","lineargradient","marker","mask","metadata","mpath","path","pattern","polygon","polyline","radialgradient","rect","stop","style","switch","symbol","text","textpath","title","tref","tspan","view","vkern"]),Hn=W(["feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence"]),Ya=W(["animate","color-profile","cursor","discard","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","foreignobject","hatch","hatchpath","mesh","meshgradient","meshpatch","meshrow","missing-glyph","script","set","solidcolor","unknown","use"]),Un=W(["math","menclose","merror","mfenced","mfrac","mglyph","mi","mlabeledtr","mmultiscripts","mn","mo","mover","mpadded","mphantom","mroot","mrow","ms","mspace","msqrt","mstyle","msub","msup","msubsup","mtable","mtd","mtext","mtr","munder","munderover","mprescripts"]),qa=W(["maction","maligngroup","malignmark","mlongdiv","mscarries","mscarry","msgroup","mstack","msline","msrow","semantics","annotation","annotation-xml","mprescripts","none"]),gi=W(["#text"]),wi=W(["accept","action","align","alt","autocapitalize","autocomplete","autopictureinpicture","autoplay","background","bgcolor","border","capture","cellpadding","cellspacing","checked","cite","class","clear","color","cols","colspan","command","commandfor","controls","controlslist","coords","crossorigin","datetime","decoding","default","dir","disabled","disablepictureinpicture","disableremoteplayback","download","draggable","enctype","enterkeyhint","exportparts","face","for","headers","height","hidden","high","href","hreflang","id","inert","inputmode","integrity","ismap","kind","label","lang","list","loading","loop","low","max","maxlength","media","method","min","minlength","multiple","muted","name","nonce","noshade","novalidate","nowrap","open","optimum","part","pattern","placeholder","playsinline","popover","popovertarget","popovertargetaction","poster","preload","pubdate","radiogroup","readonly","rel","required","rev","reversed","role","rows","rowspan","spellcheck","scope","selected","shape","size","sizes","slot","span","srclang","start","src","srcset","step","style","summary","tabindex","title","translate","type","usemap","valign","value","width","wrap","xmlns"]),Fn=W(["accent-height","accumulate","additive","alignment-baseline","amplitude","ascent","attributename","attributetype","azimuth","basefrequency","baseline-shift","begin","bias","by","class","clip","clippathunits","clip-path","clip-rule","color","color-interpolation","color-interpolation-filters","color-profile","color-rendering","cx","cy","d","dx","dy","diffuseconstant","direction","display","divisor","dominant-baseline","dur","edgemode","elevation","end","exponent","fill","fill-opacity","fill-rule","filter","filterunits","flood-color","flood-opacity","font-family","font-size","font-size-adjust","font-stretch","font-style","font-variant","font-weight","fx","fy","g1","g2","glyph-name","glyphref","gradientunits","gradienttransform","height","href","id","image-rendering","in","in2","intercept","k","k1","k2","k3","k4","kerning","keypoints","keysplines","keytimes","lang","lengthadjust","letter-spacing","kernelmatrix","kernelunitlength","lighting-color","local","marker-end","marker-mid","marker-start","markerheight","markerunits","markerwidth","maskcontentunits","maskunits","max","mask","mask-type","media","method","mode","min","name","numoctaves","offset","operator","opacity","order","orient","orientation","origin","overflow","paint-order","path","pathlength","patterncontentunits","patterntransform","patternunits","pointer-events","points","preservealpha","preserveaspectratio","primitiveunits","r","rx","ry","radius","refx","refy","repeatcount","repeatdur","restart","result","rotate","scale","seed","shape-rendering","slope","specularconstant","specularexponent","spreadmethod","startoffset","stddeviation","stitchtiles","stop-color","stop-opacity","stroke-dasharray","stroke-dashoffset","stroke-linecap","stroke-linejoin","stroke-miterlimit","stroke-opacity","stroke","stroke-width","style","surfacescale","systemlanguage","tabindex","tablevalues","targetx","targety","transform","transform-origin","text-anchor","text-decoration","text-orientation","text-rendering","textlength","type","u1","u2","unicode","values","vector-effect","viewbox","visibility","version","vert-adv-y","vert-origin-x","vert-origin-y","width","word-spacing","wrap","writing-mode","xchannelselector","ychannelselector","x","x1","x2","xmlns","y","y1","y2","z","zoomandpan"]),yi=W(["accent","accentunder","align","bevelled","close","columnalign","columnlines","columnspacing","columnspan","denomalign","depth","dir","display","displaystyle","encoding","fence","frame","height","href","id","largeop","length","linethickness","lquote","lspace","mathbackground","mathcolor","mathsize","mathvariant","maxsize","minsize","movablelimits","notation","numalign","open","rowalign","rowlines","rowspacing","rowspan","rspace","rquote","scriptlevel","scriptminsize","scriptsizemultiplier","selection","separator","separators","stretchy","subscriptshift","supscriptshift","symmetric","voffset","width","xmlns"]),Nt=W(["xlink:href","xml:id","xlink:title","xml:space","xmlns:xlink"]),Ka=z(/{{[\w\W]*|^[\w\W]*}}/g),Xa=z(/<%[\w\W]*|^[\w\W]*%>/g),Za=z(/\${[\w\W]*/g),Ja=z(/{{|}}|\${|<%|%>|&lt;%|%&gt;/),Qa=z(/^data-[\-\w.\u00B7-\uFFFF]+$/),eo=z(/^aria-[\-\w]+$/),vi=z(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),to=z(/^(?:\w+script|data):/i),no=z(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),ro=z(/^html$/i),io=z(/^[a-z][.\w]*(-[.\w]+)+$/i),zn=z(/<[/\w!]/g),bi=z(/<[/\w]/g),so=z(/<\/no(script|embed|frames)/i),_i=z(/\/>/i),ao=z(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i),oo=z(/^[\r\n\t ]+/),U={element:1,text:3,processingInstruction:7,comment:8,document:9,documentFragment:11},lo=W(R({},["style","script","xmp","iframe","noembed","noframes","plaintext","noscript"])),uo=function(){return typeof window>"u"?null:window},co=function(e,t){if(typeof e!="object"||typeof e.createPolicy!="function")return null;let n=null;const r="data-tt-policy-suffix";t&&t.hasAttribute(r)&&(n=t.getAttribute(r));const a="dompurify"+(n?"#"+n:"");try{return e.createPolicy(a,{createHTML(o){return o},createScriptURL(o){return o}})}catch{return console.warn("TrustedTypes policy "+a+" could not be created."),null}},Ai=function(){return{afterSanitizeAttributes:[],afterSanitizeElements:[],afterSanitizeShadowDOM:[],beforeSanitizeAttributes:[],beforeSanitizeElements:[],beforeSanitizeShadowDOM:[],uponSanitizeAttribute:[],uponSanitizeElement:[],uponSanitizeShadowNode:[]}},ye=function(e,t,n,r){return Y(e,t)&&Ge(e[t])?R(r.base?ft(r.base):{},e[t],r.transform):n},Vn=function(e,t,n){const r=Y(e,t)?e[t]:void 0;return r&&typeof r=="object"?Vt(r):n};function Yi(){let i=arguments.length>0&&arguments[0]!==void 0?arguments[0]:uo();const e=h=>Yi(h);if(e.version="3.4.18",e.removed=[],!i||!i.document||i.document.nodeType!==U.document||!i.Element)return e.isSupported=!1,e;let t=i.document;const n=t,r=n.currentScript,a=i.HTMLTemplateElement,o=i.Node,p=i.Element,d=i.NodeFilter,m=i.DOMParser,y=i.trustedTypes,g=p.prototype,E=Q(g,"cloneNode"),C=Q(g,"remove"),et=Q(g,"removeAttributeNode"),te=Q(g,"nextSibling"),tt=Q(g,"childNodes"),Ie=Q(g,"parentNode"),qt=Q(g,"shadowRoot"),ur=Q(g,"attributes"),nt=o&&o.prototype?Q(o.prototype,"nodeType"):null,Pe=o&&o.prototype?Q(o.prototype,"nodeName"):null,dr=o&&o.prototype?Q(o.prototype,"ownerDocument"):null,ne=function(s){return nt?nt(s):s.nodeType},Be=function(s){return Pe?Pe(s):s.nodeName},cr=Wa(g,"namespaceURI"),Kt=function(s){return cr?cr(s):s.namespaceURI};if(typeof a=="function"){const h=t.createElement("template");h.content&&h.content.ownerDocument&&(t=h.content.ownerDocument)}let K,$e="",Xt,hr=!1,rt=0;const fr=function(){if(rt>0)throw fe('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.')},it=function(s){fr(),rt++;try{return K.createHTML(s)}finally{rt--}},pr=function(s){return K&&sn?it(s):s},Ki=function(s){fr(),rt++;try{return K.createScriptURL(s)}finally{rt--}},Xi=function(){return hr||(Xt=co(y,r),hr=!0),Xt},_t=t,Zt=_t.implementation,Zi=_t.createNodeIterator,Ji=_t.createDocumentFragment,Qi=_t.getElementsByTagName,es=n.importNode;let D=Ai();e.isSupported=typeof zi=="function"&&typeof Ie=="function"&&Zt&&Zt.createHTMLDocument!==void 0;const ts=Ka,ns=Xa,rs=Za,is=Qa,ss=eo,as=to,os=no,ls=io;let mr=vi,I=null;const Jt=R({},[...mi,...Bn,...Hn,...Un,...gi]);let P=null;const Qt=R({},[...wi,...Fn,...yi,...Nt]);let ae=null,st=null,gr=null;const me=Object.seal(ve(null,{tagCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},attributeCheck:{writable:!0,configurable:!1,enumerable:!0,value:null}}));let wr=!0,en=!0,yr=!1,tn=!0,de=!1,Ee=!0,Se=!1,nn=!1,At=null,$t=null,rn=!1,He=!1,Et=!1,sn=!1,vr=!0,br=!1;const _r="user-content-";let an=!0,on=!1,Te=null,Ue=!1,Re=null;const Ar=R({},["annotation-xml","audio","colgroup","desc","foreignobject","head","iframe","math","mi","mn","mo","ms","mtext","noembed","noframes","noscript","plaintext","script","selectedcontent","style","svg","template","thead","title","video","xmp"]);let $r=null;const Er=R({},["audio","video","img","source","image","track"]);let Sr=null;const Tr=R({},["alt","class","for","id","label","name","pattern","placeholder","role","summary","title","value","style","xmlns"]),St="http://www.w3.org/1998/Math/MathML",Tt="http://www.w3.org/2000/svg",oe="http://www.w3.org/1999/xhtml";let Fe=oe,ln=!1,Rr=null;const us=R({},[St,Tt,oe],In),ds=W(R({},["mi","mo","mn","ms","mtext"]));let un=null;const cs=W(R({},["annotation-xml"]));let dn=null;const hs=W(ve(null)),fs=R({},["title","style","font","a","script"]);let at=null;const ps=["application/xhtml+xml","text/html"],ms="text/html";let H=null,Rt=null;const gs=t.createElement("form"),xr=function(s){return s instanceof RegExp||s instanceof Function},cn=function(){let s=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};(!s||typeof s!="object")&&(s={}),s=Vt(s),at=ps.indexOf(s.PARSER_MEDIA_TYPE)===-1?ms:s.PARSER_MEDIA_TYPE,H=at==="application/xhtml+xml"?In:ke,I=ye(s,"ALLOWED_TAGS",Jt,{transform:H}),P=ye(s,"ALLOWED_ATTR",Qt,{transform:H}),Rr=ye(s,"ALLOWED_NAMESPACES",us,{transform:In}),Sr=ye(s,"ADD_URI_SAFE_ATTR",Tr,{transform:H,base:Tr}),$r=ye(s,"ADD_DATA_URI_TAGS",Er,{transform:H,base:Er}),Re=ye(s,"FORBID_CONTENTS",Ar,{transform:H}),st=ye(s,"FORBID_TAGS",ve(null),{transform:H}),gr=ye(s,"FORBID_ATTR",ve(null),{transform:H}),Ue=Y(s,"USE_PROFILES")?s.USE_PROFILES&&typeof s.USE_PROFILES=="object"?Vt(s.USE_PROFILES):s.USE_PROFILES:!1,wr=s.ALLOW_ARIA_ATTR!==!1,en=s.ALLOW_DATA_ATTR!==!1,yr=s.ALLOW_UNKNOWN_PROTOCOLS||!1,tn=s.ALLOW_SELF_CLOSE_IN_ATTR!==!1,de=s.SAFE_FOR_TEMPLATES||!1,Ee=s.SAFE_FOR_XML!==!1,Se=s.WHOLE_DOCUMENT||!1,He=s.RETURN_DOM||!1,Et=s.RETURN_DOM_FRAGMENT||!1,sn=s.RETURN_TRUSTED_TYPE||!1,rn=s.FORCE_BODY||!1,vr=s.SANITIZE_DOM!==!1,br=s.SANITIZE_NAMED_PROPS||!1,an=s.KEEP_CONTENT!==!1,on=s.IN_PLACE||!1,mr=Ga(s.ALLOWED_URI_REGEXP)?s.ALLOWED_URI_REGEXP:vi,Fe=typeof s.NAMESPACE=="string"?s.NAMESPACE:oe,un=Vn(s,"MATHML_TEXT_INTEGRATION_POINTS",ds),dn=Vn(s,"HTML_INTEGRATION_POINTS",cs);const l=Vn(s,"CUSTOM_ELEMENT_HANDLING",hs);if(ae=ve(null),Y(l,"tagNameCheck")&&xr(l.tagNameCheck)&&(ae.tagNameCheck=l.tagNameCheck),Y(l,"attributeNameCheck")&&xr(l.attributeNameCheck)&&(ae.attributeNameCheck=l.attributeNameCheck),Y(l,"allowCustomizedBuiltInElements")&&typeof l.allowCustomizedBuiltInElements=="boolean"&&(ae.allowCustomizedBuiltInElements=l.allowCustomizedBuiltInElements),z(ae),de&&(en=!1),Et&&(He=!0),Ue&&((Y(s,"ALLOWED_TAGS")||Y(s,"ALLOWED_ATTR"))&&typeof console<"u"&&typeof console.warn=="function"&&console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."),I=R({},gi),P=ve(null),Ue.html===!0&&(R(I,mi),R(P,wi)),Ue.svg===!0&&(R(I,Bn),R(P,Fn),R(P,Nt)),Ue.svgFilters===!0&&(R(I,Hn),R(P,Fn),R(P,Nt)),Ue.mathMl===!0&&(R(I,Un),R(P,yi),R(P,Nt))),me.tagCheck=null,me.attributeCheck=null,Y(s,"ADD_TAGS")&&(typeof s.ADD_TAGS=="function"?me.tagCheck=s.ADD_TAGS:Ge(s.ADD_TAGS)&&(I===Jt&&(I=ft(I)),R(I,s.ADD_TAGS,H))),Y(s,"ADD_ATTR")&&(typeof s.ADD_ATTR=="function"?me.attributeCheck=s.ADD_ATTR:Ge(s.ADD_ATTR)&&(P===Qt&&(P=ft(P)),R(P,s.ADD_ATTR,H))),Y(s,"ADD_FORBID_CONTENTS")&&Ge(s.ADD_FORBID_CONTENTS)&&(Re===Ar&&(Re=ft(Re)),R(Re,s.ADD_FORBID_CONTENTS,H)),an&&(I["#text"]=!0),Se&&R(I,["html","head","body"]),I.table&&(I.tbody=!0,delete st.tbody),s.TRUSTED_TYPES_POLICY){if(typeof s.TRUSTED_TYPES_POLICY.createHTML!="function")throw fe('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');if(typeof s.TRUSTED_TYPES_POLICY.createScriptURL!="function")throw fe('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');const c=K;K=s.TRUSTED_TYPES_POLICY;try{$e=it("")}catch(f){throw K=c,f}}else s.TRUSTED_TYPES_POLICY===null?(K=void 0,$e=""):(K===void 0&&(K=Xi()),K&&typeof $e=="string"&&($e=it("")));Rt=W(s)},Cr=R({},[...Bn,...Hn,...Ya]),kr=R({},[...Un,...qa]),ws=function(s,l,c){return l===oe?s==="svg":l===St?s==="svg"&&(c==="annotation-xml"||un[c]):!!Cr[s]},ys=function(s,l,c){return l===oe?s==="math":l===Tt?s==="math"&&dn[c]:!!kr[s]},vs=function(s,l,c){return l===Tt&&!dn[c]||l===St&&!un[c]?!1:!kr[s]&&(fs[s]||!Cr[s])},bs=function(s){const l=Kt(s),c=ke(Be(s)),f=Ie(s);let v=Fe,_="template";return f&&ne(f)===U.element&&(v=Kt(f),_=ke(Be(f))),Rr[l]?l===Tt?ws(c,v,_):l===St?ys(c,v,_):l===oe?vs(c,v,_):at==="application/xhtml+xml":!1},ge=function(s){dt(e.removed,{element:s});try{Ie(s).removeChild(s)}catch{if(C(s),!Ie(s))throw fe("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place")}},Mr=function(s,l,c){try{et(s,l)}catch{try{s.removeAttribute(c)}catch{}}},hn=function(s){mn(s);const l=tt(s);l&&he(Ia(l),c=>{try{C(c)}catch{}}),ne(s)===U.element&&fn(s,!1)},ze=function(s,l,c){if(!c)try{c=l.getAttributeNode(s)}catch{c=null}if(dt(e.removed,{attribute:c||null,from:l}),c)Mr(l,c,s);else try{l.removeAttribute(s)}catch{}if(s==="is")if(He||Et)try{ge(l)}catch{}else try{l.setAttribute(s,"")}catch{}},fn=function(s,l){const c=ur(s);if(c)for(let f=c.length-1;f>=0;--f){const v=c[f],_=v&&v.name;typeof _=="string"&&!(l&&P[H(_)])&&Mr(s,v,_)}},pn=function(s,l){let c=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!1;const f=[s];for(;f.length>0;){const v=f.pop();if(l(v)===!1)continue;if(c&&ne(v)===U.element){const S=qt(v);Ve(S)&&f.push(S)}const _=tt(v);if(_)for(let S=_.length-1;S>=0;--S)f.push(_[S])}},mn=function(s){pn(s,l=>{ne(l)===U.element&&fn(l,!0)})},gn=function(s){const l=[];return pn(s,c=>{l.push(c)},!0),l},_s=function(s,l){const c=On();he(gn(s),f=>{ne(f)===U.element&&Dn(c,f)}),he(l,f=>{ne(f)===U.element&&!ct(c,f)&&fn(f,!0)})},Lr=function(s,l){let c=!1;return he(e.removed,f=>{f.element&&(c=c||f.element===s,mn(f.element))}),_s(s,l),c},As=8,$s=function(s,l){const c=Te;let f=null;const v=()=>(f||(f=On(),he(l,_=>{Dn(f,_)})),f);for(let _=0;;_++){const S=gn(s),V=[s];let ce=!1;if(he(S,ie=>{ne(ie)===U.documentFragment?dt(V,ie):!ce&&!ct(c,ie)&&(ce=ct(v(),ie))}),!ce)return;if(_>=As)throw fe("the tree kept changing during in-place sanitization; refusing to return it");he(V,(ie,X)=>{Es(ie,X>0,s,v())})}},Es=function(s,l,c,f){const v=xt(s);let _;for(;_=v.nextNode();)!ct(f,_)||ct(Te,_)||(l&&re(D.uponSanitizeShadowNode,_,null),bn(_,c))},Ss=function(s){Te&&Dn(Te,s)},Nr=function(s,l){return Ee?s==="patchsrc"?!0:s==="for"&&l!=="label"&&l!=="output":!1},Ts=function(s){Ee&&pn(s,l=>{const c=ne(l);if(c===U.processingInstruction||c===U.comment&&j(bi,l.data)){try{C(l)}catch{}return!1}if(c===U.element){const f=l,v=H(Be(l));try{f.hasAttribute&&f.hasAttribute("patchsrc")&&f.removeAttribute("patchsrc"),f.hasAttribute&&f.hasAttribute("for")&&Nr("for",v)&&f.removeAttribute("for")}catch{}}return!0})},Or=function(s){let l=null,c=null;if(rn)s="<remove></remove>"+s;else{const _=Ba(s,oo);c=_&&_[0]}at==="application/xhtml+xml"&&Fe===oe&&(s='<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>'+s+"</body></html>");const f=K?it(s):s;if(Fe===oe)try{l=new m().parseFromString(f,at)}catch{}if(!l||!l.documentElement){l=Zt.createDocument(Fe,"template",null);try{l.documentElement.innerHTML=ln?$e:f}catch{}}const v=l.body||l.documentElement;return s&&c&&v.insertBefore(t.createTextNode(c),v.childNodes[0]||null),Fe===oe?Qi.call(l,Se?"html":"body")[0]:Se?l.documentElement:v},xt=function(s){let l=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1;const c=dr?dr(s):s.ownerDocument;return Zi.call(c||s,s,(l?0:d.SHOW_ELEMENT)|d.SHOW_COMMENT|d.SHOW_TEXT|d.SHOW_PROCESSING_INSTRUCTION|d.SHOW_CDATA_SECTION,null)},wn=function(s){return s=Lt(s,ts," "),s=Lt(s,ns," "),s=Lt(s,rs," "),s},yn=function(s){var l;vn(s);const c=(l=s.querySelectorAll)===null||l===void 0?void 0:l.call(s,"template");c&&he(c,f=>{Ve(f.content)&&yn(f.content)})},vn=function(s){s.normalize();const l=xt(s,!0);let c=l.nextNode();for(;c;)c.data=wn(c.data),c=l.nextNode()},Ct=function(s){const l=Pe?Pe(s):null;return typeof l!="string"||H(l)!=="form"?!1:typeof s.nodeName!="string"||typeof s.textContent!="string"||typeof s.removeChild!="function"||s.attributes!==ur(s)||typeof s.removeAttribute!="function"||typeof s.removeAttributeNode!="function"||typeof s.getAttributeNode!="function"||typeof s.setAttribute!="function"||typeof s.namespaceURI!="string"||typeof s.insertBefore!="function"||typeof s.hasChildNodes!="function"||s.nodeType!==nt(s)||s.childNodes!==tt(s)},Dr=function(s){if(!nt||typeof s!="object"||s===null)return null;try{const l=nt(s);return typeof l=="number"?l:null}catch{return null}},Ve=function(s){return Dr(s)===U.documentFragment},ot=function(s){return Dr(s)!==null};function re(h,s,l){h.length!==0&&he(h,c=>{c.call(e,s,l,Rt)})}const Rs=function(s,l,c){return!!(Ee&&c===U.element&&s.hasChildNodes()&&!ot(s.firstElementChild)&&j(zn,s.textContent)&&j(zn,s.innerHTML)||Ee&&lo[l]&&c===U.element&&Kt(s)===oe&&(ot(s.firstElementChild)||typeof s.textContent=="string"&&j(zn,s.textContent))||c===U.processingInstruction||Ee&&c===U.comment&&j(bi,s.data))},kt=function(s,l){if(s instanceof RegExp)return j(s,l);if(s instanceof Function){for(var c=arguments.length,f=new Array(c>2?c-2:0),v=2;v<c;v++)f[v-2]=arguments[v];return!!s(l,...f)}return!1},xs=function(s,l,c){if(!st[l]&&Br(l)&&kt(ae.tagNameCheck,l))return!1;if(an&&!Re[l]&&!Re[ke(l)]){const f=Ie(s),v=tt(s);if(v&&f){const _=v.length;for(let S=_-1;S>=0;--S){const V=s===c?E(v[S],!0):v[S];f.insertBefore(V,te(s))}}}return ge(s),!0},Ir=function(s,l,c,f){return s.length===0?l:l===c||l===f?ft(l):l},je=function(s,l){return s===l||Ie(s)!==null?!1:(on&&mn(s),!0)},Cs=function(s,l){if(Ss(s),re(D.beforeSanitizeElements,s,null),je(s,l))return!0;if(Ct(s))return ge(s),!0;const c=H(Be(s)),f=ne(s);if(I=Ir(D.uponSanitizeElement,I,Jt,At),re(D.uponSanitizeElement,s,{tagName:c,allowedTags:I}),je(s,l))return!0;if(Rs(s,c,f))return ge(s),!0;if(st[c]||!(me.tagCheck instanceof Function&&me.tagCheck(c))&&!I[c]){const v=xs(s,c,l);return v===!1&&(re(D.afterSanitizeElements,s,null),je(s,l))?!0:v}if(f===U.element&&!bs(s)||(c==="noscript"||c==="noembed"||c==="noframes")&&j(so,s.innerHTML))return ge(s),!0;if(de&&f===U.text){const v=s.textContent,_=wn(v);v!==_&&(dt(e.removed,{element:s.cloneNode()}),s.textContent=_)}return re(D.afterSanitizeElements,s,null),je(s,l)},Pr=function(s,l,c){if(gr[l]||Nr(l,s)||vr&&(l==="id"||l==="name")&&(c in t||c in gs))return!1;const f=P[l]||me.attributeCheck instanceof Function&&me.attributeCheck(l,s);if(en&&j(is,l)||wr&&j(ss,l))return!0;if(!f)return Br(s)&&kt(ae.tagNameCheck,s)&&kt(ae.attributeNameCheck,l,s)||l==="is"&&ae.allowCustomizedBuiltInElements&&kt(ae.tagNameCheck,c);if(Sr[l])return!0;const v=Lt(c,os,"");return j(mr,v)||(l==="src"||l==="xlink:href"||l==="href")&&s!=="script"&&Pn(c,"data:")===0&&$r[s]||yr&&!j(as,v)?!0:!c},ks=R({},["annotation-xml","color-profile","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","missing-glyph"]),Br=function(s){return!ks[ke(s)]&&j(ls,s)},Ms=function(s,l,c,f){if(K&&typeof y=="object"&&typeof y.getAttributeType=="function"&&!c)switch(y.getAttributeType(s,l)){case"TrustedHTML":return it(f);case"TrustedScriptURL":return Ki(f)}return f},Ls=function(s,l,c,f){try{return c?s.setAttributeNS(c,l,f):s.setAttribute(l,f),Ct(s)?(ge(s),!1):!0}catch{return ze(l,s),!1}},Hr=function(s,l){return Ee&&j(ao,l)?!0:ke(s)==="attributename"&&Pn(l,"href")!==-1},Ns=function(s,l){if(re(D.beforeSanitizeAttributes,s,null),je(s,l))return;const c=s.attributes;if(!c||Ct(s))return;P=Ir(D.uponSanitizeAttribute,P,Qt,$t);const f={attrName:"",attrValue:"",keepAttr:!0,allowedAttributes:P,forceKeepAttr:void 0};let v=c.length;const _=H(Be(s));for(;v--;){const S=c[v],V=S.name,ce=S.namespaceURI,ie=S.value,X=H(V),le=ie;let G=V==="value"?le:Ha(le),Ur=!1;if(f.attrName=X,f.attrValue=G,f.keepAttr=!0,f.forceKeepAttr=void 0,re(D.uponSanitizeAttribute,s,f),G=f.attrValue,br&&(X==="id"||X==="name")&&Pn(G,_r)!==0&&(ze(V,s,S),G=_r+G,Ur=!0),Hr(V,G)){ze(V,s,S);continue}if(!f.forceKeepAttr){if(!f.keepAttr){ze(V,s,S);continue}if(!tn&&j(_i,G)){ze(V,s,S);continue}if(de&&(G=wn(G)),!Pr(_,X,G)){ze(V,s,S);continue}G=Ms(_,X,ce,G),G!==le&&Ls(s,V,ce,G)&&Ur&&hi(e.removed)}}re(D.afterSanitizeAttributes,s,null),je(s,l)},bn=function(s,l){Cs(s,l),Ns(s,l),Ve(s.content)&&_n(s.content)},_n=function(s){let l=null;const c=xt(s);for(re(D.beforeSanitizeShadowDOM,s,null);l=c.nextNode();)if(re(D.uponSanitizeShadowNode,l,null),bn(l,s),ne(l)===U.element){const f=qt(l);Ve(f)&&(An(f),_n(f))}de&&vn(s),re(D.afterSanitizeShadowDOM,s,null)},An=function(s){const l=[{node:s,shadow:null}];for(;l.length>0;){const c=l.pop();if(c.shadow){_n(c.shadow);continue}const f=c.node,v=ne(f)===U.element,_=tt(f);if(_)for(let S=_.length-1;S>=0;--S)l.push({node:_[S],shadow:null});if(v){const S=Pe?Pe(f):null;if(typeof S=="string"&&H(S)==="template"){const V=f.content;Ve(V)&&l.push({node:V,shadow:null})}}if(v){const S=qt(f);Ve(S)&&l.push({node:null,shadow:S},{node:S,shadow:null})}}};return e.sanitize=function(h){let s=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},l=null,c=null,f=null,v=null;if(ln=!h,ln&&(h="<!-->"),typeof h!="string"&&!ot(h)&&(h=ja(h),typeof h!="string"))throw fe("dirty is not a string, aborting");if(!e.isSupported)return h;nn?(I=At,P=$t):cn(s),e.removed=[];const _=on&&typeof h!="string"&&ot(h);let S=[];const V=Te;if(_){Ts(h);const le=Be(h);if(typeof le=="string"){const G=H(le);if(!I[G]||st[G])throw hn(h),fe("root node is forbidden and cannot be sanitized in-place")}if(Ct(h))throw hn(h),fe("root node is clobbered and cannot be sanitized in-place");S=gn(h),Te=On()}else if(ot(h))l=Or("<!---->"),c=l.ownerDocument.importNode(h,!0),c.nodeType===U.element&&c.nodeName==="BODY"||c.nodeName==="HTML"?l=c:l.appendChild(c),An(l);else{if(!He&&!de&&!Se&&h.indexOf("<")===-1)return pr(h);if(l=Or(h),!l)return He?null:sn?$e:""}l&&rn&&ge(l.firstChild);const ce=_?h:l;try{_&&An(h);const le=xt(ce);for(;f=le.nextNode();)bn(f,ce);_&&$s(h,S)}catch(le){throw _&&(hn(h),Lr(h,S)),le}finally{Te=V}if(_){if(Lr(h,S))throw fe("a node selected for removal could not be safely returned; refusing to sanitize in place");return de&&yn(h),h}if(He){if(de&&yn(l),Et)for(v=Ji.call(l.ownerDocument);l.firstChild;)v.appendChild(l.firstChild);else v=l;return(P.shadowroot||P.shadowrootmode)&&(v=es.call(n,v,!0)),v}const ie=()=>Se?l.outerHTML:l.innerHTML;let X=ie();return de&&j(Ja,X)&&(vn(l),X=ie()),Se&&I["!doctype"]&&l.ownerDocument&&l.ownerDocument.doctype&&l.ownerDocument.doctype.name&&j(ro,l.ownerDocument.doctype.name)&&(X="<!DOCTYPE "+l.ownerDocument.doctype.name+`>
`+X),pr(X)},e.setConfig=function(){let h=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};cn(h),nn=!0,At=I,$t=P},e.clearConfig=function(){Rt=null,nn=!1,At=null,$t=null,K=Xt,$e=""},e.isValidAttribute=function(h,s,l){Rt||cn({});const c=H(h),f=H(s);return typeof l=="string"&&(Hr(s,l)||!tn&&j(_i,l))?!1:Pr(c,f,l)},e.addHook=function(h,s){typeof s=="function"&&Y(D,h)&&dt(D[h],s)},e.removeHook=function(h,s){if(Y(D,h)){if(s!==void 0){const l=Da(D[h],s);return l===-1?void 0:Pa(D[h],l,1)[0]}return hi(D[h])}},e.removeHooks=function(h){Y(D,h)&&(D[h]=[])},e.removeAllHooks=function(){D=Ai()},e}var sr=Yi();const $i=L`var(--white, #fff)`,ho=L`var(--ia-theme-link-color, #4b64ff)`,fo=L`var(--primaryDisableCTAFill, #767676)`,po=L`var(--secondaryCTABorder, #999)`,mo=L`var(--primaryCTAFill, #194880)`,jn=L`var(--primaryCTAFillRGB, 25, 72, 128)`,go=L`var(--primaryCTABorder, #c5d1df)`,wo=L`var(--primaryErrorCTAFill, #d9534f)`,Wn=L`var(--primaryErrorCTAFillRGB, 229, 28, 38)`,yo=L`var(--primaryErrorCTABorder, #d43f3a)`,vo=L`var(--secondaryCTAFill, #333)`,Gn=L`var(--secondaryCTAFillRGB, 51, 51, 51)`,bo=L`var(--primaryCTABorder, #979797)`,_o=L`var(---primaryWarningFill, #ee8950)`,Yn=L`var(--primaryWarningFillRGB, 238, 137, 80)`,Ao=L`var(--primaryWarningBorder, #ec7939)`,qi=L`
  .ia-button {
    min-height: 3rem;
    cursor: pointer;
    color: ${$i};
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
    outline-color: ${$i};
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
    background-color: ${fo};
    border: 1px solid ${po};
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
    background-color: ${mo};
    border-color: ${go};
  }
  .ia-button.primary:hover {
    background-color: rgba(${jn}, 0.9);
  }
  .ia-button.primary:focus-visible {
    background-color: rgba(${jn}, 0.8);
  }
  .ia-button.primary:active {
    background-color: rgba(${jn}, 0.7);
  }

  .ia-button.danger {
    background-color: ${wo};
    border-color: ${yo};
  }
  .ia-button.danger:hover {
    background-color: rgba(${Wn}, 0.9);
  }
  .ia-button.danger:focus-visible {
    background-color: rgba(${Wn}, 0.8);
  }
  .ia-button.danger:active {
    background-color: rgba(${Wn}, 0.7);
  }

  .ia-button.warning {
    background-color: ${_o};
    border-color: ${Ao};
  }
  .ia-button.warning:hover {
    background-color: rgba(${Yn}, 0.9);
  }
  .ia-button.warning:focus-visible {
    background-color: rgba(${Yn}, 0.8);
  }
  .ia-button.warning:active {
    background-color: rgba(${Yn}, 0.7);
  }

  .ia-button.dark {
    background-color: ${vo};
    border-color: ${bo};
  }
  .ia-button.dark:hover {
    background-color: rgba(${Gn}, 0.9);
  }
  .ia-button.dark:focus-visible {
    background-color: rgba(${Gn}, 0.8);
  }
  .ia-button.dark:active {
    background-color: rgba(${Gn}, 0.7);
  }

  .ia-button.link {
    margin: 0;
    padding: 6px;
    border: 0;
    appearance: none;
    background: none;
    color: ${ho};
    text-decoration: none;
    cursor: pointer;
  }
  .ia-button.link:hover {
    text-decoration: underline;
  }
`;L`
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
`;var Ei;(function(i){i.processing="processing",i.complete="complete"})(Ei||(Ei={}));let ar=class extends pe{constructor(){super(...arguments),this.mode="processing"}render(){return A`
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
    `}static get styles(){const e=L`var(--activityIndicatorCheckmarkColor, #31A481)`,t=L`var(--activityIndicatorCompletedRingColor, #31A481)`,n=L`var(--activityIndicatorLoadingRingColor, #333333)`,r=L`var(--activityIndicatorLoadingDotColor, #333333)`;return L`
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
    `}};u([$({type:String})],ar.prototype,"mode",void 0);ar=u([bt("ia-activity-indicator")],ar);const $o=Wt`
  <svg class="star-selected" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <path
    d="m81.0388846 100-30.9636029-22.5595033-30.7410319 22.5595033 10.6670595-37.3922042-30.0013093-25.2155916h37.5556428l12.5196389-37.3922042 12.3690754 37.3922042h37.5556429l-29.7034563 25.2155916z"
    fill="#c2820a"
    stroke="#c2820a"
    stroke-width="3px"
  />
</svg>`,Eo=Wt`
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
 */const So=i=>i??F,To=Wt`
  <svg class="star-basic" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <path
    d="m81.0388846 100-30.9636029-22.5595033-30.7410319 22.5595033 10.6670595-37.3922042-30.0013093-25.2155916h37.5556428l12.5196389-37.3922042 12.3690754 37.3922042h37.5556429l-29.7034563 25.2155916z"
    fill="2C2C2C"
  />
</svg>`;function Si(i=""){if(i.length<=40)return i;const t=i.substring(0,40)+"...";return A`<span title="${i}">${t}</span>`}const Ro=["a"];function xo(i){return sr.addHook("afterSanitizeAttributes",e=>{e.nodeName.toLowerCase()==="a"&&(e.setAttribute("rel","ugc nofollow"),e.setAttribute("target","_blank"))}),sr.sanitize(i,{ALLOWED_TAGS:Ro})}function Co(i,e=100,t=!0){if(i.length<e)return i;let n=e;if(t){const r=i.indexOf(" ",e),a=r-e<=20;if(a&&r===i.length-1)return i;r!==-1&&a&&(n=r)}return ko(i,n,e)}function ko(i,e,t){let n=i.slice(0,e);const r=n.match(/<a/gi);if(r){const a=n.match(/<\/a/gi);if(!a||a.length<r.length){const o=i.indexOf("</a>",e),p=o-t<=20;if(p&&i.length===o+4)return i;if(o!==-1&&p)n=i.slice(0,o+4);else{const d=n.lastIndexOf("<a");n=i.slice(0,d)}}}return n.concat("...")}const Mo=/(http(s)?)?(:\/\/)?([a-zA-Z][-a-z0-9]*(\.[-a-z0-9]+)+(\/[^\s\?#<]*)*(\?[^\s#]*)?(#[^\s]*)?)/;function Lo(i){return i.replace(/href="([^"]+)"/,(n,r)=>`href="${r.replace(".","__DOT__")}"`).replace(Mo,n=>n=`<a href="${n.match(/^(https|http)/)?n:"https://"+n}" rel="ugc nofollow" target="_blank">${n}</a>`).replace("__DOT__",".")}function No(i){return i.trim().replace(/[ |\t]+/g," ").replace(/[\n|\r\n]+/g,"<br />").replace(/(<br[^>]*>(<\/br>)?)+/g,"<br />")}const Oo=Wt`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" class="delete-icon">
    <rect width="24" height="24" fill="white"/>
    <path d="M5 7.5H19L18 21H6L5 7.5Z" stroke="#000000" stroke-linejoin="round"/>
    <path d="M15.5 9.5L15 19" stroke="#000000" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M12 9.5V19" stroke="#000000" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M8.5 9.5L9 19" stroke="#000000" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M16 5H19C20.1046 5 21 5.89543 21 7V7.5H3V7C3 5.89543 3.89543 5 5 5H8M16 5L15 3H9L8 5M16 5H8" stroke="#000000" stroke-linejoin="round"/>
  </svg>
`;let q=class extends pe{constructor(){super(...arguments),this.maxSubjectLength=100,this.maxBodyLength=150,this.baseHost="https://archive.org",this.csrfToken="",this.canDelete=!1,this.bypassTruncation=!1,this.showTruncatedContent=!1,this.deleteMsg=""}render(){return this.review?A`
          <article
            class="review"
            id=${this.generateDomId()}
            tabindex=${So(this.hasReviewerLink?void 0:"-1")}
          >
            ${this.canDelete?A`
                  <button
                    class="delete-btn"
                    title="Delete this review"
                    @click=${this.deleteReview}
                  >
                    ${Oo}
                  </button>
                `:T}
            <div class="top-line">
              <b>${x("Reviewer:")}</b> ${this.reviewerTemplate} -
              ${this.starsTemplate}${this.createDateTemplate}
            </div>
            <div class="subject">
              <b>${x("Subject: ")}</b>${this.subjectTemplate}
            </div>
            <div class="body">
              ${this.deleteMsg?A`<i>${x(this.deleteMsg)}</i>`:this.bodyTemplate}
            </div>
            ${this.truncationButtonsTemplate}
          </article>
        `:A`
          <div class="error">
            ${x("This review cannot be displayed at this time.")}
          </div>
        `}focus(e){var t,n;(n=(t=this.reviewerLink)!==null&&t!==void 0?t:this.reviewArticle)===null||n===void 0||n.focus(e)}get hasReviewerLink(){var e;return!!(!((e=this.review)===null||e===void 0)&&e.reviewer_itemname)}get subjectTemplate(){var e;const t=(e=this.review)===null||e===void 0?void 0:e.reviewtitle;return this.truncateContent(t??"",this.maxSubjectLength)}get bodyTemplate(){var e;const t=(e=this.review)===null||e===void 0?void 0:e.reviewbody;if(!t)return T;const n=xo(t),r=this.truncateContent(n,this.maxBodyLength);return A`${Fi(this.prepReview(r))}`}get truncationButtonsTemplate(){var e,t,n,r,a,o;return this.bypassTruncation||((n=(t=(e=this.review)===null||e===void 0?void 0:e.reviewtitle)===null||t===void 0?void 0:t.length)!==null&&n!==void 0?n:0)<=this.maxSubjectLength&&((o=(a=(r=this.review)===null||r===void 0?void 0:r.reviewbody)===null||a===void 0?void 0:a.length)!==null&&o!==void 0?o:0)<=this.maxBodyLength?T:this.showTruncatedContent?this.lessButtonTemplate:this.moreButtonTemplate}get moreButtonTemplate(){return A`
      <button
        class="simple-link more-btn"
        @click=${()=>this.showTruncatedContent=!0}
      >
        ${x("More...")}
      </button>
    `}get lessButtonTemplate(){return A`<button
      class="simple-link less-btn"
      @click=${()=>this.showTruncatedContent=!1}
    >
      ${x("...Less")}
    </button>`}get reviewerTemplate(){return this.review?this.hasReviewerLink?A`
            <a
              href="${this.baseHost}/details/${this.review.reviewer_itemname}"
              class="reviewer-link simple-link"
              data-event-click-tracking="ItemReviews|ReviewerLink"
            >
              ${Si(this.review.reviewer)}
            </a>
          `:A`${Si(this.review.reviewer)}`:T}get starsTemplate(){return!this.review||!this.review.stars?T:A`
      <div
        class="review-stars"
        title="${x(`${this.review.stars} out of 5 stars`)}"
      >
        ${new Array(Number(this.review.stars)).fill(null).map(()=>A`<div class="review-star">${To}</div>`)}
      </div>
      -
    `}get createDateTemplate(){var e,t;if(!(!((e=this.review)===null||e===void 0)&&e.createdate)||!(!((t=this.review)===null||t===void 0)&&t.reviewdate))return T;const n=new Date(this.review.reviewdate),r=new Date(this.review.createdate),a=r.toLocaleString("en-us",{month:"long",day:"numeric",year:"numeric"}),o=n.getTime()!==r.getTime()?"(edited)":"";return x(`${a} ${o}`)}generateDomId(){var e;return!((e=this.review)===null||e===void 0)&&e.createdate?`review-${Date.parse(this.review.createdate.toString())}`:""}truncateContent(e,t){return this.showTruncatedContent||this.bypassTruncation?e:Co(e,t)}prepReview(e){return No(Lo(e))}async deleteReview(){if(!this.review||!this.identifier||!confirm(x("Are you sure you want to delete this review?")))return;const e=`${this.baseHost}/edit-reviews.php?identifier=${this.identifier}&deleteReviewer=${this.review.reviewer}&deleteReviewerItemname=${this.review.reviewer_itemname}&csrf_token=${this.csrfToken}`;try{await fetch(e,{method:"POST"}),this.deleteMsg="This review has been queued for deletion."}catch{this.deleteMsg="Sorry, we were unable to delete this review."}}static get styles(){return L`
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
    `}};u([$({type:Object})],q.prototype,"review",void 0);u([$({type:String})],q.prototype,"identifier",void 0);u([$({type:Number})],q.prototype,"maxSubjectLength",void 0);u([$({type:Number})],q.prototype,"maxBodyLength",void 0);u([$({type:String})],q.prototype,"baseHost",void 0);u([$({type:String})],q.prototype,"csrfToken",void 0);u([$({type:Boolean})],q.prototype,"canDelete",void 0);u([$({type:Boolean})],q.prototype,"bypassTruncation",void 0);u([O()],q.prototype,"showTruncatedContent",void 0);u([O()],q.prototype,"deleteMsg",void 0);u([Yt(".reviewer-link")],q.prototype,"reviewerLink",void 0);u([Yt("article.review")],q.prototype,"reviewArticle",void 0);q=u([bt("ia-review")],q);let B=class extends pe{constructor(){super(...arguments),this.token="",this.baseHost="https://archive.org",this.endpointPath="/write-review.php",this.submitterScreenname="Anonymous",this.bypassRecaptcha=!1,this.currentStars=0,this.currentSubjectLength=0,this.currentBodyLength=0,this.formCanSubmit=!1,this.submissionInProgress=!1,this.RECAPTCHA_ERROR_MESSAGE="Could not validate review. Please try again later.",this.GENERIC_ERROR_MESSAGE="There's been a temporary error. Please wait a moment and try again."}render(){return A`<form id="review-form" @submit=${this.handleSubmit}>
      ${this.unrecoverableError?this.unrecoverableErrorTemplate:A`
            <span class="inputs">
              ${this.starsInputTemplate} ${this.subjectInputTemplate}
              ${this.bodyInputTemplate} ${this.hiddenInputsTemplate}
            </span>
          `}
      ${this.recaptchaMessageTemplate} ${this.recoverableErrorTemplate}
      ${this.actionButtonsTemplate}
    </form>`}willUpdate(e){var t,n,r,a,o,p,d,m;e.has("oldReview")&&(this.currentStars=(n=(t=this.oldReview)===null||t===void 0?void 0:t.stars)!==null&&n!==void 0?n:0,this.currentSubjectLength=(o=(a=(r=this.oldReview)===null||r===void 0?void 0:r.reviewtitle)===null||a===void 0?void 0:a.length)!==null&&o!==void 0?o:0,this.currentBodyLength=(m=(d=(p=this.oldReview)===null||p===void 0?void 0:p.reviewbody)===null||d===void 0?void 0:d.length)!==null&&m!==void 0?m:0),e.has("recaptchaManager")&&!this.bypassRecaptcha&&this.recaptchaManager&&this.setupRecaptcha(),e.has("unrecoverableError")&&(this.formCanSubmit=this.checkSubmissionAllowed()),(e.has("currentSubjectLength")||e.has("currentBodyLength")||e.has("maxSubjectLength")||e.has("maxBodyLength"))&&(this.formCanSubmit=this.checkSubmissionAllowed())}get unrecoverableErrorTemplate(){return this.unrecoverableError?A`
          <div class="unrecoverable-error">
            <span class="error-msg">${x(this.unrecoverableError)}</span>
          </div>
        `:T}get recoverableErrorTemplate(){return this.recoverableError?A`
          <div class="recoverable-error">
            ${Fi(this.sanitizeErrorMsg(x(this.recoverableError)))}
          </div>
        `:T}get recaptchaMessageTemplate(){return this.bypassRecaptcha?T:A`
      <span class="recaptcha-disclaimer"
        >${x(A`This site is protected by reCAPTCHA and the Google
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
    `}get starsInputTemplate(){return A`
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
    `}get subjectInputTemplate(){var e,t;return A`
      <span id="subject-input" class="input-box ${this.maxSubjectLength&&this.currentSubjectLength>this.maxSubjectLength?"error":""}"
      ><div class="form-heading">
        <label for="field_reviewtitle">${x("Subject")}</label>
        ${this.maxSubjectLength?A`<div class="char-count subject">
                ${this.currentSubjectLength}/${this.maxSubjectLength}
              </div>`:T}
      </div>
      <input
        type="text"
        name="field_reviewtitle"
        id="field_reviewtitle"
        .value=${(t=(e=this.oldReview)===null||e===void 0?void 0:e.reviewtitle)!==null&&t!==void 0?t:""}
        @input=${this.handleSubjectChanged}
        required
    />${this.maxSubjectLength?A`
            <div class="input-error">
              ${x(`Subject may only have ${this.maxSubjectLength} characters`)}
            </div>
          `:T}</div></span>
    `}get bodyInputTemplate(){var e,t;return A`
      <span
        id="body-input"
        class="input-box ${this.maxBodyLength&&this.currentBodyLength>this.maxBodyLength?"error":""}"
        ><div class="form-heading">
          <label for="field_reviewbody">${x("Review")}</label>
          ${this.maxBodyLength?A`<div class="char-count body">
                ${this.currentBodyLength}/${this.maxBodyLength}
              </div>`:T}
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
        ${this.maxBodyLength?A`
              <div class="input-error">
                ${x(`Review may only have ${this.maxBodyLength} characters`)}
              </div>
            `:T}
      </span>
    `}get hiddenInputsTemplate(){return A`
      <input type="hidden" name="field_reviewtoken" .value=${this.token} />
      ${this.identifier?A`<input
            type="hidden"
            name="identifier"
            .value=${this.identifier}
          />`:T}
    `}get actionButtonsTemplate(){return A`<div class="action-btns">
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
        ${this.submissionInProgress?A`
              <span class="loading-indicator" alt="Loading indicator">
                <ia-activity-indicator></ia-activity-indicator>
              </span>
            `:x("Submit review")}
      </button>
    </div>`}renderStar(e){const t=e===this.currentStars,n=x(`Rate ${e>1?`${e} stars`:"1 star"}`);return A`
      <button
        class="star star-${e}"
        title=${t?x("Clear rating"):n}
        @click=${r=>this.handleStarClicked(r,e)}
      >
        ${e<=this.currentStars?$o:Eo}
      </button>
    `}async setupRecaptcha(){var e;try{this.recaptchaWidget=await((e=this.recaptchaManager)===null||e===void 0?void 0:e.getRecaptchaWidget())}catch{this.unrecoverableError=this.RECAPTCHA_ERROR_MESSAGE}}sanitizeErrorMsg(e){return sr.sanitize(e,{ALLOWED_TAGS:["a","b","br"]})}async handleSubmit(e){var t;if(e.preventDefault(),!(!this.formCanSubmit||this.submissionInProgress)){if(this.submissionInProgress=!0,this.recoverableError="",!this.reviewForm.reportValidity())return this.stopSubmission();if(!this.fetchHandler)return this.recoverableError=this.GENERIC_ERROR_MESSAGE,this.stopSubmission();try{const n=new URLSearchParams;if(!this.bypassRecaptcha){const a=await this.getRecaptchaToken();if(!a)return this.handleRecaptchaError();n.append("g-recaptcha-response",a??"")}for(const a of new FormData(this.reviewForm))n.append(a[0],a[1]);n.append("submitter","review-form");const r=await this.fetchHandler.fetchApiResponse(`${this.baseHost}${this.endpointPath}`,{method:"POST",includeCredentials:!0,body:n});if((r==null?void 0:r.success)===!0){this.submissionInProgress=!1;const a=this.generateSubmittedReview(),o=new CustomEvent("reviewUpdated",{detail:a});this.dispatchEvent(o)}else this.recoverableError=(t=r.error)!==null&&t!==void 0?t:this.GENERIC_ERROR_MESSAGE,this.stopSubmission()}catch(n){console.error(n),this.recoverableError=this.GENERIC_ERROR_MESSAGE,this.stopSubmission()}}}generateSubmittedReview(){var e,t,n,r,a,o;const p=new Date().toDateString();return new ee({reviewtitle:this.reviewForm.field_reviewtitle.value,reviewbody:this.reviewForm.field_reviewbody.value,stars:this.reviewForm.field_stars.value,reviewdate:p,reviewer:(t=(e=this.oldReview)===null||e===void 0?void 0:e.reviewer)!==null&&t!==void 0?t:this.submitterScreenname,reviewer_itemname:(r=(n=this.oldReview)===null||n===void 0?void 0:n.reviewer_itemname)!==null&&r!==void 0?r:this.submitterItemname,createdate:(o=this.dateToString((a=this.oldReview)===null||a===void 0?void 0:a.createdate))!==null&&o!==void 0?o:p})}dateToString(e){return e instanceof Date?e.toDateString():e}async getRecaptchaToken(){if(!this.recaptchaWidget){this.handleRecaptchaError();return}try{return await this.recaptchaWidget.execute()}catch{this.handleRecaptchaError();return}}handleRecaptchaError(){this.recoverableError=this.RECAPTCHA_ERROR_MESSAGE,this.stopSubmission()}stopSubmission(){this.submissionInProgress&&(this.submissionInProgress=!1)}cancelReviewEdit(){const e=new CustomEvent("reviewEditCanceled");this.dispatchEvent(e)}handleStarClicked(e,t){e.preventDefault(),this.setStars(t)}handleClearBtnClicked(e){e.preventDefault(),this.currentStars=0}setStars(e){this.currentStars=e===this.currentStars?0:e}handleSubjectChanged(e){const t=e.target;this.currentSubjectLength=t.value.length}handleBodyChanged(e){const t=e.target;this.currentBodyLength=t.value.length}checkSubmissionAllowed(){return!(this.unrecoverableError||!this.currentBodyLength||!this.currentSubjectLength||this.maxSubjectLength&&this.currentSubjectLength>this.maxSubjectLength||this.maxBodyLength&&this.currentBodyLength>this.maxBodyLength)}static get styles(){return[qi,L`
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
      `]}};u([$({type:String})],B.prototype,"identifier",void 0);u([$({type:String})],B.prototype,"token",void 0);u([$({type:String})],B.prototype,"baseHost",void 0);u([$({type:String})],B.prototype,"endpointPath",void 0);u([$({type:String})],B.prototype,"submitterScreenname",void 0);u([$({type:String})],B.prototype,"submitterItemname",void 0);u([$({type:Object})],B.prototype,"oldReview",void 0);u([$({type:String})],B.prototype,"unrecoverableError",void 0);u([$({type:Number})],B.prototype,"maxSubjectLength",void 0);u([$({type:Number})],B.prototype,"maxBodyLength",void 0);u([$({type:Object})],B.prototype,"fetchHandler",void 0);u([$({type:Object})],B.prototype,"recaptchaManager",void 0);u([$({type:Boolean})],B.prototype,"bypassRecaptcha",void 0);u([O()],B.prototype,"currentStars",void 0);u([O()],B.prototype,"currentSubjectLength",void 0);u([O()],B.prototype,"currentBodyLength",void 0);u([O()],B.prototype,"recoverableError",void 0);u([O()],B.prototype,"formCanSubmit",void 0);u([O()],B.prototype,"submissionInProgress",void 0);u([Yt("#review-form")],B.prototype,"reviewForm",void 0);B=u([bt("ia-review-form")],B);class Do{constructor(e){var t,n,r,a;this.ARCHIVE_ANALYTICS_VERSION=2,this.DEFAULT_SERVICE="ao_2",this.NO_SAMPLING_SERVICE="ao_no_sampling",this.DEFAULT_IMAGE_URL="https://athena.archive.org/0.gif",this.defaultService=(t=e==null?void 0:e.defaultService)!==null&&t!==void 0?t:this.DEFAULT_SERVICE,this.imageUrl=(n=e==null?void 0:e.imageUrl)!==null&&n!==void 0?n:this.DEFAULT_IMAGE_URL,this.imageContainer=(r=e==null?void 0:e.imageContainer)!==null&&r!==void 0?r:document.body,this.requireImagePing=(a=e==null?void 0:e.requireImagePing)!==null&&a!==void 0?a:!1}sendPing(e){const t=this.generateTrackingUrl(e).toString();if(this.requireImagePing){this.sendPingViaImage(t);return}const n=navigator.sendBeacon&&navigator.sendBeacon.bind(navigator);try{n(t)}catch{this.sendPingViaImage(t)}}sendEvent(e){const t=e.label&&e.label.trim().length>0?e.label:window.location.pathname,n={kind:"event",ec:e.category,ea:e.action,el:t,cache_bust:Math.random(),...e.eventConfiguration};this.sendPing(n)}sendEventNoSampling(e){const t=e.eventConfiguration||{};t.service=this.NO_SAMPLING_SERVICE;const n=e;n.eventConfiguration=t,this.sendEvent(n)}sendPingViaImage(e){const t=new Image(1,1);t.src=e,t.alt="",this.imageContainer.appendChild(t)}generateTrackingUrl(e){var t;const n=e??{};n.service=(t=n.service)!==null&&t!==void 0?t:this.defaultService;const r=new URL(this.imageUrl),a=Object.keys(n);return a.forEach(o=>{const p=n[o];r.searchParams.append(o,p)}),r.searchParams.append("version",`${this.ARCHIVE_ANALYTICS_VERSION}`),r.searchParams.append("count",`${a.length+2}`),r}}class Io{constructor(e){this.analyticsManager=e}trackIaxParameter(e){const n=new URL(e).searchParams.get("iax");if(!n)return;const r=n.split("|"),a=r.length>=1?r[1]:"",o=r.length>=2?r[2]:"";this.analyticsManager.sendEventNoSampling({category:r[0],action:a,label:o})}trackPageView(e){const t={};t.kind="pageview",t.timediff=new Date().getTimezoneOffset()/60*-1,t.locale=navigator.language,t.referrer=document.referrer===""?"-":document.referrer;const{domInteractive:n,defaultFontSize:r}=this;n&&(t.loadtime=n),r&&(t.iaprop_fontSize=r),"devicePixelRatio"in window&&(t.iaprop_devicePixelRatio=window.devicePixelRatio),e!=null&&e.mediaType&&(t.iaprop_mediaType=e.mediaType),e!=null&&e.mediaLanguage&&(t.iaprop_mediaLanguage=e.mediaLanguage),e!=null&&e.primaryCollection&&(t.iaprop_primaryCollection=e.primaryCollection),e!=null&&e.page&&(t.page=e.page),this.analyticsManager.sendPing(t)}get defaultFontSize(){const e=window.getComputedStyle(document.documentElement);if(!e)return null;const t=e.fontSize,n=parseFloat(t)*1.6,r=t.replace(/(\d*\.\d+)|\d+/,"");return`${n}${r}`}get domInteractive(){if(!window.performance||!window.performance.getEntriesByType)return;const e=window.performance.getEntriesByType("navigation");return e.length===0?void 0:e[0].domInteractive}}class Po{constructor(e){e.enableAnalytics&&(this.analyticsBackend=new Do,this.analyticsHelpers=new Io(this.analyticsBackend))}sendPing(e){var t;(t=this.analyticsBackend)===null||t===void 0||t.sendPing(e)}sendEvent(e){var t;(t=this.analyticsBackend)===null||t===void 0||t.sendEvent(e)}send_event(e,t,n,r){this.sendEvent({category:e,action:t,label:n,eventConfiguration:r})}sendEventNoSampling(e){var t;(t=this.analyticsBackend)===null||t===void 0||t.sendEventNoSampling(e)}trackIaxParameter(e){var t;(t=this.analyticsHelpers)===null||t===void 0||t.trackIaxParameter(e)}trackPageView(e){var t;(t=this.analyticsHelpers)===null||t===void 0||t.trackPageView(e)}}function Bo(i){return new Promise(e=>setTimeout(e,i))}class Ho{constructor(e){this.analyticsHandler=new Po({enableAnalytics:!0}),this.sleep=Bo,this.retryCount=2,this.retryDelay=1e3,this.eventCategory="offshootFetchRetry",e!=null&&e.analyticsHandler&&(this.analyticsHandler=e.analyticsHandler),e!=null&&e.retryCount&&(this.retryCount=e.retryCount),e!=null&&e.retryDelay&&(this.retryDelay=e.retryDelay),e!=null&&e.sleepFn&&(this.sleep=e.sleepFn)}async fetchRetry(e,t,n=this.retryCount){const r=typeof e=="string"?e:e.url,a=this.retryCount-n+1;try{const o=await fetch(e,t);return o.ok?o:o.status===404?(this.log404Event(r),o):n>0?(await this.sleep(this.retryDelay),this.logRetryEvent(r,a,o.statusText,o.status),this.fetchRetry(e,t,n-1)):(this.logFailureEvent(r,o.status),o)}catch(o){if(this.isContentBlockerError(o))throw this.logContentBlockingEvent(r,o),o;if(n>0)return await this.sleep(this.retryDelay),this.logRetryEvent(r,a,o,o),this.fetchRetry(e,t,n-1);throw this.logFailureEvent(r,o),o}}isContentBlockerError(e){return e instanceof TypeError?e.message.toLowerCase().includes("content blocker"):!1}logRetryEvent(e,t,n,r){this.analyticsHandler.sendEvent({category:this.eventCategory,action:"retryingFetch",label:`retryNumber: ${t} / ${this.retryCount}, code: ${r}, status: ${n}, url: ${e}`})}logFailureEvent(e,t){this.analyticsHandler.sendEvent({category:this.eventCategory,action:"fetchFailed",label:`error: ${t}, url: ${e}`})}log404Event(e){this.analyticsHandler.sendEvent({category:this.eventCategory,action:"status404NotRetrying",label:`url: ${e}`})}logContentBlockingEvent(e,t){this.analyticsHandler.sendEvent({category:this.eventCategory,action:"contentBlockerDetectedNotRetrying",label:`error: ${t}, url: ${e}`})}}class Uo{constructor(e){this.fetchRetrier=new Ho,e!=null&&e.iaApiBaseUrl&&(this.iaApiBaseUrl=e.iaApiBaseUrl),e!=null&&e.fetchRetrier&&(this.fetchRetrier=e.fetchRetrier),e!=null&&e.searchParams?this.searchParams=e.searchParams:this.searchParams=window.location.search}async fetchIAApiResponse(e,t){const n=`${this.iaApiBaseUrl}${e}`;return this.fetchApiResponse(n,t)}async fetchApiResponse(e,t){const n={};return t!=null&&t.includeCredentials&&(n.credentials="include"),t!=null&&t.method&&(n.method=t.method),t!=null&&t.body&&(n.body=t.body),t!=null&&t.headers&&(n.headers=t.headers),await(await this.fetch(e,n)).json()}async fetch(e,t){let n=e;return new URLSearchParams(this.searchParams).get("reCache")==="1"&&(n=this.addSearchParams(e,{reCache:"1"})),this.fetchRetrier.fetchRetry(n,t)}addSearchParams(e,t){const n=typeof e=="string"?e:e.url,r=new URL(n,window.location.href);for(const[a,o]of Object.entries(t))r.searchParams.set(a,o);return typeof e=="string"?r.href:new Request(r.href,e)}}let k=class extends pe{constructor(){super(...arguments),this.reviews=[],this.reviewsDisabled=!1,this.reviewsFrozen=!1,this.canDelete=!1,this.displayReviewsByDefault=!1,this.maxInitialReviews=5,this.baseHost="https://archive.org",this.token="",this.endpointPath="/write-review.php",this.submitterScreenname="Anonymous",this.bypassRecaptcha=!1,this.reviewAddEditRequested=!1,this.fetchHandler=new Uo,this.displayReviewForm=!1,this.showAllReviews=!1,this.filteredReviews=[],this.reviewsCount=0,this.recaptchaActivated=!1}render(){return this.reviewsDisabled?this.reviewsDisabledTemplate:this.reviewsCount===0&&!this.displayReviewForm?this.noReviewsMsgTemplate:A`
      <div class="reviews-list">
        ${this.reviewsFrozen?A`<div class="message">
              ${x("Reviews can no longer be added to this item.")}
            </div>`:T}
        ${this.editableCurrentReviewTemplate}
        ${this.visibleReviews.map(e=>this.renderReview(e))}
        ${this.showMoreButtonTemplate}
      </div>
    `}willUpdate(e){(e.has("reviews")||e.has("submitterItemname"))&&(this.reviewsCount=this.reviews.length,this.sortFilterReviews()),e.has("displayReviewForm")&&this.displayReviewForm===!0&&!this.bypassRecaptcha&&!this.recaptchaActivated&&(this.recaptchaActivated=!0)}get visibleReviews(){return this.showAllReviews||this.displayReviewsByDefault?this.filteredReviews:this.filteredReviews.slice(0,this.maxInitialReviews)}get reviewsDisabledTemplate(){return A`<div class="message">
      ${x("Reviews have been disabled for this item.")}
    </div>`}get noReviewsMsgTemplate(){return this.reviewsFrozen?A`
        <div class="message">
          ${x("Reviews cannot be added to this item.")}
        </div>
      `:A`
      <div class="message">
        ${x("There are no reviews yet.")}
        ${x(A`
          Be the first one to
          <button
            class="ia-button link no-reviews-btn"
            @click=${this.addEditReview}
          >
            write a review</button
          >.
        `)}
      </div>
    `}get showMoreButtonTemplate(){const e=this.filteredReviews.length-this.visibleReviews.length;return e<=0?T:A`
      <button
        class="ia-button link show-more-btn"
        @click=${this.showMoreReviews}
      >
        ${x(e===1?"Show 1 more review":va`Show ${e} more reviews`)}
      </button>
    `}get editableCurrentReviewTemplate(){return!this.displayReviewForm&&!this.currentReview?T:A`<div class="own-review-container">
      ${this.displayReviewForm?A`<ia-review-form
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
    </div>`}sortFilterReviews(){let e;const t=[];this.reviews.forEach(n=>{n.reviewer_itemname!==this.submitterItemname?t.push(n):e||(e=n)}),this.currentReview=e,this.filteredReviews=this.sortReviews(t)}sortReviews(e){return[...e].sort((n,r)=>n.createdate&&r.createdate?new Date(r.createdate).getTime()-new Date(n.createdate).getTime():0)}renderReview(e){return e?A`<ia-review
      .review=${e}
      .identifier=${this.identifier}
      .baseHost=${this.baseHost}
      .csrfToken=${this.token}
      ?canDelete=${this.canDelete}
      ?bypassTruncation=${this.displayReviewsByDefault}
    ></ia-review>`:T}async showMoreReviews(){var e;const t=this.visibleReviews.length;this.showAllReviews=!0,await this.updateComplete;const n=(e=this.listedReviews)===null||e===void 0?void 0:e[t];await(n==null?void 0:n.updateComplete),n==null||n.focus()}addEditReview(){this.bypassRecaptcha||(this.recaptchaActivated=!0),this.displayReviewForm=!0}handleReviewUpdate(e){!this.currentReview&&e.detail&&(this.dispatchEvent(new CustomEvent("newReviewAdded")),this.reviewsCount+=1),this.currentReview=e.detail,this.displayReviewForm=!1}handleEditCanceled(){this.displayReviewForm=!1}static get styles(){return[qi,L`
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
      `]}};u([$({type:String})],k.prototype,"identifier",void 0);u([$({type:Array})],k.prototype,"reviews",void 0);u([$({type:Boolean})],k.prototype,"reviewsDisabled",void 0);u([$({type:Boolean})],k.prototype,"reviewsFrozen",void 0);u([$({type:Boolean})],k.prototype,"canDelete",void 0);u([$({type:Boolean})],k.prototype,"displayReviewsByDefault",void 0);u([$({type:Number})],k.prototype,"maxInitialReviews",void 0);u([$({type:Number})],k.prototype,"maxSubjectLength",void 0);u([$({type:Number})],k.prototype,"maxBodyLength",void 0);u([$({type:String})],k.prototype,"baseHost",void 0);u([$({type:String})],k.prototype,"token",void 0);u([$({type:String})],k.prototype,"endpointPath",void 0);u([$({type:String})],k.prototype,"submitterScreenname",void 0);u([$({type:String})],k.prototype,"submitterItemname",void 0);u([$({type:Object})],k.prototype,"recaptchaManager",void 0);u([$({type:Boolean})],k.prototype,"bypassRecaptcha",void 0);u([$({type:String})],k.prototype,"reviewSubmissionError",void 0);u([$({type:Boolean})],k.prototype,"reviewAddEditRequested",void 0);u([$({type:Object})],k.prototype,"fetchHandler",void 0);u([O()],k.prototype,"displayReviewForm",void 0);u([O()],k.prototype,"showAllReviews",void 0);u([O()],k.prototype,"filteredReviews",void 0);u([O()],k.prototype,"currentReview",void 0);u([O()],k.prototype,"reviewsCount",void 0);u([O()],k.prototype,"recaptchaActivated",void 0);u([ia(".reviews-list > ia-review")],k.prototype,"listedReviews",void 0);k=u([bt("ia-reviews")],k);class Fo{async fetchApiResponse(){return{success:!0}}async fetchIAApiResponse(){return{}}async fetch(){return new Response}}let J=class extends pe{constructor(){super(...arguments),this.mockOldReview=new ee({stars:5,reviewtitle:"What a cool book!",reviewbody:"I loved it.",reviewer:"Foo Bar",reviewdate:"03/20/2025",createdate:"02/07/2025",reviewer_itemname:"@foo-bar"}),this.longReview=new ee({stars:5,reviewtitle:"What a cool book! What a cool book! What a cool book! What a cool book! What a cool book! What a cool book! What a cool book! What a cool book! What a cool book! What a cool book! ",reviewbody:new Array(100).fill("I loved it.").join(" "),reviewer:"Foo Bar",reviewdate:"03/20/2025",createdate:"02/07/2025",reviewer_itemname:"@foo-bar"}),this.reviewWithLink=new ee({stars:5,reviewtitle:"What a cool book!",reviewbody:'I loved it. You can <a href="https://archive.org/details/goody">read it here.</a>',reviewer:"Foo Bar",reviewdate:"03/20/2025",createdate:"02/07/2025",reviewer_itemname:"@foo-bar"}),this.reviewWithTextLink=new ee({stars:5,reviewtitle:"What a cool book!",reviewbody:"I loved it. You can read it here: archive.org/details/goody",reviewer:"Foo Bar",reviewdate:"03/20/2025",createdate:"02/07/2025",reviewer_itemname:"@foo-bar"}),this.reviews=[new ee({stars:2,reviewtitle:"Eh, just ok",reviewbody:"It was fine.",reviewer:"Bar Baz",reviewdate:"04/20/2025",createdate:"04/07/2025",reviewer_itemname:"@bar-baz"}),new ee({stars:5,reviewtitle:"My favorite book!!!!!",reviewbody:"Wow, what a great read",reviewer:"Bar Foo",reviewdate:"04/19/2025",createdate:"04/19/2025",reviewer_itemname:"@bar-foo"})],this.manyReviews=Array.from({length:8},(e,t)=>new ee({stars:t%5+1,reviewtitle:`Extra review ${t+1}`,reviewbody:"Here are some more thoughts on this item.",reviewer:`Reviewer ${t+1}`,reviewdate:`03/${String(28-t).padStart(2,"0")}/2025`,createdate:`03/${String(28-t).padStart(2,"0")}/2025`,reviewer_itemname:`@reviewer-${t+1}`})),this.fetchHandler=new Fo,this.mockRecaptchaManager=new wa({defaultSiteKey:"demo-key"}),this.bypassRecaptcha=!0,this.unrecoverableError=!1,this.useCharCounts=!0,this.allowDeletion=!1,this.useExistingReviews=!0,this.useManyReviews=!1,this.review=this.mockOldReview,this.reviewsDisabled=!1,this.reviewsFrozen=!1}render(){return A` <h2>General settings</h2>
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
      </div>`}get existingReviews(){return this.useExistingReviews?(this.useManyReviews?this.reviews.concat(this.manyReviews):this.reviews).concat(this.review):[]}renderReviewToggle(e,t){return A`
      <button
        @click=${()=>{this.switchInOutReview(e)}}
      >
        ${this.review!==e?"Prefill":"Remove"} ${t}
      </button>
    `}switchInOutReview(e){this.useExistingReviews=!0,this.review!==e?this.review=e:this.review=this.mockOldReview}};J.styles=L`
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
  `;u([O()],J.prototype,"bypassRecaptcha",void 0);u([O()],J.prototype,"unrecoverableError",void 0);u([O()],J.prototype,"useCharCounts",void 0);u([O()],J.prototype,"allowDeletion",void 0);u([O()],J.prototype,"useExistingReviews",void 0);u([O()],J.prototype,"useManyReviews",void 0);u([O()],J.prototype,"review",void 0);u([O()],J.prototype,"reviewsDisabled",void 0);u([O()],J.prototype,"reviewsFrozen",void 0);u([Yt("ia-reviews")],J.prototype,"reviewsComponent",void 0);J=u([bt("app-root")],J);
