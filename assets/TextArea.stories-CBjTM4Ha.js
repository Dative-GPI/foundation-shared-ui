import{aa as V,r as t,af as w,am as $,ag as g,ai as s,b as a,an as h,ao as U,A}from"./iframe-BLABslcA.js";import{_ as o}from"./FSTextArea-BucFbVEE.js";import{F as q}from"./FSCol-DiPaTAkA.js";import{_ as u}from"./FSDivider-7TrckBst.js";import{T as G}from"./rules-ogg82A3a.js";import{_ as k}from"./FSForm-IG1ravSG.js";import{_ as y}from"./FSRow-BXWANU1p.js";import{_ as B}from"./FSText-D647Is6L.js";import"./preload-helper-Dp1pzeXC.js";import"./FSBaseField-SWgEGULj.js";import"./FSSpan-C-67PSUF.js";import"./useBreakpoints-DEKJD3yG.js";import"./useSlots-o1z9LVjW.js";import"./useColors-B_RR8NxV.js";import"./useRules-u74hfuQ2.js";import"./attrs-MHE5gvkP.js";import"./FSButton-lJqBl8o6.js";import"./FSRouterLink-BNi9GFNO.js";import"./FSIcon-DohsfEt7.js";import"./css-BShYoEb2.js";import"./VIcon-GTk-gYnb.js";import"./color-B0QKD4bL.js";import"./size-NJfOwu-k.js";import"./FSCard-CHBr1EHn.js";import"./VProgressCircular-CxhHH9LR.js";import"./intersectionObserver-BeJaePnW.js";import"./VField-CM1lz4sd.js";import"./index-bkX_RLxa.js";import"./transition-CNQ9Vglj.js";import"./VLabel-LUv6YQrx.js";import"./VInput-L9ZyA0n9.js";import"./density-C8-U44e3.js";import"./loader-2NQ5w6tM.js";import"./VProgressLinear-DbY5UScF.js";import"./anchor-BJnWncwy.js";import"./rounded-COCIalTU.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-CFkVDe4h.js";import"./forwardRefs-C-GTDzx5.js";import"./index-CBT8kLnQ.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-D9OOIiZe.js";import"./times-CqUFey1a.js";import"./useDateFormat-CAANBnkx.js";import"./startOfDay-C4pDH4rb.js";const H=V({name:"TextAreaVariations",setup(){const e=t(null),r=t("Hello there"),n=t(`General Kenobi\r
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
