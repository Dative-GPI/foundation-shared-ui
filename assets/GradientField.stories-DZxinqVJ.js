import{af as b,r as a,ak as V,ar as g,al as S,an as G,b as o,B as $}from"./iframe-N_eZX91G.js";import{F as t}from"./FSGradientField-DxtWbPen.js";import{F as C}from"./FSCol-Bs5xjseE.js";import{_ as m}from"./FSDivider-ByHA7SN3.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSelectField-Brkr7Yey.js";import"./FSDialogMenu-DbR0BLEy.js";import"./FSCard-Ci3-P-3B.js";import"./FSRow-Cr7N7pe6.js";import"./css-B6jVcL5O.js";import"./useBreakpoints-YVsobryZ.js";import"./FSRouterLink-DAiQaDKM.js";import"./useColors-DCqw6_4O.js";import"./VProgressCircular-CFEaSesD.js";import"./color-CcxwSv-O.js";import"./intersectionObserver-BiGmHNAq.js";import"./size-t5A3ubR6.js";import"./VDialog-D-eXikkp.js";import"./VOverlay-7lnC6GMd.js";import"./easing-DY7PVvcf.js";import"./anchor-D411j8ez.js";import"./lazy-EebY3Qgy.js";import"./router-CNMQSaeg.js";import"./scopeId-DwtMSXKN.js";import"./transition-CSCRBuTx.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-QRyaR1iR.js";import"./VDefaultsProvider-C_bkVv5R.js";import"./FSSlideGroup-CFQZMCd2.js";import"./FSButtonNextIcon-Cd2xWu1C.js";import"./FSButton-Bwbj26pX.js";import"./FSText-BdWKA7sD.js";import"./useSlots-BQMmUBEX.js";import"./FSSpan-CxZdmX1U.js";import"./FSIcon-CWXYB0Ys.js";import"./VIcon-D9X-vKoW.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-DKKjo6Gh.js";import"./index-D7R-gjYM.js";import"./group-DGuShm_D.js";import"./VSlideGroupItem-B6mUn909.js";import"./FSToggleSet-gAQs2rm3.js";import"./FSWrapGroup-CnXU9up9.js";import"./VInput-D5Ac0r-T.js";import"./density-CGzq8DKi.js";import"./FSBaseField-DuRXDtZI.js";import"./useRules-D7ZJnK71.js";import"./FSTextField-e7WXZuTj.js";import"./VTextField-BVxLkhu_.js";import"./VField-DBuFvs83.js";import"./VLabel-6P2145jJ.js";import"./loader-CtezURM-.js";import"./VProgressLinear-DlbcXLFo.js";import"./rounded-sbOa14q5.js";import"./index-B9wc0nUu.js";import"./FSCheckbox-CiqnKaCk.js";import"./VCheckboxBtn-DJwN5vLT.js";import"./VSelectionControl-CIDpuITK.js";import"./index-BxcPz0vl.js";import"./FSFadeOut-AVZkGDTU.js";import"./FSLoader-Bi3O1pRM.js";import"./elevation-Bc4__Yqa.js";import"./FSRadio-DnEPaRAg.js";import"./VSelect-C2oiGim3.js";import"./VList-sLt6pqW9.js";import"./border-UxPqMvk7.js";import"./variant-9VfTcORH.js";import"./VImg-CaTLa4no.js";import"./VMenu-DH1VE8XG.js";import"./FSColorField-KUMBTfM_.js";import"./FSMenu-C6z6gl4R.js";import"./vuetify-CTP8_15k.js";import"./VBtn-B0R88T3D.js";import"./position-DiOTyEgo.js";import"./VSlider-B_yV9mlo.js";import"./VSliderTrack-CMB0z27_.js";const D=b({name:"GradientFieldVariations",setup(){const e=a(["#008FFF","#FFFF00"]),r=a(["primary","success"]),p=a(["#FFF000","#FF0000"]),d=a(["#FF0000","#8FA0F0","#8FA000"]);return{value1:e,value2:r,value3:p,value4:d}}});function q(e,r,p,d,A,U){return g(),S(C,null,{default:G(()=>[o(t,{modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=i=>e.value1=i)},null,8,["modelValue"]),o(m),o(t,{modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=i=>e.value2=i),label:e.$tr("ui.examples.required-gradient","Required gradient"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0},null,8,["modelValue","label","description"]),o(m),o(t,{modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=i=>e.value3=i),label:e.$tr("ui.examples.base-gradient-disabled","Base gradient disabled"),disabled:!0},null,8,["modelValue","label"]),o(m),o(t,{modelValue:e.value4,"onUpdate:modelValue":r[3]||(r[3]=i=>e.value4=i),colorCount:3,label:e.$tr("ui.examples.gradient","Gradient")},null,8,["modelValue","label"])]),_:1})}const k=V(D,[["render",q]]),B=`<template>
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
