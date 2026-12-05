import{aa as V,r as a,af as h,am as $,ag as q,ai as s,b as t,an as U,ao as k,A as w}from"./iframe-De564Lvy.js";import n from"./FSTextField-BcWANB9A.js";import{F as g}from"./FSCol-DWYCFRJ_.js";import{_ as u}from"./FSDivider-ClaeVaXt.js";import{b as y}from"./rules-DgFuT5C1.js";import{_ as H}from"./FSForm-K1dv3G_U.js";import{_ as B}from"./FSRow-Bc1yQcyV.js";import{_ as G}from"./FSText-CNxgkCgG.js";import"./preload-helper-Dp1pzeXC.js";import"./FSBaseField-pEuhmNA0.js";import"./FSSpan-NdrW4Ufv.js";import"./useBreakpoints-B_yvx5Ag.js";import"./useSlots-BcFBxyLv.js";import"./useColors-BWhAc6hj.js";import"./FSButton-g4jUB-bX.js";import"./FSRouterLink-DPG4bpex.js";import"./FSIcon-jJ3SMmGH.js";import"./css-B2gyzWSq.js";import"./VIcon-CSI-R79Y.js";import"./color-Dew67lZ5.js";import"./size-DwV3e8PF.js";import"./FSCard-Czht5O4F.js";import"./VProgressCircular-BLQwFda8.js";import"./intersectionObserver-CGOawXOz.js";import"./attrs-MHE5gvkP.js";import"./useRules-Djw0cvfd.js";import"./VTextField-CV0iuRnu.js";import"./VField-DX4H6ylp.js";import"./index-VQR60qMC.js";import"./transition-CF66bC4x.js";import"./VLabel-sK8Ev69S.js";import"./VInput-DewRWV_j.js";import"./density-Bl9AYoQi.js";import"./loader-BzuVwr0b.js";import"./VProgressLinear-Z731IhGj.js";import"./anchor-CCs4m8hj.js";import"./rounded-CAyt5aWE.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-CykbZMRH.js";import"./forwardRefs-C-GTDzx5.js";import"./index-3iFR3_JY.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-D8lxsBDK.js";import"./times-CqUFey1a.js";import"./useDateFormat-GUk6l3a7.js";import"./startOfDay-C4pDH4rb.js";const K=V({name:"TextFieldVariations",setup(){const e=a(null),l=a(null),i=a("Hello there"),o=a("General Kenobi");return{value1:e,value2:l,value3:i,value4:o}}});function N(e,l,i,o,C,D){return $(),q(g,null,{default:s(()=>[t(n,{label:e.$tr("ui.examples.text","Text"),modelValue:e.value1,"onUpdate:modelValue":l[0]||(l[0]=r=>e.value1=r)},null,8,["label","modelValue"]),t(n,{label:e.$tr("ui.examples.text-with-suffix","Text with suffix"),suffix:e.$tr("ui.examples.hello-there","Hello there"),modelValue:e.value2,"onUpdate:modelValue":l[1]||(l[1]=r=>e.value2=r)},null,8,["label","suffix","modelValue"]),t(u),t(n,{label:e.$tr("ui.examples.required-text-with-description","Required text, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,maxWidth:null,modelValue:e.value3,"onUpdate:modelValue":l[2]||(l[2]=r=>e.value3=r)},null,8,["label","description","modelValue"]),t(u),t(n,{label:e.$tr("ui.examples.disabled-text-with-description","Disabled text, with description"),description:e.$tr("ui.examples.description","description"),disabled:!0,modelValue:e.value4,"onUpdate:modelValue":l[3]||(l[3]=r=>e.value4=r)},null,8,["label","description","modelValue"])]),_:1})}const W=h(K,[["render",N]]),A=`<template>
  <FSCol>
    <FSTextField
      :label="$tr('ui.examples.text', 'Text')"
      v-model="value1"
    />
    <FSTextField
      :label="$tr('ui.examples.text-with-suffix', 'Text with suffix')"
      :suffix="$tr('ui.examples.hello-there', 'Hello there')"
      v-model="value2"
    />
    <FSDivider />
    <FSTextField
      :label="$tr('ui.examples.required-text-with-description', 'Required text, with description')"
      :description="$tr('ui.examples.description-for-this-field', 'Description for this field')"
      :required="true"
      :maxWidth="null"
      v-model="value3"
    />
    <FSDivider />
    <FSTextField
      :label="$tr('ui.examples.disabled-text-with-description', 'Disabled text, with description')"
      :description="$tr('ui.examples.description', 'description')"
      :disabled="true"
      v-model="value4"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "TextFieldVariations",
  setup() {
    const value1 = ref<string | null>(null);
    const value2 = ref<string | null>(null);
    const value3 = ref("Hello there");
    const value4 = ref("General Kenobi");

    return {
      value1,
      value2,
      value3,
      value4
    };
  }
});
<\/script>
`,E=V({name:"TextFieldRules",setup(){const e=a(!1),l=a(""),i=a(""),o=a("");return{TextRules:y,valid:e,value1:l,value2:i,value3:o}}});function I(e,l,i,o,C,D){return $(),q(H,{modelValue:e.valid,"onUpdate:modelValue":l[3]||(l[3]=r=>e.valid=r),variant:"standard"},{default:s(()=>[t(g,null,{default:s(()=>[t(B,null,{default:s(()=>[t(G,null,{default:s(()=>[U(" Form validity: "+k(e.valid??"false"),1)]),_:1})]),_:1}),t(u),t(n,{label:e.$tr("ui.examples.rules-required-min-10-characters","Rules: required & min 10 characters"),rules:[e.TextRules.required(),e.TextRules.min(10)],required:!0,modelValue:e.value1,"onUpdate:modelValue":l[0]||(l[0]=r=>e.value1=r)},null,8,["label","rules","modelValue"]),t(u),t(n,{label:e.$tr("ui.examples.rules-max-10-characters","Rules: max 10 characters"),rules:[e.TextRules.max(10)],required:!0,modelValue:e.value2,"onUpdate:modelValue":l[1]||(l[1]=r=>e.value2=r)},null,8,["label","rules","modelValue"]),t(u),t(n,{label:e.$tr("ui.examples.rules-required-min-10-characters-at","Rules: required & min 10 characters & at least one special & at least one uppercase & at least one lowercase & at least one digit"),rules:[e.TextRules.required(),e.TextRules.min(10),e.TextRules.special(),e.TextRules.uppercase(),e.TextRules.lowercase(),e.TextRules.digit()],required:!0,modelValue:e.value3,"onUpdate:modelValue":l[2]||(l[2]=r=>e.value3=r)},null,8,["label","rules","modelValue"])]),_:1})]),_:1},8,["modelValue"])}const O=h(E,[["render",I]]),j=`<template>
  <FSForm
    v-model="valid"
    variant="standard"
  >
    <FSCol>
      <FSRow>
        <FSText>
          Form validity: {{ valid ?? "false" }}
        </FSText>
      </FSRow>
      <FSDivider />
      <FSTextField
        :label="$tr('ui.examples.rules-required-min-10-characters', 'Rules: required & min 10 characters')"
        :rules="[TextRules.required(), TextRules.min(10)]"
        :required="true"
        v-model="value1"
      />
      <FSDivider />
      <FSTextField
        :label="$tr('ui.examples.rules-max-10-characters', 'Rules: max 10 characters')"
        :rules="[TextRules.max(10)]"
        :required="true"
        v-model="value2"
      />
      <FSDivider />
      <FSTextField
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
  name: "TextFieldRules",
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
`,Ne={title:"Shared/Components/Input fields/TextField",component:n,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},d={args:{label:"Text"}},m={render:()=>w(W),parameters:{controls:{disable:!0},docs:{source:{code:A}}}},p={render:()=>w(O),parameters:{controls:{disable:!0},docs:{source:{code:j}}}},We=["Default","Variations","Rules"];var c,f,v;d.parameters={...d.parameters,docs:{...(c=d.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    label: "Text"
  }
}`,...(v=(f=d.parameters)==null?void 0:f.docs)==null?void 0:v.source}}};var x,F,T;m.parameters={...m.parameters,docs:{...(x=m.parameters)==null?void 0:x.docs,source:{originalSource:`{
  render: () => h(TextFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TextFieldVariationsSource } } }
}`,...(T=(F=m.parameters)==null?void 0:F.docs)==null?void 0:T.source}}};var R,b,S;p.parameters={...p.parameters,docs:{...(R=p.parameters)==null?void 0:R.docs,source:{originalSource:`{
  render: () => h(TextFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: TextFieldRulesSource } } }
}`,...(S=(b=p.parameters)==null?void 0:b.docs)==null?void 0:S.source}}};export{d as Default,p as Rules,m as Variations,We as __namedExportsOrder,Ne as default};
