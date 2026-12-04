import{g as ve,u as Fe,aD as he,r,a1 as M,bk as Be,bl as ye,v as Te,Q as O,R as Ce,bm as Ve,c as U,a as xe,E as we,L as Le,p as Pe,B as Re,aA as Me,n as Ue,b as c,m as I,bn as Ae,aa as De,ag as $e,ah as v,ai as qe,aj as d,az as Ne,an as F,as as W,am as R,ao as _,ap as z}from"./iframe-D8phHAxG.js";import{a as Ee,b as Oe}from"./properties-Qw-O9fbT.js";import{F as u}from"./FSButton-DWPN6ylZ.js";import{F as ie}from"./FSIcon-CZJwt2jm.js";import{_ as ce}from"./FSSpan-5deBeXaD.js";import{F as ue}from"./FSRow-DNEYkt72.js";import{S as Ie}from"./FSCard-D6zrEzCn.js";import{C as We,u as _e}from"./useColors-DVdtQ7FF.js";import{s as Y}from"./css-6AmbDtvG.js";import{m as ze,V as j}from"./VOverlay-CVwyCHaz.js";import{f as Ye}from"./forwardRefs-C-GTDzx5.js";import{m as je,V as Ge}from"./VProgressLinear-r5tY0tfC.js";import{u as He,m as Ke}from"./position-BAtZm6P0.js";import{u as Qe,m as Je}from"./rounded-ClCisKvx.js";import{u as Xe}from"./scopeId-B2G4rueF.js";import{u as Ze,m as ea,g as aa}from"./variant-CfiBIABN.js";import{V as ta}from"./VDefaultsProvider-kvFsUXJ9.js";import{F as V}from"./FSCol-BbYZQNrG.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRouterLink-BSVYE6Pe.js";import"./FSText-BQXKAHto.js";import"./useBreakpoints-8x5inhSQ.js";import"./useSlots-BbVg3zx4.js";import"./attrs-MHE5gvkP.js";import"./VProgressCircular-BFtFwPSB.js";import"./color-B7y0ijVh.js";import"./intersectionObserver-BzXSzSP9.js";import"./size-uXDBcgdp.js";import"./VIcon-CVN2DWbN.js";import"./easing-DY7PVvcf.js";import"./anchor-CvqH9JUs.js";import"./lazy-RonyF57a.js";import"./router-xr1CfVad.js";import"./transition-zBH6gLA1.js";function na(e){const t=M(e());let a=-1;function n(){clearInterval(a)}function s(){n(),Ue(()=>t.value=e())}function p(i){const x=i?getComputedStyle(i):{transitionDuration:.2},b=parseFloat(x.transitionDuration)*1e3||200;if(n(),t.value<=0)return;const w=performance.now();a=window.setInterval(()=>{const L=performance.now()-w+b;t.value=Math.max(e()-L,0),t.value<=0&&n()},b)}return Le(n),{clear:n,time:t,start:p,reset:s}}const oa=Pe({multiLine:Boolean,text:String,timer:[Boolean,String],timeout:{type:[Number,String],default:5e3},vertical:Boolean,...je({location:"bottom"}),...Ke(),...Je(),...ea(),...Me(),...Re(ze({transition:"v-snackbar-transition"}),["persistent","noClickAnimation","scrim","scrollStrategy"])},"VSnackbar"),me=ve()({name:"VSnackbar",props:oa(),emits:{"update:modelValue":e=>!0},setup(e,t){let{slots:a}=t;const n=Fe(e,"modelValue"),{positionClasses:s}=He(e),{scopeId:p}=Xe(),{themeClasses:i}=he(e),{colorClasses:x,colorStyles:b,variantClasses:w}=Ze(e),{roundedClasses:L}=Qe(e),k=na(()=>Number(e.timeout)),A=r(),D=r(),f=M(!1),$=M(0),q=r(),de=we(Ae,void 0);Be(()=>!!de,()=>{const o=ye();Te(()=>{q.value=o.mainStyles.value})}),O(n,S),O(()=>e.timeout,S),Ce(()=>{n.value&&S()});let P=-1;function S(){k.reset(),window.clearTimeout(P);const o=Number(e.timeout);if(!n.value||o===-1)return;const m=Ve(D.value);k.start(m),P=window.setTimeout(()=>{n.value=!1},o)}function pe(){k.reset(),window.clearTimeout(P)}function be(){f.value=!0,pe()}function N(){f.value=!1,S()}function ke(o){$.value=o.touches[0].clientY}function fe(o){Math.abs($.value-o.changedTouches[0].clientY)>50&&(n.value=!1)}function Se(){f.value&&N()}const ge=U(()=>e.location.split(" ").reduce((o,m)=>(o[`v-snackbar--${m}`]=!0,o),{}));return xe(()=>{const o=j.filterProps(e),m=!!(a.default||a.text||e.text);return c(j,I({ref:A,class:["v-snackbar",{"v-snackbar--active":n.value,"v-snackbar--multi-line":e.multiLine&&!e.vertical,"v-snackbar--timer":!!e.timer,"v-snackbar--vertical":e.vertical},ge.value,s.value,e.class],style:[q.value,e.style]},o,{modelValue:n.value,"onUpdate:modelValue":g=>n.value=g,contentProps:I({class:["v-snackbar__wrapper",i.value,x.value,L.value,w.value],style:[b.value],onPointerenter:be,onPointerleave:N},o.contentProps),persistent:!0,noClickAnimation:!0,scrim:!1,scrollStrategy:"none",_disableGlobalStack:!0,onTouchstartPassive:ke,onTouchend:fe,onAfterLeave:Se},p),{default:()=>{var g,E;return[aa(!1,"v-snackbar"),e.timer&&!f.value&&c("div",{key:"timer",class:"v-snackbar__timer"},[c(Ge,{ref:D,color:typeof e.timer=="string"?e.timer:"info",max:e.timeout,"model-value":k.time.value},null)]),m&&c("div",{key:"content",class:"v-snackbar__content",role:"status","aria-live":"polite"},[((g=a.text)==null?void 0:g.call(a))??e.text,(E=a.default)==null?void 0:E.call(a)]),a.actions&&c(ta,{defaults:{VBtn:{variant:"text",ripple:!1,slim:!0}}},{default:()=>[c("div",{class:"v-snackbar__actions"},[a.actions({isActive:n})])]})]},activator:a.activator})}),Ye({},A)}}),ra=De({name:"FSSnackbar",components:{FSButton:u,FSIcon:ie,FSSpan:ce,FSRow:ue},props:{modelValue:{type:Boolean,required:!1,default:!1},text:{type:String,required:!1,default:null},icon:{type:String,required:!1,default:null},color:{type:String,required:!1,default:We.Dark},timeout:{type:Number,required:!1,default:5e3},location:{type:String,required:!1,default:"bottom"},multiLine:{type:Boolean,required:!1,default:!1},closeButton:{type:Boolean,required:!1,default:!1},variant:{type:String,required:!1,default:Ie.Full},borderRadius:{type:[String,Number],required:!1,default:"4px"}},emits:["update:modelValue"],setup(e){const{getColors:t}=_e(),a=U(()=>t(e.color)),n=U(()=>{switch(e.variant){case"standard":return{"--fs-snackbar-border-radius":Y(e.borderRadius),"--fs-snackbar-background-color":a.value.light,"--fs-snackbar-color":a.value.dark};default:return{"--fs-snackbar-border-radius":Y(e.borderRadius),"--fs-snackbar-background-color":a.value.base,"--fs-snackbar-color":a.value.light}}});return{props:e,style:n}}});function sa(e,t,a,n,s,p){return F(),v(me,{class:"fs-snackbar",modelValue:e.props.modelValue,"onUpdate:modelValue":t[1]||(t[1]=i=>e.$emit("update:modelValue",i)),"multi-line":e.props.multiLine,location:e.props.location,timeout:e.props.timeout,style:Ne(e.style)},qe({default:d(()=>[W(e.$slots,"default",{},()=>[c(ue,{align:"center-left",wrap:!1,gap:"12px"},{default:d(()=>[e.props.icon?(F(),v(ie,{key:0},{default:d(()=>[_(z(e.props.icon),1)]),_:1})):R("",!0),e.props.text?(F(),v(ce,{key:1,ellipsis:!e.props.multiLine},{default:d(()=>[_(z(e.props.text),1)]),_:1},8,["ellipsis"])):R("",!0)]),_:1})])]),_:2},[e.$slots.actions||e.props.closeButton?{name:"actions",fn:d(()=>[W(e.$slots,"actions",{},()=>[e.props.closeButton?(F(),v(u,{key:0,icon:"mdi-close",variant:"icon",onClick:t[0]||(t[0]=i=>e.$emit("update:modelValue",!1))})):R("",!0)])]),key:"0"}:void 0]),1032,["modelValue","multi-line","location","timeout","style"])}const l=$e(ra,[["render",sa]]),Ia={title:"Shared/Components/Snackbar",component:l,tags:["autodocs"],argTypes:{...Oe([me],l),...Ee(l)}},h={render:e=>({components:{FSSnackbar:l},setup(){return{args:e}},template:`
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
    `}),args:{text:"This is a longer message that might need multiple lines to display all the information properly. This is a longer message that might need multiple lines to display all the information properly.",icon:"mdi-information",multiLine:!0,closeButton:!0,timeout:7e3}},Wa=["Default","Variations","Positions","WithCustomActions","MultiLine"];var G,H,K;h.parameters={...h.parameters,docs:{...(G=h.parameters)==null?void 0:G.docs,source:{originalSource:`{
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
}`,...(K=(H=h.parameters)==null?void 0:H.docs)==null?void 0:K.source}}};var Q,J,X;B.parameters={...B.parameters,docs:{...(Q=B.parameters)==null?void 0:Q.docs,source:{originalSource:`{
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
}`,...(X=(J=B.parameters)==null?void 0:J.docs)==null?void 0:X.source}}};var Z,ee,ae;y.parameters={...y.parameters,docs:{...(Z=y.parameters)==null?void 0:Z.docs,source:{originalSource:`{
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
}`,...(le=(se=C.parameters)==null?void 0:se.docs)==null?void 0:le.source}}};export{h as Default,C as MultiLine,y as Positions,B as Variations,T as WithCustomActions,Wa as __namedExportsOrder,Ia as default};
