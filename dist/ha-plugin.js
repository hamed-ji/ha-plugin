const t="example-card",e="example-card-editor",i="battery-card",s="battery-card-editor";function n(t){window.customCards=window.customCards||[],window.customCards.some(e=>e.type===t.type)||window.customCards.push(t)}function r(t,e,i){t.dispatchEvent(new CustomEvent(e,{detail:i,bubbles:!0,composed:!0}))}function o(t){return t.attributes.friendly_name??t.entity_id}function a(t,e,i,s){var n,r=arguments.length,o=r<3?e:null===s?s=Object.getOwnPropertyDescriptor(e,i):s;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)o=Reflect.decorate(t,e,i,s);else for(var a=t.length-1;a>=0;a--)(n=t[a])&&(o=(r<3?n(o):r>3?n(e,i,o):n(e,i))||o);return r>3&&o&&Object.defineProperty(e,i,o),o}"function"==typeof SuppressedError&&SuppressedError;const h=globalThis,l=h.ShadowRoot&&(void 0===h.ShadyCSS||h.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,c=Symbol(),d=new WeakMap;let u=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==c)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(l&&void 0===t){const i=void 0!==e&&1===e.length;i&&(t=d.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&d.set(e,t))}return t}toString(){return this.cssText}};const p=(t,...e)=>{const i=1===t.length?t[0]:e.reduce((e,i,s)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[s+1],t[0]);return new u(i,t,c)},g=l?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new u("string"==typeof t?t:t+"",void 0,c))(e)})(t):t,{is:m,defineProperty:f,getOwnPropertyDescriptor:_,getOwnPropertyNames:y,getOwnPropertySymbols:w,getPrototypeOf:$}=Object,b=globalThis,v=b.trustedTypes,x=v?v.emptyScript:"",A=b.reactiveElementPolyfillSupport,E=(t,e)=>t,S={toAttribute(t,e){switch(e){case Boolean:t=t?x:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},k=(t,e)=>!m(t,e),C={attribute:!0,type:String,converter:S,reflect:!1,useDefault:!1,hasChanged:k};Symbol.metadata??=Symbol("metadata"),b.litPropertyMetadata??=new WeakMap;let P=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=C){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),s=this.getPropertyDescriptor(t,i,e);void 0!==s&&f(this.prototype,t,s)}}static getPropertyDescriptor(t,e,i){const{get:s,set:n}=_(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:s,set(e){const r=s?.call(this);n?.call(this,e),this.requestUpdate(t,r,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??C}static _$Ei(){if(this.hasOwnProperty(E("elementProperties")))return;const t=$(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(E("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(E("properties"))){const t=this.properties,e=[...y(t),...w(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(g(t))}else void 0!==t&&e.push(g(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,e)=>{if(l)t.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const i of e){const e=document.createElement("style"),s=h.litNonce;void 0!==s&&e.setAttribute("nonce",s),e.textContent=i.cssText,t.appendChild(e)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,i);if(void 0!==s&&!0===i.reflect){const n=(void 0!==i.converter?.toAttribute?i.converter:S).toAttribute(e,i.type);this._$Em=t,null==n?this.removeAttribute(s):this.setAttribute(s,n),this._$Em=null}}_$AK(t,e){const i=this.constructor,s=i._$Eh.get(t);if(void 0!==s&&this._$Em!==s){const t=i.getPropertyOptions(s),n="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:S;this._$Em=s;const r=n.fromAttribute(e,t.type);this[s]=r??this._$Ej?.get(s)??r,this._$Em=null}}requestUpdate(t,e,i,s=!1,n){if(void 0!==t){const r=this.constructor;if(!1===s&&(n=this[t]),i??=r.getPropertyOptions(t),!((i.hasChanged??k)(n,e)||i.useDefault&&i.reflect&&n===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:s,wrapped:n},r){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??e??this[t]),!0!==n||void 0!==r)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===s&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,s=this[e];!0!==t||this._$AL.has(e)||void 0===s||this.C(e,void 0,i,s)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};P.elementStyles=[],P.shadowRootOptions={mode:"open"},P[E("elementProperties")]=new Map,P[E("finalized")]=new Map,A?.({ReactiveElement:P}),(b.reactiveElementVersions??=[]).push("2.1.2");const M=globalThis,H=t=>t,O=M.trustedTypes,U=O?O.createPolicy("lit-html",{createHTML:t=>t}):void 0,T="$lit$",R=`lit$${Math.random().toFixed(9).slice(2)}$`,N="?"+R,W=`<${N}>`,z=document,L=()=>z.createComment(""),B=t=>null===t||"object"!=typeof t&&"function"!=typeof t,j=Array.isArray,D="[ \t\n\f\r]",I=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,q=/-->/g,G=/>/g,F=RegExp(`>|${D}(?:([^\\s"'>=/]+)(${D}*=${D}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),K=/'/g,V=/"/g,J=/^(?:script|style|textarea|title)$/i,Y=(t=>(e,...i)=>({_$litType$:t,strings:e,values:i}))(1),Z=Symbol.for("lit-noChange"),Q=Symbol.for("lit-nothing"),X=new WeakMap,tt=z.createTreeWalker(z,129);function et(t,e){if(!j(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==U?U.createHTML(e):e}const it=(t,e)=>{const i=t.length-1,s=[];let n,r=2===e?"<svg>":3===e?"<math>":"",o=I;for(let e=0;e<i;e++){const i=t[e];let a,h,l=-1,c=0;for(;c<i.length&&(o.lastIndex=c,h=o.exec(i),null!==h);)c=o.lastIndex,o===I?"!--"===h[1]?o=q:void 0!==h[1]?o=G:void 0!==h[2]?(J.test(h[2])&&(n=RegExp("</"+h[2],"g")),o=F):void 0!==h[3]&&(o=F):o===F?">"===h[0]?(o=n??I,l=-1):void 0===h[1]?l=-2:(l=o.lastIndex-h[2].length,a=h[1],o=void 0===h[3]?F:'"'===h[3]?V:K):o===V||o===K?o=F:o===q||o===G?o=I:(o=F,n=void 0);const d=o===F&&t[e+1].startsWith("/>")?" ":"";r+=o===I?i+W:l>=0?(s.push(a),i.slice(0,l)+T+i.slice(l)+R+d):i+R+(-2===l?e:d)}return[et(t,r+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),s]};class st{constructor({strings:t,_$litType$:e},i){let s;this.parts=[];let n=0,r=0;const o=t.length-1,a=this.parts,[h,l]=it(t,e);if(this.el=st.createElement(h,i),tt.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(s=tt.nextNode())&&a.length<o;){if(1===s.nodeType){if(s.hasAttributes())for(const t of s.getAttributeNames())if(t.endsWith(T)){const e=l[r++],i=s.getAttribute(t).split(R),o=/([.?@])?(.*)/.exec(e);a.push({type:1,index:n,name:o[2],strings:i,ctor:"."===o[1]?ht:"?"===o[1]?lt:"@"===o[1]?ct:at}),s.removeAttribute(t)}else t.startsWith(R)&&(a.push({type:6,index:n}),s.removeAttribute(t));if(J.test(s.tagName)){const t=s.textContent.split(R),e=t.length-1;if(e>0){s.textContent=O?O.emptyScript:"";for(let i=0;i<e;i++)s.append(t[i],L()),tt.nextNode(),a.push({type:2,index:++n});s.append(t[e],L())}}}else if(8===s.nodeType)if(s.data===N)a.push({type:2,index:n});else{let t=-1;for(;-1!==(t=s.data.indexOf(R,t+1));)a.push({type:7,index:n}),t+=R.length-1}n++}}static createElement(t,e){const i=z.createElement("template");return i.innerHTML=t,i}}function nt(t,e,i=t,s){if(e===Z)return e;let n=void 0!==s?i._$Co?.[s]:i._$Cl;const r=B(e)?void 0:e._$litDirective$;return n?.constructor!==r&&(n?._$AO?.(!1),void 0===r?n=void 0:(n=new r(t),n._$AT(t,i,s)),void 0!==s?(i._$Co??=[])[s]=n:i._$Cl=n),void 0!==n&&(e=nt(t,n._$AS(t,e.values),n,s)),e}class rt{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,s=(t?.creationScope??z).importNode(e,!0);tt.currentNode=s;let n=tt.nextNode(),r=0,o=0,a=i[0];for(;void 0!==a;){if(r===a.index){let e;2===a.type?e=new ot(n,n.nextSibling,this,t):1===a.type?e=new a.ctor(n,a.name,a.strings,this,t):6===a.type&&(e=new dt(n,this,t)),this._$AV.push(e),a=i[++o]}r!==a?.index&&(n=tt.nextNode(),r++)}return tt.currentNode=z,s}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class ot{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,s){this.type=2,this._$AH=Q,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=nt(this,t,e),B(t)?t===Q||null==t||""===t?(this._$AH!==Q&&this._$AR(),this._$AH=Q):t!==this._$AH&&t!==Z&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>j(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==Q&&B(this._$AH)?this._$AA.nextSibling.data=t:this.T(z.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,s="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=st.createElement(et(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(e);else{const t=new rt(s,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=X.get(t.strings);return void 0===e&&X.set(t.strings,e=new st(t)),e}k(t){j(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,s=0;for(const n of t)s===e.length?e.push(i=new ot(this.O(L()),this.O(L()),this,this.options)):i=e[s],i._$AI(n),s++;s<e.length&&(this._$AR(i&&i._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=H(t).nextSibling;H(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class at{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,s,n){this.type=1,this._$AH=Q,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=n,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=Q}_$AI(t,e=this,i,s){const n=this.strings;let r=!1;if(void 0===n)t=nt(this,t,e,0),r=!B(t)||t!==this._$AH&&t!==Z,r&&(this._$AH=t);else{const s=t;let o,a;for(t=n[0],o=0;o<n.length-1;o++)a=nt(this,s[i+o],e,o),a===Z&&(a=this._$AH[o]),r||=!B(a)||a!==this._$AH[o],a===Q?t=Q:t!==Q&&(t+=(a??"")+n[o+1]),this._$AH[o]=a}r&&!s&&this.j(t)}j(t){t===Q?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class ht extends at{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===Q?void 0:t}}class lt extends at{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==Q)}}class ct extends at{constructor(t,e,i,s,n){super(t,e,i,s,n),this.type=5}_$AI(t,e=this){if((t=nt(this,t,e,0)??Q)===Z)return;const i=this._$AH,s=t===Q&&i!==Q||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,n=t!==Q&&(i===Q||s);s&&this.element.removeEventListener(this.name,this,i),n&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class dt{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){nt(this,t)}}const ut=M.litHtmlPolyfillSupport;ut?.(st,ot),(M.litHtmlVersions??=[]).push("3.3.3");const pt=globalThis;class gt extends P{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const s=i?.renderBefore??e;let n=s._$litPart$;if(void 0===n){const t=i?.renderBefore??null;s._$litPart$=n=new ot(e.insertBefore(L(),t),t,void 0,i??{})}return n._$AI(t),n})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Z}}gt._$litElement$=!0,gt.finalized=!0,pt.litElementHydrateSupport?.({LitElement:gt});const mt=pt.litElementPolyfillSupport;mt?.({LitElement:gt}),(pt.litElementVersions??=[]).push("4.2.2");const ft=t=>(e,i)=>{void 0!==i?i.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)},_t={attribute:!0,type:String,converter:S,reflect:!1,hasChanged:k},yt=(t=_t,e,i)=>{const{kind:s,metadata:n}=i;let r=globalThis.litPropertyMetadata.get(n);if(void 0===r&&globalThis.litPropertyMetadata.set(n,r=new Map),"setter"===s&&((t=Object.create(t)).wrapped=!0),r.set(i.name,t),"accessor"===s){const{name:s}=i;return{set(i){const n=e.get.call(this);e.set.call(this,i),this.requestUpdate(s,n,t,!0,i)},init(e){return void 0!==e&&this.C(s,void 0,t,e),e}}}if("setter"===s){const{name:s}=i;return function(i){const n=this[s];e.call(this,i),this.requestUpdate(s,n,t,!0,i)}}throw Error("Unsupported decorator location: "+s)};function wt(t){return(e,i)=>"object"==typeof i?yt(t,e,i):((t,e,i)=>{const s=e.hasOwnProperty(i);return e.constructor.createProperty(i,t),s?Object.getOwnPropertyDescriptor(e,i):void 0})(t,e,i)}function $t(t){return wt({...t,state:!0,attribute:!1})}const bt=p`
  :host {
    display: block;
  }

  ha-card {
    height: 100%;
    box-sizing: border-box;
  }

  .warning {
    padding: 16px;
    color: var(--error-color);
  }

  .name {
    color: var(--primary-text-color);
    font-weight: 500;
  }

  .secondary {
    color: var(--secondary-text-color);
  }
`,vt=p`
  ha-card {
    cursor: pointer;
    padding: 16px;
  }

  ha-card:focus-visible {
    outline: 2px solid var(--primary-color);
  }

  .content {
    display: flex;
    align-items: center;
    gap: 16px;
  }

  ha-state-icon {
    --mdc-icon-size: 32px;
    color: var(--state-icon-color, var(--primary-color));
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
    color: var(--primary-text-color);
  }
`,xt=[{name:"entity",required:!0,selector:{entity:{}}},{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{}},context:{icon_entity:"entity"}},{name:"show_state",selector:{boolean:{}}}],At={entity:"Entity",name:"Name (optional)",icon:"Icon (optional)",show_state:"Show state"};let Et=class extends gt{constructor(){super(...arguments),this._computeLabel=t=>At[t.name]??t.name}setConfig(t){this._config=t}render(){return this.hass&&this._config?Y`
      <ha-form
        .hass=${this.hass}
        .data=${{show_state:!0,...this._config}}
        .schema=${xt}
        .computeLabel=${this._computeLabel}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `:Q}_valueChanged(t){t.stopPropagation(),r(this,"config-changed",{config:t.detail.value})}};a([wt({attribute:!1})],Et.prototype,"hass",void 0),a([$t()],Et.prototype,"_config",void 0),Et=a([ft(e)],Et);let St=class extends gt{static getConfigElement(){return document.createElement(e)}static getStubConfig(t){const e=Object.keys(t.states);return{entity:e.find(t=>t.startsWith("sensor."))??e[0]??""}}setConfig(t){if(!t)throw new Error("Invalid configuration");if(!t.entity)throw new Error("You need to define an entity");this._config={show_state:!0,...t}}getCardSize(){return 2}getGridOptions(){return{columns:6,rows:2,min_columns:3,min_rows:2}}shouldUpdate(t){if(!this._config)return!1;if(t.has("_config"))return!0;const e=t.get("hass");return!e||(e.states[this._config.entity]!==this.hass.states[this._config.entity]||e.themes!==this.hass.themes)}render(){if(!this._config||!this.hass)return Q;const t=this.hass.states[this._config.entity];if(!t)return Y`
        <ha-card>
          <div class="warning">Entity not found: ${this._config.entity}</div>
        </ha-card>
      `;const e=this._config.name||o(t);return Y`
      <ha-card tabindex="0" @click=${this._handleClick} @keydown=${this._handleKeyDown}>
        <div class="content">
          <ha-state-icon
            .hass=${this.hass}
            .stateObj=${t}
            .icon=${this._config.icon}
          ></ha-state-icon>
          <div class="info">
            <span class="name">${e}</span>
            ${this._config.show_state?Y`<span class="state">${function(t,e){const i=t.formatEntityState;if(i)return i(e);const s=e.attributes.unit_of_measurement;return s?`${e.state} ${s}`:e.state}(this.hass,t)}</span>`:Q}
          </div>
        </div>
      </ha-card>
    `}_handleClick(){this._config&&r(this,"hass-more-info",{entityId:this._config.entity})}_handleKeyDown(t){"Enter"!==t.key&&" "!==t.key||(t.preventDefault(),this._handleClick())}};St.styles=[bt,vt],a([wt({attribute:!1})],St.prototype,"hass",void 0),a([$t()],St.prototype,"_config",void 0),St=a([ft(t)],St);const kt=t=>t??Q,Ct=p`
  :host {
    height: 100%;
  }

  ha-card {
    display: flex;
    flex-direction: column;
    padding: 16px;
  }

  ha-card.interactive {
    cursor: pointer;
  }

  ha-card:focus-visible {
    outline: 2px solid var(--primary-color, #03a9f4);
  }

  .content {
    position: relative;
    flex: 1 1 auto;
    min-height: 0;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 8px;
    overflow: hidden;
  }

  .title {
    font-size: 16px;
    font-weight: 500;
    line-height: 24px;
    color: var(--primary-text-color);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    flex: 0 0 auto;
  }

  /* Battery body, cap, label column and indicator bar, sized as one block. */
  .group {
    display: grid;
    justify-content: center;
    align-items: center;
    row-gap: 8px;
    column-gap: 0;
    flex: 0 0 auto;
  }

  .body {
    box-sizing: border-box;
    border: 2px solid var(--primary-color, #03a9f4);
    border-radius: 8px;
    padding: 4px;
    width: 100%;
  }

  .inner {
    height: 100%;
    border-radius: 4px;
    overflow: hidden;
    background: var(--secondary-background-color, #e5e5e5);
  }

  .fill {
    height: 100%;
    border-radius: 4px;
    transition: width 300ms ease;
  }

  .band-low {
    background: var(--error-color, #db4437);
  }

  .band-medium {
    background: var(--warning-color, #ffa600);
  }

  .band-high {
    background: var(--success-color, #43a047);
  }

  .cap-cell {
    display: flex;
    align-items: center;
    padding-inline-start: 4px;
  }

  .cap {
    box-sizing: border-box;
    border: 2px solid var(--primary-color, #03a9f4);
    border-radius: 2px;
  }

  .unavailable .body,
  .unavailable .cap {
    border-color: var(--disabled-text-color, #bdbdbd);
  }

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
  }

  .narrow .label {
    padding-inline-start: 0;
    text-align: center;
    justify-self: center;
    grid-column: 1 / -1;
  }

  .percent {
    font-size: 20px;
    font-weight: 500;
    line-height: 28px;
    color: var(--primary-text-color);
  }

  .power {
    font-size: 12px;
    line-height: 16px;
  }

  .dir-charging {
    color: var(--success-color, #43a047);
  }

  .dir-discharging {
    color: var(--error-color, #db4437);
  }

  .dir-idle {
    color: var(--secondary-text-color, #727272);
  }

  .dir-unavailable {
    color: var(--disabled-text-color, #bdbdbd);
  }

  /* The indicator bar never mirrors: charging is always right of centre. */
  .track {
    direction: ltr;
    position: relative;
    box-sizing: border-box;
    width: 100%;
    height: 20px;
    border-radius: 10px;
    background: var(--secondary-background-color, #e5e5e5);
  }

  .track-inner {
    position: absolute;
    inset: 2px;
  }

  .bar-fill {
    position: absolute;
    top: 0;
    bottom: 0;
    border-radius: 8px;
    transition: width 300ms ease;
  }

  .bar-fill.dir-charging {
    left: 50%;
    background: var(--success-color, #43a047);
  }

  .bar-fill.dir-discharging {
    right: 50%;
    background: var(--error-color, #db4437);
  }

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

  @media (prefers-reduced-motion: reduce) {
    .fill,
    .bar-fill {
      transition: none;
    }
  }
`;var Pt,Mt;!function(t){t.language="language",t.system="system",t.comma_decimal="comma_decimal",t.decimal_comma="decimal_comma",t.space_comma="space_comma",t.none="none"}(Pt||(Pt={})),function(t){t.language="language",t.system="system",t.am_pm="12",t.twenty_four="24"}(Mt||(Mt={}));var Ht=function(t){switch(t.number_format){case Pt.comma_decimal:return["en-US","en"];case Pt.decimal_comma:return["de","es","it"];case Pt.space_comma:return["fr","sv","cs"];case Pt.system:return;default:return t.language}};const Ot={show_name:!0,show_percentage:!0,low_threshold:20,high_threshold:50,tap_action:{action:"more-info"}},Ut=t=>null!=t&&""!==t;function Tt(t,e,i,s){if("number"!=typeof t||!Number.isInteger(t)||t<i||t>s)throw new Error(`${e} must be an integer between ${i} and ${s}`);return t}function Rt(t){return!t||"none"!==t.action}function Nt(t){if("string"!=typeof t)return null;const e=t.trim();if(""===e)return null;const i=Number(e);return Number.isFinite(i)?i:null}function Wt(t){if(null==t)return 1;const e=String(t).trim().toLowerCase();return""===e||"w"===e?1:"kw"===e?1e3:null}function zt(t,e){const i=[t,e].filter(t=>void 0!==t),s=t=>{if(!t)return null;const e=Nt(t.state);if(null===e)return null;const i=Wt(t.unit)??1;return Math.max(0,e)*i},n=s(t),r=s(e);if(i.length>0&&null===n&&null===r)return{status:"unavailable"};const o=function(t){const e=Math.sign(t)*Math.round(Math.abs(t));return 0===e?0:e}((n??0)-(r??0));return{status:"ok",direction:o>0?"charging":o<0?"discharging":"idle",watts:o}}function Lt(t,e){const i={...e,useGrouping:t.useGrouping};try{return new Intl.NumberFormat(t.locale,i)}catch{return new Intl.NumberFormat("en",i)}}function Bt(t,e){return Lt(e,{style:"percent",maximumFractionDigits:0}).format(t/100)}function jt(t,e){const i=Math.round(Math.abs(t));if(i<1e3)return`${Lt(e,{maximumFractionDigits:0}).format(i)} W`;const s=Math.floor((i+50)/100);return`${Lt(e,{minimumFractionDigits:1,maximumFractionDigits:1}).format(s/10)} kW`}const Dt={aspect:3,maxBodyHeight:120,minBodyHeight:16,capGap:4,capMinWidth:6,capWidthRatio:.06,capHeightRatio:.4,labelGap:8,labelMaxRatio:.4,rowGap:8,titleHeight:24,percentLineHeight:28,powerLineHeight:16,trackHeight:20,narrowBreakpoint:200},It=t=>Math.max(Dt.capMinWidth,Dt.capWidthRatio*t);function qt(t){const e=Math.max(0,t.width),i=e<Dt.narrowBreakpoint,s=i?e:Math.floor(e*Dt.labelMaxRatio),n=!i&&t.labelWidth>0,r=n?Math.min(Math.ceil(t.labelWidth),s):0;let o=function(t){const{aspect:e,capGap:i,capMinWidth:s,capWidthRatio:n}=Dt,r=(t-i-s)/e;return r*n<=s?r:(t-i)/(e+n)}(e-(n?Dt.labelGap+r:0)),a=t.showTitle,h=i&&t.showBar;if(Number.isFinite(t.height)){const{rowGap:e}=Dt,s=()=>{let s=0;return a&&(s+=Dt.titleHeight+e),i&&t.showPercentLabel&&(s+=e+Dt.percentLineHeight),t.showBar&&(s+=e+Dt.trackHeight),h&&(s+=e+Dt.powerLineHeight),t.warningsHeight>0&&(s+=e+t.warningsHeight),s},n=()=>Math.min(o,t.height-s());let r=n();r<Dt.minBodyHeight&&a&&(a=!1,r=n()),r<Dt.minBodyHeight&&h&&(h=!1,r=n()),o=r}else o=Math.min(o,Dt.maxBodyHeight);return o=Math.floor(Math.max(Dt.minBodyHeight,o)),{narrow:i,bodyWidth:o*Dt.aspect,bodyHeight:o,capWidth:Math.round(It(o)),capHeight:Math.round(o*Dt.capHeightRatio),labelWidth:r,labelMaxWidth:s,showTitle:a,showPowerBelow:h}}function Gt(t,e){if(t===e)return!0;if("object"!=typeof t||"object"!=typeof e||null===t||null===e)return!1;const i=Object.keys(t),s=Object.keys(e);return i.length===s.length&&i.every(i=>Gt(t[i],e[i]))}const Ft={entity:{filter:{domain:"sensor",device_class:"power"}}},Kt={entity:"Battery level entity",name:"Name (optional)",charging_entity:"Charging power entity (optional)",discharging_entity:"Discharging power entity (optional)",max_power:"Max power (W)",show_name:"Show name",show_percentage:"Show percentage",low_threshold:"Low threshold (%)",high_threshold:"High threshold (%)",tap_action:"Tap action"};let Vt=class extends gt{constructor(){super(...arguments),this._computeLabel=t=>Kt[t.name]??t.name}setConfig(t){this._config=t}render(){if(!this.hass||!this._config)return Q;const t=!(!this._config.charging_entity&&!this._config.discharging_entity);return Y`
      <ha-form
        .hass=${this.hass}
        .data=${{...Ot,...this._config}}
        .schema=${(t=>[{name:"entity",required:!0,selector:{entity:{filter:{domain:"sensor",device_class:"battery"}}}},{name:"name",selector:{text:{}}},{name:"charging_entity",selector:Ft},{name:"discharging_entity",selector:Ft},{name:"max_power",required:t,selector:{number:{min:0,step:"any",mode:"box",unit_of_measurement:"W"}}},{type:"grid",name:"",schema:[{name:"show_name",selector:{boolean:{}}},{name:"show_percentage",selector:{boolean:{}}}]},{type:"grid",name:"",schema:[{name:"low_threshold",selector:{number:{min:0,max:50,step:1,mode:"box"}}},{name:"high_threshold",selector:{number:{min:50,max:100,step:1,mode:"box"}}}]},{name:"tap_action",selector:{ui_action:{default_action:"more-info"}}}])(t)}
        .computeLabel=${this._computeLabel}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}_valueChanged(t){t.stopPropagation();const e=function(t,e,i=Ot){const s={};for(const[n,r]of Object.entries(e))null!=r&&""!==r&&(!(n in t)&&n in i&&Gt(r,i[n])||(s[n]=r));return s}(this._config??{},t.detail.value);this._config=e,r(this,"config-changed",{config:e})}};a([wt({attribute:!1})],Vt.prototype,"hass",void 0),a([$t()],Vt.prototype,"_config",void 0),Vt=a([ft(s)],Vt);let Jt=class extends gt{constructor(){super(...arguments),this._width=0,this._height=1/0,this._labelWidth=0,this._warningsHeight=0}static getConfigElement(){return document.createElement(s)}static getStubConfig(t){const e=Object.keys(t.states).filter(t=>t.startsWith("sensor."));return{entity:e.find(e=>"battery"===t.states[e].attributes.device_class)??e[0]??""}}setConfig(t){this._config=function(t){if(!t||"object"!=typeof t)throw new Error("Invalid configuration");if("string"!=typeof t.entity||""===t.entity.trim())throw new Error("You need to define an entity");const e=Ut(t.low_threshold)?Tt(t.low_threshold,"low_threshold",0,50):Ot.low_threshold,i=Ut(t.high_threshold)?Tt(t.high_threshold,"high_threshold",50,100):Ot.high_threshold;if(e>=i)throw new Error("low_threshold must be less than high_threshold");const s=Ut(t.charging_entity)?String(t.charging_entity):void 0,n=Ut(t.discharging_entity)?String(t.discharging_entity):void 0;let r;if(s||n){if(!Ut(t.max_power))throw new Error("max_power is required when a power entity is set");if("number"!=typeof t.max_power||!Number.isFinite(t.max_power)||t.max_power<=0)throw new Error("max_power must be a positive number");r=t.max_power}const o=Ut(t.name)?String(t.name):void 0,a=t.tap_action&&"object"==typeof t.tap_action?t.tap_action:Ot.tap_action,h={...t};for(const t of["charging_entity","discharging_entity","max_power","name"])delete h[t];return{...h,type:t.type??"",entity:t.entity,...s?{charging_entity:s}:{},...n?{discharging_entity:n}:{},...void 0!==r?{max_power:r}:{},...void 0!==o?{name:o}:{},show_name:!1!==t.show_name,show_percentage:!1!==t.show_percentage,low_threshold:e,high_threshold:i,tap_action:a}}(t)}get _hasPowerEntity(){return!(!this._config?.charging_entity&&!this._config?.discharging_entity)}getCardSize(){return this._hasPowerEntity?3:2}getGridOptions(){return{columns:6,rows:2,min_columns:3,min_rows:this._hasPowerEntity?2:1}}connectedCallback(){super.connectedCallback(),this._resizeObserver??=new ResizeObserver(()=>this._measureSize()),this._resizeObserver.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this._resizeObserver?.disconnect()}firstUpdated(){document.fonts?.ready.then(()=>{this._measureKey=void 0,this.requestUpdate()})}shouldUpdate(t){if(!this._config)return!1;if([...t.keys()].some(t=>"hass"!==t))return!0;const e=t.get("hass");if(!e||!this.hass)return!0;return[this._config.entity,this._config.charging_entity,this._config.discharging_entity].filter(t=>!!t).some(t=>e.states[t]!==this.hass.states[t])||e.themes!==this.hass.themes||e.locale!==this.hass.locale||e.localize!==this.hass.localize}updated(){this._measureSize(),this._measureLabels()}_measureSize(){const t=this.renderRoot.querySelector(".content");if(!t)return;const e=t.clientWidth,i="grid"===this.layout?t.clientHeight:1/0,s=this.renderRoot.querySelector(".warnings"),n=s?s.offsetHeight:0;e!==this._width&&(this._width=e),i!==this._height&&(this._height=i),n!==this._warningsHeight&&(this._warningsHeight=n)}_measureLabels(){const t=this.renderRoot.querySelector(".measure");if(!t)return;const e=`${t.dataset.key??""}|${JSON.stringify(this.hass?.themes??{})}`;if(e===this._measureKey)return;this._measureKey=e;let i=0;t.querySelectorAll("span").forEach(t=>{i=Math.max(i,Math.ceil(t.getBoundingClientRect().width))}),i!==this._labelWidth&&(this._labelWidth=i)}_computeView(t,e){const i=this.hass,s=(n=i.locale)?"none"===n.number_format?{locale:"en",useGrouping:!1}:{locale:Ht(n)??void 0,useGrouping:!0}:{locale:"en",useGrouping:!0};var n;const r=t.name??o(e)??t.entity,a=function(t){if("unavailable"===t)return{status:"unavailable"};const e=Nt(t);if(null===e)return{status:"unknown"};const i=Math.min(100,Math.max(0,e));return{status:"ok",level:Math.round(i)}}(e.state),h="ok"===a.status?Bt(a.level,s):i.localize?.(`state.default.${a.status}`)||("unavailable"===a.status?"Unavailable":"Unknown"),l=function(t){const e=[];for(const i of t)i.exists?null===Wt(i.unit)&&e.push(`Unsupported unit '${String(i.unit)}' for ${i.entityId} (use W or kW)`):e.push(`Entity not available: ${i.entityId}`);return e}([t.charging_entity,t.discharging_entity].filter(t=>!!t).map(t=>({entityId:t,exists:!!i.states[t],unit:i.states[t]?.attributes.unit_of_measurement}))),c=this._hasPowerEntity&&0===l.length,d=t=>t?{state:i.states[t]?.state,unit:i.states[t]?.attributes.unit_of_measurement}:void 0,u=zt(d(t.charging_entity),d(t.discharging_entity)),p=t.show_percentage||"ok"!==a.status,g=[];t.show_percentage&&g.push(Bt(100,s)),"ok"!==a.status&&g.push(h);const m=c&&t.max_power?[jt(10*t.max_power,s),"—"]:[];return{name:r,reading:a,levelText:h,showPercentLabel:p,showBar:c,power:u,warnings:l,interactive:Rt(t.tap_action),nl:s,measurePercent:g,measurePower:m}}render(){if(!this._config||!this.hass)return Q;const t=this._config,e=this.hass.states[t.entity];if(!e)return Y`
        <ha-card>
          <ha-alert alert-type="warning">Entity not available: ${t.entity}</ha-alert>
        </ha-card>
      `;const i=this._computeView(t,e),s=i.showPercentLabel||i.showBar,n=qt({width:this._width,height:this._height,labelWidth:s?this._labelWidth:0,showTitle:t.show_name,showPercentLabel:i.showPercentLabel,showBar:i.showBar,warningsHeight:i.warnings.length?this._warningsHeight:0}),r=function(t,e){if("ok"!==t.status)return"Power unavailable";if("idle"===t.direction)return"Idle";const i=jt(t.watts,e);return"charging"===t.direction?`Charging ${i}`:`Discharging ${i}`}(i.power,i.nl),o=[i.name,i.levelText,...i.showBar?[r]:[]].join(", ");return Y`
      <ha-card
        class=${i.interactive?"interactive":""}
        role=${kt(i.interactive?"button":void 0)}
        tabindex=${kt(i.interactive?"0":void 0)}
        aria-label=${o}
        @click=${this._handleTap}
        @keydown=${this._handleKeyDown}
      >
        <div class="content">
          ${n.showTitle?Y`<div class="title">${i.name}</div>`:Q}
          ${this._renderGroup(i,n,r)}
          ${i.warnings.length?Y`<div class="warnings">
                  ${i.warnings.map(t=>Y`<ha-alert alert-type="warning">${t}</ha-alert>`)}
                </div>`:Q}
          <div
            class="measure"
            aria-hidden="true"
            data-key=${JSON.stringify([i.measurePercent,i.measurePower,i.nl])}
          >
            ${i.measurePercent.map(t=>Y`<span class="percent">${t}</span>`)}
            ${i.measurePower.map(t=>Y`<span class="power">${t}</span>`)}
          </div>
        </div>
      </ha-card>
    `}_renderGroup(t,e,i){const s=this._config,{reading:n,power:r}=t,o=!e.narrow&&e.labelWidth>0,a=`minmax(0, ${e.bodyWidth}px) auto${o?" auto":""}`,h=o?`min-width: ${e.labelWidth}px; max-width: ${e.labelMaxWidth}px;`:`max-width: ${e.labelMaxWidth}px;`;let l=1;const c=l++,d=e.narrow&&t.showPercentLabel?l++:c,u=t.showBar?l++:0,p=t.showBar&&e.narrow?l++:u,g=e.narrow?"1 / -1":"3",m="ok"===n.status?(f=n.level,_=s.low_threshold,y=s.high_threshold,f<_?"low":f>=y?"high":"medium"):void 0;var f,_,y;const w="ok"===r.status?r.direction:"unavailable",$=function(t,e){return"ok"===t.status&&e>0?Math.min(Math.abs(t.watts)/e,1):0}(r,s.max_power??0),b=function(t,e){if("ok"===t.status)return Math.min(e,Math.max(-e,t.watts))}(r,s.max_power??0),v=!e.narrow||e.showPowerBelow;return Y`
      <div
        class="group ${e.narrow?"narrow":""} ${"ok"!==n.status?"unavailable":""}"
        style="grid-template-columns: ${a};"
      >
        <div
          class="body"
          style="grid-row: ${c}; grid-column: 1; height: ${e.bodyHeight}px;"
          role="meter"
          aria-label="${t.name} ${t.levelText}"
          aria-valuemin="0"
          aria-valuemax="100"
          aria-valuenow=${kt("ok"===n.status?n.level:void 0)}
          aria-valuetext=${kt("ok"===n.status?void 0:t.levelText)}
        >
          <div class="inner">
            ${m?Y`<div
                    class="fill band-${m}"
                    style="width: ${"ok"===n.status?n.level:0}%;"
                  ></div>`:Q}
          </div>
        </div>
        <div class="cap-cell" style="grid-row: ${c}; grid-column: 2;">
          <div
            class="cap"
            style="width: ${e.capWidth}px; height: ${e.capHeight}px;"
          ></div>
        </div>
        ${t.showPercentLabel&&(e.narrow||o)?Y`<div
                class="label percent"
                style="grid-row: ${d}; grid-column: ${g}; ${h}"
              >
                ${t.levelText}
              </div>`:Q}
        ${t.showBar?Y`
                <div
                  class="track"
                  style="grid-row: ${u}; grid-column: 1;"
                  role="meter"
                  aria-label=${i}
                  aria-valuemin=${-(s.max_power??0)}
                  aria-valuemax=${s.max_power??0}
                  aria-valuenow=${kt(b)}
                  aria-valuetext=${i}
                >
                  <div class="track-inner">
                    ${"charging"===w||"discharging"===w?Y`<div
                            class="bar-fill dir-${w}"
                            style="width: ${50*$}%;"
                          ></div>`:Q}
                  </div>
                </div>
                ${v&&(e.narrow||o)?Y`<div
                        class="label power dir-${w}"
                        style="grid-row: ${p}; grid-column: ${g}; ${h}"
                      >
                        ${function(t,e){return"ok"!==t.status?"—":jt(t.watts,e)}(r,t.nl)}
                      </div>`:Q}
              `:Q}
      </div>
    `}_handleTap(){this._config&&this.hass?.states[this._config.entity]&&Rt(this._config.tap_action)&&r(this,"hass-action",{config:this._config,action:"tap"})}_handleKeyDown(t){"Enter"!==t.key&&" "!==t.key||(t.preventDefault(),this._handleTap())}};Jt.styles=[bt,Ct],a([wt({attribute:!1})],Jt.prototype,"hass",void 0),a([wt({attribute:!1})],Jt.prototype,"layout",void 0),a([$t()],Jt.prototype,"_config",void 0),a([$t()],Jt.prototype,"_width",void 0),a([$t()],Jt.prototype,"_height",void 0),a([$t()],Jt.prototype,"_labelWidth",void 0),a([$t()],Jt.prototype,"_warningsHeight",void 0),Jt=a([ft(i)],Jt),console.info("%c HA-PLUGIN %c v0.2.0 ","color: white; background: #03a9f4; font-weight: 700;","color: #03a9f4; background: white; font-weight: 700;"),n({type:t,name:"Example Card",description:"Shows an entity with its icon, name and state.",preview:!0}),n({type:i,name:"Battery Card",description:"Shows a battery level with a colour band and its charging / discharging power.",preview:!0});
