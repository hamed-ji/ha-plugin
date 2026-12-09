const t="battery-card",e="battery-card-editor",i="washing-machine-card",r="washing-machine-card-editor",a="boolean-status-card",o="boolean-status-card-editor",n="tv-card",s="tv-card-editor";function l(t){window.customCards=window.customCards||[],window.customCards.some(e=>e.type===t.type)||window.customCards.push(t)}function c(t,e,i){t.dispatchEvent(new CustomEvent(e,{detail:i,bubbles:!0,composed:!0}))}function h(t){return t.attributes.friendly_name??t.entity_id}function d(t,e){const i=t.formatEntityState;if(i)return i(e);const r=e.attributes.unit_of_measurement;return r?`${e.state} ${r}`:e.state}function p(t,e,i,r){var a,o=arguments.length,n=o<3?e:null===r?r=Object.getOwnPropertyDescriptor(e,i):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(t,e,i,r);else for(var s=t.length-1;s>=0;s--)(a=t[s])&&(n=(o<3?a(n):o>3?a(e,i,n):a(e,i))||n);return o>3&&n&&Object.defineProperty(e,i,n),n}"function"==typeof SuppressedError&&SuppressedError;const m=globalThis,u=m.ShadowRoot&&(void 0===m.ShadyCSS||m.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,f=Symbol(),g=new WeakMap;let v=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==f)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(u&&void 0===t){const i=void 0!==e&&1===e.length;i&&(t=g.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&g.set(e,t))}return t}toString(){return this.cssText}};const b=(t,...e)=>{const i=1===t.length?t[0]:e.reduce((e,i,r)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[r+1],t[0]);return new v(i,t,f)},y=u?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new v("string"==typeof t?t:t+"",void 0,f))(e)})(t):t,{is:w,defineProperty:x,getOwnPropertyDescriptor:_,getOwnPropertyNames:k,getOwnPropertySymbols:$,getPrototypeOf:A}=Object,M=globalThis,S=M.trustedTypes,E=S?S.emptyScript:"",C=M.reactiveElementPolyfillSupport,T=(t,e)=>t,z={toAttribute(t,e){switch(e){case Boolean:t=t?E:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},P=(t,e)=>!w(t,e),G={attribute:!0,type:String,converter:z,reflect:!1,useDefault:!1,hasChanged:P};Symbol.metadata??=Symbol("metadata"),M.litPropertyMetadata??=new WeakMap;let O=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=G){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),r=this.getPropertyDescriptor(t,i,e);void 0!==r&&x(this.prototype,t,r)}}static getPropertyDescriptor(t,e,i){const{get:r,set:a}=_(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:r,set(e){const o=r?.call(this);a?.call(this,e),this.requestUpdate(t,o,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??G}static _$Ei(){if(this.hasOwnProperty(T("elementProperties")))return;const t=A(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(T("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(T("properties"))){const t=this.properties,e=[...k(t),...$(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(y(t))}else void 0!==t&&e.push(y(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,e)=>{if(u)t.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const i of e){const e=document.createElement("style"),r=m.litNonce;void 0!==r&&e.setAttribute("nonce",r),e.textContent=i.cssText,t.appendChild(e)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),r=this.constructor._$Eu(t,i);if(void 0!==r&&!0===i.reflect){const a=(void 0!==i.converter?.toAttribute?i.converter:z).toAttribute(e,i.type);this._$Em=t,null==a?this.removeAttribute(r):this.setAttribute(r,a),this._$Em=null}}_$AK(t,e){const i=this.constructor,r=i._$Eh.get(t);if(void 0!==r&&this._$Em!==r){const t=i.getPropertyOptions(r),a="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:z;this._$Em=r;const o=a.fromAttribute(e,t.type);this[r]=o??this._$Ej?.get(r)??o,this._$Em=null}}requestUpdate(t,e,i,r=!1,a){if(void 0!==t){const o=this.constructor;if(!1===r&&(a=this[t]),i??=o.getPropertyOptions(t),!((i.hasChanged??P)(a,e)||i.useDefault&&i.reflect&&a===this._$Ej?.get(t)&&!this.hasAttribute(o._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:r,wrapped:a},o){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,o??e??this[t]),!0!==a||void 0!==o)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===r&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,r=this[e];!0!==t||this._$AL.has(e)||void 0===r||this.C(e,void 0,i,r)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};O.elementStyles=[],O.shadowRootOptions={mode:"open"},O[T("elementProperties")]=new Map,O[T("finalized")]=new Map,C?.({ReactiveElement:O}),(M.reactiveElementVersions??=[]).push("2.1.2");const H=globalThis,j=t=>t,N=H.trustedTypes,U=N?N.createPolicy("lit-html",{createHTML:t=>t}):void 0,L="$lit$",R=`lit$${Math.random().toFixed(9).slice(2)}$`,q="?"+R,D=`<${q}>`,B=document,Q=()=>B.createComment(""),W=t=>null===t||"object"!=typeof t&&"function"!=typeof t,I=Array.isArray,V="[ \t\n\f\r]",K=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,F=/-->/g,Z=/>/g,J=RegExp(`>|${V}(?:([^\\s"'>=/]+)(${V}*=${V}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),Y=/'/g,X=/"/g,tt=/^(?:script|style|textarea|title)$/i,et=t=>(e,...i)=>({_$litType$:t,strings:e,values:i}),it=et(1),rt=et(2),at=Symbol.for("lit-noChange"),ot=Symbol.for("lit-nothing"),nt=new WeakMap,st=B.createTreeWalker(B,129);function lt(t,e){if(!I(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==U?U.createHTML(e):e}const ct=(t,e)=>{const i=t.length-1,r=[];let a,o=2===e?"<svg>":3===e?"<math>":"",n=K;for(let e=0;e<i;e++){const i=t[e];let s,l,c=-1,h=0;for(;h<i.length&&(n.lastIndex=h,l=n.exec(i),null!==l);)h=n.lastIndex,n===K?"!--"===l[1]?n=F:void 0!==l[1]?n=Z:void 0!==l[2]?(tt.test(l[2])&&(a=RegExp("</"+l[2],"g")),n=J):void 0!==l[3]&&(n=J):n===J?">"===l[0]?(n=a??K,c=-1):void 0===l[1]?c=-2:(c=n.lastIndex-l[2].length,s=l[1],n=void 0===l[3]?J:'"'===l[3]?X:Y):n===X||n===Y?n=J:n===F||n===Z?n=K:(n=J,a=void 0);const d=n===J&&t[e+1].startsWith("/>")?" ":"";o+=n===K?i+D:c>=0?(r.push(s),i.slice(0,c)+L+i.slice(c)+R+d):i+R+(-2===c?e:d)}return[lt(t,o+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),r]};class ht{constructor({strings:t,_$litType$:e},i){let r;this.parts=[];let a=0,o=0;const n=t.length-1,s=this.parts,[l,c]=ct(t,e);if(this.el=ht.createElement(l,i),st.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(r=st.nextNode())&&s.length<n;){if(1===r.nodeType){if(r.hasAttributes())for(const t of r.getAttributeNames())if(t.endsWith(L)){const e=c[o++],i=r.getAttribute(t).split(R),n=/([.?@])?(.*)/.exec(e);s.push({type:1,index:a,name:n[2],strings:i,ctor:"."===n[1]?ft:"?"===n[1]?gt:"@"===n[1]?vt:ut}),r.removeAttribute(t)}else t.startsWith(R)&&(s.push({type:6,index:a}),r.removeAttribute(t));if(tt.test(r.tagName)){const t=r.textContent.split(R),e=t.length-1;if(e>0){r.textContent=N?N.emptyScript:"";for(let i=0;i<e;i++)r.append(t[i],Q()),st.nextNode(),s.push({type:2,index:++a});r.append(t[e],Q())}}}else if(8===r.nodeType)if(r.data===q)s.push({type:2,index:a});else{let t=-1;for(;-1!==(t=r.data.indexOf(R,t+1));)s.push({type:7,index:a}),t+=R.length-1}a++}}static createElement(t,e){const i=B.createElement("template");return i.innerHTML=t,i}}function dt(t,e,i=t,r){if(e===at)return e;let a=void 0!==r?i._$Co?.[r]:i._$Cl;const o=W(e)?void 0:e._$litDirective$;return a?.constructor!==o&&(a?._$AO?.(!1),void 0===o?a=void 0:(a=new o(t),a._$AT(t,i,r)),void 0!==r?(i._$Co??=[])[r]=a:i._$Cl=a),void 0!==a&&(e=dt(t,a._$AS(t,e.values),a,r)),e}class pt{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,r=(t?.creationScope??B).importNode(e,!0);st.currentNode=r;let a=st.nextNode(),o=0,n=0,s=i[0];for(;void 0!==s;){if(o===s.index){let e;2===s.type?e=new mt(a,a.nextSibling,this,t):1===s.type?e=new s.ctor(a,s.name,s.strings,this,t):6===s.type&&(e=new bt(a,this,t)),this._$AV.push(e),s=i[++n]}o!==s?.index&&(a=st.nextNode(),o++)}return st.currentNode=B,r}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class mt{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,r){this.type=2,this._$AH=ot,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=dt(this,t,e),W(t)?t===ot||null==t||""===t?(this._$AH!==ot&&this._$AR(),this._$AH=ot):t!==this._$AH&&t!==at&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>I(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==ot&&W(this._$AH)?this._$AA.nextSibling.data=t:this.T(B.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,r="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=ht.createElement(lt(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===r)this._$AH.p(e);else{const t=new pt(r,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=nt.get(t.strings);return void 0===e&&nt.set(t.strings,e=new ht(t)),e}k(t){I(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,r=0;for(const a of t)r===e.length?e.push(i=new mt(this.O(Q()),this.O(Q()),this,this.options)):i=e[r],i._$AI(a),r++;r<e.length&&(this._$AR(i&&i._$AB.nextSibling,r),e.length=r)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=j(t).nextSibling;j(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class ut{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,r,a){this.type=1,this._$AH=ot,this._$AN=void 0,this.element=t,this.name=e,this._$AM=r,this.options=a,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=ot}_$AI(t,e=this,i,r){const a=this.strings;let o=!1;if(void 0===a)t=dt(this,t,e,0),o=!W(t)||t!==this._$AH&&t!==at,o&&(this._$AH=t);else{const r=t;let n,s;for(t=a[0],n=0;n<a.length-1;n++)s=dt(this,r[i+n],e,n),s===at&&(s=this._$AH[n]),o||=!W(s)||s!==this._$AH[n],s===ot?t=ot:t!==ot&&(t+=(s??"")+a[n+1]),this._$AH[n]=s}o&&!r&&this.j(t)}j(t){t===ot?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class ft extends ut{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===ot?void 0:t}}class gt extends ut{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==ot)}}class vt extends ut{constructor(t,e,i,r,a){super(t,e,i,r,a),this.type=5}_$AI(t,e=this){if((t=dt(this,t,e,0)??ot)===at)return;const i=this._$AH,r=t===ot&&i!==ot||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,a=t!==ot&&(i===ot||r);r&&this.element.removeEventListener(this.name,this,i),a&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class bt{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){dt(this,t)}}const yt=H.litHtmlPolyfillSupport;yt?.(ht,mt),(H.litHtmlVersions??=[]).push("3.3.3");const wt=globalThis;let xt=class extends O{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const r=i?.renderBefore??e;let a=r._$litPart$;if(void 0===a){const t=i?.renderBefore??null;r._$litPart$=a=new mt(e.insertBefore(Q(),t),t,void 0,i??{})}return a._$AI(t),a})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return at}};xt._$litElement$=!0,xt.finalized=!0,wt.litElementHydrateSupport?.({LitElement:xt});const _t=wt.litElementPolyfillSupport;_t?.({LitElement:xt}),(wt.litElementVersions??=[]).push("4.2.2");const kt=t=>(e,i)=>{void 0!==i?i.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)},$t={attribute:!0,type:String,converter:z,reflect:!1,hasChanged:P},At=(t=$t,e,i)=>{const{kind:r,metadata:a}=i;let o=globalThis.litPropertyMetadata.get(a);if(void 0===o&&globalThis.litPropertyMetadata.set(a,o=new Map),"setter"===r&&((t=Object.create(t)).wrapped=!0),o.set(i.name,t),"accessor"===r){const{name:r}=i;return{set(i){const a=e.get.call(this);e.set.call(this,i),this.requestUpdate(r,a,t,!0,i)},init(e){return void 0!==e&&this.C(r,void 0,t,e),e}}}if("setter"===r){const{name:r}=i;return function(i){const a=this[r];e.call(this,i),this.requestUpdate(r,a,t,!0,i)}}throw Error("Unsupported decorator location: "+r)};function Mt(t){return(e,i)=>"object"==typeof i?At(t,e,i):((t,e,i)=>{const r=e.hasOwnProperty(i);return e.constructor.createProperty(i,t),r?Object.getOwnPropertyDescriptor(e,i):void 0})(t,e,i)}function St(t){return Mt({...t,state:!0,attribute:!1})}const Et=t=>t??ot,Ct=[b`
  :host {
    /* Base colours */
    --hap-primary: var(--primary-color, #03a9f4);
    --hap-text: var(--primary-text-color, #212121);
    --hap-text-secondary: var(--secondary-text-color, #727272);
    --hap-disabled: var(--disabled-text-color, #bdbdbd);
    --hap-surface: var(--card-background-color, #ffffff);
    --hap-track: var(--secondary-background-color, #e5e5e5);
    --hap-divider: var(--divider-color, rgba(0, 0, 0, 0.12));
    --hap-state-icon: var(--state-icon-color, var(--hap-primary));
    --hap-focus-ring: var(--hap-primary);

    /* Status colours */
    --hap-success: var(--success-color, #43a047);
    --hap-warning: var(--warning-color, #ffa600);
    --hap-error: var(--error-color, #db4437);
    --hap-info: var(--info-color, #039be5);

    /* Semantic states */
    --hap-level-low: var(--hap-error);
    --hap-level-medium: var(--hap-warning);
    --hap-level-high: var(--hap-success);
    --hap-level-none: var(--hap-disabled);
    --hap-flow-in: var(--hap-success);
    --hap-flow-out: var(--hap-error);
    --hap-flow-idle: var(--hap-text-secondary);
    --hap-on: var(--hap-success);
    --hap-off: var(--hap-text-secondary);
    --hap-unavailable: var(--hap-disabled);

    /* Illustration accents */
    --hap-decor-1: var(--blue-color, #2196f3);
    --hap-decor-2: var(--red-color, #f44336);
    --hap-decor-3: var(--amber-color, #ffc107);

    /* Device illustrations (fixed, not theme-mapped) */
    --hap-device-bezel: #2a2d31;
    --hap-device-rim: #5a5f66;
    --hap-device-screen-off: #1c2126;
    --hap-device-shadow: 0 18px 16px -12px rgba(0, 0, 0, 0.25);
    --hap-device-scrim: linear-gradient(to top, rgba(0, 0, 0, 0.7), transparent);
    --hap-device-screen-text: #ffffff;

    /* Effects */
    --hap-shadow-inset: inset 0 1px 3px rgba(0, 0, 0, 0.25);
    --hap-highlight: rgba(255, 255, 255, 0.45);
    --hap-highlight-soft: rgba(255, 255, 255, 0.18);

    /* Shape */
    --hap-radius-xs: 2px;
    --hap-radius-sm: 4px;
    --hap-radius-md: 8px;
    --hap-radius-lg: 12px;
    --hap-radius-pill: 999px;

    /* Typography */
    --hap-font-size-title: 16px;
    --hap-font-size-value: 20px;
    --hap-font-size-label: 12px;
    --hap-font-size-chip: 11px;
    --hap-font-weight-medium: 500;
    --hap-font-weight-bold: 600;

    /* Motion */
    --hap-duration: 300ms;
    --hap-duration-slow: 600ms;
    --hap-easing: ease;
    --hap-duration-blink: 1s;
    --hap-duration-vibrate: 1.5s;

    /* Opacity */
    --hap-opacity-disabled: 0.3;
  }
`,b`
  :host {
    display: block;
  }

  ha-card {
    height: 100%;
    box-sizing: border-box;
  }

  ha-card:focus-visible {
    outline: 2px solid var(--hap-focus-ring);
  }

  .warning {
    padding: 16px;
    color: var(--hap-error);
  }

  .name {
    color: var(--hap-text);
    font-weight: var(--hap-font-weight-medium);
  }

  .secondary {
    color: var(--hap-text-secondary);
  }

  /*
   * Status chip: a small pill with an optional leading dot. Set
   * --hap-chip-color on the chip (usually to a semantic token).
   */
  .chip {
    --hap-chip-color: var(--hap-text-secondary);
    flex: 0 0 auto;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: 20px;
    padding: 0 8px;
    border-radius: var(--hap-radius-pill);
    font-size: var(--hap-font-size-chip);
    font-weight: var(--hap-font-weight-bold);
    letter-spacing: 0.06em;
    text-transform: uppercase;
    line-height: 20px;
    color: var(--hap-chip-color);
    background: color-mix(in srgb, var(--hap-chip-color) 14%, transparent);
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--hap-chip-color) 35%, transparent);
  }

  .chip .dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: currentColor;
    box-shadow: 0 0 6px currentColor;
  }

  /* Shared animations. Cards must turn them off under prefers-reduced-motion. */
  @keyframes hap-pulse {
    0%,
    100% {
      opacity: 1;
    }
    50% {
      opacity: 0.35;
    }
  }

  /* Moves a 24px-wide repeating stripe pattern by one period. */
  @keyframes hap-stripes {
    from {
      background-position: 0 0;
    }
    to {
      background-position: 24px 0;
    }
  }
`],Tt=b`
  :host {
    height: 100%;
    /* Card-local aliases of the shared tokens (src/styles/tokens.ts). */
    --bc-primary: var(--hap-primary);
    --bc-track: var(--hap-track);
    --bc-low: var(--hap-level-low);
    --bc-medium: var(--hap-level-medium);
    --bc-high: var(--hap-level-high);
    --bc-charge: var(--hap-flow-in);
    --bc-discharge: var(--hap-flow-out);
    --bc-idle: var(--hap-flow-idle);
    --bc-disabled: var(--hap-unavailable);
  }

  ha-card {
    display: flex;
    flex-direction: column;
    padding: 10px;
    position: relative;
    overflow: hidden;
    isolation: isolate;
  }

  /* Ambient wash in the level colour behind the battery. */
  ha-card::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    pointer-events: none;
    background:
      radial-gradient(
        120% 90% at 30% 55%,
        color-mix(in srgb, var(--bc-glow, transparent) 14%, transparent),
        transparent 70%
      ),
      radial-gradient(
        80% 60% at 100% 0%,
        color-mix(in srgb, var(--bc-primary) 10%, transparent),
        transparent 70%
      );
    transition: background var(--hap-duration-slow) var(--hap-easing);
  }

  ha-card.interactive {
    cursor: pointer;
  }

  .content {
    position: relative;
    flex: 1 1 auto;
    min-height: 0;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 8px;
    padding: 6px;
    overflow: hidden;
  }

  /* ---------- Title row ---------- */

  .title {
    display: flex;
    align-items: center;
    gap: 8px;
    height: 24px;
    flex: 0 0 auto;
    min-width: 0;
  }

  .title .name {
    flex: 1 1 auto;
    min-width: 0;
    font-size: var(--hap-font-size-title);
    font-weight: var(--hap-font-weight-medium);
    line-height: 24px;
    letter-spacing: 0.01em;
    color: var(--hap-text);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  /* .chip and .chip .dot come from sharedStyles. */
  .chip.flow-charging {
    --hap-chip-color: var(--bc-charge);
  }
  .chip.flow-discharging {
    --hap-chip-color: var(--bc-discharge);
  }
  .chip.flow-idle {
    --hap-chip-color: var(--bc-idle);
  }

  .chip.flow-charging .dot,
  .chip.flow-discharging .dot {
    animation: hap-pulse 1.6s ease-in-out infinite;
  }

  /* ---------- Battery group ---------- */

  .group {
    display: grid;
    justify-content: center;
    align-items: center;
    row-gap: 8px;
    column-gap: 0;
    flex: 0 0 auto;
    --bc-level: var(--bc-disabled);
  }

  .group.level-low {
    --bc-level: var(--bc-low);
  }
  .group.level-medium {
    --bc-level: var(--bc-medium);
  }
  .group.level-high {
    --bc-level: var(--bc-high);
  }

  .body {
    position: relative;
    box-sizing: border-box;
    border: 2px solid var(--bc-primary);
    border-radius: var(--hap-radius-md);
    padding: 4px;
    width: 100%;
    background: linear-gradient(
      180deg,
      color-mix(in srgb, var(--bc-primary) 8%, transparent),
      color-mix(in srgb, var(--bc-primary) 2%, transparent)
    );
    box-shadow:
      0 0 0 3px color-mix(in srgb, var(--bc-primary) 12%, transparent),
      0 0 14px color-mix(in srgb, var(--bc-primary) 35%, transparent),
      inset 0 0 10px color-mix(in srgb, var(--bc-primary) 22%, transparent);
    transition:
      border-color var(--hap-duration) var(--hap-easing),
      box-shadow var(--hap-duration) var(--hap-easing);
  }

  .inner {
    position: relative;
    height: 100%;
    border-radius: var(--hap-radius-sm);
    overflow: hidden;
    background: color-mix(in srgb, var(--bc-track) 85%, transparent);
    box-shadow:
      var(--hap-shadow-inset),
      inset 0 0 0 1px color-mix(in srgb, var(--bc-primary) 10%, transparent);
  }

  .fill {
    position: relative;
    height: 100%;
    border-radius: var(--hap-radius-sm);
    overflow: hidden;
    background: linear-gradient(
      180deg,
      color-mix(in srgb, var(--bc-level) 70%, white) 0%,
      var(--bc-level) 45%,
      color-mix(in srgb, var(--bc-level) 80%, black) 100%
    );
    box-shadow:
      inset 0 0 12px color-mix(in srgb, white 25%, transparent),
      inset -1px 0 0 color-mix(in srgb, white 45%, transparent);
    transition:
      width var(--hap-duration) var(--hap-easing),
      background var(--hap-duration) var(--hap-easing);
  }

  /* Glossy highlight across the top of the fill. */
  .fill::after {
    content: '';
    position: absolute;
    left: 4px;
    right: 4px;
    top: 3px;
    height: 32%;
    border-radius: 3px;
    background: linear-gradient(180deg, var(--hap-highlight), transparent);
    pointer-events: none;
  }

  /* Light sweeping across the fill while charging. */
  .flow-charging .fill::before {
    content: '';
    position: absolute;
    top: 0;
    bottom: 0;
    width: 40%;
    left: -40%;
    background: linear-gradient(
      90deg,
      transparent,
      color-mix(in srgb, var(--hap-highlight) 78%, transparent),
      transparent
    );
    animation: bc-sweep 2.4s ease-in-out infinite;
    pointer-events: none;
  }

  .cap-cell {
    display: flex;
    align-items: center;
    padding-inline-start: 4px;
  }

  .cap {
    box-sizing: border-box;
    border: 2px solid var(--bc-primary);
    border-radius: var(--hap-radius-xs);
    background: color-mix(in srgb, var(--bc-primary) 25%, transparent);
    box-shadow: 0 0 10px color-mix(in srgb, var(--bc-primary) 40%, transparent);
    transition:
      border-color var(--hap-duration) var(--hap-easing),
      box-shadow var(--hap-duration) var(--hap-easing);
  }

  .flow-charging .cap {
    animation: bc-cap-glow 1.6s ease-in-out infinite;
  }

  .unavailable .body,
  .unavailable .cap {
    border-color: var(--bc-disabled);
    background: transparent;
    box-shadow: none;
    animation: none;
  }

  .unavailable .inner {
    background: repeating-linear-gradient(
      -45deg,
      color-mix(in srgb, var(--bc-disabled) 12%, transparent) 0 6px,
      transparent 6px 12px
    );
  }

  /* ---------- Labels ---------- */

  .label {
    box-sizing: content-box;
    padding-inline-start: 8px;
    text-align: start;
    overflow: hidden;
    overflow-wrap: anywhere;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    font-variant-numeric: tabular-nums;
  }

  .narrow .label {
    padding-inline-start: 0;
    text-align: center;
    justify-self: center;
    grid-column: 1 / -1;
  }

  .percent {
    font-size: var(--hap-font-size-value);
    font-weight: var(--hap-font-weight-medium);
    line-height: 28px;
    color: var(--hap-text);
    text-shadow: 0 0 12px color-mix(in srgb, var(--bc-level) 45%, transparent);
  }

  .power {
    font-size: var(--hap-font-size-label);
    font-weight: var(--hap-font-weight-medium);
    line-height: 16px;
  }

  .dir-charging {
    color: var(--bc-charge);
  }

  .dir-discharging {
    color: var(--bc-discharge);
  }

  .dir-idle {
    color: var(--bc-idle);
  }

  .dir-unavailable {
    color: var(--bc-disabled);
  }

  .label.power.dir-charging,
  .label.power.dir-discharging {
    text-shadow: 0 0 8px color-mix(in srgb, currentColor 50%, transparent);
  }

  /* ---------- Indicator bar ---------- */

  /* The indicator bar never mirrors: charging is always right of centre. */
  .track {
    direction: ltr;
    position: relative;
    box-sizing: border-box;
    width: 100%;
    height: 20px;
    border-radius: var(--hap-radius-pill);
    background: color-mix(in srgb, var(--bc-track) 85%, transparent);
    box-shadow:
      var(--hap-shadow-inset),
      inset 0 0 0 1px color-mix(in srgb, var(--bc-primary) 22%, transparent);
  }

  /* Zero marker at the centre. */
  .track::before {
    content: '';
    position: absolute;
    left: 50%;
    top: 4px;
    bottom: 4px;
    width: 2px;
    margin-left: -1px;
    border-radius: 1px;
    background: color-mix(in srgb, var(--bc-primary) 45%, transparent);
    z-index: 1;
  }

  .track-inner {
    position: absolute;
    inset: 2px;
  }

  .bar-fill {
    position: absolute;
    top: 0;
    bottom: 0;
    border-radius: var(--hap-radius-pill);
    --bc-bar: var(--bc-idle);
    background:
      linear-gradient(
        180deg,
        color-mix(in srgb, var(--hap-highlight) 78%, transparent),
        transparent 60%
      ),
      var(--bc-bar);
    box-shadow:
      0 0 10px color-mix(in srgb, var(--bc-bar) 60%, transparent),
      0 0 2px color-mix(in srgb, var(--bc-bar) 80%, transparent);
    transition: width var(--hap-duration) var(--hap-easing);
    overflow: hidden;
  }

  /* Moving stripes show the direction of flow. */
  .bar-fill::after {
    content: '';
    position: absolute;
    inset: 0;
    background: repeating-linear-gradient(
      -60deg,
      var(--hap-highlight-soft) 0 6px,
      transparent 6px 12px
    );
    background-size: 24px 100%;
    animation: hap-stripes 900ms linear infinite;
  }

  .bar-fill.dir-charging {
    left: 50%;
    --bc-bar: var(--bc-charge);
  }

  .bar-fill.dir-discharging {
    right: 50%;
    --bc-bar: var(--bc-discharge);
  }

  .bar-fill.dir-discharging::after {
    animation-direction: reverse;
  }

  /* ---------- Misc ---------- */

  .warnings {
    display: flex;
    flex-direction: column;
    gap: 8px;
    flex: 0 0 auto;
  }

  ha-alert {
    display: block;
  }

  .measure {
    position: absolute;
    visibility: hidden;
    pointer-events: none;
    inset-inline-start: 0;
    top: 0;
    height: 0;
    overflow: hidden;
  }

  .measure span {
    display: inline-block;
    white-space: nowrap;
  }

  @keyframes bc-sweep {
    0% {
      left: -40%;
    }
    60%,
    100% {
      left: 100%;
    }
  }

  @keyframes bc-cap-glow {
    0%,
    100% {
      box-shadow: 0 0 6px color-mix(in srgb, var(--bc-primary) 30%, transparent);
    }
    50% {
      box-shadow: 0 0 16px color-mix(in srgb, var(--bc-primary) 70%, transparent);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .fill,
    .bar-fill,
    .body,
    .cap,
    ha-card::before {
      transition: none;
    }
    .flow-charging .fill::before,
    .bar-fill::after,
    .chip .dot,
    .flow-charging .cap {
      animation: none;
    }
    .flow-charging .fill::before {
      display: none;
    }
  }
`;var zt,Pt;!function(t){t.language="language",t.system="system",t.comma_decimal="comma_decimal",t.decimal_comma="decimal_comma",t.space_comma="space_comma",t.none="none"}(zt||(zt={})),function(t){t.language="language",t.system="system",t.am_pm="12",t.twenty_four="24"}(Pt||(Pt={}));var Gt=function(t){switch(t.number_format){case zt.comma_decimal:return["en-US","en"];case zt.decimal_comma:return["de","es","it"];case zt.space_comma:return["fr","sv","cs"];case zt.system:return;default:return t.language}};const Ot={show_name:!0,show_percentage:!0,low_threshold:20,high_threshold:50,tap_action:{action:"more-info"}},Ht=t=>null!=t&&""!==t;function jt(t,e,i,r){if("number"!=typeof t||!Number.isInteger(t)||t<i||t>r)throw new Error(`${e} must be an integer between ${i} and ${r}`);return t}function Nt(t){return!t||"none"!==t.action}function Ut(t){if("string"!=typeof t)return null;const e=t.trim();if(""===e)return null;const i=Number(e);return Number.isFinite(i)?i:null}function Lt(t,e,i){return t<e?"low":t>=i?"high":"medium"}function Rt(t){if(null==t)return 1;const e=String(t).trim().toLowerCase();return""===e||"w"===e?1:"kw"===e?1e3:null}function qt(t,e){const i=[t,e].filter(t=>void 0!==t),r=t=>{if(!t)return null;const e=Ut(t.state);if(null===e)return null;const i=Rt(t.unit)??1;return Math.max(0,e)*i},a=r(t),o=r(e);if(i.length>0&&null===a&&null===o)return{status:"unavailable"};const n=function(t){const e=Math.sign(t)*Math.round(Math.abs(t));return 0===e?0:e}((a??0)-(o??0));return{status:"ok",direction:n>0?"charging":n<0?"discharging":"idle",watts:n}}function Dt(t,e){const i={...e,useGrouping:t.useGrouping};try{return new Intl.NumberFormat(t.locale,i)}catch{return new Intl.NumberFormat("en",i)}}function Bt(t,e){return Dt(e,{style:"percent",maximumFractionDigits:0}).format(t/100)}function Qt(t,e){const i=Math.round(Math.abs(t));if(i<1e3)return`${Dt(e,{maximumFractionDigits:0}).format(i)} W`;const r=Math.floor((i+50)/100);return`${Dt(e,{minimumFractionDigits:1,maximumFractionDigits:1}).format(r/10)} kW`}const Wt={aspect:3,maxBodyHeight:120,minBodyHeight:16,capGap:4,capMinWidth:6,capWidthRatio:.06,capHeightRatio:.4,labelGap:8,labelMaxRatio:.4,rowGap:8,titleHeight:24,percentLineHeight:28,powerLineHeight:16,trackHeight:20,narrowBreakpoint:200},It=t=>Math.max(Wt.capMinWidth,Wt.capWidthRatio*t);function Vt(t){const e=Math.max(0,t.width),i=e<Wt.narrowBreakpoint,r=i?e:Math.floor(e*Wt.labelMaxRatio),a=!i&&t.labelWidth>0,o=a?Math.min(Math.ceil(t.labelWidth),r):0;let n=function(t){const{aspect:e,capGap:i,capMinWidth:r,capWidthRatio:a}=Wt,o=(t-i-r)/e;return o*a<=r?o:(t-i)/(e+a)}(e-(a?Wt.labelGap+o:0)),s=t.showTitle,l=i&&t.showBar;if(Number.isFinite(t.height)){const{rowGap:e}=Wt,r=()=>{let r=0;return s&&(r+=Wt.titleHeight+e),i&&t.showPercentLabel&&(r+=e+Wt.percentLineHeight),t.showBar&&(r+=e+Wt.trackHeight),l&&(r+=e+Wt.powerLineHeight),t.warningsHeight>0&&(r+=e+t.warningsHeight),r},a=()=>Math.min(n,t.height-r());let o=a();o<Wt.minBodyHeight&&s&&(s=!1,o=a()),o<Wt.minBodyHeight&&l&&(l=!1,o=a()),n=o}else n=Math.min(n,Wt.maxBodyHeight);return n=Math.floor(Math.max(Wt.minBodyHeight,n)),{narrow:i,bodyWidth:n*Wt.aspect,bodyHeight:n,capWidth:Math.round(It(n)),capHeight:Math.round(n*Wt.capHeightRatio),labelWidth:o,labelMaxWidth:r,showTitle:s,showPowerBelow:l}}function Kt(t,e){if(t===e)return!0;if("object"!=typeof t||"object"!=typeof e||null===t||null===e)return!1;const i=Object.keys(t),r=Object.keys(e);return i.length===r.length&&i.every(i=>Kt(t[i],e[i]))}const Ft={entity:{filter:{domain:"sensor",device_class:"power"}}},Zt={entity:"Battery level entity",name:"Name (optional)",charging_entity:"Charging power entity (optional)",discharging_entity:"Discharging power entity (optional)",max_power:"Max power (W)",show_name:"Show name",show_percentage:"Show percentage",low_threshold:"Low threshold (%)",high_threshold:"High threshold (%)",tap_action:"Tap action"};let Jt=class extends xt{constructor(){super(...arguments),this._computeLabel=t=>Zt[t.name]??t.name}setConfig(t){this._config=t}render(){if(!this.hass||!this._config)return ot;const t=!(!this._config.charging_entity&&!this._config.discharging_entity);return it`
      <ha-form
        .hass=${this.hass}
        .data=${{...Ot,...this._config}}
        .schema=${(t=>[{name:"entity",required:!0,selector:{entity:{filter:{domain:"sensor",device_class:"battery"}}}},{name:"name",selector:{text:{}}},{name:"charging_entity",selector:Ft},{name:"discharging_entity",selector:Ft},{name:"max_power",required:t,selector:{number:{min:0,step:"any",mode:"box",unit_of_measurement:"W"}}},{type:"grid",name:"",schema:[{name:"show_name",selector:{boolean:{}}},{name:"show_percentage",selector:{boolean:{}}}]},{type:"grid",name:"",schema:[{name:"low_threshold",selector:{number:{min:0,max:50,step:1,mode:"box"}}},{name:"high_threshold",selector:{number:{min:50,max:100,step:1,mode:"box"}}}]},{name:"tap_action",selector:{ui_action:{default_action:"more-info"}}}])(t)}
        .computeLabel=${this._computeLabel}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}_valueChanged(t){t.stopPropagation();const e=function(t,e,i=Ot){const r={};for(const[a,o]of Object.entries(e))null!=o&&""!==o&&(!(a in t)&&a in i&&Kt(o,i[a])||(r[a]=o));return r}(this._config??{},t.detail.value);this._config=e,c(this,"config-changed",{config:e})}};p([Mt({attribute:!1})],Jt.prototype,"hass",void 0),p([St()],Jt.prototype,"_config",void 0),Jt=p([kt(e)],Jt);const Yt={charging:"Charging",discharging:"Discharging",idle:"Idle"};let Xt=class extends xt{constructor(){super(...arguments),this._width=0,this._height=1/0,this._labelWidth=0,this._warningsHeight=0}static getConfigElement(){return document.createElement(e)}static getStubConfig(t){const e=Object.keys(t.states).filter(t=>t.startsWith("sensor."));return{entity:e.find(e=>"battery"===t.states[e].attributes.device_class)??e[0]??""}}setConfig(t){this._config=function(t){if(!t||"object"!=typeof t)throw new Error("Invalid configuration");if("string"!=typeof t.entity||""===t.entity.trim())throw new Error("You need to define an entity");const e=Ht(t.low_threshold)?jt(t.low_threshold,"low_threshold",0,50):Ot.low_threshold,i=Ht(t.high_threshold)?jt(t.high_threshold,"high_threshold",50,100):Ot.high_threshold;if(e>=i)throw new Error("low_threshold must be less than high_threshold");const r=Ht(t.charging_entity)?String(t.charging_entity):void 0,a=Ht(t.discharging_entity)?String(t.discharging_entity):void 0;let o;if(r||a){if(!Ht(t.max_power))throw new Error("max_power is required when a power entity is set");if("number"!=typeof t.max_power||!Number.isFinite(t.max_power)||t.max_power<=0)throw new Error("max_power must be a positive number");o=t.max_power}const n=Ht(t.name)?String(t.name):void 0,s=t.tap_action&&"object"==typeof t.tap_action?t.tap_action:Ot.tap_action,l={...t};for(const t of["charging_entity","discharging_entity","max_power","name"])delete l[t];return{...l,type:t.type??"",entity:t.entity,...r?{charging_entity:r}:{},...a?{discharging_entity:a}:{},...void 0!==o?{max_power:o}:{},...void 0!==n?{name:n}:{},show_name:!1!==t.show_name,show_percentage:!1!==t.show_percentage,low_threshold:e,high_threshold:i,tap_action:s}}(t)}get _hasPowerEntity(){return!(!this._config?.charging_entity&&!this._config?.discharging_entity)}getCardSize(){return this._hasPowerEntity?3:2}getGridOptions(){return{columns:6,rows:2,min_columns:3,min_rows:this._hasPowerEntity?2:1}}connectedCallback(){super.connectedCallback(),this._resizeObserver??=new ResizeObserver(()=>this._measureSize()),this._resizeObserver.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this._resizeObserver?.disconnect()}firstUpdated(){document.fonts?.ready.then(()=>{this._measureKey=void 0,this.requestUpdate()})}shouldUpdate(t){if(!this._config)return!1;if([...t.keys()].some(t=>"hass"!==t))return!0;const e=t.get("hass");if(!e||!this.hass)return!0;return[this._config.entity,this._config.charging_entity,this._config.discharging_entity].filter(t=>!!t).some(t=>e.states[t]!==this.hass.states[t])||e.themes!==this.hass.themes||e.locale!==this.hass.locale||e.localize!==this.hass.localize}updated(){this._measureSize(),this._measureLabels()}_measureSize(){const t=this.renderRoot.querySelector(".content");if(!t)return;const e=Math.max(0,t.clientWidth-12),i="grid"===this.layout?Math.max(0,t.clientHeight-12):1/0,r=this.renderRoot.querySelector(".warnings"),a=r?r.offsetHeight:0;e!==this._width&&(this._width=e),i!==this._height&&(this._height=i),a!==this._warningsHeight&&(this._warningsHeight=a)}_measureLabels(){const t=this.renderRoot.querySelector(".measure");if(!t)return;const e=`${t.dataset.key??""}|${JSON.stringify(this.hass?.themes??{})}`;if(e===this._measureKey)return;this._measureKey=e;let i=0;t.querySelectorAll("span").forEach(t=>{i=Math.max(i,Math.ceil(t.getBoundingClientRect().width))}),i!==this._labelWidth&&(this._labelWidth=i)}_computeView(t,e){const i=this.hass,r=(a=i.locale)?"none"===a.number_format?{locale:"en",useGrouping:!1}:{locale:Gt(a)??void 0,useGrouping:!0}:{locale:"en",useGrouping:!0};var a;const o=t.name??h(e)??t.entity,n=function(t){if("unavailable"===t)return{status:"unavailable"};const e=Ut(t);if(null===e)return{status:"unknown"};const i=Math.min(100,Math.max(0,e));return{status:"ok",level:Math.round(i)}}(e.state),s="ok"===n.status?Bt(n.level,r):i.localize?.(`state.default.${n.status}`)||("unavailable"===n.status?"Unavailable":"Unknown"),l=function(t){const e=[];for(const i of t)i.exists?null===Rt(i.unit)&&e.push(`Unsupported unit '${String(i.unit)}' for ${i.entityId} (use W or kW)`):e.push(`Entity not available: ${i.entityId}`);return e}([t.charging_entity,t.discharging_entity].filter(t=>!!t).map(t=>({entityId:t,exists:!!i.states[t],unit:i.states[t]?.attributes.unit_of_measurement}))),c=this._hasPowerEntity&&0===l.length,d=t=>t?{state:i.states[t]?.state,unit:i.states[t]?.attributes.unit_of_measurement}:void 0,p=qt(d(t.charging_entity),d(t.discharging_entity)),m=t.show_percentage||"ok"!==n.status,u=[];t.show_percentage&&u.push(Bt(100,r)),"ok"!==n.status&&u.push(s);const f=c&&t.max_power?[Qt(10*t.max_power,r),"—"]:[];return{name:o,reading:n,levelText:s,showPercentLabel:m,showBar:c,power:p,warnings:l,interactive:Nt(t.tap_action),nl:r,measurePercent:u,measurePower:f}}render(){if(!this._config||!this.hass)return ot;const t=this._config,e=this.hass.states[t.entity];if(!e)return it`
        <ha-card>
          <ha-alert alert-type="warning">Entity not available: ${t.entity}</ha-alert>
        </ha-card>
      `;const i=this._computeView(t,e),r=i.showPercentLabel||i.showBar,a=Vt({width:this._width,height:this._height,labelWidth:r?this._labelWidth:0,showTitle:t.show_name,showPercentLabel:i.showPercentLabel,showBar:i.showBar,warningsHeight:i.warnings.length?this._warningsHeight:0}),o=function(t,e){if("ok"!==t.status)return"Power unavailable";if("idle"===t.direction)return"Idle";const i=Qt(t.watts,e);return"charging"===t.direction?`Charging ${i}`:`Discharging ${i}`}(i.power,i.nl),n="ok"===i.reading.status?Lt(i.reading.level,t.low_threshold,t.high_threshold):void 0,s=n?`--bc-glow: var(--bc-${n});`:"",l=[i.name,i.levelText,...i.showBar?[o]:[]].join(", ");return it`
      <ha-card
        class=${i.interactive?"interactive":""}
        role=${Et(i.interactive?"button":void 0)}
        tabindex=${Et(i.interactive?"0":void 0)}
        aria-label=${l}
        style=${s}
        @click=${this._handleTap}
        @keydown=${this._handleKeyDown}
      >
        <div class="content">
          ${a.showTitle?this._renderTitle(i):ot}
          ${this._renderGroup(i,a,o)}
          ${i.warnings.length?it`<div class="warnings">
                  ${i.warnings.map(t=>it`<ha-alert alert-type="warning">${t}</ha-alert>`)}
                </div>`:ot}
          <div
            class="measure"
            aria-hidden="true"
            data-key=${JSON.stringify([i.measurePercent,i.measurePower,i.nl])}
          >
            ${i.measurePercent.map(t=>it`<span class="percent">${t}</span>`)}
            ${i.measurePower.map(t=>it`<span class="power">${t}</span>`)}
          </div>
        </div>
      </ha-card>
    `}_renderTitle(t){const{power:e}=t,i=t.showBar&&"ok"===e.status?it`<span class="chip flow-${e.direction}" aria-hidden="true">
            <span class="dot"></span>${Yt[e.direction]}
          </span>`:ot;return it`<div class="title"><span class="name">${t.name}</span>${i}</div>`}_renderGroup(t,e,i){const r=this._config,{reading:a,power:o}=t,n=!e.narrow&&e.labelWidth>0,s=`minmax(0, ${e.bodyWidth}px) auto${n?" auto":""}`,l=n?`min-width: ${e.labelWidth}px; max-width: ${e.labelMaxWidth}px;`:`max-width: ${e.labelMaxWidth}px;`;let c=1;const h=c++,d=e.narrow&&t.showPercentLabel?c++:h,p=t.showBar?c++:0,m=t.showBar&&e.narrow?c++:p,u=e.narrow?"1 / -1":"3",f="ok"===a.status?Lt(a.level,r.low_threshold,r.high_threshold):void 0,g="ok"===o.status?o.direction:"unavailable",v=function(t,e){return"ok"===t.status&&e>0?Math.min(Math.abs(t.watts)/e,1):0}(o,r.max_power??0),b=function(t,e){if("ok"===t.status)return Math.min(e,Math.max(-e,t.watts))}(o,r.max_power??0),y=!e.narrow||e.showPowerBelow;return it`
      <div
        class="group ${e.narrow?"narrow":""} ${"ok"!==a.status?"unavailable":""} ${f?`level-${f}`:""} flow-${g}"
        style="grid-template-columns: ${s};"
      >
        <div
          class="body"
          style="grid-row: ${h}; grid-column: 1; height: ${e.bodyHeight}px;"
          role="meter"
          aria-label="${t.name} ${t.levelText}"
          aria-valuemin="0"
          aria-valuemax="100"
          aria-valuenow=${Et("ok"===a.status?a.level:void 0)}
          aria-valuetext=${Et("ok"===a.status?void 0:t.levelText)}
        >
          <div class="inner">
            ${f?it`<div
                    class="fill band-${f}"
                    style="width: ${"ok"===a.status?a.level:0}%;"
                  ></div>`:ot}
          </div>
        </div>
        <div class="cap-cell" style="grid-row: ${h}; grid-column: 2;">
          <div
            class="cap"
            style="width: ${e.capWidth}px; height: ${e.capHeight}px;"
          ></div>
        </div>
        ${t.showPercentLabel&&(e.narrow||n)?it`<div
                class="label percent"
                style="grid-row: ${d}; grid-column: ${u}; ${l}"
              >
                ${t.levelText}
              </div>`:ot}
        ${t.showBar?it`
                <div
                  class="track"
                  style="grid-row: ${p}; grid-column: 1;"
                  role="meter"
                  aria-label=${i}
                  aria-valuemin=${-(r.max_power??0)}
                  aria-valuemax=${r.max_power??0}
                  aria-valuenow=${Et(b)}
                  aria-valuetext=${i}
                >
                  <div class="track-inner">
                    ${"charging"===g||"discharging"===g?it`<div
                            class="bar-fill dir-${g}"
                            style="width: ${50*v}%;"
                          ></div>`:ot}
                  </div>
                </div>
                ${y&&(e.narrow||n)?it`<div
                        class="label power dir-${g}"
                        style="grid-row: ${m}; grid-column: ${u}; ${l}"
                      >
                        ${function(t,e){return"ok"!==t.status?"—":Qt(t.watts,e)}(o,t.nl)}
                      </div>`:ot}
              `:ot}
      </div>
    `}_handleTap(){this._config&&this.hass?.states[this._config.entity]&&Nt(this._config.tap_action)&&c(this,"hass-action",{config:this._config,action:"tap"})}_handleKeyDown(t){"Enter"!==t.key&&" "!==t.key||(t.preventDefault(),this._handleTap())}};Xt.styles=[Ct,Tt],p([Mt({attribute:!1})],Xt.prototype,"hass",void 0),p([Mt({attribute:!1})],Xt.prototype,"layout",void 0),p([St()],Xt.prototype,"_config",void 0),p([St()],Xt.prototype,"_width",void 0),p([St()],Xt.prototype,"_height",void 0),p([St()],Xt.prototype,"_labelWidth",void 0),p([St()],Xt.prototype,"_warningsHeight",void 0),Xt=p([kt(t)],Xt);const te=2,ee=t=>(...e)=>({_$litDirective$:t,values:e});let ie=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,i){this._$Ct=t,this._$AM=e,this._$Ci=i}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}};class re extends ie{constructor(t){if(super(t),this.it=ot,t.type!==te)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(t){if(t===ot||null==t)return this._t=void 0,this.it=t;if(t===at)return t;if("string"!=typeof t)throw Error(this.constructor.directiveName+"() called with a non-string value");if(t===this.it)return this._t;this.it=t;const e=[t];return e.raw=e,this._t={_$litType$:this.constructor.resultType,strings:e,values:[]}}}re.directiveName="unsafeHTML",re.resultType=1;class ae extends re{}ae.directiveName="unsafeSVG",ae.resultType=2;const oe=ee(ae),ne=b`
  :host {
    height: 100%;
    /* Card-local aliases of the shared tokens (src/styles/tokens.ts). */
    --bsc-badge: var(--hap-warning);
    --bsc-opacity-disabled: var(--hap-opacity-disabled);
  }

  ha-card {
    position: relative;
    overflow: hidden;
  }

  ha-card.interactive {
    cursor: pointer;
  }

  .content {
    box-sizing: border-box;
    height: 100%;
    /* 8px padding: required by the layout rules (REQUIREMENTS §4.4). */
    padding: 8px;
    container-type: size;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  /* Masonry view sizes cards by content: use the getCardSize() height (2 × 50px). */
  ha-card.masonry .content {
    height: 100px;
  }

  .icon {
    flex: none;
    width: min(100cqw, 100cqh);
    height: min(100cqw, 100cqh);
  }

  .icon svg {
    display: block;
    width: 100%;
    height: 100%;
  }

  .icon.disabled,
  .icon.unavailable {
    opacity: var(--bsc-opacity-disabled);
    filter: grayscale(1);
  }

  /* No fade on first render: transitions are enabled once the card is ready. */
  ha-card.ready .icon {
    transition:
      opacity var(--hap-duration) var(--hap-easing),
      filter var(--hap-duration) var(--hap-easing);
  }

  .icon.active.blink {
    animation: bsc-blink var(--hap-duration-blink) ease-in-out infinite;
  }

  .icon.active.vibrate {
    animation: bsc-vibrate var(--hap-duration-vibrate) linear infinite;
  }

  /* Unavailable badge: 25% of the icon side, 16–24px; never greyscaled or faded. */
  .badge {
    --bsc-badge-size: clamp(16px, calc(min(100cqw, 100cqh) * 0.25), 24px);
    position: absolute;
    top: 8px;
    inset-inline-end: 8px;
    display: flex;
    width: var(--bsc-badge-size);
    height: var(--bsc-badge-size);
    --mdc-icon-size: var(--bsc-badge-size);
    color: var(--bsc-badge);
  }

  /* 100% → disabled opacity → 100%, 500ms each way. */
  @keyframes bsc-blink {
    0%,
    100% {
      opacity: 1;
    }
    50% {
      opacity: var(--bsc-opacity-disabled);
    }
  }

  /* 4 shakes of 0.25s (1s), then 0.5s still: one 1.5s loop. */
  @keyframes bsc-vibrate {
    0%,
    16.667%,
    33.333%,
    50%,
    66.667%,
    100% {
      transform: translateX(0);
    }
    4.167%,
    20.833%,
    37.5%,
    54.167% {
      transform: translateX(2px);
    }
    12.5%,
    29.167%,
    45.833%,
    62.5% {
      transform: translateX(-2px);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .icon.active.blink,
    .icon.active.vibrate {
      animation: none;
    }

    ha-card.ready .icon {
      transition: none;
    }
  }
`,se={person:{label:"Person detected",svg:'<svg aria-hidden="true" class="dc-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">\n  <style>\n    .dc-icon {\n      --t: var(--hap-track, #e5e5e5); --s: var(--hap-surface, #ffffff); --x: var(--hap-text, #212121);\n      --p: var(--hap-primary, #03a9f4); --d1: var(--hap-decor-1, #2196f3); --d2: var(--hap-decor-2, #f44336); --d3: var(--hap-decor-3, #ffc107);\n      --body-top: color-mix(in srgb, var(--t) 35%, var(--s)); --body-bottom: color-mix(in srgb, var(--t) 92%, black);\n      --edge: color-mix(in srgb, var(--x) 16%, transparent);\n      --ml: color-mix(in srgb, var(--t) 45%, white); --mm: color-mix(in srgb, var(--t) 88%, black); --md: color-mix(in srgb, var(--t) 60%, black);\n      --gc: color-mix(in srgb, var(--t) 70%, black); --ge: color-mix(in srgb, var(--t) 30%, black); --disp: color-mix(in srgb, var(--t) 12%, black);\n    }\n    .dc-icon .floor { fill: color-mix(in srgb, var(--x) 14%, transparent); }\n    .dc-icon .outline { fill: none; stroke: var(--edge); stroke-width: 0.75; }\n    .dc-icon .sheen { fill: none; stroke: white; stroke-opacity: 0.7; stroke-width: 0.75; stroke-linecap: round; }\n    .dc-icon .gloss { fill: white; opacity: 0.6; }\n    .dc-icon .dark { fill: var(--disp); }\n    .dc-icon .bracket { fill: none; stroke: var(--p); stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }\n  </style>\n  <defs>\n    <linearGradient id="per-chrome" x1="0" y1="0" x2="1" y2="1">\n      <stop offset="0" style="stop-color: var(--ml)"/><stop offset="0.45" style="stop-color: var(--mm)"/>\n      <stop offset="0.6" style="stop-color: var(--md)"/><stop offset="1" style="stop-color: var(--ml)"/>\n    </linearGradient>\n    <linearGradient id="per-chrome-rev" x1="1" y1="1" x2="0" y2="0">\n      <stop offset="0" style="stop-color: var(--ml)"/><stop offset="0.5" style="stop-color: var(--mm)"/><stop offset="1" style="stop-color: var(--md)"/>\n    </linearGradient>\n    <radialGradient id="per-glass" cx="0.4" cy="0.35" r="0.7">\n      <stop offset="0" style="stop-color: var(--gc)"/><stop offset="1" style="stop-color: var(--ge)"/>\n    </radialGradient>\n    <linearGradient id="per-side" x1="0" y1="0" x2="1" y2="0">\n      <stop offset="0" stop-color="white" stop-opacity="0.6"/><stop offset="0.15" stop-color="white" stop-opacity="0"/>\n      <stop offset="0.8" stop-color="black" stop-opacity="0"/><stop offset="1" stop-color="black" stop-opacity="0.12"/>\n    </linearGradient>\n    <radialGradient id="per-skin" cx="0.4" cy="0.4" r="0.7">\n      <stop offset="0" style="stop-color: color-mix(in srgb, var(--d3) 15%, white)"/>\n      <stop offset="1" style="stop-color: color-mix(in srgb, color-mix(in srgb, var(--d3) 30%, var(--d2)) 35%, white)"/>\n    </radialGradient>\n    <linearGradient id="per-hoodie" x1="0" y1="0" x2="0" y2="1">\n      <stop offset="0" style="stop-color: color-mix(in srgb, var(--d2) 75%, white)"/>\n      <stop offset="0.4" style="stop-color: var(--d2)"/>\n      <stop offset="1" style="stop-color: color-mix(in srgb, var(--d2) 72%, black)"/>\n    </linearGradient>\n  </defs>\n\n  \x3c!-- body --\x3e\n  <rect x="28" y="29" width="8" height="10" rx="2" style="fill: color-mix(in srgb, color-mix(in srgb, var(--d3) 30%, var(--d2)) 45%, white)"/>\n  <path d="M13 58 V51 Q13 39.5 25.5 37.5 Q32 42 38.5 37.5 Q51 39.5 51 51 V58 Z" fill="url(#per-hoodie)"/>\n  <path d="M13 58 V51 Q13 39.5 25.5 37.5 Q32 42 38.5 37.5 Q51 39.5 51 51 V58 Z" fill="url(#per-side)"/>\n  <path d="M13.4 58 V51 Q13.4 39.9 25.5 37.9 M50.6 58 V51 Q50.6 39.9 38.5 37.9" class="outline"/>\n  <path d="M23.5 37.8 Q32 47.5 40.5 37.8" fill="none" stroke-width="2.6" stroke-linecap="round" style="stroke: color-mix(in srgb, var(--d2) 65%, black)"/>\n  <path d="M19 50 q1.8 4 1 8 M45 50 q-1.8 4 -1 8" fill="none" stroke-width="0.8" stroke-linecap="round" style="stroke: color-mix(in srgb, var(--d2) 60%, black)"/>\n  <path d="M16.5 45 q3 -5 8 -6" class="sheen" stroke-width="1"/>\n  <g style="stroke: var(--ml)" stroke-width="1.2" stroke-linecap="round">\n    <path d="M29.5 43.5 V49.5 M34.5 43.5 V49.5"/>\n  </g>\n  <circle cx="29.5" cy="50" r="0.9" fill="url(#per-chrome)"/>\n  <circle cx="34.5" cy="50" r="0.9" fill="url(#per-chrome)"/>\n\n  \x3c!-- head --\x3e\n  <circle cx="21.6" cy="23" r="2.2" fill="url(#per-skin)"/>\n  <circle cx="42.4" cy="23" r="2.2" fill="url(#per-skin)"/>\n  <circle cx="32" cy="22" r="10.5" fill="url(#per-skin)"/>\n  <path d="M21.5 22 Q20.5 10.5 32 10.5 Q43.5 10.5 42.5 22 Q41 17 36.5 15.5 Q31 19 24 17.5 Q22 19 21.5 22 Z" style="fill: color-mix(in srgb, color-mix(in srgb, var(--d3) 50%, var(--d2)) 30%, black)"/>\n  <path d="M25 12.8 Q29 11 33 11.4" class="sheen" stroke-opacity="0.35"/>\n  <circle class="outline" cx="32" cy="22" r="10.1"/>\n  <ellipse class="gloss" cx="26" cy="25" rx="1.8" ry="1.1" opacity="0.35"/>\n</svg>'},pet:{label:"Pet detected",svg:'<svg aria-hidden="true" class="dc-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">\n  <style>\n    .dc-icon {\n      --t: var(--hap-track, #e5e5e5); --s: var(--hap-surface, #ffffff); --x: var(--hap-text, #212121);\n      --p: var(--hap-primary, #03a9f4); --d1: var(--hap-decor-1, #2196f3); --d2: var(--hap-decor-2, #f44336); --d3: var(--hap-decor-3, #ffc107);\n      --body-top: color-mix(in srgb, var(--t) 35%, var(--s)); --body-bottom: color-mix(in srgb, var(--t) 92%, black);\n      --edge: color-mix(in srgb, var(--x) 16%, transparent);\n      --ml: color-mix(in srgb, var(--t) 45%, white); --mm: color-mix(in srgb, var(--t) 88%, black); --md: color-mix(in srgb, var(--t) 60%, black);\n      --gc: color-mix(in srgb, var(--t) 70%, black); --ge: color-mix(in srgb, var(--t) 30%, black); --disp: color-mix(in srgb, var(--t) 12%, black);\n    }\n    .dc-icon .floor { fill: color-mix(in srgb, var(--x) 14%, transparent); }\n    .dc-icon .outline { fill: none; stroke: var(--edge); stroke-width: 0.75; }\n    .dc-icon .sheen { fill: none; stroke: white; stroke-opacity: 0.7; stroke-width: 0.75; stroke-linecap: round; }\n    .dc-icon .gloss { fill: white; opacity: 0.6; }\n    .dc-icon .dark { fill: var(--disp); }\n    .dc-icon .bracket { fill: none; stroke: var(--p); stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }\n  </style>\n  <defs>\n    <linearGradient id="pet-chrome" x1="0" y1="0" x2="1" y2="1">\n      <stop offset="0" style="stop-color: var(--ml)"/><stop offset="0.45" style="stop-color: var(--mm)"/>\n      <stop offset="0.6" style="stop-color: var(--md)"/><stop offset="1" style="stop-color: var(--ml)"/>\n    </linearGradient>\n    <linearGradient id="pet-chrome-rev" x1="1" y1="1" x2="0" y2="0">\n      <stop offset="0" style="stop-color: var(--ml)"/><stop offset="0.5" style="stop-color: var(--mm)"/><stop offset="1" style="stop-color: var(--md)"/>\n    </linearGradient>\n    <radialGradient id="pet-glass" cx="0.4" cy="0.35" r="0.7">\n      <stop offset="0" style="stop-color: var(--gc)"/><stop offset="1" style="stop-color: var(--ge)"/>\n    </radialGradient>\n    <linearGradient id="pet-side" x1="0" y1="0" x2="1" y2="0">\n      <stop offset="0" stop-color="white" stop-opacity="0.6"/><stop offset="0.15" stop-color="white" stop-opacity="0"/>\n      <stop offset="0.8" stop-color="black" stop-opacity="0"/><stop offset="1" stop-color="black" stop-opacity="0.12"/>\n    </linearGradient>\n    <radialGradient id="pet-fur" cx="0.45" cy="0.3" r="0.8">\n      <stop offset="0" style="stop-color: color-mix(in srgb, color-mix(in srgb, var(--d3) 80%, var(--d2)) 70%, white)"/>\n      <stop offset="0.55" style="stop-color: color-mix(in srgb, var(--d3) 80%, var(--d2))"/>\n      <stop offset="1" style="stop-color: color-mix(in srgb, color-mix(in srgb, var(--d3) 80%, var(--d2)) 80%, black)"/>\n    </radialGradient>\n    <linearGradient id="pet-ear" x1="0" y1="0" x2="0" y2="1">\n      <stop offset="0" style="stop-color: color-mix(in srgb, color-mix(in srgb, var(--d3) 55%, var(--d2)) 75%, black)"/>\n      <stop offset="1" style="stop-color: color-mix(in srgb, color-mix(in srgb, var(--d3) 55%, var(--d2)) 50%, black)"/>\n    </linearGradient>\n  </defs>\n\n  \x3c!-- head --\x3e\n  <path d="M32 12 Q47.5 12 47.5 30 Q47.5 45 32 49 Q16.5 45 16.5 30 Q16.5 12 32 12 Z" fill="url(#pet-fur)"/>\n  <path class="outline" d="M32 12.4 Q47.1 12.4 47.1 30 Q47.1 44.7 32 48.6 Q16.9 44.7 16.9 30 Q16.9 12.4 32 12.4 Z"/>\n  <path d="M32 17 Q29.3 25 28 31 H36 Q34.7 25 32 17 Z" style="fill: color-mix(in srgb, var(--d3) 15%, white)"/>\n  <ellipse cx="32" cy="38" rx="10.5" ry="8.5" style="fill: color-mix(in srgb, var(--d3) 15%, white)"/>\n  <path d="M26 13.6 Q29 12.6 32 12.6" class="sheen"/>\n\n  \x3c!-- floppy ears --\x3e\n  <path d="M21.5 14 Q10 13.5 8.5 29.5 Q8 37 13.5 36 Q17.5 30 20.5 21.5 Z" fill="url(#pet-ear)"/>\n  <path d="M42.5 14 Q54 13.5 55.5 29.5 Q56 37 50.5 36 Q46.5 30 43.5 21.5 Z" fill="url(#pet-ear)"/>\n  <path d="M17.5 16.5 Q12.5 19.5 11.5 27" class="sheen" stroke-opacity="0.35"/>\n  <path d="M46.5 16.5 Q51.5 19.5 52.5 27" class="sheen" stroke-opacity="0.35"/>\n\n  \x3c!-- eyes and brows --\x3e\n  <path d="M22.5 22.5 q2.5 -1.6 5 0 M36.5 22.5 q2.5 -1.6 5 0" fill="none" stroke-width="1.1" stroke-linecap="round" style="stroke: color-mix(in srgb, color-mix(in srgb, var(--d3) 55%, var(--d2)) 55%, black)"/>\n  <circle class="dark" cx="25" cy="27" r="2.7"/>\n  <circle class="dark" cx="39" cy="27" r="2.7"/>\n  <circle cx="25.9" cy="26.1" r="0.9" fill="white"/>\n  <circle cx="39.9" cy="26.1" r="0.9" fill="white"/>\n\n  \x3c!-- nose, mouth, tongue --\x3e\n  <path d="M30 42.6 Q30 47.2 32 47.2 Q34 47.2 34 42.6 Q32 43.6 30 42.6 Z" style="fill: color-mix(in srgb, var(--d2) 70%, white)"/>\n  <path d="M32 43.4 V45.6" stroke-width="0.6" stroke-linecap="round" style="stroke: color-mix(in srgb, var(--d2) 70%, black)"/>\n  <path d="M32 38.5 V41 M32 41 Q29.5 43.5 26.5 41.5 M32 41 Q34.5 43.5 37.5 41.5" fill="none" stroke-width="1" stroke-linecap="round" style="stroke: var(--disp)"/>\n  <path class="dark" d="M27.5 33.5 Q32 31 36.5 33.5 Q36 37.5 32 38.5 Q28 37.5 27.5 33.5 Z"/>\n  <ellipse class="gloss" cx="30.6" cy="33.7" rx="1.4" ry="0.7"/>\n\n  \x3c!-- collar and tag --\x3e\n  <path d="M20.5 45 Q32 53.5 43.5 45" fill="none" stroke-width="3.5" stroke-linecap="round" style="stroke: var(--d1)"/>\n  <path d="M22 45.6 Q32 52.6 42 45.6" class="sheen" stroke-opacity="0.45"/>\n  <circle cx="32" cy="52.6" r="3" fill="url(#pet-chrome)"/>\n  <circle cx="32" cy="52.6" r="2" fill="url(#pet-chrome-rev)"/>\n</svg>'},ringing:{label:"Ringing",svg:'<svg aria-hidden="true" class="dc-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">\n  <style>\n    .dc-icon {\n      --t: var(--hap-track, #e5e5e5); --s: var(--hap-surface, #ffffff); --x: var(--hap-text, #212121);\n      --p: var(--hap-primary, #03a9f4); --d1: var(--hap-decor-1, #2196f3); --d2: var(--hap-decor-2, #f44336); --d3: var(--hap-decor-3, #ffc107);\n      --body-top: color-mix(in srgb, var(--t) 35%, var(--s)); --body-bottom: color-mix(in srgb, var(--t) 92%, black);\n      --edge: color-mix(in srgb, var(--x) 16%, transparent);\n      --ml: color-mix(in srgb, var(--t) 45%, white); --mm: color-mix(in srgb, var(--t) 88%, black); --md: color-mix(in srgb, var(--t) 60%, black);\n      --gc: color-mix(in srgb, var(--t) 70%, black); --ge: color-mix(in srgb, var(--t) 30%, black); --disp: color-mix(in srgb, var(--t) 12%, black);\n    }\n    .dc-icon .floor { fill: color-mix(in srgb, var(--x) 14%, transparent); }\n    .dc-icon .outline { fill: none; stroke: var(--edge); stroke-width: 0.75; }\n    .dc-icon .sheen { fill: none; stroke: white; stroke-opacity: 0.7; stroke-width: 0.75; stroke-linecap: round; }\n    .dc-icon .gloss { fill: white; opacity: 0.6; }\n    .dc-icon .dark { fill: var(--disp); }\n    .dc-icon .bracket { fill: none; stroke: var(--p); stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }\n  </style>\n  <defs>\n    <linearGradient id="ring-chrome" x1="0" y1="0" x2="1" y2="1">\n      <stop offset="0" style="stop-color: var(--ml)"/><stop offset="0.45" style="stop-color: var(--mm)"/>\n      <stop offset="0.6" style="stop-color: var(--md)"/><stop offset="1" style="stop-color: var(--ml)"/>\n    </linearGradient>\n    <linearGradient id="ring-chrome-rev" x1="1" y1="1" x2="0" y2="0">\n      <stop offset="0" style="stop-color: var(--ml)"/><stop offset="0.5" style="stop-color: var(--mm)"/><stop offset="1" style="stop-color: var(--md)"/>\n    </linearGradient>\n    <radialGradient id="ring-glass" cx="0.4" cy="0.35" r="0.7">\n      <stop offset="0" style="stop-color: var(--gc)"/><stop offset="1" style="stop-color: var(--ge)"/>\n    </radialGradient>\n    <linearGradient id="ring-side" x1="0" y1="0" x2="1" y2="0">\n      <stop offset="0" stop-color="white" stop-opacity="0.6"/><stop offset="0.15" stop-color="white" stop-opacity="0"/>\n      <stop offset="0.8" stop-color="black" stop-opacity="0"/><stop offset="1" stop-color="black" stop-opacity="0.12"/>\n    </linearGradient>\n    <linearGradient id="ring-body" x1="0" y1="0" x2="0" y2="1">\n      <stop offset="0" style="stop-color: var(--body-top)"/><stop offset="1" style="stop-color: var(--body-bottom)"/>\n    </linearGradient>\n    <radialGradient id="ring-btn" cx="0.42" cy="0.38" r="0.65">\n      <stop offset="0" style="stop-color: color-mix(in srgb, var(--d3) 35%, white)"/>\n      <stop offset="0.6" style="stop-color: var(--d3)"/>\n      <stop offset="1" style="stop-color: color-mix(in srgb, var(--d3) 80%, black)"/>\n    </radialGradient>\n  </defs>\n\n  \x3c!-- sound waves --\x3e\n  <g fill="none" stroke-linecap="round" stroke-width="2.5" style="stroke: color-mix(in srgb, var(--d3) 88%, black)">\n    <path d="M16.4 35 A18 18 0 0 0 16.4 53 M47.6 35 A18 18 0 0 1 47.6 53"/>\n    <path d="M11.2 32 A24 24 0 0 0 11.2 56 M52.8 32 A24 24 0 0 1 52.8 56" stroke-opacity="0.5"/>\n  </g>\n\n  \x3c!-- doorbell body --\x3e\n  <ellipse class="floor" cx="32" cy="60" rx="13" ry="2"/>\n  <rect x="20" y="4" width="24" height="54" rx="12" fill="url(#ring-body)"/>\n  <rect x="20" y="4" width="24" height="54" rx="12" fill="url(#ring-side)"/>\n  <rect class="outline" x="20.4" y="4.4" width="23.2" height="53.2" rx="11.6"/>\n  <line class="sheen" x1="27" y1="5.4" x2="37" y2="5.4"/>\n\n  \x3c!-- camera --\x3e\n  <circle cx="32" cy="17" r="8" fill="url(#ring-chrome)"/>\n  <circle cx="32" cy="17" r="6.5" fill="url(#ring-chrome-rev)"/>\n  <circle cx="32" cy="17" r="5" fill="url(#ring-glass)"/>\n  <circle class="dark" cx="32" cy="17" r="2.6"/>\n  <circle cx="33.6" cy="18.6" r="1" style="fill: var(--d1)" opacity="0.7"/>\n  <ellipse class="gloss" cx="30.3" cy="15.3" rx="1.6" ry="1" transform="rotate(-35 30.3 15.3)"/>\n\n  \x3c!-- seam --\x3e\n  <line x1="21" y1="29" x2="43" y2="29" style="stroke: var(--edge)" stroke-width="0.75"/>\n  <line class="sheen" x1="21" y1="30" x2="43" y2="30"/>\n\n  \x3c!-- glowing button --\x3e\n  <circle cx="32" cy="44" r="10.5" style="fill: var(--d3)" opacity="0.25"/>\n  <circle cx="32" cy="44" r="8" fill="url(#ring-chrome)"/>\n  <circle cx="32" cy="44" r="6.5" fill="url(#ring-chrome-rev)"/>\n  <circle cx="32" cy="44" r="5" fill="url(#ring-btn)" stroke-width="0.6" style="stroke: color-mix(in srgb, var(--d3) 65%, black)"/>\n  <ellipse class="gloss" cx="30.4" cy="42.3" rx="2" ry="1.1" transform="rotate(-30 30.4 42.3)"/>\n</svg>'},vehicle:{label:"Vehicle detected",svg:'<svg aria-hidden="true" class="dc-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">\n  <style>\n    .dc-icon {\n      --t: var(--hap-track, #e5e5e5); --s: var(--hap-surface, #ffffff); --x: var(--hap-text, #212121);\n      --p: var(--hap-primary, #03a9f4); --d1: var(--hap-decor-1, #2196f3); --d2: var(--hap-decor-2, #f44336); --d3: var(--hap-decor-3, #ffc107);\n      --body-top: color-mix(in srgb, var(--t) 35%, var(--s)); --body-bottom: color-mix(in srgb, var(--t) 92%, black);\n      --edge: color-mix(in srgb, var(--x) 16%, transparent);\n      --ml: color-mix(in srgb, var(--t) 45%, white); --mm: color-mix(in srgb, var(--t) 88%, black); --md: color-mix(in srgb, var(--t) 60%, black);\n      --gc: color-mix(in srgb, var(--t) 70%, black); --ge: color-mix(in srgb, var(--t) 30%, black); --disp: color-mix(in srgb, var(--t) 12%, black);\n    }\n    .dc-icon .floor { fill: color-mix(in srgb, var(--x) 14%, transparent); }\n    .dc-icon .outline { fill: none; stroke: var(--edge); stroke-width: 0.75; }\n    .dc-icon .sheen { fill: none; stroke: white; stroke-opacity: 0.7; stroke-width: 0.75; stroke-linecap: round; }\n    .dc-icon .gloss { fill: white; opacity: 0.6; }\n    .dc-icon .dark { fill: var(--disp); }\n    .dc-icon .bracket { fill: none; stroke: var(--p); stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }\n  </style>\n  <defs>\n    <linearGradient id="veh-chrome" x1="0" y1="0" x2="1" y2="1">\n      <stop offset="0" style="stop-color: var(--ml)"/><stop offset="0.45" style="stop-color: var(--mm)"/>\n      <stop offset="0.6" style="stop-color: var(--md)"/><stop offset="1" style="stop-color: var(--ml)"/>\n    </linearGradient>\n    <linearGradient id="veh-chrome-rev" x1="1" y1="1" x2="0" y2="0">\n      <stop offset="0" style="stop-color: var(--ml)"/><stop offset="0.5" style="stop-color: var(--mm)"/><stop offset="1" style="stop-color: var(--md)"/>\n    </linearGradient>\n    <radialGradient id="veh-glass" cx="0.4" cy="0.35" r="0.7">\n      <stop offset="0" style="stop-color: var(--gc)"/><stop offset="1" style="stop-color: var(--ge)"/>\n    </radialGradient>\n    <linearGradient id="veh-side" x1="0" y1="0" x2="1" y2="0">\n      <stop offset="0" stop-color="white" stop-opacity="0.6"/><stop offset="0.15" stop-color="white" stop-opacity="0"/>\n      <stop offset="0.8" stop-color="black" stop-opacity="0"/><stop offset="1" stop-color="black" stop-opacity="0.12"/>\n    </linearGradient>\n    <linearGradient id="veh-paint" x1="0" y1="0" x2="0" y2="1">\n      <stop offset="0" style="stop-color: color-mix(in srgb, var(--d1) 70%, white)"/>\n      <stop offset="0.45" style="stop-color: var(--d1)"/>\n      <stop offset="1" style="stop-color: color-mix(in srgb, var(--d1) 70%, black)"/>\n    </linearGradient>\n    <radialGradient id="veh-lamp" cx="0.5" cy="0.45" r="0.6">\n      <stop offset="0" stop-color="white"/>\n      <stop offset="0.5" style="stop-color: color-mix(in srgb, var(--d3) 45%, white)"/>\n      <stop offset="1" style="stop-color: var(--d3)"/>\n    </radialGradient>\n  </defs>\n\n  <ellipse class="floor" cx="32" cy="55.5" rx="25" ry="2.2"/>\n  <rect class="dark" x="10" y="43" width="9" height="12" rx="2.5"/>\n  <rect class="dark" x="45" y="43" width="9" height="12" rx="2.5"/>\n\n  \x3c!-- mirrors --\x3e\n  <rect x="5" y="26" width="7" height="4.5" rx="2.2" style="fill: color-mix(in srgb, var(--d1) 75%, black)"/>\n  <rect x="52" y="26" width="7" height="4.5" rx="2.2" style="fill: color-mix(in srgb, var(--d1) 75%, black)"/>\n\n  \x3c!-- cabin and windscreen --\x3e\n  <path d="M16 32 L19.5 19 Q20.5 15.5 24 15.5 H40 Q43.5 15.5 44.5 19 L48 32 Z" fill="url(#veh-paint)"/>\n  <path d="M19 31 L22 20.5 Q22.6 18.5 24.6 18.5 H39.4 Q41.4 18.5 42 20.5 L45 31 Z" fill="url(#veh-glass)"/>\n  <path d="M25 30.5 L30.5 19 H34 L28.5 30.5 Z" fill="white" opacity="0.22"/>\n  <line class="sheen" x1="24" y1="16.4" x2="40" y2="16.4"/>\n\n  \x3c!-- body --\x3e\n  <rect x="7" y="30" width="50" height="17" rx="6" fill="url(#veh-paint)"/>\n  <rect x="7" y="30" width="50" height="17" rx="6" fill="url(#veh-side)"/>\n  <rect class="outline" x="7.4" y="30.4" width="49.2" height="16.2" rx="5.6"/>\n  <line class="sheen" x1="12" y1="31.2" x2="52" y2="31.2"/>\n\n  \x3c!-- lights and grille --\x3e\n  <rect x="10" y="34" width="11" height="5.5" rx="2.75" fill="url(#veh-lamp)" style="stroke: color-mix(in srgb, var(--d1) 60%, black)" stroke-width="0.6"/>\n  <rect x="43" y="34" width="11" height="5.5" rx="2.75" fill="url(#veh-lamp)" style="stroke: color-mix(in srgb, var(--d1) 60%, black)" stroke-width="0.6"/>\n  <rect class="dark" x="24" y="35" width="16" height="6.5" rx="2"/>\n  <path d="M26 37.2 H38 M26 39.4 H38" style="stroke: var(--mm)" stroke-width="0.8" stroke-linecap="round"/>\n\n  \x3c!-- bumper and plate --\x3e\n  <rect x="8" y="43" width="48" height="4.5" rx="2.25" fill="url(#veh-chrome)"/>\n  <rect x="26" y="43.6" width="12" height="3.4" rx="0.8" style="fill: var(--s); stroke: var(--edge)" stroke-width="0.5"/>\n</svg>'}},le=["solid","blink","vibrate"],ce={animation:"solid",tap_action:{action:"more-info"}},he=Object.keys(se),de=t=>Object.prototype.hasOwnProperty.call(se,t),pe=t=>null!=t&&""!==t;const me={active:"active",disabled:"inactive",unavailable:"unavailable"};function ue(t,e){return`${function(t){return de(t)?se[t].label:t}(t)}: ${me[e]}`}function fe(t,e){return e&&(!t||"none"!==t.action)}function ge(t,e){return JSON.stringify(t)===JSON.stringify(e)}const ve=[{name:"entity",required:!0,selector:{entity:{filter:{domain:["binary_sensor","input_boolean"]}}}}],be=[{name:"animation",selector:{select:{mode:"dropdown",options:[{value:"solid",label:"Solid"},{value:"blink",label:"Blink"},{value:"vibrate",label:"Vibrate"}]}}},{name:"tap_action",selector:{ui_action:{default_action:"more-info"}}}],ye={entity:"Entity",animation:"Animation",tap_action:"Tap action"};let we=class extends xt{constructor(){super(...arguments),this._computeLabel=t=>ye[t.name]??t.name}setConfig(t){this._config=t}render(){if(!this.hass||!this._config)return ot;const t={...ce,...this._config};return it`
      <div class="editor">
        <ha-form
          .hass=${this.hass}
          .data=${t}
          .schema=${ve}
          .computeLabel=${this._computeLabel}
          @value-changed=${this._formChanged}
        ></ha-form>
        <div class="icon-picker">
          <span class="icon-picker-label" id="icon-label">Icon</span>
          <div class="icon-grid" role="radiogroup" aria-labelledby="icon-label">
            ${he.map(t=>it`
                <button
                  type="button"
                  class="icon-option"
                  role="radio"
                  aria-checked=${this._config?.icon===t?"true":"false"}
                  title=${se[t].label}
                  @click=${()=>this._iconSelected(t)}
                >
                  <span class="thumb" aria-hidden="true">${oe(se[t].svg)}</span>
                  ${t}
                </button>
              `)}
          </div>
        </div>
        <ha-form
          .hass=${this.hass}
          .data=${t}
          .schema=${be}
          .computeLabel=${this._computeLabel}
          @value-changed=${this._formChanged}
        ></ha-form>
      </div>
    `}_formChanged(t){t.stopPropagation(),this._save(t.detail.value)}_iconSelected(t){t!==this._config?.icon&&this._save({...ce,...this._config,icon:t})}_save(t){const e=function(t,e,i=ce){const r={};for(const[a,o]of Object.entries(e))null!=o&&""!==o&&(!(a in t)&&a in i&&ge(o,i[a])||(r[a]=o));return r}(this._config??{},t);this._config=e,c(this,"config-changed",{config:e})}};we.styles=[Ct,b`
      .editor {
        display: flex;
        flex-direction: column;
        gap: 16px;
      }

      .icon-picker {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      .icon-picker-label {
        color: var(--hap-text-secondary);
        font-size: var(--hap-font-size-label);
      }

      .icon-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(88px, 1fr));
        gap: 8px;
      }

      .icon-option {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 4px;
        padding: 8px;
        border: 1px solid var(--hap-divider);
        border-radius: var(--hap-radius-md);
        background: none;
        color: var(--hap-text);
        font: inherit;
        font-size: var(--hap-font-size-label);
        cursor: pointer;
        transition: border-color var(--hap-duration), background var(--hap-duration);
      }

      .icon-option:hover {
        background: color-mix(in srgb, var(--hap-primary) 6%, transparent);
      }

      .icon-option:focus-visible {
        outline: 2px solid var(--hap-focus-ring);
        outline-offset: 2px;
      }

      .icon-option[aria-checked='true'] {
        border-color: var(--hap-primary);
        box-shadow: inset 0 0 0 1px var(--hap-primary);
        background: color-mix(in srgb, var(--hap-primary) 12%, transparent);
      }

      .thumb svg {
        display: block;
        width: 40px;
        height: 40px;
      }
    `],p([Mt({attribute:!1})],we.prototype,"hass",void 0),p([St()],we.prototype,"_config",void 0),we=p([kt(o)],we);let xe=class extends xt{constructor(){super(...arguments),this._ready=!1}static getConfigElement(){return document.createElement(o)}static getStubConfig(t){return{entity:(e=Object.keys(t.states),e.find(t=>t.startsWith("binary_sensor."))??e.find(t=>t.startsWith("input_boolean."))??""),icon:"person"};var e}setConfig(t){this._config=function(t){if(!t||!pe(t.entity))throw new Error("You need to define an entity");if("string"!=typeof t.icon||!de(t.icon))throw new Error(`icon must be one of: ${he.join(", ")}`);const e=pe(t.animation)?t.animation:ce.animation;if(!le.includes(e))throw new Error(`animation must be one of: ${le.join(", ")}`);return{...t,type:t.type??"",entity:String(t.entity),icon:t.icon,animation:e,tap_action:t.tap_action??ce.tap_action}}(t)}getCardSize(){return 2}getGridOptions(){return{columns:3,rows:2,min_columns:2,min_rows:1}}shouldUpdate(t){if(!this._config)return!1;if([...t.keys()].some(t=>"hass"!==t))return!0;const e=t.get("hass");if(!e||!this.hass)return!0;const i=this._config.entity;return e.states[i]!==this.hass.states[i]||e.themes!==this.hass.themes}firstUpdated(){requestAnimationFrame(()=>{this._ready=!0})}render(){if(!this._config)return ot;const t=this._config,e=this.hass?.states[t.entity],i=this.hass?function(t){if(null==t)return"unavailable";const e=String(t).trim().toLowerCase();return"on"===e?"active":"unavailable"===e||"unknown"===e?"unavailable":"disabled"}(e?.state):"disabled",r=fe(t.tap_action,!!e),a=[r?"interactive":"",this._ready?"ready":"","grid"===this.layout?"":"masonry"].join(" ");return it`
      <ha-card
        class=${a}
        role=${r?"button":"img"}
        tabindex=${Et(r?"0":void 0)}
        aria-label=${ue(t.icon,i)}
        @click=${this._handleTap}
        @keydown=${this._handleKeyDown}
      >
        <div class="content">
          <div class="icon ${i} ${t.animation}">${oe(se[t.icon].svg)}</div>
          ${this.hass&&"unavailable"===i?it`<ha-icon class="badge" icon="mdi:alert-circle" aria-hidden="true"></ha-icon>`:ot}
        </div>
      </ha-card>
    `}_handleTap(){this._config&&fe(this._config.tap_action,!!this.hass?.states[this._config.entity])&&c(this,"hass-action",{config:this._config,action:"tap"})}_handleKeyDown(t){"Enter"!==t.key&&" "!==t.key||(t.preventDefault(),this._handleTap())}};xe.styles=[Ct,ne],p([Mt({attribute:!1})],xe.prototype,"hass",void 0),p([Mt({attribute:!1})],xe.prototype,"layout",void 0),p([St()],xe.prototype,"_config",void 0),p([St()],xe.prototype,"_ready",void 0),xe=p([kt(a)],xe);const _e={},ke=ee(class extends ie{constructor(){super(...arguments),this.key=ot}render(t,e){return this.key=t,e}update(t,[e,i]){return e!==this.key&&(((t,e=_e)=>{t._$AH=e})(t),this.key=e),i}}),$e=b`
  :host {
    height: 100%;
    /* Card-local aliases of the shared tokens (src/styles/tokens.ts). */
    --tv-lit-screen: color-mix(in srgb, var(--hap-primary) 35%, var(--hap-device-screen-off));
    --tv-hover-bg: color-mix(in srgb, var(--hap-text) 8%, transparent);
    --tv-pressed-bg: color-mix(in srgb, var(--hap-text) 12%, transparent);
  }

  ha-card {
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 16px;
    background: var(--hap-surface);
  }

  ha-card.interactive {
    cursor: pointer;
  }

  /* ---------- Header ---------- */

  .header {
    display: flex;
    align-items: center;
    gap: 8px;
    flex: 0 0 auto;
    min-height: 40px;
  }

  .header .name {
    flex: 1 1 auto;
    min-width: 0;
    font-size: var(--hap-font-size-title);
    line-height: 24px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .chip {
    max-width: 50%;
    overflow: hidden;
    white-space: nowrap;
  }

  .badge-on {
    --hap-chip-color: var(--hap-on);
  }

  .badge-off {
    --hap-chip-color: var(--hap-off);
  }

  .badge-offline {
    --hap-chip-color: var(--hap-unavailable);
  }

  /* ---------- Buttons ---------- */

  .icon-button {
    flex: 0 0 auto;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    /* 40px: minimum touch target from the requirements. */
    width: 40px;
    height: 40px;
    padding: 0;
    border: none;
    border-radius: 50%;
    background: transparent;
    color: var(--hap-text);
    cursor: pointer;
    touch-action: manipulation;
    -webkit-tap-highlight-color: transparent;
    transition:
      background-color var(--hap-duration) var(--hap-easing),
      color var(--hap-duration) var(--hap-easing),
      opacity var(--hap-duration) var(--hap-easing);
  }

  .icon-button:hover:not(:disabled) {
    background: var(--tv-hover-bg);
  }

  .icon-button:active:not(:disabled) {
    background: var(--tv-pressed-bg);
  }

  .icon-button:focus-visible {
    outline: 2px solid var(--hap-focus-ring);
    outline-offset: 2px;
  }

  .icon-button:disabled {
    cursor: default;
    opacity: var(--hap-opacity-disabled);
  }

  .power.power-on {
    color: var(--hap-on);
  }

  .power.power-off {
    color: var(--hap-off);
  }

  /* ---------- TV ---------- */

  .tv-area {
    flex: 1 1 0;
    min-height: 0;
    container: tv-area / size;
    display: flex;
    align-items: center;
    justify-content: center;
    /* Room for the floating shadow under the TV. */
    padding-bottom: 18px;
    box-sizing: border-box;
  }

  /*
   * Bezel: 2.5% of the TV width on the top and sides, 3.75% chin (1.5×).
   * TV height = 0.95 × 9/16 + 0.0625 = 0.596875 × width, so the width that
   * fits the area's height is height / 0.596875 ≈ 167.54cqh.
   */
  .tv {
    position: relative;
    width: min(100cqw, 167.54cqh);
    padding: 2.5% 2.5% 3.75%;
    box-sizing: border-box;
    border-radius: var(--hap-radius-lg);
    background: var(--hap-device-bezel);
    box-shadow:
      var(--hap-device-shadow),
      inset 0 0 0 1px var(--hap-highlight-soft);
  }

  @container tv-area (max-height: 48px) {
    .tv {
      display: none;
    }
  }

  @container tv-area (max-height: 120px) {
    .subtitle,
    .progress {
      display: none;
    }
  }

  .screen {
    position: relative;
    width: 100%;
    aspect-ratio: 16 / 9;
    box-sizing: border-box;
    overflow: hidden;
    border: 2px solid var(--hap-device-rim);
    border-radius: var(--hap-radius-sm);
    background: var(--hap-device-screen-off);
    color: var(--hap-device-screen-text);
  }

  .screen > * {
    position: absolute;
    inset: 0;
  }

  .lit {
    background: var(--tv-lit-screen);
    opacity: 0;
    transition: opacity var(--hap-duration-slow) var(--hap-easing);
  }

  .lit.show {
    opacity: 1;
  }

  .artwork {
    width: 100%;
    height: 100%;
    object-fit: cover;
    animation: tv-fade-in var(--hap-duration-slow) var(--hap-easing);
  }

  @keyframes tv-fade-in {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  .scrim {
    top: auto;
    height: 60%;
    background: var(--hap-device-scrim);
  }

  .center {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    padding: 8px;
    box-sizing: border-box;
    text-align: center;
    animation: tv-fade-in var(--hap-duration-slow) var(--hap-easing);
  }

  .center ha-icon {
    --mdc-icon-size: 32px;
  }

  .offline-icon {
    color: var(--hap-unavailable);
  }

  .caption {
    top: auto;
    display: flex;
    flex-direction: column;
    padding: 8px 10px 10px;
    box-sizing: border-box;
    text-align: start;
  }

  .center .lines {
    display: flex;
    flex-direction: column;
    max-width: 100%;
  }

  .title,
  .subtitle {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    max-width: 100%;
  }

  .title {
    font-size: var(--hap-font-size-title);
    font-weight: var(--hap-font-weight-medium);
    line-height: 20px;
  }

  .subtitle {
    font-size: var(--hap-font-size-label);
    line-height: 16px;
    opacity: 0.85;
  }

  .progress {
    top: auto;
    height: 3px;
    background: var(--hap-highlight-soft);
  }

  .progress-fill {
    height: 100%;
    background: var(--hap-primary);
  }

  .sheen {
    pointer-events: none;
    background: linear-gradient(
      118deg,
      var(--hap-highlight-soft) 0%,
      color-mix(in srgb, var(--hap-highlight-soft) 30%, transparent) 46%,
      transparent 46.5%
    );
  }

  /* ---------- Volume row ---------- */

  .volume {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    flex: 0 0 auto;
  }

  .volume-value {
    min-width: 56px;
    text-align: center;
    color: var(--hap-text);
    font-size: var(--hap-font-size-label);
    font-weight: var(--hap-font-weight-medium);
    font-variant-numeric: tabular-nums;
  }

  @media (prefers-reduced-motion: reduce) {
    .icon-button,
    .lit {
      transition: none;
    }
    .artwork,
    .center {
      animation: none;
    }
  }
`,Ae={show_media:!0,show_volume:!0,tap_action:{action:"more-info"}},Me=t=>null==t;function Se(t){return!t||"none"!==t.action}function Ee(t,e){return JSON.stringify(t)===JSON.stringify(e)}function Ce(t){return"playing"===(t??"").trim().toLowerCase()}const Te=4,ze=8,Pe=128,Ge=256,Oe=1024,He=(t,e)=>0!==(t&e);const je=t=>"string"==typeof t&&""!==t.trim()?t.trim():void 0;const Ne=t=>"number"==typeof t&&Number.isFinite(t)?t:void 0;const Ue=[{name:"entity",required:!0,selector:{entity:{filter:{domain:"media_player"}}}},{name:"name",selector:{text:{}}},{name:"show_media",selector:{boolean:{}}},{name:"show_volume",selector:{boolean:{}}},{name:"tap_action",selector:{ui_action:{default_action:"more-info"}}}],Le={entity:"TV (media player)",name:"Name (optional)",show_media:"Show media on the screen",show_volume:"Show volume controls",tap_action:"Tap action"};let Re=class extends xt{constructor(){super(...arguments),this._computeLabel=t=>Le[t.name]??t.name}setConfig(t){this._config=t}render(){return this.hass&&this._config?it`
      <ha-form
        .hass=${this.hass}
        .data=${{...Ae,...this._config}}
        .schema=${Ue}
        .computeLabel=${this._computeLabel}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `:ot}_valueChanged(t){t.stopPropagation();const e=function(t,e,i=Ae){const r={};for(const[a,o]of Object.entries(e))null!=o&&""!==o&&(!(a in t)&&a in i&&Ee(o,i[a])||(r[a]=o));return r}(this._config??{},t.detail.value);this._config=e,c(this,"config-changed",{config:e})}};p([Mt({attribute:!1})],Re.prototype,"hass",void 0),p([St()],Re.prototype,"_config",void 0),Re=p([kt(s)],Re);let qe=class extends xt{constructor(){super(...arguments),this._tick=0,this._keyStepped=!1,this._stopRepeat=()=>{this._repeatDelay&&(clearTimeout(this._repeatDelay),this._repeatDelay=void 0),this._repeatInterval&&(clearInterval(this._repeatInterval),this._repeatInterval=void 0)},this._stepKeyUp=t=>{t.stopPropagation()," "===t.key&&t.preventDefault(),setTimeout(()=>this._keyStepped=!1,0)}}static getConfigElement(){return document.createElement(s)}static getStubConfig(t){const e=Object.keys(t.states).filter(t=>t.startsWith("media_player."));return{entity:e.find(t=>/tv|television/i.test(t))??e[0]??""}}setConfig(t){this._config=function(t){if(!t||"object"!=typeof t)throw new Error("Invalid configuration");if(Me(t.entity)||""===t.entity)throw new Error("You need to define an entity");for(const e of["entity","name"])if(!Me(t[e])&&"string"!=typeof t[e])throw new Error(`${e} must be a string`);for(const e of["show_media","show_volume"])if(!Me(t[e])&&"boolean"!=typeof t[e])throw new Error(`${e} must be a boolean`);const e=t.entity.trim();if(""===e)throw new Error("You need to define an entity");if(!e.startsWith("media_player."))throw new Error("Entity must be a media_player");const i=t.name||void 0,r=t.tap_action&&"object"==typeof t.tap_action?t.tap_action:Ae.tap_action,a={...t};return delete a.name,{...a,type:t.type??"",entity:e,...i?{name:i}:{},show_media:t.show_media??Ae.show_media,show_volume:t.show_volume??Ae.show_volume,tap_action:r}}(t)}getCardSize(){return 5}getGridOptions(){return{columns:6,rows:5,min_columns:6,min_rows:3}}connectedCallback(){super.connectedCallback(),this._syncTimer()}disconnectedCallback(){super.disconnectedCallback(),this._stopTimer(),this._stopRepeat()}shouldUpdate(t){if(!this._config)return!1;if([...t.keys()].some(t=>"hass"!==t))return!0;const e=t.get("hass");if(!e||!this.hass)return!0;const i=this._config.entity;return e.states[i]!==this.hass.states[i]||e.themes!==this.hass.themes||e.locale!==this.hass.locale||e.localize!==this.hass.localize}updated(){this._syncTimer()}get _stateObj(){return this._config?this.hass?.states[this._config.entity]:void 0}_syncTimer(){const t=this._stateObj,e=t?.attributes,i=this.isConnected&&!!this._config?.show_media&&!!t&&Ce(t.state)&&"number"==typeof e?.media_duration&&"number"==typeof e?.media_position;i&&!this._timer?this._timer=setInterval(()=>this._tick++,1e3):i||this._stopTimer()}_stopTimer(){this._timer&&(clearInterval(this._timer),this._timer=void 0)}_localize(t,e){try{return this.hass.localize(t,e)||""}catch{return""}}render(){if(!this._config||!this.hass)return ot;const t=this._config,e=this._stateObj,i=t.name??e?.attributes.friendly_name??t.entity;if(!e){const e=this._localize("ui.panel.lovelace.warning.entity_not_found",{entity:t.entity})||`Entity not available: ${t.entity}`;return it`
        <ha-card>
          <div class="header"><span class="name">${i}</span></div>
          <ha-alert alert-type="warning">${e}</ha-alert>
        </ha-card>
      `}const r=d(this.hass,e),a=function(t){const e=(t??"").trim().toLowerCase();return"off"===e||"standby"===e?"off":"unavailable"===e||"unknown"===e?"offline":"on"}(e.state),o=function(t){const e="number"==typeof t?t:Number(t);return Number.isInteger(e)&&e>0?e:0}(e.attributes.supported_features),n=function(t,e){const i=He(e,Pe),r=He(e,Ge),a="on"!==t;return{visible:i||r,enabled:a?i:r,service:a?"turn_on":"turn_off",label:a?"Turn on":"Turn off"}}(a,o),s=function(t,e){const i=He(t,Oe)||He(t,Te),r=He(t,ze);return{step:i,mute:r,row:e&&(i||r)}}(o,t.show_volume),l=Se(t.tap_action),c=(h=r,"offline"===a?`⚠️ ${h}`:h);var h;return it`
      <ha-card
        class=${l?"interactive":""}
        role=${Et(l?"button":void 0)}
        tabindex=${Et(l?"0":void 0)}
        aria-label=${Et(l?`${i}, ${c}`:void 0)}
        @click=${this._handleTap}
        @keydown=${this._handleCardKeyDown}
      >
        <div class="header">
          <span class="name">${i}</span>
          <span class="chip badge-${a}"><span class="dot"></span>${c}</span>
          ${n.visible?it`<button
                  class="icon-button power power-${"on"===a?"on":"off"}"
                  aria-label=${n.label}
                  title=${n.label}
                  ?disabled=${!n.enabled}
                  @click=${t=>this._call(t,n.service)}
                >
                  <ha-icon icon="mdi:power"></ha-icon>
                </button>`:ot}
        </div>
        <div class="tv-area">
          <div class="tv">${this._renderScreen(e,a,r)}</div>
        </div>
        ${s.row?this._renderVolume(e,a,s.step,s.mute):ot}
      </ha-card>
    `}_renderScreen(t,e,i){const r=this._config,a=t.attributes,o="on"===e,n=o&&r.show_media,{title:s,subtitle:l}=function(t,e){const i=je(t.app_name),r=je(t.media_title)??i??je(t.source)??e,a=je(t.media_artist)??je(t.media_series_title)??(i&&i!==r?i:void 0);return a?{title:r,subtitle:a}:{title:r}}(a,i),c="string"==typeof a.entity_picture?a.entity_picture:void 0,h=n&&c?this.hass.hassUrl(c):void 0,d=h&&h!==this._failedArtwork?h:void 0;this._tick;const p=n?function(t){const e=Ne(t.duration),i=Ne(t.position);if(void 0===e||void 0===i||e<=0)return;let r=i;if(t.playing&&t.updatedAt){const e=t.updatedAt instanceof Date?t.updatedAt.getTime():Date.parse(String(t.updatedAt));Number.isFinite(e)&&(r+=Math.max(0,(t.nowMs-e)/1e3))}return Math.min(Math.max(r,0),e)/e}({position:a.media_position,updatedAt:a.media_position_updated_at,duration:a.media_duration,playing:Ce(t.state),nowMs:Date.now()}):void 0,m=n?[s,l].filter(Boolean).join(", "):i,u=n?it`<span class="title">${s}</span>${l?it`<span class="subtitle">${l}</span>`:ot}`:ot;let f=ot;return d?f=it`
        ${ke(d,it`<img
            class="artwork"
            src=${d}
            alt=""
            @error=${()=>this._failedArtwork=d}
          />`)}
        <div class="scrim"></div>
        <div class="caption">${u}</div>
      `:o?f=it`<div class="center">
        <ha-icon icon="mdi:television-play"></ha-icon>
        <span class="lines">${u}</span>
      </div>`:"offline"===e&&(f=it`<div class="center">
        <ha-icon class="offline-icon" icon="mdi:alert-outline"></ha-icon>
      </div>`),it`
      <div class="screen" role="img" aria-label=${m}>
        <div class="lit ${o?"show":""}"></div>
        ${f}
        ${void 0!==p?it`<div class="progress">
                <div class="progress-fill" style="width: ${(100*p).toFixed(2)}%"></div>
              </div>`:ot}
        <div class="sheen"></div>
      </div>
    `}_renderVolume(t,e,i,r){const a=t.attributes,o="on"!==e,n=!0===a.is_volume_muted,s=this._localize("ui.card.media_player.volume_mute")||"Muted",l=n?"Unmute":"Mute";return it`
      <div class="volume">
        ${i?this._renderStepButton("volume_down",o):ot}
        <span class="volume-value">${function(t,e,i){return!0===e?i:"number"==typeof t&&Number.isFinite(t)?`${Math.round(100*t)}%`:"-"}(a.volume_level,n,s)}</span>
        ${i?this._renderStepButton("volume_up",o):ot}
        ${r?it`<button
                class="icon-button"
                aria-label=${l}
                title=${l}
                ?disabled=${o}
                @click=${t=>this._call(t,"volume_mute",{is_volume_muted:!n})}
              >
                <ha-icon icon=${n?"mdi:volume-off":"mdi:volume-high"}></ha-icon>
              </button>`:ot}
      </div>
    `}_renderStepButton(t,e){const i="volume_up"===t?"Volume up":"Volume down";return it`<button
      class="icon-button"
      aria-label=${i}
      title=${i}
      ?disabled=${e}
      @pointerdown=${e=>this._startRepeat(e,t)}
      @pointerup=${this._stopRepeat}
      @pointerleave=${this._stopRepeat}
      @pointercancel=${this._stopRepeat}
      @lostpointercapture=${this._stopRepeat}
      @keydown=${e=>this._stepKey(e,t)}
      @keyup=${this._stepKeyUp}
      @click=${e=>this._stepClick(e,t)}
    >
      <ha-icon icon=${"volume_up"===t?"mdi:volume-plus":"mdi:volume-minus"}></ha-icon>
    </button>`}_call(t,e,i={}){t?.stopPropagation(),this._config&&this.hass&&Promise.resolve(this.hass.callService("media_player",e,{entity_id:this._config.entity,...i})).catch(t=>{c(this,"hass-notification",{message:t instanceof Error?t.message:String(t?.message??t)})})}_startRepeat(t,e){0===t.button&&(this._stopRepeat(),t.currentTarget.setPointerCapture?.(t.pointerId),this._call(void 0,e),this._repeatDelay=setTimeout(()=>{this._repeatInterval=setInterval(()=>this._call(void 0,e),300)},500))}_stepKey(t,e){t.stopPropagation(),"Enter"!==t.key&&" "!==t.key||(t.preventDefault(),this._keyStepped=!0,this._call(void 0,e))}_stepClick(t,e){t.stopPropagation(),0===t.detail&&(this._keyStepped?this._keyStepped=!1:this._call(void 0,e))}_handleTap(t){t.composedPath().some(t=>t instanceof HTMLButtonElement)||this._config&&this._stateObj&&Se(this._config.tap_action)&&c(this,"hass-action",{config:this._config,action:"tap"})}_handleCardKeyDown(t){t.target===t.currentTarget&&("Enter"!==t.key&&" "!==t.key||(t.preventDefault(),this._handleTap(t)))}};qe.styles=[Ct,$e],p([Mt({attribute:!1})],qe.prototype,"hass",void 0),p([St()],qe.prototype,"_config",void 0),p([St()],qe.prototype,"_tick",void 0),p([St()],qe.prototype,"_failedArtwork",void 0),qe=p([kt(n)],qe);const De=b`
  :host {
    height: 100%;
    /* Card-local aliases of the shared tokens (src/styles/tokens.ts). */
    --wm-body-top: color-mix(in srgb, var(--hap-track) 35%, var(--hap-surface));
    --wm-body-bottom: color-mix(in srgb, var(--hap-track) 92%, black);
    --wm-shade: var(--hap-text);
    --wm-edge: color-mix(in srgb, var(--hap-text) 16%, transparent);
    --wm-metal-light: color-mix(in srgb, var(--hap-track) 45%, white);
    --wm-metal-mid: color-mix(in srgb, var(--hap-track) 88%, black);
    --wm-metal-dark: color-mix(in srgb, var(--hap-track) 60%, black);
    --wm-gasket: color-mix(in srgb, var(--hap-track) 30%, black);
    --wm-glass-centre: color-mix(in srgb, var(--hap-track) 70%, black);
    --wm-glass-edge: color-mix(in srgb, var(--hap-track) 30%, black);
    --wm-display: color-mix(in srgb, var(--hap-track) 12%, black);
    --wm-water: var(--hap-primary);
  }

  ha-card {
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 16px;
    background: var(--hap-surface);
  }

  ha-card.interactive {
    cursor: pointer;
  }

  /* ---------- Title row ---------- */

  .header {
    display: flex;
    align-items: center;
    gap: 8px;
    flex: 0 0 auto;
  }

  .header .name {
    flex: 1 1 auto;
    min-width: 0;
    font-size: var(--hap-font-size-title);
    line-height: 24px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .badge-on {
    --hap-chip-color: var(--hap-on);
  }

  .badge-off {
    --hap-chip-color: var(--hap-off);
  }

  .badge-offline {
    --hap-chip-color: var(--hap-unavailable);
  }

  /* ---------- Illustration ---------- */

  .illustration {
    flex: 1 1 auto;
    min-height: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: filter var(--hap-duration) var(--hap-easing);
  }

  /* Off / offline: grayscale machine; the (empty) drum is 60% transparent. */
  .illustration.disabled {
    filter: grayscale(1);
  }

  .illustration.disabled .drum {
    opacity: 0.4;
  }

  /* Never scales up; scales down (keeping its aspect ratio) below 160px. */
  .illustration svg {
    display: block;
    width: 100%;
    max-width: 160px;
    height: auto;
    aspect-ratio: 160 / 180;
    max-height: 100%;
  }

  /* Gradient stops (see the <defs> in the card's SVG). */
  .s-body-top {
    stop-color: var(--wm-body-top);
  }

  .s-body-bottom {
    stop-color: var(--wm-body-bottom);
  }

  .s-sheen {
    stop-color: var(--hap-highlight);
  }

  .s-shade {
    stop-color: var(--wm-shade);
  }

  .s-metal-light {
    stop-color: var(--wm-metal-light);
  }

  .s-metal-mid {
    stop-color: var(--wm-metal-mid);
  }

  .s-metal-dark {
    stop-color: var(--wm-metal-dark);
  }

  .s-glass-centre {
    stop-color: var(--wm-glass-centre);
  }

  .s-glass-edge {
    stop-color: var(--wm-glass-edge);
  }

  /* Cabinet */
  .wm-floor {
    fill: color-mix(in srgb, var(--wm-shade) 14%, transparent);
  }

  .wm-foot {
    fill: var(--wm-metal-dark);
  }

  .wm-body {
    fill: url(#wm-g-body);
  }

  .wm-panel {
    fill: color-mix(in srgb, var(--wm-shade) 5%, transparent);
  }

  .wm-side {
    fill: url(#wm-g-side);
  }

  .wm-outline {
    fill: none;
    stroke: var(--wm-edge);
  }

  .wm-seam {
    stroke: var(--wm-edge);
  }

  .wm-sheen-line {
    stroke: var(--hap-highlight);
  }

  /* Control panel */
  .wm-drawer {
    fill: color-mix(in srgb, var(--wm-shade) 4%, transparent);
    stroke: var(--wm-edge);
  }

  .wm-drawer-grip {
    fill: color-mix(in srgb, var(--wm-shade) 22%, transparent);
  }

  .wm-display {
    fill: var(--wm-display);
  }

  .wm-display-glass {
    fill: var(--hap-highlight-soft);
    opacity: 0.5;
  }

  .wm-display-icon {
    fill: none;
    stroke: color-mix(in srgb, var(--wm-metal-light) 45%, transparent);
    stroke-width: 0.8;
  }

  .wm-led {
    fill: var(--hap-off);
  }

  .state-on .wm-led {
    fill: var(--hap-on);
    filter: drop-shadow(0 0 1.5px var(--hap-on));
  }

  .state-on .wm-display-icon:first-of-type {
    stroke: var(--hap-on);
  }

  .wm-tick {
    stroke: var(--wm-edge);
    stroke-width: 1;
    stroke-linecap: round;
  }

  .wm-knob-shadow,
  .wm-door-shadow {
    fill: color-mix(in srgb, var(--wm-shade) 18%, transparent);
  }

  .wm-chrome {
    fill: url(#wm-g-chrome);
    stroke: var(--wm-edge);
    stroke-width: 0.5;
  }

  .wm-chrome-rev {
    fill: url(#wm-g-chrome-rev);
  }

  .wm-knob-mark {
    stroke: var(--wm-metal-dark);
    stroke-width: 2;
    stroke-linecap: round;
  }

  /* Door and drum */
  .wm-gasket {
    fill: var(--wm-gasket);
  }

  .wm-glass {
    fill: url(#wm-g-glass);
  }

  .wm-holes {
    fill: url(#wm-holes);
  }

  .wm-hole {
    fill: color-mix(in srgb, black 45%, transparent);
  }

  .wm-drum-back {
    fill: none;
    stroke: color-mix(in srgb, var(--wm-metal-light) 25%, transparent);
    stroke-width: 1.5;
  }

  .wm-baffle {
    fill: var(--wm-metal-mid);
    stroke: var(--wm-metal-dark);
    stroke-width: 0.5;
  }

  .wm-gloss {
    fill: var(--hap-highlight);
  }

  .wm-gloss-soft {
    fill: var(--hap-highlight-soft);
  }

  /* Water */
  .wm-water {
    fill: color-mix(in srgb, var(--wm-water) 20%, transparent);
  }

  .wm-water-line {
    fill: none;
    stroke: color-mix(in srgb, var(--wm-water) 40%, white);
    stroke-width: 0.8;
  }

  .wm-foam {
    fill: color-mix(in srgb, var(--hap-highlight) 70%, transparent);
    stroke: var(--hap-highlight);
    stroke-width: 0.4;
  }

  .wm-bubble {
    fill: var(--hap-highlight-soft);
    stroke: var(--hap-highlight);
    stroke-width: 0.5;
  }

  /* Laundry: each garment sets --wm-cloth; folds and sheen are shades of it. */
  .cloth.c-1 {
    --wm-cloth: var(--hap-decor-1);
  }

  .cloth.c-2 {
    --wm-cloth: var(--hap-decor-2);
  }

  .cloth.c-3 {
    --wm-cloth: var(--hap-decor-3);
  }

  .cloth.c-neutral {
    --wm-cloth: var(--wm-metal-light);
  }

  .cloth .fabric {
    fill: var(--wm-cloth);
    stroke: color-mix(in srgb, var(--wm-cloth) 70%, black);
    stroke-width: 0.6;
    stroke-linejoin: round;
  }

  .cloth .fold {
    fill: none;
    stroke: color-mix(in srgb, var(--wm-cloth) 65%, black);
    stroke-width: 0.9;
    stroke-linecap: round;
    opacity: 0.8;
  }

  .cloth .sheen {
    fill: none;
    stroke: color-mix(in srgb, var(--wm-cloth) 45%, white);
    stroke-width: 1.1;
    stroke-linecap: round;
  }

  .cloth .stripe {
    fill: none;
    stroke: color-mix(in srgb, var(--wm-cloth) 40%, white);
    stroke-width: 1.4;
  }

  .cloth .stripe-fill {
    fill: color-mix(in srgb, var(--wm-cloth) 40%, white);
  }

  /*
   * The drum turns around the door centre (80, 99 in SVG units). It keeps its
   * angle when it stops: the animation is paused, not removed.
   */
  .drum {
    transform-box: view-box;
    transform-origin: 80px 99px;
    animation: wm-spin 2s linear infinite;
    animation-play-state: paused;
    transition: opacity var(--hap-duration) var(--hap-easing);
  }

  .drum.rotating {
    animation-play-state: running;
  }

  @keyframes wm-spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }

  /* ---------- Remaining time ---------- */

  .remaining {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    color: var(--hap-text-secondary);
  }

  .remaining ha-icon {
    --mdc-icon-size: 20px;
  }

  .remaining-value {
    font-size: var(--hap-font-size-value);
    font-weight: var(--hap-font-weight-bold);
    color: var(--hap-text);
    font-variant-numeric: tabular-nums;
  }

  ha-card:not(.state-on) .remaining-value {
    color: var(--hap-text-secondary);
  }

  ha-alert {
    display: block;
    flex: 0 0 auto;
  }

  @media (prefers-reduced-motion: reduce) {
    .illustration {
      transition: none;
    }
    .drum {
      animation: none;
      transition: none;
    }
  }
`,Be={tap_action:{action:"more-info"}},Qe=t=>null==t;function We(t){return!t||"none"!==t.action}const Ie=["off","power_off","poweroff","power off"];const Ve=["spinning","rinsing","running","detecting","on","washing","wash","rinse","spin","drying"];function Ke(t){const e=t?.state;if("string"!=typeof e)return{kind:"none"};const i=e.trim().toLowerCase();if(""===i||"unavailable"===i||"unknown"===i)return{kind:"none"};if("timestamp"===t?.deviceClass){const t=Date.parse(e);return Number.isNaN(t)?{kind:"none"}:{kind:"timestamp",finishMs:t}}const r=function(t){if("string"!=typeof t)return null;const e=t.trim();if(""===e||!/^[-+]?(\d+\.?\d*|\.\d+)([eE][-+]?\d+)?$/.test(e))return null;const i=Number(e);return Number.isFinite(i)?i:null}(e),a=(o=t?.unit,null==o||""===o?60:"s"===o?1:"min"===o?60:"h"===o?3600:null);var o;return null===r||null===a?{kind:"none"}:{kind:"duration",seconds:Math.round(r*a*1e3)/1e3}}function Fe(t){if(null===t||Number.isNaN(t))return"-:--";if(t<=0)return"0:00";const e=Math.ceil(t/60);return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`}function Ze(t,e){if(t===e)return!0;if(!t||!e||"object"!=typeof t||"object"!=typeof e)return!1;const i=Object.keys(t),r=Object.keys(e);return i.length===r.length&&i.every(i=>Ze(t[i],e[i]))}const Je=[{name:"entity",required:!0,selector:{entity:{filter:{domain:["sensor","binary_sensor","switch"]}}}},{name:"remaining_time_entity",selector:{entity:{filter:{domain:"sensor"}}}},{name:"name",selector:{text:{}}},{name:"tap_action",selector:{ui_action:{default_action:"more-info"}}}],Ye={entity:"Status entity",remaining_time_entity:"Remaining time entity (optional)",name:"Name (optional)",tap_action:"Tap action"};let Xe=class extends xt{constructor(){super(...arguments),this._computeLabel=t=>Ye[t.name]??t.name}setConfig(t){this._config=t}render(){return this.hass&&this._config?it`
      <ha-form
        .hass=${this.hass}
        .data=${{...Be,...this._config}}
        .schema=${Je}
        .computeLabel=${this._computeLabel}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `:ot}_valueChanged(t){t.stopPropagation();const e=function(t,e,i=Be){const r={};for(const[a,o]of Object.entries(e))null!=o&&""!==o&&(!(a in t)&&a in i&&Ze(o,i[a])||(r[a]=o));return r}(this._config??{},t.detail.value);this._config=e,c(this,"config-changed",{config:e})}};p([Mt({attribute:!1})],Xe.prototype,"hass",void 0),p([St()],Xe.prototype,"_config",void 0),Xe=p([kt(r)],Xe);const ti="Remaining time";let ei=class extends xt{constructor(){super(...arguments),this._tick=0}static getConfigElement(){return document.createElement(r)}static getStubConfig(t){const e=Object.keys(t.states).filter(t=>/^(sensor|binary_sensor|switch)\./.test(t));return{entity:e.find(t=>/wash/i.test(t))??e[0]??""}}setConfig(t){this._config=function(t){if(!t||"object"!=typeof t)throw new Error("Invalid configuration");if(Qe(t.entity)||""===t.entity)throw new Error("You need to define an entity");for(const e of["entity","remaining_time_entity","name"])if(!Qe(t[e])&&"string"!=typeof t[e])throw new Error(`${e} must be a string`);const e=t.entity;if(""===e.trim())throw new Error("You need to define an entity");const i=t.remaining_time_entity||void 0,r=t.name||void 0,a=t.tap_action&&"object"==typeof t.tap_action?t.tap_action:Be.tap_action,o={...t};return delete o.remaining_time_entity,delete o.name,{...o,type:t.type??"",entity:e,...i?{remaining_time_entity:i}:{},...r?{name:r}:{},tap_action:a}}(t)}getCardSize(){return 6}getGridOptions(){return{columns:6,rows:6,min_columns:6,min_rows:4}}connectedCallback(){super.connectedCallback(),this._syncTimer()}disconnectedCallback(){super.disconnectedCallback(),this._stopTimer()}shouldUpdate(t){if(!this._config)return!1;if([...t.keys()].some(t=>"hass"!==t))return!0;const e=t.get("hass");if(!e||!this.hass)return!0;return[this._config.entity,this._config.remaining_time_entity].filter(t=>!!t).some(t=>e.states[t]!==this.hass.states[t])||e.themes!==this.hass.themes||e.localize!==this.hass.localize}updated(){this._syncTimer()}_remainingSource(){const t=this._config?.remaining_time_entity,e=t?this.hass?.states[t]:void 0;if(e)return Ke({state:e.state,unit:e.attributes.unit_of_measurement,deviceClass:e.attributes.device_class})}_syncTimer(){const t=this.isConnected?this._remainingSource():void 0,e="timestamp"===t?.kind&&t.finishMs>Date.now();e&&!this._timer?this._timer=setInterval(()=>{this._tick++;const t=this._remainingSource();("timestamp"!==t?.kind||t.finishMs<=Date.now())&&this._stopTimer()},1e3):e||this._stopTimer()}_stopTimer(){this._timer&&(clearInterval(this._timer),this._timer=void 0)}render(){if(!this._config||!this.hass)return ot;const t=this._config,e=this.hass.states[t.entity],i=t.name??(e?h(e):t.entity),r=e?d(this.hass,e):void 0,a=e?function(t,e){const i=(t??"").trim().toLowerCase();return"unavailable"===i||"unknown"===i?"offline":Ie.includes(i)||"off"===(e??"").trim().toLowerCase()?"off":"on"}(e.state,r):"off",o="on"===a&&function(t){const e=(t??"").trim().toLowerCase();return Ve.includes(e)}(e?.state),n=!!e&&We(t.tap_action),s=void 0!==r?function(t,e){return"offline"===t?"⚠️ offline":e}(a,r):void 0;let l,c=!1;const p=t.remaining_time_entity;var m,u;e&&p&&(this.hass.states[p]?l=Fe("offline"===a?null:(m=this._remainingSource()??{kind:"none"},u=Date.now(),"duration"===m.kind?m.seconds:"timestamp"===m.kind?(m.finishMs-u)/1e3:null)):c=!0);const f=[i,s,void 0!==l?`${ti} ${l}`:void 0].filter(t=>!!t).join(", ");return it`
      <ha-card
        class="state-${a} ${n?"interactive":""}"
        role=${Et(n?"button":void 0)}
        tabindex=${Et(n?"0":void 0)}
        aria-label=${f}
        @click=${this._handleTap}
        @keydown=${this._handleKeyDown}
      >
        <div class="header">
          <span class="name">${i}</span>
          ${s?it`<span class="chip badge-${a}" aria-hidden="true">
                  <span class="dot"></span>${s}
                </span>`:ot}
        </div>
        <div class="illustration ${"on"===a?"":"disabled"}">
          ${this._renderMachine("on"===a,o)}
        </div>
        ${e?c?it`<ha-alert alert-type="warning">Entity not available: ${p}</ha-alert>`:void 0!==l?it`<div class="remaining" title=${ti} aria-hidden="true">
                    <ha-icon icon="mdi:clock-outline"></ha-icon>
                    <span class="remaining-value">${l}</span>
                  </div>`:ot:it`<ha-alert alert-type="warning">Entity not available: ${t.entity}</ha-alert>`}
      </ha-card>
    `}_renderMachine(t,e){return it`
      <svg viewBox="0 0 160 180" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="wm-g-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" class="s-body-top"></stop>
            <stop offset="1" class="s-body-bottom"></stop>
          </linearGradient>
          <linearGradient id="wm-g-side" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" class="s-sheen" style="stop-opacity: 0.7"></stop>
            <stop offset="0.1" class="s-sheen" style="stop-opacity: 0"></stop>
            <stop offset="0.85" class="s-shade" style="stop-opacity: 0"></stop>
            <stop offset="1" class="s-shade" style="stop-opacity: 0.12"></stop>
          </linearGradient>
          <linearGradient id="wm-g-chrome" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" class="s-metal-light"></stop>
            <stop offset="0.45" class="s-metal-mid"></stop>
            <stop offset="0.6" class="s-metal-dark"></stop>
            <stop offset="1" class="s-metal-light"></stop>
          </linearGradient>
          <linearGradient id="wm-g-chrome-rev" x1="1" y1="1" x2="0" y2="0">
            <stop offset="0" class="s-metal-light"></stop>
            <stop offset="0.5" class="s-metal-mid"></stop>
            <stop offset="1" class="s-metal-dark"></stop>
          </linearGradient>
          <radialGradient id="wm-g-glass" cx="0.45" cy="0.4" r="0.6">
            <stop offset="0" class="s-glass-centre"></stop>
            <stop offset="1" class="s-glass-edge"></stop>
          </radialGradient>
          <pattern id="wm-holes" width="4.5" height="4.5" patternUnits="userSpaceOnUse">
            <circle class="wm-hole" cx="2.25" cy="2.25" r="0.65"></circle>
          </pattern>
          <clipPath id="wm-clip-glass">
            <circle cx="80" cy="99" r="35"></circle>
          </clipPath>
        </defs>

        <ellipse class="wm-floor" cx="80" cy="173" rx="66" ry="4"></ellipse>
        <rect class="wm-foot" x="20" y="164" width="16" height="7" rx="2"></rect>
        <rect class="wm-foot" x="124" y="164" width="16" height="7" rx="2"></rect>

        <rect class="wm-body" x="8" y="4" width="144" height="164" rx="12"></rect>
        <path
          class="wm-panel"
          d="M8 42 V16 a12 12 0 0 1 12 -12 h120 a12 12 0 0 1 12 12 V42 z"
        ></path>
        <rect class="wm-side" x="8" y="4" width="144" height="164" rx="12"></rect>
        <rect class="wm-outline" x="8.5" y="4.5" width="143" height="163" rx="11.5"></rect>
        <line class="wm-seam" x1="8.5" y1="42" x2="151.5" y2="42"></line>
        <line class="wm-sheen-line" x1="8.5" y1="43" x2="151.5" y2="43"></line>
        <line class="wm-seam" x1="8.5" y1="154" x2="151.5" y2="154"></line>
        <line class="wm-sheen-line" x1="20" y1="5.5" x2="140" y2="5.5"></line>

        <rect class="wm-drawer" x="16" y="12" width="40" height="22" rx="4"></rect>
        <rect class="wm-drawer-grip" x="21" y="25" width="30" height="5" rx="2.5"></rect>
        <line class="wm-sheen-line" x1="20" y1="13" x2="52" y2="13"></line>

        <rect class="wm-display" x="64" y="12" width="46" height="22" rx="4"></rect>
        <rect class="wm-display-glass" x="65" y="13" width="44" height="8" rx="3"></rect>
        ${[70,79,88,97].map(t=>rt`<circle class="wm-display-icon" cx=${t} cy="27" r="1.8"></circle>`)}
        <circle class="wm-led" cx="104" cy="17" r="1.6"></circle>

        ${Array.from({length:12},(t,e)=>rt`<line class="wm-tick" x1="134" y1="10.5" x2="134" y2="12.5" transform="rotate(${30*e} 134 23)"></line>`)}
        <circle class="wm-knob-shadow" cx="134" cy="24" r="9"></circle>
        <circle class="wm-chrome" cx="134" cy="23" r="9"></circle>
        <circle class="wm-chrome-rev" cx="134" cy="23" r="6.5"></circle>
        <line class="wm-knob-mark" x1="134" y1="16.5" x2="134" y2="20"></line>

        <circle class="wm-door-shadow" cx="80" cy="101" r="47"></circle>
        <circle class="wm-chrome" cx="80" cy="99" r="46"></circle>
        <circle class="wm-chrome-rev" cx="80" cy="99" r="40.5"></circle>
        <circle class="wm-gasket" cx="80" cy="99" r="37.5"></circle>

        <g class="drum ${e?"rotating":""}">
          <circle class="wm-glass" cx="80" cy="99" r="35"></circle>
          <circle class="wm-holes" cx="80" cy="99" r="33"></circle>
          <circle class="wm-drum-back" cx="80" cy="99" r="13"></circle>
          ${[0,120,240].map(t=>rt`<path
              class="wm-baffle"
              d="M80 64.5 q-5 7 -4 11 q4 2 8 0 q1 -4 -4 -11 z"
              transform="rotate(${t} 80 99)"
            ></path>`)}
          ${t?this._renderLaundry():ot}
        </g>

        ${t?this._renderWater():ot}
        <path
          class="wm-gloss"
          d="M54 84 a31 31 0 0 1 32 -19 l-1.5 5 a26 26 0 0 0 -26 16.5 z"
        ></path>
        <ellipse
          class="wm-gloss-soft"
          cx="101"
          cy="117"
          rx="5"
          ry="2"
          transform="rotate(-45 101 117)"
        ></ellipse>
        <rect class="wm-chrome" x="121" y="86" width="7" height="26" rx="3.5"></rect>
      </svg>
    `}_renderLaundry(){return rt`
      <g clip-path="url(#wm-clip-glass)">
        <g class="cloth c-neutral" transform="translate(62 117) rotate(12) scale(1.35)">
          <path class="fabric" d="M-11 -3 q4 -8 12 -6 q9 1 10 7 q0 7 -9 8 q-10 1 -13 -3 q-2 -3 0 -6 z"></path>
          <path class="fold" d="M-6 -2 q5 3 11 0"></path>
          <path class="fold" d="M-3 3 q4 2 8 -1"></path>
        </g>
        <g class="cloth c-2" transform="translate(99 110) rotate(28) scale(1.3)">
          <rect class="fabric" x="-13" y="-8" width="26" height="16" rx="3"></rect>
          <path class="stripe" d="M-8 -8 v16 M-5 -8 v16"></path>
          <path class="fold" d="M3 -8 q-3 8 1 16"></path>
          <path class="sheen" d="M-11 -6.5 h8"></path>
        </g>
        <g class="cloth c-1" transform="translate(72 104) rotate(-18) scale(1.35)">
          <path
            class="fabric"
            d="M-6 -12 q6 5 12 0 l10 5 l-3.5 7.5 l-4.5 -2 v14.5 h-16 v-14.5 l-4.5 2 l-3.5 -7.5 z"
          ></path>
          <path class="fold" d="M-3 -1 q3 6 -1 12"></path>
          <path class="fold" d="M4 2 q-2 4 1 9"></path>
          <path class="sheen" d="M-5.5 -11 q5.5 4 11 0"></path>
        </g>
        <g class="cloth c-3" transform="translate(91 125) rotate(-35) scale(1.3)">
          <path
            class="fabric"
            d="M-4 -11 h8 v11 q0 7 -7 7 h-6 q-5 0 -5 -4.5 q0 -4.5 5 -4.5 h5 z"
          ></path>
          <rect class="stripe-fill" x="-4" y="-11" width="8" height="3"></rect>
          <path class="fold" d="M-4 0 q2 2 4 0"></path>
        </g>
      </g>
    `}_renderWater(){return rt`
      <g clip-path="url(#wm-clip-glass)">
        <path
          class="wm-water"
          d="M44 114 q6 -3 12 0 t12 0 t12 0 t12 0 t12 0 t12 0 V140 H44 z"
        ></path>
        <path class="wm-water-line" d="M44 114 q6 -3 12 0 t12 0 t12 0 t12 0 t12 0 t12 0"></path>
        ${[[52,112.5,2.2],[57,111,1.4],[66,113,1.8],[84,111.5,2.4],[90,113.5,1.3],[101,112,2],[107,113.5,1.5]].map(([t,e,i])=>rt`<circle class="wm-foam" cx=${t} cy=${e} r=${i}></circle>`)}
        ${[[60,118,1.6],[76,126,1.2],[98,122,1.8],[86,116,1],[68,132,1.3]].map(([t,e,i])=>rt`<circle class="wm-bubble" cx=${t} cy=${e} r=${i}></circle>`)}
      </g>
    `}_handleTap(){this._config&&this.hass?.states[this._config.entity]&&We(this._config.tap_action)&&c(this,"hass-action",{config:this._config,action:"tap"})}_handleKeyDown(t){"Enter"!==t.key&&" "!==t.key||(t.preventDefault(),this._handleTap())}};ei.styles=[Ct,De],p([Mt({attribute:!1})],ei.prototype,"hass",void 0),p([St()],ei.prototype,"_config",void 0),p([St()],ei.prototype,"_tick",void 0),ei=p([kt(i)],ei),console.info("%c HA-PLUGIN %c v0.3.0 ","color: white; background: #03a9f4; font-weight: 700;","color: #03a9f4; background: white; font-weight: 700;"),l({type:t,name:"Battery Card",description:"Shows a battery level with a colour band and its charging / discharging power.",preview:!0}),l({type:i,name:"Washing Machine Card",description:"Shows a washing machine with its on / off state, a spinning drum and the remaining time.",preview:!0}),l({type:a,name:"Boolean Status Card",description:"Shows an icon in full colour (optionally blinking or vibrating) while an on / off entity is on.",preview:!0}),l({type:n,name:"TV Card",description:"Controls a TV: power, a drawn TV whose screen shows what is playing, and volume buttons.",preview:!0});
