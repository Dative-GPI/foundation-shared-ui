import{ac as V,r as a,ah as b,ao as g,ai as S,ak as G,b as o,A as $}from"./iframe-BWkz3moe.js";import{F as t}from"./FSGradientField-DsxczUy8.js";import{F as C}from"./FSCol-DNgwMTem.js";import{_ as m}from"./FSDivider-zmN1rgDI.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSelectField-CE2XjqVU.js";import"./FSDialogMenu-CzsSacQ0.js";import"./FSCard-x9TF_mlB.js";import"./FSRow-BVT90Aq6.js";import"./css-DthV2IIm.js";import"./useBreakpoints-B_E0ZNeP.js";import"./FSRouterLink-BKlGeId2.js";import"./useColors-BZLP6eyM.js";import"./VProgressCircular-7Xm89zxN.js";import"./color-DNw7zZea.js";import"./intersectionObserver-C_gYZRgl.js";import"./size-MudPYcKk.js";import"./VDialog-CMLC_GJ_.js";import"./VOverlay-DBawod3d.js";import"./easing-DY7PVvcf.js";import"./anchor-BGOO4Sn4.js";import"./lazy-CqqP5H-f.js";import"./router-0W64Gj1q.js";import"./scopeId-CJKzNKrK.js";import"./transition-Du38m7OC.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-S0c_ghjs.js";import"./VDefaultsProvider-DQoZsRbw.js";import"./FSSlideGroup-CYmEhgtF.js";import"./FSButtonNextIcon-BkGGa_q5.js";import"./FSButton-BWu-75nM.js";import"./FSText-C8cGhKZA.js";import"./useSlots-fY0k5LI2.js";import"./FSSpan-DNuaPEmR.js";import"./FSIcon-DylxsUMw.js";import"./VIcon-ni9uYMG4.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-CdRwRqKp.js";import"./index-CxnwP1z-.js";import"./group-D8bX04xK.js";import"./VSlideGroupItem-jxIzabHs.js";import"./FSToggleSet-CdJ2fcpd.js";import"./FSWrapGroup-CY9gkC0Z.js";import"./VInput-CQOh_CcD.js";import"./density-D00MT1Gd.js";import"./FSBaseField-N7mV4Iut.js";import"./FSTextField-Bu7t3PY8.js";import"./useRules-CQH34zgf.js";import"./VTextField-DuQim-hk.js";import"./VField-QqBXE1kS.js";import"./VLabel-DM1p1dGO.js";import"./loader-9F1vTXhP.js";import"./VProgressLinear-D9aOv36K.js";import"./rounded-E0l9Ck73.js";import"./index-Bd-Te2RF.js";import"./FSCheckbox-K534x01d.js";import"./VCheckboxBtn-CKT2KWPV.js";import"./VSelectionControl-DqnJhW3A.js";import"./index-ChQ5F09q.js";import"./FSFadeOut-wvefsOxF.js";import"./FSLoader-Cj_cPNHi.js";import"./elevation-BXbr4dMt.js";import"./FSRadio-Bd9gLhbM.js";import"./VSelect-DBurz_rO.js";import"./VList-Bqf-FEKk.js";import"./border-5am16LL9.js";import"./variant-_rBHkymP.js";import"./VImg-l5EkgzGt.js";import"./VMenu-BrOJIzrE.js";import"./FSColorField-DMH_-lU0.js";import"./FSMenu-CjFA7NeI.js";import"./VBtn-BrCbN3FO.js";import"./position-CbZ1pH02.js";import"./VSlider-C2tr8Qw_.js";import"./VSliderTrack-C2Uk_DD7.js";const D=V({name:"GradientFieldVariations",setup(){const e=a(["#008FFF","#FFFF00"]),r=a(["primary","success"]),p=a(["#FFF000","#FF0000"]),d=a(["#FF0000","#8FA0F0","#8FA000"]);return{value1:e,value2:r,value3:p,value4:d}}});function q(e,r,p,d,B,U){return g(),S(C,null,{default:G(()=>[o(t,{modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=i=>e.value1=i)},null,8,["modelValue"]),o(m),o(t,{modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=i=>e.value2=i),label:e.$tr("ui.examples.required-gradient","Required gradient"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0},null,8,["modelValue","label","description"]),o(m),o(t,{modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=i=>e.value3=i),label:e.$tr("ui.examples.base-gradient-disabled","Base gradient disabled"),disabled:!0},null,8,["modelValue","label"]),o(m),o(t,{modelValue:e.value4,"onUpdate:modelValue":r[3]||(r[3]=i=>e.value4=i),colorCount:3,label:e.$tr("ui.examples.gradient","Gradient")},null,8,["modelValue","label"])]),_:1})}const k=b(D,[["render",q]]),A=`<template>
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
`,Ye={title:"Shared/Components/Input fields/GradientField",component:t,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},n={args:{label:"Gradient",modelValue:["#FF0000","#0000FF"]}},l={render:()=>$(k),parameters:{controls:{disable:!0},docs:{source:{code:A}}}},Ze=["Default","Variations"];var s,u,F;n.parameters={...n.parameters,docs:{...(s=n.parameters)==null?void 0:s.docs,source:{originalSource:`{
  args: {
    label: "Gradient",
    modelValue: ["#FF0000", "#0000FF"]
  }
}`,...(F=(u=n.parameters)==null?void 0:u.docs)==null?void 0:F.source}}};var c,v,f;l.parameters={...l.parameters,docs:{...(c=l.parameters)==null?void 0:c.docs,source:{originalSource:`{
  render: () => h(GradientFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: GradientFieldVariationsSource } } }
}`,...(f=(v=l.parameters)==null?void 0:v.docs)==null?void 0:f.source}}};export{n as Default,l as Variations,Ze as __namedExportsOrder,Ye as default};
