import{ai as h,r as l,an as V,au as $,ao as R,aq as t,b as r,av as D,aw as k,B as w}from"./iframe-BZsqeLBb.js";import i from"./FSIconField-Cz7hnsUf.js";import{C as U}from"./useColors-DeJ_VLVt.js";import{F as q}from"./FSCol-8MuK0pJp.js";import{_ as m}from"./FSDivider-B2NNN02R.js";import{I as T}from"./rules-B4RtoUUa.js";import{_ as W}from"./FSForm-DBSnBOCa.js";import{_ as B}from"./FSRow-vPS4VLa_.js";import{_ as x}from"./FSText-DdvOEDfn.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-K__3RLqY.js";import"./FSSlideGroup-CfcnLteQ.js";import"./FSButtonNextIcon-DTh2JNMQ.js";import"./FSButton-2XzYpCLq.js";import"./FSRouterLink-CMJTjIuI.js";import"./FSSpan-DTzyEGSz.js";import"./useSlots-DHV7VP0K.js";import"./useTextFonts-BkQTNUH_.js";import"./useBreakpoints-Bqv-NghI.js";import"./FSIcon-DWZ01_in.js";import"./css-BAeeQ7f6.js";import"./VIcon-Ca1xMDHy.js";import"./color-BCnpn5Lp.js";import"./size-CEsXzqhL.js";import"./FSCard-CncrDUIk.js";import"./VProgressCircular-D8NyXSEG.js";import"./intersectionObserver-jHE1q2RO.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-3QKz2dsJ.js";import"./index-CcIoK1Hz.js";import"./group-Demk1ZbX.js";import"./VSlideGroupItem-B71HIYuE.js";import"./FSWrapGroup-N-tzfFVs.js";import"./VInput-BjY9aN0e.js";import"./transition-C0CBrYGi.js";import"./density-C-i1mD14.js";import"./FSTextField-Bt2jfAa6.js";import"./FSBaseField-DwKxgV5T.js";import"./useRules-plm0XYDq.js";import"./VTextField-EE_lZaEZ.js";import"./VField-CPRkHaRD.js";import"./VLabel-C_FSsjRk.js";import"./loader-CKAm4r3_.js";import"./VProgressLinear-CxtYgJI1.js";import"./location-BN9TxDKT.js";import"./anchor-Pf-q7_ka.js";import"./rounded-CFzkBKl-.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-D4zO_1do.js";import"./forwardRefs-C-GTDzx5.js";import"./index-CZwCX5d2.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-C2drMeIx.js";import"./times-CqUFey1a.js";import"./useDateFormat-CYsAyulJ.js";import"./startOfDay-C4pDH4rb.js";const L=h({name:"IconFieldVariations",setup(){const o=l("mdi-account"),e=l(null),d=l(null),p=l(null);return{ColorEnum:U,value1:o,value2:e,value3:d,value4:p}}});function N(o,e,d,p,y,E){return $(),R(q,null,{default:t(()=>[r(i,{label:o.$tr("ui.examples.icon-primary-active-color-light-button","Icon, primary active color, light button color"),modelValue:o.value1,"onUpdate:modelValue":e[0]||(e[0]=n=>o.value1=n)},null,8,["label","modelValue"]),r(m),r(i,{label:o.$tr("ui.examples.icon-light-active-color-primary-button","Icon, light active color, primary button color, with preselection"),buttonColor:o.ColorEnum.Primary,activeColor:o.ColorEnum.Light,preSelection:["mdi-chef-hat","mdi-knife","mdi-stove","mdi-fridge-outline","mdi-food-steak","mdi-food-outline","mdi-food-halal","mdi-food-kosher"],modelValue:o.value2,"onUpdate:modelValue":e[1]||(e[1]=n=>o.value2=n)},null,8,["label","buttonColor","activeColor","modelValue"]),r(m),r(i,{label:o.$tr("ui.examples.required-icon-error-active-color-warning","Required icon, error active color, warning button color, with description"),description:o.$tr("ui.examples.description-for-this-field","Description for this field"),buttonColor:o.ColorEnum.Warning,activeColor:o.ColorEnum.Error,required:!0,modelValue:o.value3,"onUpdate:modelValue":e[2]||(e[2]=n=>o.value3=n)},null,8,["label","description","buttonColor","activeColor","modelValue"]),r(m),r(i,{label:o.$tr("ui.examples.disabled-icon-with-description","Disabled icon, with description"),maxWidth:null,disabled:!0,modelValue:o.value4,"onUpdate:modelValue":e[3]||(e[3]=n=>o.value4=n)},null,8,["label","modelValue"])]),_:1})}const P=V(L,[["render",N]]),O=`<template>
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
`,j=h({name:"IconFieldRules",setup(){const o=l(!1),e=l(null);return{IconRules:T,valid:o,value1:e}}});function z(o,e,d,p,y,E){return $(),R(W,{modelValue:o.valid,"onUpdate:modelValue":e[1]||(e[1]=n=>o.valid=n)},{default:t(()=>[r(q,null,{default:t(()=>[r(B,null,{default:t(()=>[r(x,null,{default:t(()=>[D(" Form validity: "+k(o.valid??"false"),1)]),_:1})]),_:1}),r(m),r(i,{label:o.$tr("ui.examples.rules-required","Rules: required"),rules:[o.IconRules.required()],required:!0,modelValue:o.value1,"onUpdate:modelValue":e[0]||(e[0]=n=>o.value1=n)},null,8,["label","rules","modelValue"])]),_:1})]),_:1},8,["modelValue"])}const A=V(j,[["render",z]]),G=`<template>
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
`,Qo={title:"Shared/Components/Input fields/IconField",component:i,tags:["autodocs"],argTypes:{}},a={args:{label:"Icon"}},u={render:()=>w(P),parameters:{controls:{disable:!0},docs:{source:{code:O}}}},s={render:()=>w(A),parameters:{controls:{disable:!0},docs:{source:{code:G}}}},Xo=["Default","Variations","Rules"];var c,v,f;a.parameters={...a.parameters,docs:{...(c=a.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    label: "Icon"
  }
}`,...(f=(v=a.parameters)==null?void 0:v.docs)==null?void 0:f.source}}};var F,b,C;u.parameters={...u.parameters,docs:{...(F=u.parameters)==null?void 0:F.docs,source:{originalSource:`{
  render: () => h(IconFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: IconFieldVariationsSource } } }
}`,...(C=(b=u.parameters)==null?void 0:b.docs)==null?void 0:C.source}}};var S,g,I;s.parameters={...s.parameters,docs:{...(S=s.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: () => h(IconFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: IconFieldRulesSource } } }
}`,...(I=(g=s.parameters)==null?void 0:g.docs)==null?void 0:I.source}}};export{a as Default,s as Rules,u as Variations,Xo as __namedExportsOrder,Qo as default};
