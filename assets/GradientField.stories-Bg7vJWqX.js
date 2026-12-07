import{ag as b,r as a,ah as V,ao as g,ai as S,ak as G,b as o,B as $}from"./iframe-Dq1Ehh4q.js";import{F as t}from"./FSGradientField-TDXq7URJ.js";import{F as C}from"./FSCol-DCvxQM3q.js";import{_ as m}from"./FSDivider-CJ76Yo4I.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSelectField-DmA2Z7jU.js";import"./FSDialogMenu-CSBj9yLI.js";import"./FSCard-Clo5ybFh.js";import"./FSRow-DCXGlgzb.js";import"./css-B9V64UKu.js";import"./useBreakpoints-DSuMSXmM.js";import"./FSRouterLink-D8AawwqJ.js";import"./useColors-DxKxWZRM.js";import"./VProgressCircular-inKIda1-.js";import"./color-C6JC4OL3.js";import"./intersectionObserver-BG2eFXjj.js";import"./size-Drv_KcCh.js";import"./VDialog-C1C1bFjM.js";import"./VOverlay-DRGfGomS.js";import"./easing-DY7PVvcf.js";import"./anchor-Blcq0h28.js";import"./lazy-CWGSIwL6.js";import"./router-C2bVSAjt.js";import"./scopeId-eRyiOSUB.js";import"./transition-CRPs7TJ0.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-__XE_iwA.js";import"./VDefaultsProvider-3hTfohez.js";import"./FSSlideGroup-DeDkKPC5.js";import"./FSButtonNextIcon-Db_BwwZw.js";import"./FSButton-D-jQhIIy.js";import"./FSText-LAMX95Ai.js";import"./useSlots-BgZlUOGR.js";import"./FSSpan-Cl21WZfD.js";import"./FSIcon-BmVDCr68.js";import"./VIcon-aOXE7672.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-Bwy46KNo.js";import"./index-Bnthc0We.js";import"./group-D1avFdnx.js";import"./VSlideGroupItem-Ce1r3ksy.js";import"./FSToggleSet-DI8mY3z8.js";import"./FSWrapGroup-CNoApGBX.js";import"./VInput-Df3DLbaP.js";import"./density-RscNfGJd.js";import"./FSBaseField-SQ7FYpq6.js";import"./useRules-TualVcx4.js";import"./FSTextField-BY01MaMW.js";import"./VTextField-BIybgdjo.js";import"./VField-B9oxpiEF.js";import"./VLabel-Fj21kCeb.js";import"./loader-BD12PpZ3.js";import"./VProgressLinear-ApTqAWDa.js";import"./rounded-BXJJwnBn.js";import"./index-DR_ZhA5S.js";import"./FSCheckbox-Cc0AQpPQ.js";import"./VCheckboxBtn-B9BQsQ8L.js";import"./VSelectionControl-CxLpy4f5.js";import"./index-ClEsxbkz.js";import"./FSFadeOut-BYrK3E-v.js";import"./FSLoader-C8EXawyW.js";import"./elevation-DRsS3IpH.js";import"./FSRadio-2HCPmXVZ.js";import"./VSelect-CR9gJ2Wc.js";import"./VList-rGPN1D6f.js";import"./border-DAHdZIq2.js";import"./variant-BMOsf8k7.js";import"./VImg-B1d_uma7.js";import"./VMenu-BqdMWdC_.js";import"./FSColorField-DO3YMs45.js";import"./FSMenu-B985xhsQ.js";import"./vuetify-CTP8_15k.js";import"./VBtn-CreCWYX8.js";import"./position-D4ew7KAM.js";import"./VSlider-CiVqTAWM.js";import"./VSliderTrack-0-w48KTx.js";const D=b({name:"GradientFieldVariations",setup(){const e=a(["#008FFF","#FFFF00"]),r=a(["primary","success"]),p=a(["#FFF000","#FF0000"]),d=a(["#FF0000","#8FA0F0","#8FA000"]);return{value1:e,value2:r,value3:p,value4:d}}});function q(e,r,p,d,A,U){return g(),S(C,null,{default:G(()=>[o(t,{modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=i=>e.value1=i)},null,8,["modelValue"]),o(m),o(t,{modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=i=>e.value2=i),label:e.$tr("ui.examples.required-gradient","Required gradient"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0},null,8,["modelValue","label","description"]),o(m),o(t,{modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=i=>e.value3=i),label:e.$tr("ui.examples.base-gradient-disabled","Base gradient disabled"),disabled:!0},null,8,["modelValue","label"]),o(m),o(t,{modelValue:e.value4,"onUpdate:modelValue":r[3]||(r[3]=i=>e.value4=i),colorCount:3,label:e.$tr("ui.examples.gradient","Gradient")},null,8,["modelValue","label"])]),_:1})}const k=V(D,[["render",q]]),B=`<template>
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
`,Ze={title:"Shared/Components/Input fields/GradientField",component:t,args:{modelValue:["#FF0000","#0000FF"]},tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},n={args:{label:"Gradient"}},l={render:()=>$(k),parameters:{controls:{disable:!0},docs:{source:{code:B}}}},_e=["Default","Variations"];var s,u,F;n.parameters={...n.parameters,docs:{...(s=n.parameters)==null?void 0:s.docs,source:{originalSource:`{
  args: {
    label: "Gradient"
  }
}`,...(F=(u=n.parameters)==null?void 0:u.docs)==null?void 0:F.source}}};var c,v,f;l.parameters={...l.parameters,docs:{...(c=l.parameters)==null?void 0:c.docs,source:{originalSource:`{
  render: () => h(GradientFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: GradientFieldVariationsSource } } }
}`,...(f=(v=l.parameters)==null?void 0:v.docs)==null?void 0:f.source}}};export{n as Default,l as Variations,_e as __namedExportsOrder,Ze as default};
