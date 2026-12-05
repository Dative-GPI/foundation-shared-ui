import{aa as h,r as l,ag as V,an as $,ah as R,aj as t,b as r,ao as D,ap as k,A as w}from"./iframe-Cj2ttLEu.js";import i from"./FSIconField-zZIKoY8f.js";import{C as U}from"./useColors-nOdo2XZ2.js";import{F as q}from"./FSCol-DHHZv121.js";import{_ as m}from"./FSDivider-DWAN6bqU.js";import{I as T}from"./rules-Cdk9DLJR.js";import{_ as W}from"./FSForm-BG7dAxZI.js";import{F as x}from"./FSRow-BSlmTsCq.js";import{F as B}from"./FSText-CsyEJBoc.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-BTK0xCRg.js";import"./FSSlideGroup-D5elD6ZD.js";import"./FSButtonNextIcon-DHVwtzjq.js";import"./FSButton-rojmkbRL.js";import"./FSRouterLink-BFYwQFcw.js";import"./FSSpan-DOE4Ga_2.js";import"./useBreakpoints-AKP3XcxB.js";import"./useSlots-BCLRn2H4.js";import"./FSIcon-BBsQHmYN.js";import"./css-DsfpuPmX.js";import"./VIcon-CWaX5SSm.js";import"./color-Bv9JFTUI.js";import"./size-Bbp2depq.js";import"./FSCard-CxEDYwGB.js";import"./VProgressCircular-Dhcfg2kl.js";import"./intersectionObserver-Dj6ccKpx.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-DJN6PIG2.js";import"./index-CrqLqI5l.js";import"./group-BBzqqZdw.js";import"./VSlideGroupItem-CAnppEGw.js";import"./FSWrapGroup-B6uuRrjx.js";import"./VInput-BkF0QTdO.js";import"./transition-CN7hegjx.js";import"./density-Dm6Mlz-a.js";import"./FSTextField-Dg_5M2MH.js";import"./FSBaseField-Dr0Q4XzG.js";import"./useRules-BLoUbczm.js";import"./VTextField-1tIGNa-i.js";import"./VField-CsCQsDzP.js";import"./VLabel-Cf7YjJ7N.js";import"./loader-Cbg3Y0Vf.js";import"./VProgressLinear-RvPbLduh.js";import"./anchor-CQvTtae8.js";import"./rounded-v9l-in7i.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-tu-Vxr-2.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BbGajGbl.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-CvkhM9MF.js";import"./times-CqUFey1a.js";import"./useDateFormat-DM8lWumx.js";import"./startOfDay-C4pDH4rb.js";const L=h({name:"IconFieldVariations",setup(){const e=l("mdi-account"),o=l(null),d=l(null),p=l(null);return{ColorEnum:U,value1:e,value2:o,value3:d,value4:p}}});function N(e,o,d,p,y,E){return $(),R(q,null,{default:t(()=>[r(i,{label:e.$tr("ui.examples.icon-primary-active-color-light-button","Icon, primary active color, light button color"),modelValue:e.value1,"onUpdate:modelValue":o[0]||(o[0]=n=>e.value1=n)},null,8,["label","modelValue"]),r(m),r(i,{label:e.$tr("ui.examples.icon-light-active-color-primary-button","Icon, light active color, primary button color, with preselection"),buttonColor:e.ColorEnum.Primary,activeColor:e.ColorEnum.Light,preSelection:["mdi-chef-hat","mdi-knife","mdi-stove","mdi-fridge-outline","mdi-food-steak","mdi-food-outline","mdi-food-halal","mdi-food-kosher"],modelValue:e.value2,"onUpdate:modelValue":o[1]||(o[1]=n=>e.value2=n)},null,8,["label","buttonColor","activeColor","modelValue"]),r(m),r(i,{label:e.$tr("ui.examples.required-icon-error-active-color-warning","Required icon, error active color, warning button color, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),buttonColor:e.ColorEnum.Warning,activeColor:e.ColorEnum.Error,required:!0,modelValue:e.value3,"onUpdate:modelValue":o[2]||(o[2]=n=>e.value3=n)},null,8,["label","description","buttonColor","activeColor","modelValue"]),r(m),r(i,{label:e.$tr("ui.examples.disabled-icon-with-description","Disabled icon, with description"),maxWidth:null,disabled:!0,modelValue:e.value4,"onUpdate:modelValue":o[3]||(o[3]=n=>e.value4=n)},null,8,["label","modelValue"])]),_:1})}const P=V(L,[["render",N]]),j=`<template>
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
`,A=h({name:"IconFieldRules",setup(){const e=l(!1),o=l(null);return{IconRules:T,valid:e,value1:o}}});function O(e,o,d,p,y,E){return $(),R(W,{modelValue:e.valid,"onUpdate:modelValue":o[1]||(o[1]=n=>e.valid=n)},{default:t(()=>[r(q,null,{default:t(()=>[r(x,null,{default:t(()=>[r(B,null,{default:t(()=>[D(" Form validity: "+k(e.valid??"false"),1)]),_:1})]),_:1}),r(m),r(i,{label:e.$tr("ui.examples.rules-required","Rules: required"),rules:[e.IconRules.required()],required:!0,modelValue:e.value1,"onUpdate:modelValue":o[0]||(o[0]=n=>e.value1=n)},null,8,["label","rules","modelValue"])]),_:1})]),_:1},8,["modelValue"])}const z=V(A,[["render",O]]),G=`<template>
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
`,Je={title:"Shared/Components/Input fields/IconField",component:i,tags:["autodocs"],argTypes:{}},a={args:{label:"Icon"}},u={render:()=>w(P),parameters:{controls:{disable:!0},docs:{source:{code:j}}}},s={render:()=>w(z),parameters:{controls:{disable:!0},docs:{source:{code:G}}}},Ke=["Default","Variations","Rules"];var c,v,f;a.parameters={...a.parameters,docs:{...(c=a.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
