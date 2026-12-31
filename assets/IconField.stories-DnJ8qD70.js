import{ah as h,r as l,am as V,at as $,an as R,ap as t,b as r,au as D,av as k,B as w}from"./iframe-t61Uw_wq.js";import i from"./FSIconField-CkrEnPJ2.js";import{C as U}from"./useColors-CDZmJYrK.js";import{F as q}from"./FSCol-Cd028VgW.js";import{_ as m}from"./FSDivider-Di3KAhkh.js";import{I as T}from"./rules-BdbSMQKd.js";import{_ as W}from"./FSForm-CG8beifa.js";import{_ as B}from"./FSRow-COLt22nu.js";import{_ as x}from"./FSText-nVm17Fai.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-CnzMR7h4.js";import"./FSSlideGroup-CkLQ8SWJ.js";import"./FSButtonNextIcon-D6KIHzEd.js";import"./FSButton-CuKpbHj0.js";import"./FSRouterLink-DfAU4slr.js";import"./FSSpan-USu0kJ9F.js";import"./useSlots-BDyDb83v.js";import"./useTextFonts-DIJATcgw.js";import"./useBreakpoints-DEqbQhD1.js";import"./FSIcon-CIeoubGq.js";import"./css-BSHvCbFd.js";import"./VIcon-DVtzRvqD.js";import"./color-DRizlGtg.js";import"./size-lrvAa6yI.js";import"./FSCard-XBZ6n8AG.js";import"./VProgressCircular-BXss7C5q.js";import"./intersectionObserver-Bn79pqEF.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-rQ0DyBH6.js";import"./index-DlWtMRhC.js";import"./group-BwPnzogi.js";import"./VSlideGroupItem-OlFGuZuL.js";import"./FSWrapGroup-6_kgpUWQ.js";import"./VInput-DKV57nUl.js";import"./transition-BL3NSQLF.js";import"./density-CJGqlnF4.js";import"./FSTextField-Chtw2UzX.js";import"./FSBaseField-DASBNasu.js";import"./useRules-DlGsDjNf.js";import"./VTextField-Bw1vqHYz.js";import"./VField-BfbaBJ6V.js";import"./VLabel-i9L2j_qj.js";import"./loader-3Y0HeGI9.js";import"./VProgressLinear-6tes4scm.js";import"./anchor-CTQBcaU-.js";import"./rounded-XVC80URW.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-ByhRhdAi.js";import"./forwardRefs-C-GTDzx5.js";import"./index-r4WpFvsW.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-v0RIL9d2.js";import"./times-CqUFey1a.js";import"./useDateFormat-gZuJcQ7F.js";import"./startOfDay-C4pDH4rb.js";const L=h({name:"IconFieldVariations",setup(){const e=l("mdi-account"),o=l(null),d=l(null),p=l(null);return{ColorEnum:U,value1:e,value2:o,value3:d,value4:p}}});function N(e,o,d,p,y,E){return $(),R(q,null,{default:t(()=>[r(i,{label:e.$tr("ui.examples.icon-primary-active-color-light-button","Icon, primary active color, light button color"),modelValue:e.value1,"onUpdate:modelValue":o[0]||(o[0]=n=>e.value1=n)},null,8,["label","modelValue"]),r(m),r(i,{label:e.$tr("ui.examples.icon-light-active-color-primary-button","Icon, light active color, primary button color, with preselection"),buttonColor:e.ColorEnum.Primary,activeColor:e.ColorEnum.Light,preSelection:["mdi-chef-hat","mdi-knife","mdi-stove","mdi-fridge-outline","mdi-food-steak","mdi-food-outline","mdi-food-halal","mdi-food-kosher"],modelValue:e.value2,"onUpdate:modelValue":o[1]||(o[1]=n=>e.value2=n)},null,8,["label","buttonColor","activeColor","modelValue"]),r(m),r(i,{label:e.$tr("ui.examples.required-icon-error-active-color-warning","Required icon, error active color, warning button color, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),buttonColor:e.ColorEnum.Warning,activeColor:e.ColorEnum.Error,required:!0,modelValue:e.value3,"onUpdate:modelValue":o[2]||(o[2]=n=>e.value3=n)},null,8,["label","description","buttonColor","activeColor","modelValue"]),r(m),r(i,{label:e.$tr("ui.examples.disabled-icon-with-description","Disabled icon, with description"),maxWidth:null,disabled:!0,modelValue:e.value4,"onUpdate:modelValue":o[3]||(o[3]=n=>e.value4=n)},null,8,["label","modelValue"])]),_:1})}const P=V(L,[["render",N]]),O=`<template>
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
