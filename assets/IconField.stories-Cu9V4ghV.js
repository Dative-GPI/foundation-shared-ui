import{aa as h,r as l,af as V,am as $,ag as R,ai as t,b as r,an as D,ao as k,A as w}from"./iframe-D-Lm1ZSB.js";import i from"./FSIconField-CCcT_hwR.js";import{C as U}from"./useColors-7DlMpR-s.js";import{F as q}from"./FSCol-Dhfbj6jn.js";import{_ as m}from"./FSDivider-DH1eAgzW.js";import{I as T}from"./rules-CZA8-NFA.js";import{_ as W}from"./FSForm-DiA52jG4.js";import{_ as x}from"./FSRow-BbuXmPKh.js";import{_ as B}from"./FSText-KUhZRMY_.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-Bn7tDTTW.js";import"./FSSlideGroup-B3k4r1Oq.js";import"./FSButtonNextIcon-DsdVWPg_.js";import"./FSButton-BP_GE6yv.js";import"./FSRouterLink-fvZvQwqw.js";import"./FSSpan-D1Gg2fZl.js";import"./useBreakpoints-BDWaL2c-.js";import"./useSlots-CGiAkX1m.js";import"./FSIcon-3DroAcs3.js";import"./css-WAlZBjis.js";import"./VIcon-Ni5f6OF3.js";import"./color-Dn05MXIw.js";import"./size-DpIwAbtt.js";import"./FSCard-BGN562bP.js";import"./VProgressCircular-2GgbkSvj.js";import"./intersectionObserver-Dh3z5og5.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-DX8KDi6W.js";import"./index-DTDTfZix.js";import"./group-D50vDqz0.js";import"./VSlideGroupItem-BP5S6Thj.js";import"./FSWrapGroup-CxBGpwUu.js";import"./VInput-C-cFOsq3.js";import"./transition-oDenVfbm.js";import"./density-CLLpncyX.js";import"./FSTextField-CQnVw9ug.js";import"./FSBaseField-C7ATNmjV.js";import"./useRules-DstKq576.js";import"./VTextField-vsPNGcEK.js";import"./VField-DoQ4cbbo.js";import"./VLabel-VnTgF_Sj.js";import"./loader-C2WMh4vi.js";import"./VProgressLinear-BNfm_e3K.js";import"./anchor-RG79y_xj.js";import"./rounded-CtzIO5kl.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-BCuxqd4x.js";import"./forwardRefs-C-GTDzx5.js";import"./index-DmbtDRSw.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-CfALTlqk.js";import"./times-CqUFey1a.js";import"./useDateFormat-CYbT-Fsp.js";import"./startOfDay-C4pDH4rb.js";const L=h({name:"IconFieldVariations",setup(){const e=l("mdi-account"),o=l(null),d=l(null),p=l(null);return{ColorEnum:U,value1:e,value2:o,value3:d,value4:p}}});function N(e,o,d,p,y,E){return $(),R(q,null,{default:t(()=>[r(i,{label:e.$tr("ui.examples.icon-primary-active-color-light-button","Icon, primary active color, light button color"),modelValue:e.value1,"onUpdate:modelValue":o[0]||(o[0]=n=>e.value1=n)},null,8,["label","modelValue"]),r(m),r(i,{label:e.$tr("ui.examples.icon-light-active-color-primary-button","Icon, light active color, primary button color, with preselection"),buttonColor:e.ColorEnum.Primary,activeColor:e.ColorEnum.Light,preSelection:["mdi-chef-hat","mdi-knife","mdi-stove","mdi-fridge-outline","mdi-food-steak","mdi-food-outline","mdi-food-halal","mdi-food-kosher"],modelValue:e.value2,"onUpdate:modelValue":o[1]||(o[1]=n=>e.value2=n)},null,8,["label","buttonColor","activeColor","modelValue"]),r(m),r(i,{label:e.$tr("ui.examples.required-icon-error-active-color-warning","Required icon, error active color, warning button color, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),buttonColor:e.ColorEnum.Warning,activeColor:e.ColorEnum.Error,required:!0,modelValue:e.value3,"onUpdate:modelValue":o[2]||(o[2]=n=>e.value3=n)},null,8,["label","description","buttonColor","activeColor","modelValue"]),r(m),r(i,{label:e.$tr("ui.examples.disabled-icon-with-description","Disabled icon, with description"),maxWidth:null,disabled:!0,modelValue:e.value4,"onUpdate:modelValue":o[3]||(o[3]=n=>e.value4=n)},null,8,["label","modelValue"])]),_:1})}const P=V(L,[["render",N]]),A=`<template>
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
`,O=h({name:"IconFieldRules",setup(){const e=l(!1),o=l(null);return{IconRules:T,valid:e,value1:o}}});function j(e,o,d,p,y,E){return $(),R(W,{modelValue:e.valid,"onUpdate:modelValue":o[1]||(o[1]=n=>e.valid=n)},{default:t(()=>[r(q,null,{default:t(()=>[r(x,null,{default:t(()=>[r(B,null,{default:t(()=>[D(" Form validity: "+k(e.valid??"false"),1)]),_:1})]),_:1}),r(m),r(i,{label:e.$tr("ui.examples.rules-required","Rules: required"),rules:[e.IconRules.required()],required:!0,modelValue:e.value1,"onUpdate:modelValue":o[0]||(o[0]=n=>e.value1=n)},null,8,["label","rules","modelValue"])]),_:1})]),_:1},8,["modelValue"])}const z=V(O,[["render",j]]),G=`<template>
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
`,Je={title:"Shared/Components/Input fields/IconField",component:i,tags:["autodocs"],argTypes:{}},a={args:{label:"Icon"}},u={render:()=>w(P),parameters:{controls:{disable:!0},docs:{source:{code:A}}}},s={render:()=>w(z),parameters:{controls:{disable:!0},docs:{source:{code:G}}}},Ke=["Default","Variations","Rules"];var c,v,f;a.parameters={...a.parameters,docs:{...(c=a.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    label: "Icon"
  }
}`,...(f=(v=a.parameters)==null?void 0:v.docs)==null?void 0:f.source}}};var F,b,C;u.parameters={...u.parameters,docs:{...(F=u.parameters)==null?void 0:F.docs,source:{originalSource:`{
  render: () => h(IconFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: IconFieldVariationsSource } } }
}`,...(C=(b=u.parameters)==null?void 0:b.docs)==null?void 0:C.source}}};var S,g,I;s.parameters={...s.parameters,docs:{...(S=s.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: () => h(IconFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: IconFieldRulesSource } } }
}`,...(I=(g=s.parameters)==null?void 0:g.docs)==null?void 0:I.source}}};export{a as Default,s as Rules,u as Variations,Ke as __namedExportsOrder,Je as default};
