import{af as b,r as a,ak as V,ar as g,al as S,an as G,b as o,B as $}from"./iframe-B2tmmtrZ.js";import{F as t}from"./FSGradientField-DKfq1P7x.js";import{F as C}from"./FSCol-BZAyVGY5.js";import{_ as m}from"./FSDivider-N1Ycm3Ts.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSelectField-BRFjzhKp.js";import"./FSDialogMenu-gPUH6344.js";import"./FSCard-DYwToATe.js";import"./FSRow-D6vQm9fv.js";import"./css-CxUcJr3i.js";import"./useBreakpoints-BgKkZEs2.js";import"./FSRouterLink-DeouOJ8A.js";import"./useColors-CjOonG2V.js";import"./VProgressCircular-B96aqRDH.js";import"./color-e2DXD-Yc.js";import"./intersectionObserver-BrlPWFk0.js";import"./size-IRir-LdZ.js";import"./VDialog-gSNJpmi2.js";import"./VOverlay-DYOTNFiG.js";import"./easing-DY7PVvcf.js";import"./anchor-Bog-mXrk.js";import"./lazy-D97vqFh2.js";import"./router-C8Wtp_U4.js";import"./scopeId-DYV3gx-_.js";import"./transition-DaW3Ir8g.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CKqoqeWT.js";import"./VDefaultsProvider-BhzperQm.js";import"./FSSlideGroup-BTJPcOjB.js";import"./FSButtonNextIcon-CDmmtWzf.js";import"./FSButton-D42lPUoY.js";import"./FSText-CKBDuNBO.js";import"./useSlots-DjUAJY28.js";import"./FSSpan-TFmrMckI.js";import"./FSIcon-NesiT0Qb.js";import"./VIcon-CL07pHB2.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-CNkDJRUT.js";import"./index-D3lThSxs.js";import"./group-B7j21ldN.js";import"./VSlideGroupItem-C9jrYm6-.js";import"./FSToggleSet-1LyIk_HQ.js";import"./FSWrapGroup-C2X7-Gdq.js";import"./VInput-BF5cV1lj.js";import"./density-B3qsT9f1.js";import"./FSBaseField-53jy7ulj.js";import"./useRules-0auqTLxy.js";import"./FSTextField-BBgF_lrl.js";import"./VTextField-B3aleaPU.js";import"./VField-DbBXeuEM.js";import"./VLabel-Bp3pqAvw.js";import"./loader-SqxN3W3c.js";import"./VProgressLinear-D3TGtgUr.js";import"./rounded-B7yX6N47.js";import"./index-C2k4QwqR.js";import"./FSCheckbox-x2EOW7iB.js";import"./VCheckboxBtn-BjqlMOF8.js";import"./VSelectionControl-DGtVOC7r.js";import"./index-D_wKekIb.js";import"./FSFadeOut-Di6Qmclo.js";import"./FSLoader-BXQ5aJwA.js";import"./elevation-DWJKMoZ7.js";import"./FSRadio-BxDu2qIZ.js";import"./VSelect-BXOOyg_h.js";import"./VList-DYNuLI4W.js";import"./border-PimBN43Z.js";import"./variant-CO6FEdyG.js";import"./VImg-Dvfij_oL.js";import"./VMenu-CpaOwXbK.js";import"./FSColorField-BGxXyUbt.js";import"./FSMenu-BXwq5aTE.js";import"./vuetify-CTP8_15k.js";import"./VBtn-DvtzVRRj.js";import"./position-BagPsdaV.js";import"./VSlider-DaNhbrWk.js";import"./VSliderTrack-COXmsPgi.js";const D=b({name:"GradientFieldVariations",setup(){const e=a(["#008FFF","#FFFF00"]),r=a(["primary","success"]),p=a(["#FFF000","#FF0000"]),d=a(["#FF0000","#8FA0F0","#8FA000"]);return{value1:e,value2:r,value3:p,value4:d}}});function q(e,r,p,d,A,U){return g(),S(C,null,{default:G(()=>[o(t,{modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=i=>e.value1=i)},null,8,["modelValue"]),o(m),o(t,{modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=i=>e.value2=i),label:e.$tr("ui.examples.required-gradient","Required gradient"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0},null,8,["modelValue","label","description"]),o(m),o(t,{modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=i=>e.value3=i),label:e.$tr("ui.examples.base-gradient-disabled","Base gradient disabled"),disabled:!0},null,8,["modelValue","label"]),o(m),o(t,{modelValue:e.value4,"onUpdate:modelValue":r[3]||(r[3]=i=>e.value4=i),colorCount:3,label:e.$tr("ui.examples.gradient","Gradient")},null,8,["modelValue","label"])]),_:1})}const k=V(D,[["render",q]]),B=`<template>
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
}`,...(F=(u=n.parameters)==null?void 0:u.docs)==null?void 0:F.source}}};var c,f,v;l.parameters={...l.parameters,docs:{...(c=l.parameters)==null?void 0:c.docs,source:{originalSource:`{
  render: () => h(GradientFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: GradientFieldVariationsSource } } }
}`,...(v=(f=l.parameters)==null?void 0:f.docs)==null?void 0:v.source}}};export{n as Default,l as Variations,_e as __namedExportsOrder,Ze as default};
