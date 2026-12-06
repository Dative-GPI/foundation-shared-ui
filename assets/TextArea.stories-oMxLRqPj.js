import{ag as V,r as t,ah as w,ao as $,ai as g,ak as s,b as a,ap as h,aq as U,B as A}from"./iframe-DoguCnDT.js";import{_ as o}from"./FSTextArea-B3JCUOJ9.js";import{F as q}from"./FSCol-DuOouvE0.js";import{_ as u}from"./FSDivider-rgGCq4yW.js";import{T as G}from"./rules-DaWHh3kr.js";import{_ as k}from"./FSForm-D-H2Afhc.js";import{_ as y}from"./FSRow-Co8OG1sE.js";import{_ as B}from"./FSText-D9OKyW96.js";import"./preload-helper-Dp1pzeXC.js";import"./FSBaseField-DlE3ee2P.js";import"./FSSpan-BeejNnHE.js";import"./useBreakpoints-COo5Tgpo.js";import"./useSlots-ByY0l9lo.js";import"./useRules-Cke-WDiv.js";import"./useColors-Nn-Ebeul.js";import"./VInput-BGMwlsgs.js";import"./VIcon-CPT8_Anq.js";import"./color-lOOmyu8T.js";import"./size-DSbP_aIf.js";import"./index-cQ2iVleI.js";import"./transition-C0LXpayv.js";import"./density-N5OpSi91.js";import"./attrs-MHE5gvkP.js";import"./FSButton-mHowgoy2.js";import"./FSRouterLink-T9G6uijv.js";import"./FSIcon-nyFs8vn8.js";import"./css-BaKaIkvX.js";import"./FSCard-rCJyisEe.js";import"./VProgressCircular-DCqkCBcB.js";import"./intersectionObserver-Cakl-7bM.js";import"./VField-D9hNDIgc.js";import"./VLabel-C71MA_Rx.js";import"./loader-D72vtMCP.js";import"./VProgressLinear-C4NRV5g4.js";import"./anchor-BME67w2n.js";import"./rounded-C3YCgItP.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-XV_67NoA.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Bhxp-mXz.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-Cv9ATQdx.js";import"./times-CqUFey1a.js";import"./useDateFormat-Cu96p5Fm.js";import"./startOfDay-C4pDH4rb.js";const H=V({name:"TextAreaVariations",setup(){const e=t(null),r=t("Hello there"),n=t(`General Kenobi\r
You are a bold one!`);return{value1:e,value2:r,value3:n}}});function K(e,r,n,p,C,D){return $(),g(q,null,{default:s(()=>[a(o,{label:e.$tr("ui.examples.text-auto-grow","Text, auto grow"),modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=l=>e.value1=l)},null,8,["label","modelValue"]),a(u),a(o,{label:e.$tr("ui.examples.text-2-rows","Text, 2 rows"),autoGrow:!1,rows:2,modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=l=>e.value2=l)},null,8,["label","modelValue"]),a(u),a(o,{label:e.$tr("ui.examples.disabled-text-1-row","Disabled text, 1 row"),description:e.$tr("ui.examples.disabled-description","Disabled description"),disabled:!0,autoGrow:!1,rows:1,modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=l=>e.value3=l)},null,8,["label","description","modelValue"])]),_:1})}const N=w(H,[["render",K]]),Y=`<template>
  <FSCol>
    <FSTextArea
      :label="$tr('ui.examples.text-auto-grow', 'Text, auto grow')"
      v-model="value1"
    />
    <FSDivider />
    <FSTextArea
      :label="$tr('ui.examples.text-2-rows', 'Text, 2 rows')"
      :autoGrow="false"
      :rows="2"
      v-model="value2"
    />
    <FSDivider />
    <FSTextArea
      :label="$tr('ui.examples.disabled-text-1-row', 'Disabled text, 1 row')"
      :description="$tr('ui.examples.disabled-description', 'Disabled description')"
      :disabled="true"
      :autoGrow="false"
      :rows="1"
      v-model="value3"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "TextAreaVariations",
  setup() {
    const value1 = ref<string | null>(null);
    const value2 = ref("Hello there");
    const value3 = ref("General Kenobi\\r\\nYou are a bold one!");

    return {
      value1,
      value2,
      value3
    };
  }
});
<\/script>
`,E=V({name:"TextAreaRules",setup(){const e=t(!1),r=t(""),n=t(""),p=t("");return{TextRules:G,valid:e,value1:r,value2:n,value3:p}}});function I(e,r,n,p,C,D){return $(),g(k,{modelValue:e.valid,"onUpdate:modelValue":r[3]||(r[3]=l=>e.valid=l)},{default:s(()=>[a(q,null,{default:s(()=>[a(y,null,{default:s(()=>[a(B,null,{default:s(()=>[h(" Form validity: "+U(e.valid??"false"),1)]),_:1})]),_:1}),a(u),a(o,{label:e.$tr("ui.examples.rules-required-min-10-characters","Rules: required & min 10 characters"),rules:[e.TextRules.required(),e.TextRules.min(10)],required:!0,modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=l=>e.value1=l)},null,8,["label","rules","modelValue"]),a(u),a(o,{label:e.$tr("ui.examples.rules-max-10-characters","Rules: max 10 characters"),rules:[e.TextRules.max(10)],required:!0,modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=l=>e.value2=l)},null,8,["label","rules","modelValue"]),a(u),a(o,{label:e.$tr("ui.examples.rules-required-min-10-characters-at","Rules: required & min 10 characters & at least one special & at least one uppercase & at least one lowercase & at least one digit"),rules:[e.TextRules.required(),e.TextRules.min(10),e.TextRules.special(),e.TextRules.uppercase(),e.TextRules.lowercase(),e.TextRules.digit()],required:!0,modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=l=>e.value3=l)},null,8,["label","rules","modelValue"])]),_:1})]),_:1},8,["modelValue"])}const O=w(E,[["render",I]]),j=`<template>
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
      <FSTextArea
        :label="$tr('ui.examples.rules-required-min-10-characters', 'Rules: required & min 10 characters')"
        :rules="[TextRules.required(), TextRules.min(10)]"
        :required="true"
        v-model="value1"
      />
      <FSDivider />
      <FSTextArea
        :label="$tr('ui.examples.rules-max-10-characters', 'Rules: max 10 characters')"
        :rules="[TextRules.max(10)]"
        :required="true"
        v-model="value2"
      />
      <FSDivider />
      <FSTextArea
        :label="$tr('ui.examples.rules-required-min-10-characters-at', 'Rules: required & min 10 characters & at least one special & at least one uppercase & at least one lowercase & at least one digit')"
        :rules="[TextRules.required(), TextRules.min(10), TextRules.special(), TextRules.uppercase(), TextRules.lowercase(), TextRules.digit()]"
        :required="true"
        v-model="value3"
      />
    </FSCol>
  </FSForm>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { TextRules } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "TextAreaRules",
  setup() {
    const valid = ref(false);
    const value1 = ref("");
    const value2 = ref("");
    const value3 = ref("");

    return {
      TextRules,
      valid,
      value1,
      value2,
      value3
    };
  }
});
<\/script>
`,He={title:"Shared/Components/Input fields/TextArea",component:o,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},i={args:{label:"Text"}},m={render:()=>A(N),parameters:{controls:{disable:!0},docs:{source:{code:Y}}}},d={render:()=>A(O),parameters:{controls:{disable:!0},docs:{source:{code:j}}}},Ke=["Default","Variations","Rules"];var c,v,x;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    label: "Text"
  }
}`,...(x=(v=i.parameters)==null?void 0:v.docs)==null?void 0:x.source}}};var f,T,b;m.parameters={...m.parameters,docs:{...(f=m.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: () => h(TextAreaVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TextAreaVariationsSource } } }
}`,...(b=(T=m.parameters)==null?void 0:T.docs)==null?void 0:b.source}}};var R,S,F;d.parameters={...d.parameters,docs:{...(R=d.parameters)==null?void 0:R.docs,source:{originalSource:`{
  render: () => h(TextAreaRules),
  parameters: { controls: { disable: true }, docs: { source: { code: TextAreaRulesSource } } }
}`,...(F=(S=d.parameters)==null?void 0:S.docs)==null?void 0:F.source}}};export{i as Default,d as Rules,m as Variations,Ke as __namedExportsOrder,He as default};
