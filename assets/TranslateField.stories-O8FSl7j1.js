import{aa as q,r,af as C,am as w,ag as D,ai as d,b as t,an as x,ao as y,A as h}from"./iframe-D66aMssq.js";import{F as o}from"./FSTranslateField-yglVzfS0.js";import{F as U}from"./FSCol-ZQsvlvlu.js";import{_ as c}from"./FSDivider-DiXOndBM.js";import{T as k}from"./rules-Csss6XH9.js";import{_ as B}from"./FSForm-Bjtg0hzM.js";import{_ as H}from"./FSRow-lMkV5MGu.js";import{_ as j}from"./FSText-DuJMK2v2.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogSubmit-Deiak0pp.js";import"./FSFadeOut-B6zgWQx0.js";import"./useBreakpoints-DA4C5BU1.js";import"./useColors-CBh8UXXb.js";import"./css-CSYD2b8o.js";import"./FSButton-BqXFFlkY.js";import"./FSRouterLink-CHcsiFxb.js";import"./FSSpan-5ne5ewzW.js";import"./useSlots-DYTPHP8z.js";import"./FSIcon-BOKikhNu.js";import"./VIcon-cu7EpKkS.js";import"./color-BGBH_ofn.js";import"./size-CHb9InAl.js";import"./FSCard-BSSNnuQR.js";import"./VProgressCircular-BtIpFCUL.js";import"./intersectionObserver-DmWHhma8.js";import"./attrs-MHE5gvkP.js";import"./FSDialog-5UFMsj-Q.js";import"./VDialog-CPsG7Or1.js";import"./VOverlay-Bw8unFmu.js";import"./easing-DY7PVvcf.js";import"./anchor-3Q5UAXgw.js";import"./lazy-2IhTRjKR.js";import"./router-DJaftVBW.js";import"./scopeId-a60ZMqCU.js";import"./transition-lGG7H3s-.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-U439HbJa.js";import"./VDefaultsProvider-D0ZmUwM9.js";import"./FSTextField-DKepci-n.js";import"./FSBaseField-Db74vm8i.js";import"./useRules-DNolPdez.js";import"./VTextField-DkYL3zpV.js";import"./VField-CZfr1xHe.js";import"./index-BWRjBuYh.js";import"./VLabel-9o3cZGzS.js";import"./VInput-D9j8lXs_.js";import"./density-Dpw5K7Y6.js";import"./loader-4QB1KYlc.js";import"./VProgressLinear-CKyyX948.js";import"./rounded-C1bO1qni.js";import"./index-B3D3jRU_.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-BzVpobQm.js";import"./times-CqUFey1a.js";import"./useDateFormat-BxK8G8Bb.js";import"./startOfDay-C4pDH4rb.js";const G=q({name:"TranslateFieldVariations",setup(){const e=r(null),n=r([]),l=r("Hello there"),s=r([{languageCode:"fr-FR",label:"Bonjour ici"}]),i=r("General Kenobi"),f=r([]);return{translations1:n,translations2:s,translations3:f,value1:e,value2:l,value3:i}}});function K(e,n,l,s,i,f){return w(),D(U,null,{default:d(()=>[t(o,{label:e.$tr("ui.examples.translation","Translation"),modelValue:e.value1,"onUpdate:modelValue":n[0]||(n[0]=a=>e.value1=a),translations:e.translations1,"onUpdate:translations":n[1]||(n[1]=a=>e.translations1=a)},null,8,["label","modelValue","translations"]),t(c),t(o,{label:e.$tr("ui.examples.required-translation-with-description","Required translation, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,modelValue:e.value2,"onUpdate:modelValue":n[2]||(n[2]=a=>e.value2=a),translations:e.translations2,"onUpdate:translations":n[3]||(n[3]=a=>e.translations2=a)},null,8,["label","description","modelValue","translations"]),t(c),t(o,{label:e.$tr("ui.examples.disabled-translation-with-description","Disabled translation, with description"),description:e.$tr("ui.examples.description"," description"),disabled:!0,modelValue:e.value3,"onUpdate:modelValue":n[4]||(n[4]=a=>e.value3=a),translations:e.translations3,"onUpdate:translations":n[5]||(n[5]=a=>e.translations3=a)},null,8,["label","description","modelValue","translations"])]),_:1})}const N=C(G,[["render",K]]),A=`<template>
  <FSCol>
    <FSTranslateField
      :label="$tr('ui.examples.translation', 'Translation')"
      v-model="value1"
      v-model:translations="translations1"
    />
    <FSDivider />
    <FSTranslateField
      :label="$tr('ui.examples.required-translation-with-description', 'Required translation, with description')"
      :description="$tr('ui.examples.description-for-this-field', 'Description for this field')"
      :required="true"
      v-model="value2"
      v-model:translations="translations2"
    />
    <FSDivider />
    <FSTranslateField
      :label="$tr('ui.examples.disabled-translation-with-description', 'Disabled translation, with description')"
      :description="$tr('ui.examples.description', ' description')"
      :disabled="true"
      v-model="value3"
      v-model:translations="translations3"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import type { Translation } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "TranslateFieldVariations",
  setup() {
    const value1 = ref<string | null>(null);
    const translations1 = ref<Translation[]>([]);
    const value2 = ref("Hello there");
    const translations2 = ref([{ languageCode: "fr-FR", label: "Bonjour ici" }]);
    const value3 = ref("General Kenobi");
    const translations3 = ref<Translation[]>([]);

    return {
      translations1,
      translations2,
      translations3,
      value1,
      value2,
      value3
    };
  }
});
<\/script>
`,E=q({name:"TranslateFieldRules",setup(){const e=r(!1),n=r(""),l=r([]),s=r(""),i=r([]);return{TextRules:k,translations1:l,translations2:i,valid:e,value1:n,value2:s}}});function I(e,n,l,s,i,f){return w(),D(B,{modelValue:e.valid,"onUpdate:modelValue":n[4]||(n[4]=a=>e.valid=a)},{default:d(()=>[t(U,null,{default:d(()=>[t(H,null,{default:d(()=>[t(j,null,{default:d(()=>[x(" Form validity: "+y(e.valid??"false"),1)]),_:1})]),_:1}),t(c),t(o,{label:e.$tr("ui.examples.rules-required-min-10-characters","Rules: required & min 10 characters"),rules:[e.TextRules.required(),e.TextRules.min(10)],required:!0,modelValue:e.value1,"onUpdate:modelValue":n[0]||(n[0]=a=>e.value1=a),translations:e.translations1,"onUpdate:translations":n[1]||(n[1]=a=>e.translations1=a)},null,8,["label","rules","modelValue","translations"]),t(c),t(o,{label:e.$tr("ui.examples.rules-max-10-characters","Rules: max 10 characters"),rules:[e.TextRules.max(10)],required:!0,modelValue:e.value2,"onUpdate:modelValue":n[2]||(n[2]=a=>e.value2=a),translations:e.translations2,"onUpdate:translations":n[3]||(n[3]=a=>e.translations2=a)},null,8,["label","rules","modelValue","translations"])]),_:1})]),_:1},8,["modelValue"])}const O=C(E,[["render",I]]),z=`<template>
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
      <FSTranslateField
        :label="$tr('ui.examples.rules-required-min-10-characters', 'Rules: required & min 10 characters')"
        :rules="[TextRules.required(), TextRules.min(10)]"
        :required="true"
        v-model="value1"
        v-model:translations="translations1"
      />
      <FSDivider />
      <FSTranslateField
        :label="$tr('ui.examples.rules-max-10-characters', 'Rules: max 10 characters')"
        :rules="[TextRules.max(10)]"
        :required="true"
        v-model="value2"
        v-model:translations="translations2"
      />
    </FSCol>
  </FSForm>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { TextRules, type Translation } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "TranslateFieldRules",
  setup() {
    const valid = ref(false);
    const value1 = ref("");
    const translations1 = ref<Translation[]>([]);
    const value2 = ref("");
    const translations2 = ref<Translation[]>([]);

    return {
      TextRules,
      translations1,
      translations2,
      valid,
      value1,
      value2
    };
  }
});
<\/script>
`,Pe={title:"Shared/Components/Input fields/TranslateField",component:o,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},u={args:{label:"Translated text",modelValue:"Hello there"}},m={render:()=>h(N),parameters:{controls:{disable:!0},docs:{source:{code:A}}}},p={render:()=>h(O),parameters:{controls:{disable:!0},docs:{source:{code:z}}}},Qe=["Default","Variations","Rules"];var v,F,T;u.parameters={...u.parameters,docs:{...(v=u.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    label: "Translated text",
    modelValue: "Hello there"
  }
}`,...(T=(F=u.parameters)==null?void 0:F.docs)==null?void 0:T.source}}};var S,b,V;m.parameters={...m.parameters,docs:{...(S=m.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: () => h(TranslateFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TranslateFieldVariationsSource } } }
}`,...(V=(b=m.parameters)==null?void 0:b.docs)==null?void 0:V.source}}};var R,$,g;p.parameters={...p.parameters,docs:{...(R=p.parameters)==null?void 0:R.docs,source:{originalSource:`{
  render: () => h(TranslateFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: TranslateFieldRulesSource } } }
}`,...(g=($=p.parameters)==null?void 0:$.docs)==null?void 0:g.source}}};export{u as Default,p as Rules,m as Variations,Qe as __namedExportsOrder,Pe as default};
