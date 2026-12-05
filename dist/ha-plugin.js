const t="example-card",e="example-card-editor",i="battery-card",r="battery-card-editor";function a(t){window.customCards=window.customCards||[],window.customCards.some(e=>e.type===t.type)||window.customCards.push(t)}function n(t,e,i){t.dispatchEvent(new CustomEvent(e,{detail:i,bubbles:!0,composed:!0}))}function s(t){return t.attributes.friendly_name??t.entity_id}function o(t,e,i,r){var a,n=arguments.length,s=n<3?e:null===r?r=Object.getOwnPropertyDescriptor(e,i):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)s=Reflect.decorate(t,e,i,r);else for(var o=t.length-1;o>=0;o--)(a=t[o])&&(s=(n<3?a(s):n>3?a(e,i,s):a(e,i))||s);return n>3&&s&&Object.defineProperty(e,i,s),s}"function"==typeof SuppressedError&&SuppressedError;const h=globalThis,l=h.ShadowRoot&&(void 0===h.ShadyCSS||h.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,c=Symbol(),d=new WeakMap;let p=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==c)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(l&&void 0===t){const i=void 0!==e&&1===e.length;i&&(t=d.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&d.set(e,t))}return t}toString(){return this.cssText}};const u=(t,...e)=>{const i=1===t.length?t[0]:e.reduce((e,i,r)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[r+1],t[0]);return new p(i,t,c)},g=l?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new p("string"==typeof t?t:t+"",void 0,c))(e)})(t):t,{is:m,defineProperty:f,getOwnPropertyDescriptor:b,getOwnPropertyNames:v,getOwnPropertySymbols:_,getPrototypeOf:w}=Object,y=globalThis,$=y.trustedTypes,x=$?$.emptyScript:"",A=y.reactiveElementPolyfillSupport,E=(t,e)=>t,k={toAttribute(t,e){switch(e){case Boolean:t=t?x:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},S=(t,e)=>!m(t,e),C={attribute:!0,type:String,converter:k,reflect:!1,useDefault:!1,hasChanged:S};Symbol.metadata??=Symbol("metadata"),y.litPropertyMetadata??=new WeakMap;let P=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=C){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),r=this.getPropertyDescriptor(t,i,e);void 0!==r&&f(this.prototype,t,r)}}static getPropertyDescriptor(t,e,i){const{get:r,set:a}=b(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:r,set(e){const n=r?.call(this);a?.call(this,e),this.requestUpdate(t,n,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??C}static _$Ei(){if(this.hasOwnProperty(E("elementProperties")))return;const t=w(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(E("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(E("properties"))){const t=this.properties,e=[...v(t),..._(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(g(t))}else void 0!==t&&e.push(g(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,e)=>{if(l)t.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const i of e){const e=document.createElement("style"),r=h.litNonce;void 0!==r&&e.setAttribute("nonce",r),e.textContent=i.cssText,t.appendChild(e)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),r=this.constructor._$Eu(t,i);if(void 0!==r&&!0===i.reflect){const a=(void 0!==i.converter?.toAttribute?i.converter:k).toAttribute(e,i.type);this._$Em=t,null==a?this.removeAttribute(r):this.setAttribute(r,a),this._$Em=null}}_$AK(t,e){const i=this.constructor,r=i._$Eh.get(t);if(void 0!==r&&this._$Em!==r){const t=i.getPropertyOptions(r),a="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:k;this._$Em=r;const n=a.fromAttribute(e,t.type);this[r]=n??this._$Ej?.get(r)??n,this._$Em=null}}requestUpdate(t,e,i,r=!1,a){if(void 0!==t){const n=this.constructor;if(!1===r&&(a=this[t]),i??=n.getPropertyOptions(t),!((i.hasChanged??S)(a,e)||i.useDefault&&i.reflect&&a===this._$Ej?.get(t)&&!this.hasAttribute(n._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:r,wrapped:a},n){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,n??e??this[t]),!0!==a||void 0!==n)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===r&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,r=this[e];!0!==t||this._$AL.has(e)||void 0===r||this.C(e,void 0,i,r)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};P.elementStyles=[],P.shadowRootOptions={mode:"open"},P[E("elementProperties")]=new Map,P[E("finalized")]=new Map,A?.({ReactiveElement:P}),(y.reactiveElementVersions??=[]).push("2.1.2");const M=globalThis,H=t=>t,O=M.trustedTypes,U=O?O.createPolicy("lit-html",{createHTML:t=>t}):void 0,T="$lit$",z=`lit$${Math.random().toFixed(9).slice(2)}$`,R="?"+z,N=`<${R}>`,W=document,L=()=>W.createComment(""),B=t=>null===t||"object"!=typeof t&&"function"!=typeof t,j=Array.isArray,D="[ \t\n\f\r]",I=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,q=/-->/g,G=/>/g,F=RegExp(`>|${D}(?:([^\\s"'>=/]+)(${D}*=${D}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),K=/'/g,V=/"/g,J=/^(?:script|style|textarea|title)$/i,Z=(t=>(e,...i)=>({_$litType$:t,strings:e,values:i}))(1),Y=Symbol.for("lit-noChange"),Q=Symbol.for("lit-nothing"),X=new WeakMap,tt=W.createTreeWalker(W,129);function et(t,e){if(!j(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==U?U.createHTML(e):e}const it=(t,e)=>{const i=t.length-1,r=[];let a,n=2===e?"<svg>":3===e?"<math>":"",s=I;for(let e=0;e<i;e++){const i=t[e];let o,h,l=-1,c=0;for(;c<i.length&&(s.lastIndex=c,h=s.exec(i),null!==h);)c=s.lastIndex,s===I?"!--"===h[1]?s=q:void 0!==h[1]?s=G:void 0!==h[2]?(J.test(h[2])&&(a=RegExp("</"+h[2],"g")),s=F):void 0!==h[3]&&(s=F):s===F?">"===h[0]?(s=a??I,l=-1):void 0===h[1]?l=-2:(l=s.lastIndex-h[2].length,o=h[1],s=void 0===h[3]?F:'"'===h[3]?V:K):s===V||s===K?s=F:s===q||s===G?s=I:(s=F,a=void 0);const d=s===F&&t[e+1].startsWith("/>")?" ":"";n+=s===I?i+N:l>=0?(r.push(o),i.slice(0,l)+T+i.slice(l)+z+d):i+z+(-2===l?e:d)}return[et(t,n+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),r]};class rt{constructor({strings:t,_$litType$:e},i){let r;this.parts=[];let a=0,n=0;const s=t.length-1,o=this.parts,[h,l]=it(t,e);if(this.el=rt.createElement(h,i),tt.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(r=tt.nextNode())&&o.length<s;){if(1===r.nodeType){if(r.hasAttributes())for(const t of r.getAttributeNames())if(t.endsWith(T)){const e=l[n++],i=r.getAttribute(t).split(z),s=/([.?@])?(.*)/.exec(e);o.push({type:1,index:a,name:s[2],strings:i,ctor:"."===s[1]?ht:"?"===s[1]?lt:"@"===s[1]?ct:ot}),r.removeAttribute(t)}else t.startsWith(z)&&(o.push({type:6,index:a}),r.removeAttribute(t));if(J.test(r.tagName)){const t=r.textContent.split(z),e=t.length-1;if(e>0){r.textContent=O?O.emptyScript:"";for(let i=0;i<e;i++)r.append(t[i],L()),tt.nextNode(),o.push({type:2,index:++a});r.append(t[e],L())}}}else if(8===r.nodeType)if(r.data===R)o.push({type:2,index:a});else{let t=-1;for(;-1!==(t=r.data.indexOf(z,t+1));)o.push({type:7,index:a}),t+=z.length-1}a++}}static createElement(t,e){const i=W.createElement("template");return i.innerHTML=t,i}}function at(t,e,i=t,r){if(e===Y)return e;let a=void 0!==r?i._$Co?.[r]:i._$Cl;const n=B(e)?void 0:e._$litDirective$;return a?.constructor!==n&&(a?._$AO?.(!1),void 0===n?a=void 0:(a=new n(t),a._$AT(t,i,r)),void 0!==r?(i._$Co??=[])[r]=a:i._$Cl=a),void 0!==a&&(e=at(t,a._$AS(t,e.values),a,r)),e}class nt{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,r=(t?.creationScope??W).importNode(e,!0);tt.currentNode=r;let a=tt.nextNode(),n=0,s=0,o=i[0];for(;void 0!==o;){if(n===o.index){let e;2===o.type?e=new st(a,a.nextSibling,this,t):1===o.type?e=new o.ctor(a,o.name,o.strings,this,t):6===o.type&&(e=new dt(a,this,t)),this._$AV.push(e),o=i[++s]}n!==o?.index&&(a=tt.nextNode(),n++)}return tt.currentNode=W,r}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class st{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,r){this.type=2,this._$AH=Q,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=at(this,t,e),B(t)?t===Q||null==t||""===t?(this._$AH!==Q&&this._$AR(),this._$AH=Q):t!==this._$AH&&t!==Y&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>j(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==Q&&B(this._$AH)?this._$AA.nextSibling.data=t:this.T(W.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,r="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=rt.createElement(et(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===r)this._$AH.p(e);else{const t=new nt(r,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=X.get(t.strings);return void 0===e&&X.set(t.strings,e=new rt(t)),e}k(t){j(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,r=0;for(const a of t)r===e.length?e.push(i=new st(this.O(L()),this.O(L()),this,this.options)):i=e[r],i._$AI(a),r++;r<e.length&&(this._$AR(i&&i._$AB.nextSibling,r),e.length=r)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=H(t).nextSibling;H(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class ot{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,r,a){this.type=1,this._$AH=Q,this._$AN=void 0,this.element=t,this.name=e,this._$AM=r,this.options=a,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=Q}_$AI(t,e=this,i,r){const a=this.strings;let n=!1;if(void 0===a)t=at(this,t,e,0),n=!B(t)||t!==this._$AH&&t!==Y,n&&(this._$AH=t);else{const r=t;let s,o;for(t=a[0],s=0;s<a.length-1;s++)o=at(this,r[i+s],e,s),o===Y&&(o=this._$AH[s]),n||=!B(o)||o!==this._$AH[s],o===Q?t=Q:t!==Q&&(t+=(o??"")+a[s+1]),this._$AH[s]=o}n&&!r&&this.j(t)}j(t){t===Q?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class ht extends ot{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===Q?void 0:t}}class lt extends ot{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==Q)}}class ct extends ot{constructor(t,e,i,r,a){super(t,e,i,r,a),this.type=5}_$AI(t,e=this){if((t=at(this,t,e,0)??Q)===Y)return;const i=this._$AH,r=t===Q&&i!==Q||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,a=t!==Q&&(i===Q||r);r&&this.element.removeEventListener(this.name,this,i),a&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class dt{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){at(this,t)}}const pt=M.litHtmlPolyfillSupport;pt?.(rt,st),(M.litHtmlVersions??=[]).push("3.3.3");const ut=globalThis;class gt extends P{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const r=i?.renderBefore??e;let a=r._$litPart$;if(void 0===a){const t=i?.renderBefore??null;r._$litPart$=a=new st(e.insertBefore(L(),t),t,void 0,i??{})}return a._$AI(t),a})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Y}}gt._$litElement$=!0,gt.finalized=!0,ut.litElementHydrateSupport?.({LitElement:gt});const mt=ut.litElementPolyfillSupport;mt?.({LitElement:gt}),(ut.litElementVersions??=[]).push("4.2.2");const ft=t=>(e,i)=>{void 0!==i?i.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)},bt={attribute:!0,type:String,converter:k,reflect:!1,hasChanged:S},vt=(t=bt,e,i)=>{const{kind:r,metadata:a}=i;let n=globalThis.litPropertyMetadata.get(a);if(void 0===n&&globalThis.litPropertyMetadata.set(a,n=new Map),"setter"===r&&((t=Object.create(t)).wrapped=!0),n.set(i.name,t),"accessor"===r){const{name:r}=i;return{set(i){const a=e.get.call(this);e.set.call(this,i),this.requestUpdate(r,a,t,!0,i)},init(e){return void 0!==e&&this.C(r,void 0,t,e),e}}}if("setter"===r){const{name:r}=i;return function(i){const a=this[r];e.call(this,i),this.requestUpdate(r,a,t,!0,i)}}throw Error("Unsupported decorator location: "+r)};function _t(t){return(e,i)=>"object"==typeof i?vt(t,e,i):((t,e,i)=>{const r=e.hasOwnProperty(i);return e.constructor.createProperty(i,t),r?Object.getOwnPropertyDescriptor(e,i):void 0})(t,e,i)}function wt(t){return _t({...t,state:!0,attribute:!1})}const yt=[u`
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
    --hap-on: var(--hap-primary);
    --hap-off: var(--hap-disabled);
    --hap-unavailable: var(--hap-disabled);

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
  }
`,u`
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
`],$t=u`
  ha-card {
    cursor: pointer;
    padding: 16px;
  }

  .content {
    display: flex;
    align-items: center;
    gap: 16px;
  }

  ha-state-icon {
    --mdc-icon-size: 32px;
    color: var(--hap-state-icon);
  }

  .info {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  .name,
  .state {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .state {
    font-size: 1.4em;
    color: var(--hap-text);
  }
`,xt=[{name:"entity",required:!0,selector:{entity:{}}},{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{}},context:{icon_entity:"entity"}},{name:"show_state",selector:{boolean:{}}}],At={entity:"Entity",name:"Name (optional)",icon:"Icon (optional)",show_state:"Show state"};let Et=class extends gt{constructor(){super(...arguments),this._computeLabel=t=>At[t.name]??t.name}setConfig(t){this._config=t}render(){return this.hass&&this._config?Z`
      <ha-form
        .hass=${this.hass}
        .data=${{show_state:!0,...this._config}}
        .schema=${xt}
        .computeLabel=${this._computeLabel}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `:Q}_valueChanged(t){t.stopPropagation(),n(this,"config-changed",{config:t.detail.value})}};o([_t({attribute:!1})],Et.prototype,"hass",void 0),o([wt()],Et.prototype,"_config",void 0),Et=o([ft(e)],Et);let kt=class extends gt{static getConfigElement(){return document.createElement(e)}static getStubConfig(t){const e=Object.keys(t.states);return{entity:e.find(t=>t.startsWith("sensor."))??e[0]??""}}setConfig(t){if(!t)throw new Error("Invalid configuration");if(!t.entity)throw new Error("You need to define an entity");this._config={show_state:!0,...t}}getCardSize(){return 2}getGridOptions(){return{columns:6,rows:2,min_columns:3,min_rows:2}}shouldUpdate(t){if(!this._config)return!1;if(t.has("_config"))return!0;const e=t.get("hass");return!e||(e.states[this._config.entity]!==this.hass.states[this._config.entity]||e.themes!==this.hass.themes)}render(){if(!this._config||!this.hass)return Q;const t=this.hass.states[this._config.entity];if(!t)return Z`
        <ha-card>
          <div class="warning">Entity not found: ${this._config.entity}</div>
        </ha-card>
      `;const e=this._config.name||s(t);return Z`
      <ha-card tabindex="0" @click=${this._handleClick} @keydown=${this._handleKeyDown}>
        <div class="content">
          <ha-state-icon
            .hass=${this.hass}
            .stateObj=${t}
            .icon=${this._config.icon}
          ></ha-state-icon>
          <div class="info">
            <span class="name">${e}</span>
            ${this._config.show_state?Z`<span class="state">${function(t,e){const i=t.formatEntityState;if(i)return i(e);const r=e.attributes.unit_of_measurement;return r?`${e.state} ${r}`:e.state}(this.hass,t)}</span>`:Q}
          </div>
        </div>
      </ha-card>
    `}_handleClick(){this._config&&n(this,"hass-more-info",{entityId:this._config.entity})}_handleKeyDown(t){"Enter"!==t.key&&" "!==t.key||(t.preventDefault(),this._handleClick())}};kt.styles=[yt,$t],o([_t({attribute:!1})],kt.prototype,"hass",void 0),o([wt()],kt.prototype,"_config",void 0),kt=o([ft(t)],kt);const St=t=>t??Q,Ct=u`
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
`;var Pt,Mt;!function(t){t.language="language",t.system="system",t.comma_decimal="comma_decimal",t.decimal_comma="decimal_comma",t.space_comma="space_comma",t.none="none"}(Pt||(Pt={})),function(t){t.language="language",t.system="system",t.am_pm="12",t.twenty_four="24"}(Mt||(Mt={}));var Ht=function(t){switch(t.number_format){case Pt.comma_decimal:return["en-US","en"];case Pt.decimal_comma:return["de","es","it"];case Pt.space_comma:return["fr","sv","cs"];case Pt.system:return;default:return t.language}};const Ot={show_name:!0,show_percentage:!0,low_threshold:20,high_threshold:50,tap_action:{action:"more-info"}},Ut=t=>null!=t&&""!==t;function Tt(t,e,i,r){if("number"!=typeof t||!Number.isInteger(t)||t<i||t>r)throw new Error(`${e} must be an integer between ${i} and ${r}`);return t}function zt(t){return!t||"none"!==t.action}function Rt(t){if("string"!=typeof t)return null;const e=t.trim();if(""===e)return null;const i=Number(e);return Number.isFinite(i)?i:null}function Nt(t,e,i){return t<e?"low":t>=i?"high":"medium"}function Wt(t){if(null==t)return 1;const e=String(t).trim().toLowerCase();return""===e||"w"===e?1:"kw"===e?1e3:null}function Lt(t,e){const i=[t,e].filter(t=>void 0!==t),r=t=>{if(!t)return null;const e=Rt(t.state);if(null===e)return null;const i=Wt(t.unit)??1;return Math.max(0,e)*i},a=r(t),n=r(e);if(i.length>0&&null===a&&null===n)return{status:"unavailable"};const s=function(t){const e=Math.sign(t)*Math.round(Math.abs(t));return 0===e?0:e}((a??0)-(n??0));return{status:"ok",direction:s>0?"charging":s<0?"discharging":"idle",watts:s}}function Bt(t,e){const i={...e,useGrouping:t.useGrouping};try{return new Intl.NumberFormat(t.locale,i)}catch{return new Intl.NumberFormat("en",i)}}function jt(t,e){return Bt(e,{style:"percent",maximumFractionDigits:0}).format(t/100)}function Dt(t,e){const i=Math.round(Math.abs(t));if(i<1e3)return`${Bt(e,{maximumFractionDigits:0}).format(i)} W`;const r=Math.floor((i+50)/100);return`${Bt(e,{minimumFractionDigits:1,maximumFractionDigits:1}).format(r/10)} kW`}const It={aspect:3,maxBodyHeight:120,minBodyHeight:16,capGap:4,capMinWidth:6,capWidthRatio:.06,capHeightRatio:.4,labelGap:8,labelMaxRatio:.4,rowGap:8,titleHeight:24,percentLineHeight:28,powerLineHeight:16,trackHeight:20,narrowBreakpoint:200},qt=t=>Math.max(It.capMinWidth,It.capWidthRatio*t);function Gt(t){const e=Math.max(0,t.width),i=e<It.narrowBreakpoint,r=i?e:Math.floor(e*It.labelMaxRatio),a=!i&&t.labelWidth>0,n=a?Math.min(Math.ceil(t.labelWidth),r):0;let s=function(t){const{aspect:e,capGap:i,capMinWidth:r,capWidthRatio:a}=It,n=(t-i-r)/e;return n*a<=r?n:(t-i)/(e+a)}(e-(a?It.labelGap+n:0)),o=t.showTitle,h=i&&t.showBar;if(Number.isFinite(t.height)){const{rowGap:e}=It,r=()=>{let r=0;return o&&(r+=It.titleHeight+e),i&&t.showPercentLabel&&(r+=e+It.percentLineHeight),t.showBar&&(r+=e+It.trackHeight),h&&(r+=e+It.powerLineHeight),t.warningsHeight>0&&(r+=e+t.warningsHeight),r},a=()=>Math.min(s,t.height-r());let n=a();n<It.minBodyHeight&&o&&(o=!1,n=a()),n<It.minBodyHeight&&h&&(h=!1,n=a()),s=n}else s=Math.min(s,It.maxBodyHeight);return s=Math.floor(Math.max(It.minBodyHeight,s)),{narrow:i,bodyWidth:s*It.aspect,bodyHeight:s,capWidth:Math.round(qt(s)),capHeight:Math.round(s*It.capHeightRatio),labelWidth:n,labelMaxWidth:r,showTitle:o,showPowerBelow:h}}function Ft(t,e){if(t===e)return!0;if("object"!=typeof t||"object"!=typeof e||null===t||null===e)return!1;const i=Object.keys(t),r=Object.keys(e);return i.length===r.length&&i.every(i=>Ft(t[i],e[i]))}const Kt={entity:{filter:{domain:"sensor",device_class:"power"}}},Vt={entity:"Battery level entity",name:"Name (optional)",charging_entity:"Charging power entity (optional)",discharging_entity:"Discharging power entity (optional)",max_power:"Max power (W)",show_name:"Show name",show_percentage:"Show percentage",low_threshold:"Low threshold (%)",high_threshold:"High threshold (%)",tap_action:"Tap action"};let Jt=class extends gt{constructor(){super(...arguments),this._computeLabel=t=>Vt[t.name]??t.name}setConfig(t){this._config=t}render(){if(!this.hass||!this._config)return Q;const t=!(!this._config.charging_entity&&!this._config.discharging_entity);return Z`
      <ha-form
        .hass=${this.hass}
        .data=${{...Ot,...this._config}}
        .schema=${(t=>[{name:"entity",required:!0,selector:{entity:{filter:{domain:"sensor",device_class:"battery"}}}},{name:"name",selector:{text:{}}},{name:"charging_entity",selector:Kt},{name:"discharging_entity",selector:Kt},{name:"max_power",required:t,selector:{number:{min:0,step:"any",mode:"box",unit_of_measurement:"W"}}},{type:"grid",name:"",schema:[{name:"show_name",selector:{boolean:{}}},{name:"show_percentage",selector:{boolean:{}}}]},{type:"grid",name:"",schema:[{name:"low_threshold",selector:{number:{min:0,max:50,step:1,mode:"box"}}},{name:"high_threshold",selector:{number:{min:50,max:100,step:1,mode:"box"}}}]},{name:"tap_action",selector:{ui_action:{default_action:"more-info"}}}])(t)}
        .computeLabel=${this._computeLabel}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}_valueChanged(t){t.stopPropagation();const e=function(t,e,i=Ot){const r={};for(const[a,n]of Object.entries(e))null!=n&&""!==n&&(!(a in t)&&a in i&&Ft(n,i[a])||(r[a]=n));return r}(this._config??{},t.detail.value);this._config=e,n(this,"config-changed",{config:e})}};o([_t({attribute:!1})],Jt.prototype,"hass",void 0),o([wt()],Jt.prototype,"_config",void 0),Jt=o([ft(r)],Jt);const Zt={charging:"Charging",discharging:"Discharging",idle:"Idle"};let Yt=class extends gt{constructor(){super(...arguments),this._width=0,this._height=1/0,this._labelWidth=0,this._warningsHeight=0}static getConfigElement(){return document.createElement(r)}static getStubConfig(t){const e=Object.keys(t.states).filter(t=>t.startsWith("sensor."));return{entity:e.find(e=>"battery"===t.states[e].attributes.device_class)??e[0]??""}}setConfig(t){this._config=function(t){if(!t||"object"!=typeof t)throw new Error("Invalid configuration");if("string"!=typeof t.entity||""===t.entity.trim())throw new Error("You need to define an entity");const e=Ut(t.low_threshold)?Tt(t.low_threshold,"low_threshold",0,50):Ot.low_threshold,i=Ut(t.high_threshold)?Tt(t.high_threshold,"high_threshold",50,100):Ot.high_threshold;if(e>=i)throw new Error("low_threshold must be less than high_threshold");const r=Ut(t.charging_entity)?String(t.charging_entity):void 0,a=Ut(t.discharging_entity)?String(t.discharging_entity):void 0;let n;if(r||a){if(!Ut(t.max_power))throw new Error("max_power is required when a power entity is set");if("number"!=typeof t.max_power||!Number.isFinite(t.max_power)||t.max_power<=0)throw new Error("max_power must be a positive number");n=t.max_power}const s=Ut(t.name)?String(t.name):void 0,o=t.tap_action&&"object"==typeof t.tap_action?t.tap_action:Ot.tap_action,h={...t};for(const t of["charging_entity","discharging_entity","max_power","name"])delete h[t];return{...h,type:t.type??"",entity:t.entity,...r?{charging_entity:r}:{},...a?{discharging_entity:a}:{},...void 0!==n?{max_power:n}:{},...void 0!==s?{name:s}:{},show_name:!1!==t.show_name,show_percentage:!1!==t.show_percentage,low_threshold:e,high_threshold:i,tap_action:o}}(t)}get _hasPowerEntity(){return!(!this._config?.charging_entity&&!this._config?.discharging_entity)}getCardSize(){return this._hasPowerEntity?3:2}getGridOptions(){return{columns:6,rows:2,min_columns:3,min_rows:this._hasPowerEntity?2:1}}connectedCallback(){super.connectedCallback(),this._resizeObserver??=new ResizeObserver(()=>this._measureSize()),this._resizeObserver.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this._resizeObserver?.disconnect()}firstUpdated(){document.fonts?.ready.then(()=>{this._measureKey=void 0,this.requestUpdate()})}shouldUpdate(t){if(!this._config)return!1;if([...t.keys()].some(t=>"hass"!==t))return!0;const e=t.get("hass");if(!e||!this.hass)return!0;return[this._config.entity,this._config.charging_entity,this._config.discharging_entity].filter(t=>!!t).some(t=>e.states[t]!==this.hass.states[t])||e.themes!==this.hass.themes||e.locale!==this.hass.locale||e.localize!==this.hass.localize}updated(){this._measureSize(),this._measureLabels()}_measureSize(){const t=this.renderRoot.querySelector(".content");if(!t)return;const e=Math.max(0,t.clientWidth-12),i="grid"===this.layout?Math.max(0,t.clientHeight-12):1/0,r=this.renderRoot.querySelector(".warnings"),a=r?r.offsetHeight:0;e!==this._width&&(this._width=e),i!==this._height&&(this._height=i),a!==this._warningsHeight&&(this._warningsHeight=a)}_measureLabels(){const t=this.renderRoot.querySelector(".measure");if(!t)return;const e=`${t.dataset.key??""}|${JSON.stringify(this.hass?.themes??{})}`;if(e===this._measureKey)return;this._measureKey=e;let i=0;t.querySelectorAll("span").forEach(t=>{i=Math.max(i,Math.ceil(t.getBoundingClientRect().width))}),i!==this._labelWidth&&(this._labelWidth=i)}_computeView(t,e){const i=this.hass,r=(a=i.locale)?"none"===a.number_format?{locale:"en",useGrouping:!1}:{locale:Ht(a)??void 0,useGrouping:!0}:{locale:"en",useGrouping:!0};var a;const n=t.name??s(e)??t.entity,o=function(t){if("unavailable"===t)return{status:"unavailable"};const e=Rt(t);if(null===e)return{status:"unknown"};const i=Math.min(100,Math.max(0,e));return{status:"ok",level:Math.round(i)}}(e.state),h="ok"===o.status?jt(o.level,r):i.localize?.(`state.default.${o.status}`)||("unavailable"===o.status?"Unavailable":"Unknown"),l=function(t){const e=[];for(const i of t)i.exists?null===Wt(i.unit)&&e.push(`Unsupported unit '${String(i.unit)}' for ${i.entityId} (use W or kW)`):e.push(`Entity not available: ${i.entityId}`);return e}([t.charging_entity,t.discharging_entity].filter(t=>!!t).map(t=>({entityId:t,exists:!!i.states[t],unit:i.states[t]?.attributes.unit_of_measurement}))),c=this._hasPowerEntity&&0===l.length,d=t=>t?{state:i.states[t]?.state,unit:i.states[t]?.attributes.unit_of_measurement}:void 0,p=Lt(d(t.charging_entity),d(t.discharging_entity)),u=t.show_percentage||"ok"!==o.status,g=[];t.show_percentage&&g.push(jt(100,r)),"ok"!==o.status&&g.push(h);const m=c&&t.max_power?[Dt(10*t.max_power,r),"—"]:[];return{name:n,reading:o,levelText:h,showPercentLabel:u,showBar:c,power:p,warnings:l,interactive:zt(t.tap_action),nl:r,measurePercent:g,measurePower:m}}render(){if(!this._config||!this.hass)return Q;const t=this._config,e=this.hass.states[t.entity];if(!e)return Z`
        <ha-card>
          <ha-alert alert-type="warning">Entity not available: ${t.entity}</ha-alert>
        </ha-card>
      `;const i=this._computeView(t,e),r=i.showPercentLabel||i.showBar,a=Gt({width:this._width,height:this._height,labelWidth:r?this._labelWidth:0,showTitle:t.show_name,showPercentLabel:i.showPercentLabel,showBar:i.showBar,warningsHeight:i.warnings.length?this._warningsHeight:0}),n=function(t,e){if("ok"!==t.status)return"Power unavailable";if("idle"===t.direction)return"Idle";const i=Dt(t.watts,e);return"charging"===t.direction?`Charging ${i}`:`Discharging ${i}`}(i.power,i.nl),s="ok"===i.reading.status?Nt(i.reading.level,t.low_threshold,t.high_threshold):void 0,o=s?`--bc-glow: var(--bc-${s});`:"",h=[i.name,i.levelText,...i.showBar?[n]:[]].join(", ");return Z`
      <ha-card
        class=${i.interactive?"interactive":""}
        role=${St(i.interactive?"button":void 0)}
        tabindex=${St(i.interactive?"0":void 0)}
        aria-label=${h}
        style=${o}
        @click=${this._handleTap}
        @keydown=${this._handleKeyDown}
      >
        <div class="content">
          ${a.showTitle?this._renderTitle(i):Q}
          ${this._renderGroup(i,a,n)}
          ${i.warnings.length?Z`<div class="warnings">
                  ${i.warnings.map(t=>Z`<ha-alert alert-type="warning">${t}</ha-alert>`)}
                </div>`:Q}
          <div
            class="measure"
            aria-hidden="true"
            data-key=${JSON.stringify([i.measurePercent,i.measurePower,i.nl])}
          >
            ${i.measurePercent.map(t=>Z`<span class="percent">${t}</span>`)}
            ${i.measurePower.map(t=>Z`<span class="power">${t}</span>`)}
          </div>
        </div>
      </ha-card>
    `}_renderTitle(t){const{power:e}=t,i=t.showBar&&"ok"===e.status?Z`<span class="chip flow-${e.direction}" aria-hidden="true">
            <span class="dot"></span>${Zt[e.direction]}
          </span>`:Q;return Z`<div class="title"><span class="name">${t.name}</span>${i}</div>`}_renderGroup(t,e,i){const r=this._config,{reading:a,power:n}=t,s=!e.narrow&&e.labelWidth>0,o=`minmax(0, ${e.bodyWidth}px) auto${s?" auto":""}`,h=s?`min-width: ${e.labelWidth}px; max-width: ${e.labelMaxWidth}px;`:`max-width: ${e.labelMaxWidth}px;`;let l=1;const c=l++,d=e.narrow&&t.showPercentLabel?l++:c,p=t.showBar?l++:0,u=t.showBar&&e.narrow?l++:p,g=e.narrow?"1 / -1":"3",m="ok"===a.status?Nt(a.level,r.low_threshold,r.high_threshold):void 0,f="ok"===n.status?n.direction:"unavailable",b=function(t,e){return"ok"===t.status&&e>0?Math.min(Math.abs(t.watts)/e,1):0}(n,r.max_power??0),v=function(t,e){if("ok"===t.status)return Math.min(e,Math.max(-e,t.watts))}(n,r.max_power??0),_=!e.narrow||e.showPowerBelow;return Z`
      <div
        class="group ${e.narrow?"narrow":""} ${"ok"!==a.status?"unavailable":""} ${m?`level-${m}`:""} flow-${f}"
        style="grid-template-columns: ${o};"
      >
        <div
          class="body"
          style="grid-row: ${c}; grid-column: 1; height: ${e.bodyHeight}px;"
          role="meter"
          aria-label="${t.name} ${t.levelText}"
          aria-valuemin="0"
          aria-valuemax="100"
          aria-valuenow=${St("ok"===a.status?a.level:void 0)}
          aria-valuetext=${St("ok"===a.status?void 0:t.levelText)}
        >
          <div class="inner">
            ${m?Z`<div
                    class="fill band-${m}"
                    style="width: ${"ok"===a.status?a.level:0}%;"
                  ></div>`:Q}
          </div>
        </div>
        <div class="cap-cell" style="grid-row: ${c}; grid-column: 2;">
          <div
            class="cap"
            style="width: ${e.capWidth}px; height: ${e.capHeight}px;"
          ></div>
        </div>
        ${t.showPercentLabel&&(e.narrow||s)?Z`<div
                class="label percent"
                style="grid-row: ${d}; grid-column: ${g}; ${h}"
              >
                ${t.levelText}
              </div>`:Q}
        ${t.showBar?Z`
                <div
                  class="track"
                  style="grid-row: ${p}; grid-column: 1;"
                  role="meter"
                  aria-label=${i}
                  aria-valuemin=${-(r.max_power??0)}
                  aria-valuemax=${r.max_power??0}
                  aria-valuenow=${St(v)}
                  aria-valuetext=${i}
                >
                  <div class="track-inner">
                    ${"charging"===f||"discharging"===f?Z`<div
                            class="bar-fill dir-${f}"
                            style="width: ${50*b}%;"
                          ></div>`:Q}
                  </div>
                </div>
                ${_&&(e.narrow||s)?Z`<div
                        class="label power dir-${f}"
                        style="grid-row: ${u}; grid-column: ${g}; ${h}"
                      >
                        ${function(t,e){return"ok"!==t.status?"—":Dt(t.watts,e)}(n,t.nl)}
                      </div>`:Q}
              `:Q}
      </div>
    `}_handleTap(){this._config&&this.hass?.states[this._config.entity]&&zt(this._config.tap_action)&&n(this,"hass-action",{config:this._config,action:"tap"})}_handleKeyDown(t){"Enter"!==t.key&&" "!==t.key||(t.preventDefault(),this._handleTap())}};Yt.styles=[yt,Ct],o([_t({attribute:!1})],Yt.prototype,"hass",void 0),o([_t({attribute:!1})],Yt.prototype,"layout",void 0),o([wt()],Yt.prototype,"_config",void 0),o([wt()],Yt.prototype,"_width",void 0),o([wt()],Yt.prototype,"_height",void 0),o([wt()],Yt.prototype,"_labelWidth",void 0),o([wt()],Yt.prototype,"_warningsHeight",void 0),Yt=o([ft(i)],Yt),console.info("%c HA-PLUGIN %c v0.2.0 ","color: white; background: #03a9f4; font-weight: 700;","color: #03a9f4; background: white; font-weight: 700;"),a({type:t,name:"Example Card",description:"Shows an entity with its icon, name and state.",preview:!0}),a({type:i,name:"Battery Card",description:"Shows a battery level with a colour band and its charging / discharging power.",preview:!0});
