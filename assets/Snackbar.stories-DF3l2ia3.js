import{g as Ve,u as ye,aL as Be,r as l,a4 as M,bF as Te,c3 as Fe,x as we,K,U as xe,c4 as Ee,c as A,a as Pe,G as Le,O as Re,p as Ue,C as Me,aI as Ae,n as We,b as o,m as j,c5 as De,ai as k,an as S,ao as c,ap as qe,aq as m,aG as Ne,au as d,az as H,at as w,av as W,aw as D,B as x}from"./iframe-BNPwdpDM.js";import{a as Ie,b as Oe}from"./properties-BMq2UD_t.js";import{_ as u}from"./FSButton-If7Tyrs8.js";import{_ as de}from"./FSIcon-jVq2Stqv.js";import{_ as pe}from"./FSSpan-BkweY3rZ.js";import{_ as fe}from"./FSRow-C7DTK866.js";import{S as ze}from"./FSCard-DPHiPHiA.js";import{C as q,u as Ge}from"./useColors-E_Q6oA-h.js";import{s as J}from"./css-Cp3D1Kes.js";import{m as Ye,V as Q}from"./VOverlay-CoPB58nf.js";import{f as Ke}from"./forwardRefs-C-GTDzx5.js";import{m as je}from"./location-DlS8qjy2.js";import{u as He,m as Je}from"./position-BQ34b7QR.js";import{u as Qe,m as Xe}from"./rounded-BrsMGifT.js";import{u as Ze}from"./scopeId-C6Tcm7w0.js";import{u as _e,m as en,g as nn}from"./variant-C0YOlNu4.js";import{V as tn}from"./VProgressLinear-uamv-jB8.js";import{V as an}from"./VDefaultsProvider-BqwWm-1I.js";import{F as E}from"./FSCol-XFdQJ_Q2.js";import{_ as on}from"./FSText-DeWK1YgR.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRouterLink-CAS2BZex.js";import"./attrs-MHE5gvkP.js";import"./VProgressCircular-I90Uds2h.js";import"./color-B_cOBvLL.js";import"./intersectionObserver-DbuePb3W.js";import"./size-CCpC8Yt6.js";import"./useBreakpoints-eb6EQl02.js";import"./VIcon-0fn6ndsg.js";import"./useSlots-CDldhK88.js";import"./useTextFonts-DqeYydHx.js";import"./easing-DY7PVvcf.js";import"./anchor-BBlCQvvs.js";import"./lazy-VRuvpWwm.js";import"./router-CT941tmh.js";import"./transition-cS2hT4Jz.js";function rn(e){const n=M(e());let a=-1;function r(){clearInterval(a)}function p(){r(),We(()=>n.value=e())}function f(t){const P=t?getComputedStyle(t):{transitionDuration:.2},g=parseFloat(P.transitionDuration)*1e3||200;if(r(),n.value<=0)return;const L=performance.now();a=window.setInterval(()=>{const R=performance.now()-L+g;n.value=Math.max(e()-R,0),n.value<=0&&r()},g)}return Re(r),{clear:r,time:n,start:f,reset:p}}const sn=Ue({multiLine:Boolean,text:String,timer:[Boolean,String],timeout:{type:[Number,String],default:5e3},vertical:Boolean,...je({location:"bottom"}),...Je(),...Xe(),...en(),...Ae(),...Me(Ye({transition:"v-snackbar-transition"}),["persistent","noClickAnimation","scrim","scrollStrategy"])},"VSnackbar"),be=Ve()({name:"VSnackbar",props:sn(),emits:{"update:modelValue":e=>!0},setup(e,n){let{slots:a}=n;const r=ye(e,"modelValue"),{positionClasses:p}=He(e),{scopeId:f}=Ze(),{themeClasses:t}=Be(e),{colorClasses:P,colorStyles:g,variantClasses:L}=_e(e),{roundedClasses:R}=Qe(e),v=rn(()=>Number(e.timeout)),N=l(),I=l(),$=M(!1),O=M(0),z=l(),ke=Le(De,void 0);Te(()=>!!ke,()=>{const s=Fe();we(()=>{z.value=s.mainStyles.value})}),K(r,C),K(()=>e.timeout,C),xe(()=>{r.value&&C()});let U=-1;function C(){v.reset(),window.clearTimeout(U);const s=Number(e.timeout);if(!r.value||s===-1)return;const b=Ee(I.value);v.start(b),U=window.setTimeout(()=>{r.value=!1},s)}function Se(){v.reset(),window.clearTimeout(U)}function ge(){$.value=!0,Se()}function G(){$.value=!1,C()}function ve(s){O.value=s.touches[0].clientY}function $e(s){Math.abs(O.value-s.changedTouches[0].clientY)>50&&(r.value=!1)}function Ce(){$.value&&G()}const he=A(()=>e.location.split(" ").reduce((s,b)=>(s[`v-snackbar--${b}`]=!0,s),{}));return Pe(()=>{const s=Q.filterProps(e),b=!!(a.default||a.text||e.text);return o(Q,j({ref:N,class:["v-snackbar",{"v-snackbar--active":r.value,"v-snackbar--multi-line":e.multiLine&&!e.vertical,"v-snackbar--timer":!!e.timer,"v-snackbar--vertical":e.vertical},he.value,p.value,e.class],style:[z.value,e.style]},s,{modelValue:r.value,"onUpdate:modelValue":h=>r.value=h,contentProps:j({class:["v-snackbar__wrapper",t.value,P.value,R.value,L.value],style:[g.value],onPointerenter:ge,onPointerleave:G},s.contentProps),persistent:!0,noClickAnimation:!0,scrim:!1,scrollStrategy:"none",_disableGlobalStack:!0,onTouchstartPassive:ve,onTouchend:$e,onAfterLeave:Ce},f),{default:()=>{var h,Y;return[nn(!1,"v-snackbar"),e.timer&&!$.value&&o("div",{key:"timer",class:"v-snackbar__timer"},[o(tn,{ref:I,color:typeof e.timer=="string"?e.timer:"info",max:e.timeout,"model-value":v.time.value},null)]),b&&o("div",{key:"content",class:"v-snackbar__content",role:"status","aria-live":"polite"},[((h=a.text)==null?void 0:h.call(a))??e.text,(Y=a.default)==null?void 0:Y.call(a)]),a.actions&&o(an,{defaults:{VBtn:{variant:"text",ripple:!1,slim:!0}}},{default:()=>[o("div",{class:"v-snackbar__actions"},[a.actions({isActive:r})])]})]},activator:a.activator})}),Ke({},N)}}),ln=k({name:"FSSnackbar",components:{FSButton:u,FSIcon:de,FSSpan:pe,FSRow:fe},props:{modelValue:{type:Boolean,required:!1,default:!1},text:{type:String,required:!1,default:null},icon:{type:String,required:!1,default:null},color:{type:String,required:!1,default:q.Dark},timeout:{type:Number,required:!1,default:5e3},location:{type:String,required:!1,default:"bottom"},multiLine:{type:Boolean,required:!1,default:!1},closeButton:{type:Boolean,required:!1,default:!1},variant:{type:String,required:!1,default:ze.Full},borderRadius:{type:[String,Number],required:!1,default:"4px"}},emits:["update:modelValue"],setup(e){const{getColors:n}=Ge(),a=A(()=>n(e.color)),r=A(()=>{switch(e.variant){case"standard":return{"--fs-snackbar-border-radius":J(e.borderRadius),"--fs-snackbar-background-color":a.value.light,"--fs-snackbar-color":a.value.dark};default:return{"--fs-snackbar-border-radius":J(e.borderRadius),"--fs-snackbar-background-color":a.value.base,"--fs-snackbar-color":a.value.light}}});return{props:e,style:r}}});function un(e,n,a,r,p,f){return d(),c(be,{class:"fs-snackbar",modelValue:e.props.modelValue,"onUpdate:modelValue":n[1]||(n[1]=t=>e.$emit("update:modelValue",t)),"multi-line":e.props.multiLine,location:e.props.location,timeout:e.props.timeout,style:Ne(e.style)},qe({default:m(()=>[H(e.$slots,"default",{},()=>[o(fe,{align:"center-left",wrap:!1,gap:"12px"},{default:m(()=>[e.props.icon?(d(),c(de,{key:0},{default:m(()=>[W(D(e.props.icon),1)]),_:1})):w("",!0),e.props.text?(d(),c(pe,{key:1,ellipsis:!e.props.multiLine},{default:m(()=>[W(D(e.props.text),1)]),_:1},8,["ellipsis"])):w("",!0)]),_:1})])]),_:2},[e.$slots.actions||e.props.closeButton?{name:"actions",fn:m(()=>[H(e.$slots,"actions",{},()=>[e.props.closeButton?(d(),c(u,{key:0,icon:"mdi-close",variant:"icon",onClick:n[0]||(n[0]=t=>e.$emit("update:modelValue",!1))})):w("",!0)])]),key:"0"}:void 0]),1032,["modelValue","multi-line","location","timeout","style"])}const i=S(ln,[["render",un]]),mn=k({name:"SnackbarVariations",setup(){const e=l(!1),n=l(!1),a=l(!1),r=l(!1);return{ColorEnum:q,snackbar1:e,snackbar2:n,snackbar3:a,snackbar4:r}}});function cn(e,n,a,r,p,f){return d(),c(E,{gap:"16px"},{default:m(()=>[o(u,{label:e.$tr("ui.examples.success","Success"),color:e.ColorEnum.Success,onClick:n[0]||(n[0]=t=>e.snackbar1=!0)},null,8,["label","color"]),o(u,{label:e.$tr("ui.examples.error","Error"),color:e.ColorEnum.Error,onClick:n[1]||(n[1]=t=>e.snackbar2=!0)},null,8,["label","color"]),o(u,{label:e.$tr("ui.examples.warning","Warning"),color:e.ColorEnum.Warning,onClick:n[2]||(n[2]=t=>e.snackbar3=!0)},null,8,["label","color"]),o(u,{label:e.$tr("ui.examples.standard-variant","Standard variant"),color:e.ColorEnum.Primary,onClick:n[3]||(n[3]=t=>e.snackbar4=!0)},null,8,["label","color"]),o(i,{modelValue:e.snackbar1,"onUpdate:modelValue":n[4]||(n[4]=t=>e.snackbar1=t),closeButton:!0,timeout:5e3,text:e.$tr("ui.examples.operation-completed-successfully","Operation completed successfully!"),icon:"mdi-check-circle",color:e.ColorEnum.Success},null,8,["modelValue","text","color"]),o(i,{modelValue:e.snackbar2,"onUpdate:modelValue":n[5]||(n[5]=t=>e.snackbar2=t),closeButton:!0,timeout:5e3,text:e.$tr("ui.examples.an-error-occurred-please-try-again","An error occurred. Please try again."),icon:"mdi-alert-circle",color:e.ColorEnum.Error},null,8,["modelValue","text","color"]),o(i,{modelValue:e.snackbar3,"onUpdate:modelValue":n[6]||(n[6]=t=>e.snackbar3=t),closeButton:!0,timeout:5e3,text:e.$tr("ui.examples.warning-this-action-cannot-be-undone","Warning: This action cannot be undone."),icon:"mdi-alert",color:e.ColorEnum.Warning},null,8,["modelValue","text","color"]),o(i,{modelValue:e.snackbar4,"onUpdate:modelValue":n[7]||(n[7]=t=>e.snackbar4=t),closeButton:!0,timeout:5e3,text:e.$tr("ui.examples.this-is-an-informational-message","This is an informational message."),icon:"mdi-information",color:e.ColorEnum.Primary,variant:"standard"},null,8,["modelValue","text","color"])]),_:1})}const dn=S(mn,[["render",cn]]),pn=`<template>
  <FSCol
    gap="16px"
  >
    <FSButton
      :label="$tr('ui.examples.success', 'Success')"
      :color="ColorEnum.Success"
      @click="snackbar1 = true"
    />
    <FSButton
      :label="$tr('ui.examples.error', 'Error')"
      :color="ColorEnum.Error"
      @click="snackbar2 = true"
    />
    <FSButton
      :label="$tr('ui.examples.warning', 'Warning')"
      :color="ColorEnum.Warning"
      @click="snackbar3 = true"
    />
    <FSButton
      :label="$tr('ui.examples.standard-variant', 'Standard variant')"
      :color="ColorEnum.Primary"
      @click="snackbar4 = true"
    />
    <FSSnackbar
      v-model="snackbar1"
      :closeButton="true"
      :timeout="5000"
      :text="$tr('ui.examples.operation-completed-successfully', 'Operation completed successfully!')"
      icon="mdi-check-circle"
      :color="ColorEnum.Success"
    />
    <FSSnackbar
      v-model="snackbar2"
      :closeButton="true"
      :timeout="5000"
      :text="$tr('ui.examples.an-error-occurred-please-try-again', 'An error occurred. Please try again.')"
      icon="mdi-alert-circle"
      :color="ColorEnum.Error"
    />
    <FSSnackbar
      v-model="snackbar3"
      :closeButton="true"
      :timeout="5000"
      :text="$tr('ui.examples.warning-this-action-cannot-be-undone', 'Warning: This action cannot be undone.')"
      icon="mdi-alert"
      :color="ColorEnum.Warning"
    />
    <FSSnackbar
      v-model="snackbar4"
      :closeButton="true"
      :timeout="5000"
      :text="$tr('ui.examples.this-is-an-informational-message', 'This is an informational message.')"
      icon="mdi-information"
      :color="ColorEnum.Primary"
      variant="standard"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "SnackbarVariations",
  setup() {
    const snackbar1 = ref(false);
    const snackbar2 = ref(false);
    const snackbar3 = ref(false);
    const snackbar4 = ref(false);

    return {
      ColorEnum,
      snackbar1,
      snackbar2,
      snackbar3,
      snackbar4
    };
  }
});
<\/script>
`,fn=k({name:"SnackbarPositions",setup(){const e=l(!1),n=l(!1),a=l(!1),r=l(!1);return{snackbarBottom:n,snackbarBottomLeft:r,snackbarTop:e,snackbarTopRight:a}}});function bn(e,n,a,r,p,f){return d(),c(E,{gap:"16px"},{default:m(()=>[o(u,{label:e.$tr("ui.examples.top","Top"),onClick:n[0]||(n[0]=t=>e.snackbarTop=!0)},null,8,["label"]),o(u,{label:e.$tr("ui.examples.bottom","Bottom"),onClick:n[1]||(n[1]=t=>e.snackbarBottom=!0)},null,8,["label"]),o(u,{label:e.$tr("ui.examples.top-right","Top Right"),onClick:n[2]||(n[2]=t=>e.snackbarTopRight=!0)},null,8,["label"]),o(u,{label:e.$tr("ui.examples.bottom-left","Bottom Left"),onClick:n[3]||(n[3]=t=>e.snackbarBottomLeft=!0)},null,8,["label"]),o(i,{modelValue:e.snackbarTop,"onUpdate:modelValue":n[4]||(n[4]=t=>e.snackbarTop=t),closeButton:!0,timeout:3e3,text:e.$tr("ui.examples.message-at-top","Message at top"),location:"top"},null,8,["modelValue","text"]),o(i,{modelValue:e.snackbarBottom,"onUpdate:modelValue":n[5]||(n[5]=t=>e.snackbarBottom=t),closeButton:!0,timeout:3e3,text:e.$tr("ui.examples.message-at-bottom","Message at bottom"),location:"bottom"},null,8,["modelValue","text"]),o(i,{modelValue:e.snackbarTopRight,"onUpdate:modelValue":n[6]||(n[6]=t=>e.snackbarTopRight=t),closeButton:!0,timeout:3e3,text:e.$tr("ui.examples.message-at-top-right","Message at top right"),location:"top right"},null,8,["modelValue","text"]),o(i,{modelValue:e.snackbarBottomLeft,"onUpdate:modelValue":n[7]||(n[7]=t=>e.snackbarBottomLeft=t),closeButton:!0,timeout:3e3,text:e.$tr("ui.examples.message-at-bottom-left","Message at bottom left"),location:"bottom left"},null,8,["modelValue","text"])]),_:1})}const kn=S(fn,[["render",bn]]),Sn=`<template>
  <FSCol
    gap="16px"
  >
    <FSButton
      :label="$tr('ui.examples.top', 'Top')"
      @click="snackbarTop = true"
    />
    <FSButton
      :label="$tr('ui.examples.bottom', 'Bottom')"
      @click="snackbarBottom = true"
    />
    <FSButton
      :label="$tr('ui.examples.top-right', 'Top Right')"
      @click="snackbarTopRight = true"
    />
    <FSButton
      :label="$tr('ui.examples.bottom-left', 'Bottom Left')"
      @click="snackbarBottomLeft = true"
    />
    <FSSnackbar
      v-model="snackbarTop"
      :closeButton="true"
      :timeout="3000"
      :text="$tr('ui.examples.message-at-top', 'Message at top')"
      location="top"
    />
    <FSSnackbar
      v-model="snackbarBottom"
      :closeButton="true"
      :timeout="3000"
      :text="$tr('ui.examples.message-at-bottom', 'Message at bottom')"
      location="bottom"
    />
    <FSSnackbar
      v-model="snackbarTopRight"
      :closeButton="true"
      :timeout="3000"
      :text="$tr('ui.examples.message-at-top-right', 'Message at top right')"
      location="top right"
    />
    <FSSnackbar
      v-model="snackbarBottomLeft"
      :closeButton="true"
      :timeout="3000"
      :text="$tr('ui.examples.message-at-bottom-left', 'Message at bottom left')"
      location="bottom left"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "SnackbarPositions",
  setup() {
    const snackbarTop = ref(false);
    const snackbarBottom = ref(false);
    const snackbarTopRight = ref(false);
    const snackbarBottomLeft = ref(false);

    return {
      snackbarBottom,
      snackbarBottomLeft,
      snackbarTop,
      snackbarTopRight
    };
  }
});
<\/script>
`,gn=k({name:"SnackbarWithCustomActions",setup(){const e=l(!1),n=l(!1);return{ColorEnum:q,snackbar:e,undone:n,handleUndo:()=>{n.value=!0,e.value=!1},show:()=>{n.value=!1,e.value=!0}}}});function vn(e,n,a,r,p,f){return d(),c(E,{gap:"16px"},{default:m(()=>[o(u,{label:e.$tr("ui.examples.show-with-action","Show with action"),onClick:e.show},null,8,["label","onClick"]),e.undone?(d(),c(on,{key:0},{default:m(()=>[W(D(e.$tr("ui.examples.deletion-undone","Deletion undone")),1)]),_:1})):w("",!0),o(i,{modelValue:e.snackbar,"onUpdate:modelValue":n[0]||(n[0]=t=>e.snackbar=t),text:e.$tr("ui.examples.item-deleted","Item deleted"),icon:"mdi-delete",color:e.ColorEnum.Error,timeout:1e4},{actions:m(()=>[o(u,{label:e.$tr("ui.examples.undo","UNDO"),variant:"standard",onClick:e.handleUndo},null,8,["label","onClick"])]),_:1},8,["modelValue","text","color"])]),_:1})}const $n=S(gn,[["render",vn]]),Cn=`<template>
  <FSCol
    gap="16px"
  >
    <FSButton
      :label="$tr('ui.examples.show-with-action', 'Show with action')"
      @click="show"
    />
    <FSText
      v-if="undone"
    >
      {{ $tr("ui.examples.deletion-undone", "Deletion undone") }}
    </FSText>
    <FSSnackbar
      v-model="snackbar"
      :text="$tr('ui.examples.item-deleted', 'Item deleted')"
      icon="mdi-delete"
      :color="ColorEnum.Error"
      :timeout="10000"
    >
      <template
        #actions
      >
        <FSButton
          :label="$tr('ui.examples.undo', 'UNDO')"
          variant="standard"
          @click="handleUndo"
        />
      </template>
    </FSSnackbar>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "SnackbarWithCustomActions",
  setup() {
    const snackbar = ref(false);
    const undone = ref(false);

    const show = (): void => {
      undone.value = false;
      snackbar.value = true;
    };

    const handleUndo = (): void => {
      undone.value = true;
      snackbar.value = false;
    };

    return {
      ColorEnum,
      snackbar,
      undone,
      handleUndo,
      show
    };
  }
});
<\/script>
`,hn=k({name:"SnackbarMultiLine",setup(){return{snackbar:l(!1)}}});function Vn(e,n,a,r,p,f){return d(),c(E,{gap:"16px"},{default:m(()=>[o(u,{label:e.$tr("ui.examples.show-multi-line","Show multi-line"),onClick:n[0]||(n[0]=t=>e.snackbar=!0)},null,8,["label"]),o(i,{modelValue:e.snackbar,"onUpdate:modelValue":n[1]||(n[1]=t=>e.snackbar=t),text:e.$tr("ui.examples.this-is-a-longer-message-that","This is a longer message that might need multiple lines to display all the information properly. This is a longer message that might need multiple lines to display all the information properly."),icon:"mdi-information",multiLine:!0,closeButton:!0,timeout:7e3},null,8,["modelValue","text"])]),_:1})}const yn=S(hn,[["render",Vn]]),Bn=`<template>
  <FSCol
    gap="16px"
  >
    <FSButton
      :label="$tr('ui.examples.show-multi-line', 'Show multi-line')"
      @click="snackbar = true"
    />
    <FSSnackbar
      v-model="snackbar"
      :text="$tr('ui.examples.this-is-a-longer-message-that', 'This is a longer message that might need multiple lines to display all the information properly. This is a longer message that might need multiple lines to display all the information properly.')"
      icon="mdi-information"
      :multiLine="true"
      :closeButton="true"
      :timeout="7000"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "SnackbarMultiLine",
  setup() {
    const snackbar = ref(false);

    return {
      snackbar
    };
  }
});
<\/script>
`,it={title:"Shared/Components/Snackbar",component:i,tags:["autodocs"],argTypes:{...Oe([be],i),...Ie(i)}},V={render:e=>({components:{FSSnackbar:i},setup(){return{args:e}},template:`
      <FSSnackbar
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:!0,text:"This is a snackbar message",icon:"mdi-information",closeButton:!0}},y={render:()=>x(dn),parameters:{controls:{disable:!0},docs:{source:{code:pn}}}},B={render:()=>x(kn),parameters:{controls:{disable:!0},docs:{source:{code:Sn}}}},T={render:()=>x($n),parameters:{controls:{disable:!0},docs:{source:{code:Cn}}}},F={render:()=>x(yn),parameters:{controls:{disable:!0},docs:{source:{code:Bn}}}},ut=["Default","Variations","Positions","WithCustomActions","MultiLine"];var X,Z,_;V.parameters={...V.parameters,docs:{...(X=V.parameters)==null?void 0:X.docs,source:{originalSource:`{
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
}`,...(_=(Z=V.parameters)==null?void 0:Z.docs)==null?void 0:_.source}}};var ee,ne,te;y.parameters={...y.parameters,docs:{...(ee=y.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  render: () => h(SnackbarVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: SnackbarVariationsSource } } }
}`,...(te=(ne=y.parameters)==null?void 0:ne.docs)==null?void 0:te.source}}};var ae,oe,re;B.parameters={...B.parameters,docs:{...(ae=B.parameters)==null?void 0:ae.docs,source:{originalSource:`{
  render: () => h(SnackbarPositions),
  parameters: { controls: { disable: true }, docs: { source: { code: SnackbarPositionsSource } } }
}`,...(re=(oe=B.parameters)==null?void 0:oe.docs)==null?void 0:re.source}}};var se,le,ie;T.parameters={...T.parameters,docs:{...(se=T.parameters)==null?void 0:se.docs,source:{originalSource:`{
  render: () => h(SnackbarWithCustomActions),
  parameters: { controls: { disable: true }, docs: { source: { code: SnackbarWithCustomActionsSource } } }
}`,...(ie=(le=T.parameters)==null?void 0:le.docs)==null?void 0:ie.source}}};var ue,me,ce;F.parameters={...F.parameters,docs:{...(ue=F.parameters)==null?void 0:ue.docs,source:{originalSource:`{
  render: () => h(SnackbarMultiLine),
  parameters: { controls: { disable: true }, docs: { source: { code: SnackbarMultiLineSource } } }
}`,...(ce=(me=F.parameters)==null?void 0:me.docs)==null?void 0:ce.source}}};export{V as Default,F as MultiLine,B as Positions,y as Variations,T as WithCustomActions,ut as __namedExportsOrder,it as default};
