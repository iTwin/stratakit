import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{st as t,t as n}from"./jsx-runtime-Bh_K4F0w.js";import{C as r,S as i,n as a,p as o,r as s,t as c,x as l}from"./DefaultPropsProvider-DdeGHb-y.js";import{t as u}from"./isFocusVisible-CmHL3Ev5.js";import{t as d}from"./useForkRef-SHW0QnMw.js";import{a as f,i as p,o as m,r as h,t as g}from"./useReducedMotion-BVvb8NJN.js";import{n as _,r as v}from"./emotion-react.browser.esm-CT8YhhB6.js";import{t as y}from"./useTheme-DqxTTGZE.js";var b=e(t(),1),x=n();function S(e){return i(`MuiButtonBase`,e)}var C=l(`MuiButtonBase`,[`root`,`disabled`,`focusVisible`]);function w(e){let{focusableWhenDisabled:t,disabled:n,composite:r=!1,tabIndex:i=0,isNativeButton:a}=e,o=r&&t!==!1,s=r&&t===!1;return b.useMemo(()=>{let e={onKeyDown(e){n&&t&&e.key!==`Tab`&&e.preventDefault()}};return r||(e.tabIndex=i,!a&&n&&(e.tabIndex=t?i:-1)),(a&&(t||o)||!a&&n)&&(e[`aria-disabled`]=n),a&&(!t||s)&&(e.disabled=n),e},[r,n,t,o,s,a,i])}var T={};function E(e){let{nativeButton:t,nativeButtonProp:n,internalNativeButton:r=t,allowInferredHostMismatch:i=!1,disabled:a,type:o,hasFormAction:s=!1,tabIndex:c=0,focusableWhenDisabled:l,stopEventPropagation:u=!1,onBeforeKeyDown:d,onBeforeKeyUp:f}=e,p=b.useRef(null),m=l===!0,h=w({focusableWhenDisabled:m,disabled:a,isNativeButton:t,tabIndex:c}),g=b.useCallback(()=>{let e=p.current;return e==null?t:e.tagName===`BUTTON`||!!(e.tagName===`A`&&e.href)},[t]),_=b.useMemo(()=>{let e=m?{}:{tabIndex:a?-1:c};return t?(e.type=o===void 0&&!s?`button`:o,m||(e.disabled=a)):(e.role=`button`,!m&&a&&(e[`aria-disabled`]=a)),m?{...e,...h}:e},[a,m,h,s,t,c,o]);return{getButtonProps:b.useCallback((e=T)=>{let{onClick:t,onKeyDown:n,onKeyUp:r,...i}=e,o=e=>{u&&e.stopPropagation(),a?e.preventDefault():t?.(e)},s=e=>{m&&h.onKeyDown(e),a||(d?.(e),n?.(e),e.defaultMuiPrevented||e.target!==e.currentTarget||g()||(e.key===` `?e.preventDefault():e.key===`Enter`&&(e.preventDefault(),e.currentTarget.click())))},c=e=>{a||(f?.(e),r?.(e),e.defaultMuiPrevented||e.target!==e.currentTarget||g()||e.key!==` `||e.defaultPrevented||e.currentTarget.click())};return{..._,...i,onClick:o,onKeyDown:s,onKeyUp:c}},[_,a,m,h,g,d,f,u]),rootRef:p}}var D=class e{ref={current:null};shouldMount=!1;mounted=null;didMount=!1;setShouldMount=null;static create(){return new e}static use(){let t=f(e.create).current,[n,r]=b.useState(!1);return t.shouldMount=n,t.setShouldMount=r,b.useEffect(t.mountEffect,[n]),t}mount(){return this.mounted||(this.mounted=k(),this.shouldMount=!0,this.setShouldMount(this.shouldMount)),this.mounted}mountEffect=()=>{this.shouldMount&&!this.didMount&&(this.ref.current!==null&&(this.didMount=!0),this.mounted.resolve())};start(...e){this.mount().then(()=>this.ref.current?.start(...e))}stop(...e){this.mount().then(()=>this.ref.current?.stop(...e))}pulsate(...e){this.mount().then(()=>this.ref.current?.pulsate(...e))}};function O(){return D.use()}function k(){let e,t,n=new Promise((n,r)=>{e=n,t=r});return n.resolve=e,n.reject=t,n}function A(e){let{className:t,classes:n,pulsate:i=!1,rippleX:a,rippleY:o,rippleSize:s,in:c,onExited:l,timeout:u}=e,[d,f]=b.useState(!1),p=h(),m=b.useRef(!1),g=b.useRef(l);g.current=l;let _=l!=null,v=r(t,n.ripple,n.rippleVisible,i&&n.ripplePulsate),y={width:s,height:s,top:-(s/2)+o,left:-(s/2)+a},S=r(n.child,d&&n.childLeaving,i&&n.childPulsate);return!c&&!d&&f(!0),b.useEffect(()=>{!c&&_?m.current||(m.current=!0,p.start(u,()=>{m.current=!1,g.current?.()})):(m.current=!1,p.clear())},[p,_,c,u]),(0,x.jsx)(`span`,{className:v,style:y,children:(0,x.jsx)(`span`,{className:S})})}var j=l(`MuiTouchRipple`,[`root`,`ripple`,`rippleVisible`,`ripplePulsate`,`child`,`childLeaving`,`childPulsate`]),M=550,N={},P=[],F=()=>{};function I(e,t){let n=new Set(t),r=new Map,i=[];for(let t of e)n.has(t)?i.length>0&&(r.set(t,i),i=[]):i.push(t);let a=[];for(let e of t){let t=r.get(e);t&&a.push(...t),a.push(e)}return a.push(...i),a}function L({event:e,element:t,center:n}){let r=t?t.getBoundingClientRect():{width:0,height:0,left:0,top:0},i,a;if(n||e===void 0||e.clientX===0&&e.clientY===0||!e.clientX&&!e.touches)i=Math.round(r.width/2),a=Math.round(r.height/2);else{let{clientX:t,clientY:n}=e.touches&&e.touches.length>0?e.touches[0]:e;i=Math.round(t-r.left),a=Math.round(n-r.top)}let o;if(n)o=Math.sqrt((2*r.width**2+r.height**2)/3),o%2==0&&(o+=1);else{let e=Math.max(Math.abs((t?t.clientWidth:0)-i),i)*2+2,n=Math.max(Math.abs((t?t.clientHeight:0)-a),a)*2+2;o=Math.sqrt(e**2+n**2)}return{rippleX:i,rippleY:a,rippleSize:o}}var R=v`
  0% {
    transform: scale(0);
    opacity: 0.1;
  }

  100% {
    transform: scale(1);
    opacity: 0.3;
  }
`,z=v`
  0% {
    opacity: 1;
  }

  100% {
    opacity: 0;
  }
`,B=v`
  0% {
    transform: scale(1);
  }

  50% {
    transform: scale(0.92);
  }

  100% {
    transform: scale(1);
  }
`;function V(e){if(e.motion.reducedMotion===`always`)return null;let t=_`
    &.${j.rippleVisible} {
      animation-name: ${R};
      animation-duration: ${M}ms;
      animation-timing-function: ${e.transitions.easing.easeInOut};
    }

    &.${j.ripplePulsate} {
      animation-duration: ${e.transitions.duration.shorter}ms;
    }

    & .${j.childLeaving} {
      animation-name: ${z};
      animation-duration: ${M}ms;
      animation-timing-function: ${e.transitions.easing.easeInOut};
    }

    & .${j.childPulsate} {
      animation-name: ${B};
      animation-duration: 2500ms;
      animation-timing-function: ${e.transitions.easing.easeInOut};
      animation-iteration-count: infinite;
      animation-delay: 200ms;
    }
  `;return e.motion.reducedMotion===`system`?_`
      @media (prefers-reduced-motion: no-preference) {
        ${t}
      }
    `:t}var H=s(`span`,{name:`MuiTouchRipple`,slot:`Root`})({overflow:`hidden`,pointerEvents:`none`,position:`absolute`,zIndex:0,top:0,right:0,bottom:0,left:0,borderRadius:`inherit`}),ee=s(A,{name:`MuiTouchRipple`,slot:`Ripple`})`
  opacity: 0;
  position: absolute;

  &.${j.rippleVisible} {
    opacity: 0.3;
    transform: scale(1);
  }

  /*
   * Order matters: 'child', 'childLeaving' and 'childPulsate' apply to the same
   * element with equal specificity, so the later rule wins. 'child' must come
   * before 'childLeaving' so the leaving 'opacity: 0' takes precedence. A focus
   * (pulsate) ripple keeps 'pulsateKeyframe' (no opacity animation) on exit, so
   * it relies on this static 'opacity: 0' to disappear on blur instead of
   * lingering until removal.
   */
  & .${j.child} {
    opacity: 1;
    display: block;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    background-color: currentColor;
  }

  & .${j.childLeaving} {
    opacity: 0;
  }

  & .${j.childPulsate} {
    position: absolute;
    /* @noflip */
    left: 0px;
    top: 0;
  }

  ${({theme:e})=>V(e)}
`,te=b.forwardRef(function(e,t){let n=c({props:e,name:`MuiTouchRipple`}),i=y(),a=g(i.motion.reducedMotion,!1),{center:o=!1,classes:s=N,className:l,...u}=n,[d,f]=b.useState({items:P,order:P}),_=d.items,v=b.useRef(0),S=b.useRef(null),C=b.useRef(!1);p(()=>(C.current=!0,()=>{C.current=!1})),b.useEffect(()=>{S.current&&=(S.current(),null)},[_]);let w=b.useRef(!1),T=h(),E=b.useRef(null),D=b.useRef(null),O=m(e=>{C.current&&f(t=>{let n=t.items.filter(t=>t.key!==e);return{items:n,order:I(t.order.filter(t=>t!==e),n.filter(e=>!e.exiting).map(e=>e.key))}})}),k=m(e=>{let{pulsate:t,rippleX:n,rippleY:r,rippleSize:i,cb:a}=e,o=v.current;v.current+=1,f(e=>{let a=[...e.items,{key:o,pulsate:t,rippleX:n,rippleY:r,rippleSize:i,exiting:!1}];return{items:a,order:I(e.order,a.filter(e=>!e.exiting).map(e=>e.key))}}),S.current=a}),A=m((e=N,t=N,n=F)=>{let{pulsate:r=!1,center:i=o||t.pulsate,fakeElement:a=!1}=t;if(e?.type===`mousedown`&&w.current){w.current=!1;return}e?.type===`touchstart`&&(w.current=!0);let{rippleX:s,rippleY:c,rippleSize:l}=L({event:e,element:a?null:D.current,center:i});e?.touches?E.current===null&&(E.current=()=>{k({pulsate:r,rippleX:s,rippleY:c,rippleSize:l,cb:n})},T.start(80,()=>{E.current&&=(E.current(),null)})):k({pulsate:r,rippleX:s,rippleY:c,rippleSize:l,cb:n})}),R=m(()=>{A(N,{pulsate:!0})}),z=m((e,t)=>{T.clear(),e?.type===`touchend`&&E.current?(E.current(),E.current=null,T.start(0,()=>{z(e,t)})):(E.current=null,f(e=>{let t=e.items.findIndex(e=>!e.exiting);if(t===-1)return e;let n=e.items.slice();return n[t]={...n[t],exiting:!0},{items:n,order:I(e.order,n.filter(e=>!e.exiting).map(e=>e.key))}}),S.current=t)});b.useImperativeHandle(t,()=>({pulsate:R,start:A,stop:z}),[R,A,z]);let B=new Map(_.map(e=>[e.key,e])),V=d.order.map(e=>B.get(e)).filter(Boolean);return(0,x.jsx)(H,{className:r(j.root,s.root,l),ref:D,...u,children:V.map(e=>(0,x.jsx)(ee,{classes:{ripple:r(s.ripple,j.ripple),rippleVisible:r(s.rippleVisible,j.rippleVisible),ripplePulsate:r(s.ripplePulsate,j.ripplePulsate),child:r(s.child,j.child),childLeaving:r(s.childLeaving,j.childLeaving),childPulsate:r(s.childPulsate,j.childPulsate)},timeout:a.shouldReduceMotion?0:M,pulsate:e.pulsate,rippleX:e.rippleX,rippleY:e.rippleY,rippleSize:e.rippleSize,in:!e.exiting,onExited:()=>O(e.key)},e.key))})}),ne=e=>{let{disabled:t,focusVisible:n,focusVisibleClassName:r,suppressFocusVisible:i,classes:a}=e,s=o({root:[`root`,t&&`disabled`,n&&!i&&`focusVisible`]},S,a);return n&&!i&&r&&(s.root+=` ${r}`),s},re=s(`button`,{name:`MuiButtonBase`,slot:`Root`})(a(({theme:e})=>({display:`inline-flex`,alignItems:`center`,justifyContent:`center`,position:`relative`,boxSizing:`border-box`,WebkitTapHighlightColor:`transparent`,backgroundColor:`transparent`,outline:0,border:0,margin:0,borderRadius:0,padding:0,cursor:`pointer`,userSelect:`none`,verticalAlign:`middle`,MozAppearance:`none`,WebkitAppearance:`none`,textDecoration:`none`,color:`inherit`,"&::-moz-focus-inner":{borderStyle:`none`},[`&.${C.disabled}`]:{pointerEvents:`none`,cursor:`default`},"@media print":{colorAdjust:`exact`},variants:[{props:{internalDisabledThemeFocusVisible:!1},style:e.focusVisible&&{[`&.${C.focusVisible}`]:e.focusVisible}}]}))),U=b.forwardRef(function(e,t){let n=c({props:e,name:`MuiButtonBase`}),{action:i,centerRipple:a=!1,children:o,className:s,component:l=`button`,disabled:f=!1,disableRipple:p=!1,disableTouchRipple:h=!1,focusRipple:g=!1,focusVisibleClassName:_,focusableWhenDisabled:v,suppressFocusVisible:y=!1,internalNativeButton:S,internalDisabledThemeFocusVisible:C=!1,LinkComponent:w=`a`,nativeButton:T,onBlur:D,onClick:k,onContextMenu:A,onDragLeave:j,onFocus:M,onFocusVisible:N,onKeyDown:P,onKeyUp:F,onMouseDown:I,onMouseLeave:L,onMouseUp:R,onTouchEnd:z,onTouchMove:B,onTouchStart:V,tabIndex:H=0,TouchRippleProps:ee,touchRippleRef:U,type:ie,...G}=n,K=!!(G.href||G.to),ae=!!G.formAction,q=l;q===`button`&&K&&(q=w);let J=typeof q==`string`?q===`button`:S??!1,oe=T??J,Y=O(),se=d(Y.ref,U),[X,Z]=b.useState(!1);(f||y)&&X&&Z(!1);let ce=m(e=>{g&&!e.repeat&&X&&e.key===` `&&Y.stop(e,()=>{Y.start(e)})}),le=m(e=>{g&&e.key===` `&&X&&!e.defaultPrevented&&Y.stop(e,()=>{Y.pulsate(e)})}),{getButtonProps:ue,rootRef:Q}=E({nativeButton:oe,nativeButtonProp:T,internalNativeButton:J,allowInferredHostMismatch:K||typeof q==`string`,disabled:f,type:ie,hasFormAction:ae,tabIndex:H,onBeforeKeyDown:ce,onBeforeKeyUp:le}),{onClick:de,onKeyDown:fe,onKeyUp:pe,...me}=ue({onClick:k,onKeyDown:P,onKeyUp:F});b.useImperativeHandle(i,()=>({focusVisible:()=>{Z(!0),Q.current.focus()}}),[Q]);let he=Y.shouldMount&&!p&&!f;b.useEffect(()=>{X&&g&&!p&&Y.pulsate()},[p,g,X,Y]);let ge=W(Y,`start`,I,h),_e=W(Y,`stop`,A,h),ve=W(Y,`stop`,j,h),ye=W(Y,`stop`,R,h),be=W(Y,`stop`,e=>{X&&e.preventDefault(),L&&L(e)},h),xe=W(Y,`start`,V,h),Se=W(Y,`stop`,z,h),Ce=W(Y,`stop`,B,h),we=W(Y,`stop`,e=>{u(e.target)||Z(!1),D&&D(e)},!1),Te=m(e=>{Q.current||=e.currentTarget,!y&&u(e.target)&&(Z(!0),N&&N(e)),M&&M(e)}),$={};K&&($.tabIndex=f?-1:H,f&&($[`aria-disabled`]=f),$.type=ie);let Ee=d(t,Q),De={...n,centerRipple:a,component:l,disabled:f,disableRipple:p,disableTouchRipple:h,focusRipple:g,suppressFocusVisible:y,tabIndex:H,focusVisible:X,internalDisabledThemeFocusVisible:C},Oe=ne(De);return(0,x.jsxs)(re,{as:q,className:r(Oe.root,s),ownerState:De,onBlur:we,onClick:de,onContextMenu:_e,onFocus:Te,onKeyDown:fe,onKeyUp:pe,onMouseDown:ge,onMouseLeave:be,onMouseUp:ye,onDragLeave:ve,onTouchEnd:Se,onTouchMove:Ce,onTouchStart:xe,ref:Ee,...K?$:me,...G,children:[o,he?(0,x.jsx)(te,{ref:se,center:a,...ee}):null]})});function W(e,t,n,r=!1){return m(i=>(n&&n(i),r||e[t](i),!0))}export{C as n,U as t};