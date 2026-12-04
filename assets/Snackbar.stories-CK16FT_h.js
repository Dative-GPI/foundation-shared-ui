import{g as ve,u as Fe,aB as he,r,a1 as R,bh as Be,bi as ye,v as Te,Q as O,R as Ce,bj as Ve,c as M,a as xe,E as we,L as Le,p as Pe,B as $e,ay as Re,n as Me,b as c,m as I,bk as Ue,ad as qe,ae as Ae,af as v,ag as De,ah as d,aJ as Ne,am as F,ar as W,ak as $,an as _,ao as Y}from"./iframe-DXtIDDGi.js";import{a as Ee,b as Oe}from"./properties-Qw-O9fbT.js";import{F as u}from"./FSButton-k88LjDrh.js";import{F as ie}from"./FSIcon-DgFNltrl.js";import{_ as ce}from"./FSSpan-Bp9Bjgpc.js";import{F as ue}from"./FSRow-BXvpFw5b.js";import{S as Ie}from"./FSCard-C4Y7iaLs.js";import{C as We,u as _e}from"./useColors-DbidNPa-.js";import{s as j}from"./css-J5INed-7.js";import{m as Ye,V as z}from"./VOverlay-DX98QLj3.js";import{f as je}from"./forwardRefs-C-GTDzx5.js";import{m as ze,V as Ge}from"./VProgressLinear-gGu_iJU0.js";import{u as He,m as Je}from"./position-sG3bcYow.js";import{u as Ke,m as Qe}from"./rounded-CS5t-qw8.js";import{u as Xe}from"./scopeId-DehnU50u.js";import{u as Ze,m as ea,g as aa}from"./variant-CHfqLUYb.js";import{V as ta}from"./VDefaultsProvider-DH5p6Q02.js";import{F as V}from"./FSCol-Xbj7V-5e.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRouterLink-CJmS8FXl.js";import"./FSText-CvrXZ9l8.js";import"./useBreakpoints-NU2m1vFX.js";import"./useSlots-DAYNJ7Da.js";import"./VProgressCircular-C78jtxRu.js";import"./color-CiZNKEHW.js";import"./intersectionObserver-DE_1t0jw.js";import"./size-BYy0uziP.js";import"./VIcon-CWz0YBAd.js";import"./easing-DY7PVvcf.js";import"./anchor-DI7QqZxQ.js";import"./lazy-B4swKXLK.js";import"./router-CtsEK4aj.js";import"./transition-9tt8Ko_E.js";function na(e){const t=R(e());let a=-1;function n(){clearInterval(a)}function s(){n(),Me(()=>t.value=e())}function p(i){const x=i?getComputedStyle(i):{transitionDuration:.2},b=parseFloat(x.transitionDuration)*1e3||200;if(n(),t.value<=0)return;const w=performance.now();a=window.setInterval(()=>{const L=performance.now()-w+b;t.value=Math.max(e()-L,0),t.value<=0&&n()},b)}return Le(n),{clear:n,time:t,start:p,reset:s}}const oa=Pe({multiLine:Boolean,text:String,timer:[Boolean,String],timeout:{type:[Number,String],default:5e3},vertical:Boolean,...ze({location:"bottom"}),...Je(),...Qe(),...ea(),...Re(),...$e(Ye({transition:"v-snackbar-transition"}),["persistent","noClickAnimation","scrim","scrollStrategy"])},"VSnackbar"),me=ve()({name:"VSnackbar",props:oa(),emits:{"update:modelValue":e=>!0},setup(e,t){let{slots:a}=t;const n=Fe(e,"modelValue"),{positionClasses:s}=He(e),{scopeId:p}=Xe(),{themeClasses:i}=he(e),{colorClasses:x,colorStyles:b,variantClasses:w}=Ze(e),{roundedClasses:L}=Ke(e),k=na(()=>Number(e.timeout)),U=r(),q=r(),f=R(!1),A=R(0),D=r(),de=we(Ue,void 0);Be(()=>!!de,()=>{const o=ye();Te(()=>{D.value=o.mainStyles.value})}),O(n,S),O(()=>e.timeout,S),Ce(()=>{n.value&&S()});let P=-1;function S(){k.reset(),window.clearTimeout(P);const o=Number(e.timeout);if(!n.value||o===-1)return;const m=Ve(q.value);k.start(m),P=window.setTimeout(()=>{n.value=!1},o)}function pe(){k.reset(),window.clearTimeout(P)}function be(){f.value=!0,pe()}function N(){f.value=!1,S()}function ke(o){A.value=o.touches[0].clientY}function fe(o){Math.abs(A.value-o.changedTouches[0].clientY)>50&&(n.value=!1)}function Se(){f.value&&N()}const ge=M(()=>e.location.split(" ").reduce((o,m)=>(o[`v-snackbar--${m}`]=!0,o),{}));return xe(()=>{const o=z.filterProps(e),m=!!(a.default||a.text||e.text);return c(z,I({ref:U,class:["v-snackbar",{"v-snackbar--active":n.value,"v-snackbar--multi-line":e.multiLine&&!e.vertical,"v-snackbar--timer":!!e.timer,"v-snackbar--vertical":e.vertical},ge.value,s.value,e.class],style:[D.value,e.style]},o,{modelValue:n.value,"onUpdate:modelValue":g=>n.value=g,contentProps:I({class:["v-snackbar__wrapper",i.value,x.value,L.value,w.value],style:[b.value],onPointerenter:be,onPointerleave:N},o.contentProps),persistent:!0,noClickAnimation:!0,scrim:!1,scrollStrategy:"none",_disableGlobalStack:!0,onTouchstartPassive:ke,onTouchend:fe,onAfterLeave:Se},p),{default:()=>{var g,E;return[aa(!1,"v-snackbar"),e.timer&&!f.value&&c("div",{key:"timer",class:"v-snackbar__timer"},[c(Ge,{ref:q,color:typeof e.timer=="string"?e.timer:"info",max:e.timeout,"model-value":k.time.value},null)]),m&&c("div",{key:"content",class:"v-snackbar__content",role:"status","aria-live":"polite"},[((g=a.text)==null?void 0:g.call(a))??e.text,(E=a.default)==null?void 0:E.call(a)]),a.actions&&c(ta,{defaults:{VBtn:{variant:"text",ripple:!1,slim:!0}}},{default:()=>[c("div",{class:"v-snackbar__actions"},[a.actions({isActive:n})])]})]},activator:a.activator})}),je({},U)}}),ra=qe({name:"FSSnackbar",components:{FSButton:u,FSIcon:ie,FSSpan:ce,FSRow:ue},props:{modelValue:{type:Boolean,required:!1,default:!1},text:{type:String,required:!1,default:null},icon:{type:String,required:!1,default:null},color:{type:String,required:!1,default:We.Dark},timeout:{type:Number,required:!1,default:5e3},location:{type:String,required:!1,default:"bottom"},multiLine:{type:Boolean,required:!1,default:!1},closeButton:{type:Boolean,required:!1,default:!1},variant:{type:String,required:!1,default:Ie.Full},borderRadius:{type:[String,Number],required:!1,default:"4px"}},emits:["update:modelValue"],setup(e){const{getColors:t}=_e(),a=M(()=>t(e.color));return{style:M(()=>{switch(e.variant){case"standard":return{"--fs-snackbar-border-radius":j(e.borderRadius),"--fs-snackbar-background-color":a.value.light,"--fs-snackbar-color":a.value.dark};default:return{"--fs-snackbar-border-radius":j(e.borderRadius),"--fs-snackbar-background-color":a.value.base,"--fs-snackbar-color":a.value.light}}})}}});function sa(e,t,a,n,s,p){return F(),v(me,{class:"fs-snackbar",modelValue:e.$props.modelValue,"onUpdate:modelValue":t[1]||(t[1]=i=>e.$emit("update:modelValue",i)),"multi-line":e.$props.multiLine,location:e.$props.location,timeout:e.$props.timeout,style:Ne(e.style)},De({default:d(()=>[W(e.$slots,"default",{},()=>[c(ue,{align:"center-left",wrap:!1,gap:"12px"},{default:d(()=>[e.$props.icon?(F(),v(ie,{key:0},{default:d(()=>[_(Y(e.$props.icon),1)]),_:1})):$("",!0),e.$props.text?(F(),v(ce,{key:1,ellipsis:!e.$props.multiLine},{default:d(()=>[_(Y(e.$props.text),1)]),_:1},8,["ellipsis"])):$("",!0)]),_:1})])]),_:2},[e.$slots.actions||e.$props.closeButton?{name:"actions",fn:d(()=>[W(e.$slots,"actions",{},()=>[e.$props.closeButton?(F(),v(u,{key:0,icon:"mdi-close",variant:"icon",onClick:t[0]||(t[0]=i=>e.$emit("update:modelValue",!1))})):$("",!0)])]),key:"0"}:void 0]),1032,["modelValue","multi-line","location","timeout","style"])}const l=Ae(ra,[["render",sa]]),Oa={title:"Shared/Components/Snackbar",component:l,tags:["autodocs"],argTypes:{...Oe([me],l),...Ee(l)}},h={render:e=>({components:{FSSnackbar:l},setup(){return{args:e}},template:`
      <FSSnackbar
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:!0,text:"This is a snackbar message",icon:"mdi-information",closeButton:!0}},B={render:e=>({components:{FSSnackbar:l,FSButton:u,FSCol:V},setup(){const t=r(!1),a=r(!1),n=r(!1),s=r(!1);return{args:e,snackbar1:t,snackbar2:a,snackbar3:n,snackbar4:s}},template:`
      <FSCol gap="16px">
        <FSButton
          label="Success"
          color="success"
          @click="snackbar1 = true"
        />
        <FSButton
          label="Error"
          color="error"
          @click="snackbar2 = true"
        />
        <FSButton
          label="Warning"
          color="warning"
          @click="snackbar3 = true"
        />
        <FSButton
          label="Standard variant"
          color="primary"
          @click="snackbar4 = true"
        />

        <FSSnackbar
          v-model="snackbar1"
          v-bind="args"
          text="Operation completed successfully!"
          icon="mdi-check-circle"
          color="success"
        />
        <FSSnackbar
          v-model="snackbar2"
          v-bind="args"
          text="An error occurred. Please try again."
          icon="mdi-alert-circle"
          color="error"
        />
        <FSSnackbar
          v-model="snackbar3"
          v-bind="args"
          text="Warning: This action cannot be undone."
          icon="mdi-alert"
          color="warning"
        />
        <FSSnackbar
          v-model="snackbar4"
          v-bind="args"
          text="This is an informational message."
          icon="mdi-information"
          color="primary"
          variant="standard"
        />
      </FSCol>
    `}),args:{closeButton:!0,timeout:5e3}},y={render:e=>({components:{FSSnackbar:l,FSButton:u,FSCol:V},setup(){const t=r(!1),a=r(!1),n=r(!1),s=r(!1);return{args:e,snackbarTop:t,snackbarBottom:a,snackbarTopRight:n,snackbarBottomLeft:s}},template:`
      <FSCol gap="16px">
        <FSButton label="Top" @click="snackbarTop = true" />
        <FSButton label="Bottom" @click="snackbarBottom = true" />
        <FSButton label="Top Right" @click="snackbarTopRight = true" />
        <FSButton label="Bottom Left" @click="snackbarBottomLeft = true" />

        <FSSnackbar
          v-model="snackbarTop"
          v-bind="args"
          text="Message at top"
          location="top"
        />
        <FSSnackbar
          v-model="snackbarBottom"
          v-bind="args"
          text="Message at bottom"
          location="bottom"
        />
        <FSSnackbar
          v-model="snackbarTopRight"
          v-bind="args"
          text="Message at top right"
          location="top right"
        />
        <FSSnackbar
          v-model="snackbarBottomLeft"
          v-bind="args"
          text="Message at bottom left"
          location="bottom left"
        />
      </FSCol>
    `}),args:{closeButton:!0,timeout:3e3}},T={render:e=>({components:{FSSnackbar:l,FSButton:u,FSCol:V},setup(){const t=r(!1);return{args:e,snackbar:t,handleUndo:()=>{alert("Undo clicked!"),t.value=!1}}},template:`
      <FSCol gap="16px">
        <FSButton
          label="Show with action"
          @click="snackbar = true"
        />

        <FSSnackbar
          v-model="snackbar"
          v-bind="args"
        >
          <template #actions>
            <FSButton
              label="UNDO"
              variant="standard"
              @click="handleUndo"
            />
          </template>
        </FSSnackbar>
      </FSCol>
    `}),args:{text:"Item deleted",icon:"mdi-delete",color:"error",timeout:1e4}},C={render:e=>({components:{FSSnackbar:l,FSButton:u,FSCol:V},setup(){const t=r(!1);return{args:e,snackbar:t}},template:`
      <FSCol gap="16px">
        <FSButton
          label="Show multi-line"
          @click="snackbar = true"
        />

        <FSSnackbar
          v-model="snackbar"
          v-bind="args"
        />
      </FSCol>
    `}),args:{text:"This is a longer message that might need multiple lines to display all the information properly. This is a longer message that might need multiple lines to display all the information properly.",icon:"mdi-information",multiLine:!0,closeButton:!0,timeout:7e3}},Ia=["Default","Variations","Positions","WithCustomActions","MultiLine"];var G,H,J;h.parameters={...h.parameters,docs:{...(G=h.parameters)==null?void 0:G.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSSnackbar },
    setup() {
      return { args };
    },
    template: \`
      <FSSnackbar
        v-model="args.modelValue"
        v-bind="args"
      />
    \`,
  }),
  args: {
    modelValue: true,
    text: "This is a snackbar message",
    icon: "mdi-information",
    closeButton: true,
  },
}`,...(J=(H=h.parameters)==null?void 0:H.docs)==null?void 0:J.source}}};var K,Q,X;B.parameters={...B.parameters,docs:{...(K=B.parameters)==null?void 0:K.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSSnackbar, FSButton, FSCol },
    setup() {
      const snackbar1 = ref(false);
      const snackbar2 = ref(false);
      const snackbar3 = ref(false);
      const snackbar4 = ref(false);

      return { args, snackbar1, snackbar2, snackbar3, snackbar4 };
    },
    template: \`
      <FSCol gap="16px">
        <FSButton
          label="Success"
          color="success"
          @click="snackbar1 = true"
        />
        <FSButton
          label="Error"
          color="error"
          @click="snackbar2 = true"
        />
        <FSButton
          label="Warning"
          color="warning"
          @click="snackbar3 = true"
        />
        <FSButton
          label="Standard variant"
          color="primary"
          @click="snackbar4 = true"
        />

        <FSSnackbar
          v-model="snackbar1"
          v-bind="args"
          text="Operation completed successfully!"
          icon="mdi-check-circle"
          color="success"
        />
        <FSSnackbar
          v-model="snackbar2"
          v-bind="args"
          text="An error occurred. Please try again."
          icon="mdi-alert-circle"
          color="error"
        />
        <FSSnackbar
          v-model="snackbar3"
          v-bind="args"
          text="Warning: This action cannot be undone."
          icon="mdi-alert"
          color="warning"
        />
        <FSSnackbar
          v-model="snackbar4"
          v-bind="args"
          text="This is an informational message."
          icon="mdi-information"
          color="primary"
          variant="standard"
        />
      </FSCol>
    \`,
  }),
  args: {
    closeButton: true,
    timeout: 5000,
  },
}`,...(X=(Q=B.parameters)==null?void 0:Q.docs)==null?void 0:X.source}}};var Z,ee,ae;y.parameters={...y.parameters,docs:{...(Z=y.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSSnackbar, FSButton, FSCol },
    setup() {
      const snackbarTop = ref(false);
      const snackbarBottom = ref(false);
      const snackbarTopRight = ref(false);
      const snackbarBottomLeft = ref(false);

      return { args, snackbarTop, snackbarBottom, snackbarTopRight, snackbarBottomLeft };
    },
    template: \`
      <FSCol gap="16px">
        <FSButton label="Top" @click="snackbarTop = true" />
        <FSButton label="Bottom" @click="snackbarBottom = true" />
        <FSButton label="Top Right" @click="snackbarTopRight = true" />
        <FSButton label="Bottom Left" @click="snackbarBottomLeft = true" />

        <FSSnackbar
          v-model="snackbarTop"
          v-bind="args"
          text="Message at top"
          location="top"
        />
        <FSSnackbar
          v-model="snackbarBottom"
          v-bind="args"
          text="Message at bottom"
          location="bottom"
        />
        <FSSnackbar
          v-model="snackbarTopRight"
          v-bind="args"
          text="Message at top right"
          location="top right"
        />
        <FSSnackbar
          v-model="snackbarBottomLeft"
          v-bind="args"
          text="Message at bottom left"
          location="bottom left"
        />
      </FSCol>
    \`,
  }),
  args: {
    closeButton: true,
    timeout: 3000,
  },
}`,...(ae=(ee=y.parameters)==null?void 0:ee.docs)==null?void 0:ae.source}}};var te,ne,oe;T.parameters={...T.parameters,docs:{...(te=T.parameters)==null?void 0:te.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSSnackbar, FSButton, FSCol },
    setup() {
      const snackbar = ref(false);
      const handleUndo = () => {
        alert('Undo clicked!');
        snackbar.value = false;
      };

      return { args, snackbar, handleUndo };
    },
    template: \`
      <FSCol gap="16px">
        <FSButton
          label="Show with action"
          @click="snackbar = true"
        />

        <FSSnackbar
          v-model="snackbar"
          v-bind="args"
        >
          <template #actions>
            <FSButton
              label="UNDO"
              variant="standard"
              @click="handleUndo"
            />
          </template>
        </FSSnackbar>
      </FSCol>
    \`,
  }),
  args: {
    text: "Item deleted",
    icon: "mdi-delete",
    color: "error",
    timeout: 10000,
  },
}`,...(oe=(ne=T.parameters)==null?void 0:ne.docs)==null?void 0:oe.source}}};var re,se,le;C.parameters={...C.parameters,docs:{...(re=C.parameters)==null?void 0:re.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSSnackbar, FSButton, FSCol },
    setup() {
      const snackbar = ref(false);

      return { args, snackbar };
    },
    template: \`
      <FSCol gap="16px">
        <FSButton
          label="Show multi-line"
          @click="snackbar = true"
        />

        <FSSnackbar
          v-model="snackbar"
          v-bind="args"
        />
      </FSCol>
    \`,
  }),
  args: {
    text: "This is a longer message that might need multiple lines to display all the information properly. This is a longer message that might need multiple lines to display all the information properly.",
    icon: "mdi-information",
    multiLine: true,
    closeButton: true,
    timeout: 7000,
  },
}`,...(le=(se=C.parameters)==null?void 0:se.docs)==null?void 0:le.source}}};export{h as Default,C as MultiLine,y as Positions,B as Variations,T as WithCustomActions,Ia as __namedExportsOrder,Oa as default};
