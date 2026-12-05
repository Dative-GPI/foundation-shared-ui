import{aa as q,r,af as C,am as w,ag as D,ai as d,b as t,an as x,ao as y,A as h}from"./iframe-KZFTAGMf.js";import{F as o}from"./FSTranslateField-C4cp-MzR.js";import{F as U}from"./FSCol-CzZjqlUv.js";import{_ as c}from"./FSDivider-Dh5slcN7.js";import{T as k}from"./rules-BFd1xjbu.js";import{_ as B}from"./FSForm-iKxP-Vdc.js";import{_ as H}from"./FSRow-DVcnl2k7.js";import{_ as j}from"./FSText-Ca9jLGbY.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogSubmit-BR-bXuIe.js";import"./FSFadeOut-BD6t33PG.js";import"./useBreakpoints-7nK3XIqQ.js";import"./useColors-C8eBSsqS.js";import"./css-CVvFac3y.js";import"./FSButton-CMhSTukt.js";import"./FSRouterLink--h6V-zAw.js";import"./FSSpan-CIM7kD4T.js";import"./useSlots-qGqrcwWi.js";import"./FSIcon-BLA9u7Nx.js";import"./VIcon-Bwb25Jjs.js";import"./color-DmKNYxq8.js";import"./size-B6BMzTEx.js";import"./FSCard-LqSVA9TF.js";import"./VProgressCircular-29htHq2y.js";import"./intersectionObserver-syuOUpaR.js";import"./attrs-MHE5gvkP.js";import"./FSDialog-1WwFoNBh.js";import"./VDialog-C1LRsFjC.js";import"./VOverlay-Dkr046e6.js";import"./easing-DY7PVvcf.js";import"./anchor-D_5xqt-F.js";import"./lazy-BM0yE3kK.js";import"./router-CKNo5HS_.js";import"./scopeId-DdUs0EoG.js";import"./transition-C2AracA3.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DFxnxWDO.js";import"./VDefaultsProvider-BXfKN_KU.js";import"./FSTextField-CU3c0uHo.js";import"./FSBaseField-De38zAqj.js";import"./useRules-Bp52OV5s.js";import"./VTextField-CI-TxZ6q.js";import"./VField-D4AzXiEy.js";import"./index-CVbvLUfJ.js";import"./VLabel-CIXHvRK9.js";import"./VInput-CTdXMZc1.js";import"./density-DV2rsm8C.js";import"./loader-BCF-m7Dd.js";import"./VProgressLinear-Caa_JSHX.js";import"./rounded-Cr2z7dM5.js";import"./index-D7lp_nxB.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-y2KYP3z8.js";import"./times-CqUFey1a.js";import"./useDateFormat-DpVUezpR.js";import"./startOfDay-C4pDH4rb.js";const G=q({name:"TranslateFieldVariations",setup(){const e=r(null),n=r([]),l=r("Hello there"),s=r([{languageCode:"fr-FR",label:"Bonjour ici"}]),i=r("General Kenobi"),f=r([]);return{translations1:n,translations2:s,translations3:f,value1:e,value2:l,value3:i}}});function K(e,n,l,s,i,f){return w(),D(U,null,{default:d(()=>[t(o,{label:e.$tr("ui.examples.translation","Translation"),modelValue:e.value1,"onUpdate:modelValue":n[0]||(n[0]=a=>e.value1=a),translations:e.translations1,"onUpdate:translations":n[1]||(n[1]=a=>e.translations1=a)},null,8,["label","modelValue","translations"]),t(c),t(o,{label:e.$tr("ui.examples.required-translation-with-description","Required translation, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,modelValue:e.value2,"onUpdate:modelValue":n[2]||(n[2]=a=>e.value2=a),translations:e.translations2,"onUpdate:translations":n[3]||(n[3]=a=>e.translations2=a)},null,8,["label","description","modelValue","translations"]),t(c),t(o,{label:e.$tr("ui.examples.disabled-translation-with-description","Disabled translation, with description"),description:e.$tr("ui.examples.description"," description"),disabled:!0,modelValue:e.value3,"onUpdate:modelValue":n[4]||(n[4]=a=>e.value3=a),translations:e.translations3,"onUpdate:translations":n[5]||(n[5]=a=>e.translations3=a)},null,8,["label","description","modelValue","translations"])]),_:1})}const N=C(G,[["render",K]]),A=`<template>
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
