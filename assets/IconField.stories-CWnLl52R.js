import{ag as h,r as l,al as V,as as $,am as R,ao as t,b as r,at as D,au as k,B as w}from"./iframe-CHdT1Dsh.js";import i from"./FSIconField-C1j7tjw3.js";import{C as U}from"./useColors-DcO9tLdB.js";import{F as q}from"./FSCol-TykoByYv.js";import{_ as m}from"./FSDivider-Bm8htLy0.js";import{I as T}from"./rules-7FPFoI0X.js";import{_ as W}from"./FSForm-PocPT40Q.js";import{_ as B}from"./FSRow-C4Mzg3R8.js";import{_ as x}from"./FSText-jkujOz3O.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-B1k-Lysj.js";import"./FSSlideGroup-DdW0G3s5.js";import"./FSButtonNextIcon-C1m9zoxz.js";import"./FSButton-DE2717xg.js";import"./FSRouterLink-5wM8jwoh.js";import"./FSSpan-DOgtGiXg.js";import"./useSlots-C9B7MCtF.js";import"./useTextFonts-CWMYelCo.js";import"./useBreakpoints-DPNULOQ8.js";import"./FSIcon-CVpC2YIh.js";import"./css-D4F6Be9X.js";import"./VIcon-B6j4Vz2Z.js";import"./color-DRFkTEW5.js";import"./size-BDsGud4c.js";import"./FSCard-DR1Ecsgv.js";import"./VProgressCircular-Dg1_B1gU.js";import"./intersectionObserver-BeJ1z5HJ.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-DnKj0cO9.js";import"./index-CBbud8R4.js";import"./group-BLl2H1a5.js";import"./VSlideGroupItem-ClF-3XfQ.js";import"./FSWrapGroup-DyMG4Rgn.js";import"./VInput-mSPIOScr.js";import"./transition-DigiY9AW.js";import"./density-nJawhpsL.js";import"./FSTextField-BMT2L2o3.js";import"./FSBaseField-BiUOwbOl.js";import"./useRules-BvobiXJL.js";import"./VTextField-CjpJLxZ7.js";import"./VField-Dc79OTNM.js";import"./VLabel-Cv-ZJtce.js";import"./loader-DZ3h9BHh.js";import"./VProgressLinear-BeudnimG.js";import"./anchor-B4n-pRPM.js";import"./rounded-CgkkBhiK.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-Ddjv852W.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BK0plS3N.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-N-t_K49c.js";import"./times-CqUFey1a.js";import"./useDateFormat-CVEh4H_O.js";import"./startOfDay-C4pDH4rb.js";const L=h({name:"IconFieldVariations",setup(){const e=l("mdi-account"),o=l(null),d=l(null),p=l(null);return{ColorEnum:U,value1:e,value2:o,value3:d,value4:p}}});function N(e,o,d,p,y,E){return $(),R(q,null,{default:t(()=>[r(i,{label:e.$tr("ui.examples.icon-primary-active-color-light-button","Icon, primary active color, light button color"),modelValue:e.value1,"onUpdate:modelValue":o[0]||(o[0]=n=>e.value1=n)},null,8,["label","modelValue"]),r(m),r(i,{label:e.$tr("ui.examples.icon-light-active-color-primary-button","Icon, light active color, primary button color, with preselection"),buttonColor:e.ColorEnum.Primary,activeColor:e.ColorEnum.Light,preSelection:["mdi-chef-hat","mdi-knife","mdi-stove","mdi-fridge-outline","mdi-food-steak","mdi-food-outline","mdi-food-halal","mdi-food-kosher"],modelValue:e.value2,"onUpdate:modelValue":o[1]||(o[1]=n=>e.value2=n)},null,8,["label","buttonColor","activeColor","modelValue"]),r(m),r(i,{label:e.$tr("ui.examples.required-icon-error-active-color-warning","Required icon, error active color, warning button color, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),buttonColor:e.ColorEnum.Warning,activeColor:e.ColorEnum.Error,required:!0,modelValue:e.value3,"onUpdate:modelValue":o[2]||(o[2]=n=>e.value3=n)},null,8,["label","description","buttonColor","activeColor","modelValue"]),r(m),r(i,{label:e.$tr("ui.examples.disabled-icon-with-description","Disabled icon, with description"),maxWidth:null,disabled:!0,modelValue:e.value4,"onUpdate:modelValue":o[3]||(o[3]=n=>e.value4=n)},null,8,["label","modelValue"])]),_:1})}const P=V(L,[["render",N]]),O=`<template>
  <FSCol>
    <FSIconField
      :label="$tr('ui.examples.icon-primary-active-color-light-button', 'Icon, primary active color, light button color')"
      v-model="value1"
    />
    <FSDivider />
    <FSIconField
      :label="$tr('ui.examples.icon-light-active-color-primary-button', 'Icon, light active color, primary button color, with preselection')"
      :buttonColor="ColorEnum.Primary"
      :activeColor="ColorEnum.Light"
      :preSelection="['mdi-chef-hat', 'mdi-knife', 'mdi-stove', 'mdi-fridge-outline', 'mdi-food-steak', 'mdi-food-outline', 'mdi-food-halal', 'mdi-food-kosher']"
      v-model="value2"
    />
    <FSDivider />
    <FSIconField
      :label="$tr('ui.examples.required-icon-error-active-color-warning', 'Required icon, error active color, warning button color, with description')"
      :description="$tr('ui.examples.description-for-this-field', 'Description for this field')"
      :buttonColor="ColorEnum.Warning"
      :activeColor="ColorEnum.Error"
      :required="true"
      v-model="value3"
    />
    <FSDivider />
    <FSIconField
      :label="$tr('ui.examples.disabled-icon-with-description', 'Disabled icon, with description')"
      :maxWidth="null"
      :disabled="true"
      v-model="value4"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "IconFieldVariations",
  setup() {
    const value1 = ref("mdi-account");
    const value2 = ref<string | null>(null);
    const value3 = ref<string | null>(null);
    const value4 = ref<string | null>(null);

    return {
      ColorEnum,
      value1,
      value2,
      value3,
      value4
    };
  }
});
<\/script>
`,j=h({name:"IconFieldRules",setup(){const e=l(!1),o=l(null);return{IconRules:T,valid:e,value1:o}}});function z(e,o,d,p,y,E){return $(),R(W,{modelValue:e.valid,"onUpdate:modelValue":o[1]||(o[1]=n=>e.valid=n)},{default:t(()=>[r(q,null,{default:t(()=>[r(B,null,{default:t(()=>[r(x,null,{default:t(()=>[D(" Form validity: "+k(e.valid??"false"),1)]),_:1})]),_:1}),r(m),r(i,{label:e.$tr("ui.examples.rules-required","Rules: required"),rules:[e.IconRules.required()],required:!0,modelValue:e.value1,"onUpdate:modelValue":o[0]||(o[0]=n=>e.value1=n)},null,8,["label","rules","modelValue"])]),_:1})]),_:1},8,["modelValue"])}const A=V(j,[["render",z]]),G=`<template>
  <FSForm
    v-model="valid"
  >
    <FSCol>
      <FSRow>
        <FSText>
          Form validity: {{ valid ?? "false" }}
        </FSText>
      </FSRow>
      <FSDivider />
      <FSIconField
        :label="$tr('ui.examples.rules-required', 'Rules: required')"
        :rules="[IconRules.required()]"
        :required="true"
        v-model="value1"
      />
    </FSCol>
  </FSForm>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { IconRules } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "IconFieldRules",
  setup() {
    const valid = ref(false);
    const value1 = ref<string | null>(null);

    return {
      IconRules,
      valid,
      value1
    };
  }
});
<\/script>
`,Ke={title:"Shared/Components/Input fields/IconField",component:i,tags:["autodocs"],argTypes:{}},a={args:{label:"Icon"}},u={render:()=>w(P),parameters:{controls:{disable:!0},docs:{source:{code:O}}}},s={render:()=>w(A),parameters:{controls:{disable:!0},docs:{source:{code:G}}}},Me=["Default","Variations","Rules"];var c,v,f;a.parameters={...a.parameters,docs:{...(c=a.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    label: "Icon"
  }
}`,...(f=(v=a.parameters)==null?void 0:v.docs)==null?void 0:f.source}}};var F,b,C;u.parameters={...u.parameters,docs:{...(F=u.parameters)==null?void 0:F.docs,source:{originalSource:`{
  render: () => h(IconFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: IconFieldVariationsSource } } }
}`,...(C=(b=u.parameters)==null?void 0:b.docs)==null?void 0:C.source}}};var S,g,I;s.parameters={...s.parameters,docs:{...(S=s.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: () => h(IconFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: IconFieldRulesSource } } }
}`,...(I=(g=s.parameters)==null?void 0:g.docs)==null?void 0:I.source}}};export{a as Default,s as Rules,u as Variations,Me as __namedExportsOrder,Ke as default};
