import{ah as V,r as t,am as w,at as $,an as g,ap as s,b as a,au as h,av as U,B as A}from"./iframe-Bla3ysyI.js";import{_ as o}from"./FSTextArea-Cn5rAkbk.js";import{F as q}from"./FSCol-DWOHqMvw.js";import{_ as u}from"./FSDivider-gLepnCiM.js";import{T as G}from"./rules-DE9lCbYA.js";import{_ as k}from"./FSForm-Dsapw03D.js";import{_ as y}from"./FSRow-BpQ6HypM.js";import{_ as B}from"./FSText-BSwaf2eJ.js";import"./preload-helper-Dp1pzeXC.js";import"./FSBaseField-BSCN0f2M.js";import"./FSSpan-CIFcnJ1k.js";import"./useSlots-Dc3WPIvm.js";import"./useTextFonts-DFqoQwgg.js";import"./useBreakpoints-C-_RovfE.js";import"./useRules-B2xozqXz.js";import"./useColors-CvWdWTD-.js";import"./VInput-ykbSfnxz.js";import"./VIcon-QyYTs4DH.js";import"./color-C8tM1JjY.js";import"./size-SHR7cyV3.js";import"./index-C7u_LPZA.js";import"./transition-B_sWmcWN.js";import"./density-Bkl6-puU.js";import"./attrs-MHE5gvkP.js";import"./FSButton-CcbGG3Av.js";import"./FSRouterLink-BV1bG_Nk.js";import"./FSIcon-BDu9pm0c.js";import"./css-9ijL1Z7D.js";import"./FSCard-DXDTY8wP.js";import"./VProgressCircular-BO2luBtg.js";import"./intersectionObserver-jrYND8Ec.js";import"./VField-DFFziswe.js";import"./VLabel-BX9n1WbK.js";import"./loader-DUj1pZwm.js";import"./VProgressLinear-Bn717WnV.js";import"./anchor-HyqRjU46.js";import"./rounded-BXn8TchD.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DThSxL_X.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Dm-oDpf6.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-d2cpy5P0.js";import"./times-CqUFey1a.js";import"./useDateFormat-BB9jwz8y.js";import"./startOfDay-C4pDH4rb.js";const H=V({name:"TextAreaVariations",setup(){const e=t(null),r=t("Hello there"),n=t(`General Kenobi\r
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
`,Ke={title:"Shared/Components/Input fields/TextArea",component:o,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},i={args:{label:"Text"}},m={render:()=>A(N),parameters:{controls:{disable:!0},docs:{source:{code:Y}}}},d={render:()=>A(O),parameters:{controls:{disable:!0},docs:{source:{code:j}}}},Ne=["Default","Variations","Rules"];var c,v,x;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    label: "Text"
  }
}`,...(x=(v=i.parameters)==null?void 0:v.docs)==null?void 0:x.source}}};var f,T,b;m.parameters={...m.parameters,docs:{...(f=m.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: () => h(TextAreaVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TextAreaVariationsSource } } }
}`,...(b=(T=m.parameters)==null?void 0:T.docs)==null?void 0:b.source}}};var R,S,F;d.parameters={...d.parameters,docs:{...(R=d.parameters)==null?void 0:R.docs,source:{originalSource:`{
  render: () => h(TextAreaRules),
  parameters: { controls: { disable: true }, docs: { source: { code: TextAreaRulesSource } } }
}`,...(F=(S=d.parameters)==null?void 0:S.docs)==null?void 0:F.source}}};export{i as Default,d as Rules,m as Variations,Ne as __namedExportsOrder,Ke as default};
