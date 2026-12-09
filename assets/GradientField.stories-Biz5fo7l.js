import{ag as b,r as a,ah as V,ao as g,ai as S,ak as G,b as o,B as $}from"./iframe-CpDIKE2Z.js";import{F as t}from"./FSGradientField-qDAZVYF0.js";import{F as C}from"./FSCol-DM-J39u1.js";import{_ as m}from"./FSDivider-BHc_RW7x.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSelectField-D99HLFPL.js";import"./FSDialogMenu-TnD9Fu3j.js";import"./FSCard-Ds5lcq4K.js";import"./FSRow-D5S1YHua.js";import"./css-jWT5Crki.js";import"./useBreakpoints-DKl2tYbW.js";import"./FSRouterLink-Dks8Xst3.js";import"./useColors-XCLOboem.js";import"./VProgressCircular-C-2cwn3Q.js";import"./color-BSsA12K0.js";import"./intersectionObserver-CXRPiDim.js";import"./size-Ch-ygs-7.js";import"./VDialog-DVDVuzKx.js";import"./VOverlay-BbSDkhdW.js";import"./easing-DY7PVvcf.js";import"./anchor-uh2kJOsq.js";import"./lazy-C2Ebb5Qb.js";import"./router-CtJoThph.js";import"./scopeId-DyA9QDIL.js";import"./transition-BWXIfkkm.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-asC3KTIY.js";import"./VDefaultsProvider-LtlPQT8h.js";import"./FSSlideGroup-DT9QXq1I.js";import"./FSButtonNextIcon-nC_vWJfl.js";import"./FSButton-BBG0Vx0J.js";import"./FSText-BYQC3Ic2.js";import"./useSlots-DX8zQT0g.js";import"./FSSpan-BxheYAw6.js";import"./FSIcon-Cv5b5_mw.js";import"./VIcon-CmS8jMLd.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-B0ZZC1ea.js";import"./index-DKawZ-AP.js";import"./group-Yu_s0qwh.js";import"./VSlideGroupItem-gfRf4CJu.js";import"./FSToggleSet-CyGP23wJ.js";import"./FSWrapGroup-BfNYhfLG.js";import"./VInput-DIv0MFvC.js";import"./density-mEOx1O6m.js";import"./FSBaseField-BBLEgP6r.js";import"./useRules-Br0PdBxG.js";import"./FSTextField-DEzcnsux.js";import"./VTextField-CsS79HoX.js";import"./VField-DSzqDrD-.js";import"./VLabel-BwzR5_FK.js";import"./loader-Cmx0CaYu.js";import"./VProgressLinear-EAA7Zgcm.js";import"./rounded-Bk_lWwAF.js";import"./index-D8nFqSiv.js";import"./FSCheckbox-EH6KnLE1.js";import"./VCheckboxBtn-C_Lj4QGL.js";import"./VSelectionControl-Dwtbqw4d.js";import"./index-wFYRIKRa.js";import"./FSFadeOut-dwHSO3Y1.js";import"./FSLoader-aHYATYPz.js";import"./elevation-DDQ2H167.js";import"./FSRadio-CYJjJZsj.js";import"./VSelect-XmCefNUN.js";import"./VList-BNtbePWE.js";import"./border-D4RMkb9B.js";import"./variant-D6nKxsqG.js";import"./VImg-B9p2f7Ku.js";import"./VMenu-D8AKSLLQ.js";import"./FSColorField-B2ofBSIQ.js";import"./FSMenu-Cm1tOsLi.js";import"./vuetify-CTP8_15k.js";import"./VBtn-JuXVAZbc.js";import"./position-CgdnwzZn.js";import"./VSlider-Co5LQ3AW.js";import"./VSliderTrack-Bi5FYMqf.js";const D=b({name:"GradientFieldVariations",setup(){const e=a(["#008FFF","#FFFF00"]),r=a(["primary","success"]),p=a(["#FFF000","#FF0000"]),d=a(["#FF0000","#8FA0F0","#8FA000"]);return{value1:e,value2:r,value3:p,value4:d}}});function q(e,r,p,d,A,U){return g(),S(C,null,{default:G(()=>[o(t,{modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=i=>e.value1=i)},null,8,["modelValue"]),o(m),o(t,{modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=i=>e.value2=i),label:e.$tr("ui.examples.required-gradient","Required gradient"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0},null,8,["modelValue","label","description"]),o(m),o(t,{modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=i=>e.value3=i),label:e.$tr("ui.examples.base-gradient-disabled","Base gradient disabled"),disabled:!0},null,8,["modelValue","label"]),o(m),o(t,{modelValue:e.value4,"onUpdate:modelValue":r[3]||(r[3]=i=>e.value4=i),colorCount:3,label:e.$tr("ui.examples.gradient","Gradient")},null,8,["modelValue","label"])]),_:1})}const k=V(D,[["render",q]]),B=`<template>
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
