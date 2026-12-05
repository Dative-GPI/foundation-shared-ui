import{aa as V,r as a,af as b,am as g,ag as S,ai as G,b as o,A as $}from"./iframe-KZFTAGMf.js";import{F as t}from"./FSGradientField-w9Sa7WNE.js";import{F as C}from"./FSCol-CzZjqlUv.js";import{_ as m}from"./FSDivider-Dh5slcN7.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSelectField-DL7QFBeE.js";import"./FSDialogMenu-C6u2qmbn.js";import"./FSCard-LqSVA9TF.js";import"./FSRow-DVcnl2k7.js";import"./css-CVvFac3y.js";import"./useBreakpoints-7nK3XIqQ.js";import"./FSRouterLink--h6V-zAw.js";import"./useColors-C8eBSsqS.js";import"./VProgressCircular-29htHq2y.js";import"./color-DmKNYxq8.js";import"./intersectionObserver-syuOUpaR.js";import"./size-B6BMzTEx.js";import"./VDialog-C1LRsFjC.js";import"./VOverlay-Dkr046e6.js";import"./easing-DY7PVvcf.js";import"./anchor-D_5xqt-F.js";import"./lazy-BM0yE3kK.js";import"./router-CKNo5HS_.js";import"./scopeId-DdUs0EoG.js";import"./transition-C2AracA3.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DFxnxWDO.js";import"./VDefaultsProvider-BXfKN_KU.js";import"./FSSlideGroup-DAIxHd9P.js";import"./FSButtonNextIcon-CjL6B8DF.js";import"./FSButton-CMhSTukt.js";import"./FSText-Ca9jLGbY.js";import"./useSlots-qGqrcwWi.js";import"./FSSpan-CIM7kD4T.js";import"./FSIcon-BLA9u7Nx.js";import"./VIcon-Bwb25Jjs.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-CrRcS0dW.js";import"./index-CVbvLUfJ.js";import"./group-BkbS6jLU.js";import"./VSlideGroupItem-BCjw-BMt.js";import"./FSToggleSet-Cq4djG_w.js";import"./FSWrapGroup-WpMiwScQ.js";import"./VInput-CTdXMZc1.js";import"./density-DV2rsm8C.js";import"./FSBaseField-De38zAqj.js";import"./FSTextField-CU3c0uHo.js";import"./useRules-Bp52OV5s.js";import"./VTextField-CI-TxZ6q.js";import"./VField-D4AzXiEy.js";import"./VLabel-CIXHvRK9.js";import"./loader-BCF-m7Dd.js";import"./VProgressLinear-Caa_JSHX.js";import"./rounded-Cr2z7dM5.js";import"./index-D7lp_nxB.js";import"./FSCheckbox-DDyIluf4.js";import"./VCheckboxBtn-BGSriAHp.js";import"./VSelectionControl-DYsalvHI.js";import"./index-BPAdyE_c.js";import"./FSFadeOut-BD6t33PG.js";import"./FSLoader-DhPVywrd.js";import"./elevation-CnLPtxZh.js";import"./FSRadio-BKNXvH9G.js";import"./VSelect-Be5VttC5.js";import"./VList-DkWYCSoE.js";import"./border-C461qkgJ.js";import"./variant-DTSXvY1x.js";import"./VImg-4Iou7Fyq.js";import"./VMenu-DuByQwcd.js";import"./FSColorField-DWKcM6ES.js";import"./FSMenu-BOQmIxyq.js";import"./VBtn-CMeOZm7O.js";import"./position-PoBjAqkV.js";import"./VSlider-FTgANlfd.js";import"./VSliderTrack-DcJaKZku.js";const D=V({name:"GradientFieldVariations",setup(){const e=a(["#008FFF","#FFFF00"]),r=a(["primary","success"]),p=a(["#FFF000","#FF0000"]),d=a(["#FF0000","#8FA0F0","#8FA000"]);return{value1:e,value2:r,value3:p,value4:d}}});function q(e,r,p,d,B,U){return g(),S(C,null,{default:G(()=>[o(t,{modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=i=>e.value1=i)},null,8,["modelValue"]),o(m),o(t,{modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=i=>e.value2=i),label:e.$tr("ui.examples.required-gradient","Required gradient"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0},null,8,["modelValue","label","description"]),o(m),o(t,{modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=i=>e.value3=i),label:e.$tr("ui.examples.base-gradient-disabled","Base gradient disabled"),disabled:!0},null,8,["modelValue","label"]),o(m),o(t,{modelValue:e.value4,"onUpdate:modelValue":r[3]||(r[3]=i=>e.value4=i),colorCount:3,label:e.$tr("ui.examples.gradient","Gradient")},null,8,["modelValue","label"])]),_:1})}const A=b(D,[["render",q]]),k=`<template>
  <FSCol>
    <FSGradientField
      v-model="value1"
    />
    <FSDivider />
    <FSGradientField
      v-model="value2"
      :label="$tr('ui.examples.required-gradient', 'Required gradient')"
      :description="$tr('ui.examples.description-for-this-field', 'Description for this field')"
      :required="true"
    />
    <FSDivider />
    <FSGradientField
      v-model="value3"
      :label="$tr('ui.examples.base-gradient-disabled', 'Base gradient disabled')"
      :disabled="true"
    />
    <FSDivider />
    <FSGradientField
      v-model="value4"
      :colorCount="3"
      :label="$tr('ui.examples.gradient', 'Gradient')"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "GradientFieldVariations",
  setup() {
    const value1 = ref(["#008FFF", "#FFFF00"]);
    const value2 = ref(["primary", "success"]);
    const value3 = ref(["#FFF000", "#FF0000"]);
    const value4 = ref(["#FF0000", "#8FA0F0", "#8FA000"]);

    return {
      value1,
      value2,
      value3,
      value4
    };
  }
});
<\/script>
`,Ye={title:"Shared/Components/Input fields/GradientField",component:t,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},n={args:{label:"Gradient",modelValue:["#FF0000","#0000FF"]}},l={render:()=>$(A),parameters:{controls:{disable:!0},docs:{source:{code:k}}}},Ze=["Default","Variations"];var s,u,F;n.parameters={...n.parameters,docs:{...(s=n.parameters)==null?void 0:s.docs,source:{originalSource:`{
  args: {
    label: "Gradient",
    modelValue: ["#FF0000", "#0000FF"]
  }
}`,...(F=(u=n.parameters)==null?void 0:u.docs)==null?void 0:F.source}}};var c,f,v;l.parameters={...l.parameters,docs:{...(c=l.parameters)==null?void 0:c.docs,source:{originalSource:`{
  render: () => h(GradientFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: GradientFieldVariationsSource } } }
}`,...(v=(f=l.parameters)==null?void 0:f.docs)==null?void 0:v.source}}};export{n as Default,l as Variations,Ze as __namedExportsOrder,Ye as default};
