import{aa as q,r,af as C,am as w,ag as D,ai as d,b as t,an as x,ao as y,A as h}from"./iframe-ppFgzJ8E.js";import{F as o}from"./FSTranslateField-LiZpWl-f.js";import{F as U}from"./FSCol-DCWHRCug.js";import{_ as c}from"./FSDivider-SRm3QyQ-.js";import{T as k}from"./rules-SheZ4Q8e.js";import{_ as B}from"./FSForm-BdGXbkx2.js";import{_ as H}from"./FSRow-Bpg41V8x.js";import{_ as j}from"./FSText-DkBOd410.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogSubmit-BWldfBe_.js";import"./FSFadeOut-C4fP6hv8.js";import"./useBreakpoints-B_r3QWd7.js";import"./useColors-D7kjvMUA.js";import"./css-ByeDdacI.js";import"./FSButton-1w0FEPc7.js";import"./FSRouterLink-BtdQPii8.js";import"./FSSpan-625qdm_i.js";import"./useSlots-BTEAcmOX.js";import"./FSIcon-DepzVkr4.js";import"./VIcon-D_8kZPtG.js";import"./color-DqIjgtG9.js";import"./size-CHQVpzsu.js";import"./FSCard-Dl9topPq.js";import"./VProgressCircular-Cf6KGA9m.js";import"./intersectionObserver-jaWODp6l.js";import"./attrs-MHE5gvkP.js";import"./FSDialog-BYey3KBQ.js";import"./VDialog-GFAC0mWb.js";import"./VOverlay-BhoTeQWk.js";import"./easing-DY7PVvcf.js";import"./anchor-sqiP4xta.js";import"./lazy-pdCrHzM5.js";import"./router-Dz17XxTY.js";import"./scopeId-DY9F8mgM.js";import"./transition-D2-Y7a0H.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DWWGX-4Y.js";import"./VDefaultsProvider-CXuLbqar.js";import"./FSTextField-Bf3Wpsgd.js";import"./FSBaseField-p4otrOET.js";import"./useRules-DEqXviGL.js";import"./VTextField-CUKzQZlX.js";import"./VField-Bvf6H-ad.js";import"./index-Dn5VVAVP.js";import"./VLabel-XtXR-qQO.js";import"./VInput-DjaPfJEa.js";import"./density-CUsFU21N.js";import"./loader-CFs4RR7k.js";import"./VProgressLinear-BBGIhbOm.js";import"./rounded-CLFqG-lF.js";import"./index-tCUyo4De.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-Dv-JxTH3.js";import"./times-CqUFey1a.js";import"./useDateFormat-7Iq2_L9Y.js";import"./startOfDay-C4pDH4rb.js";const G=q({name:"TranslateFieldVariations",setup(){const e=r(null),n=r([]),l=r("Hello there"),s=r([{languageCode:"fr-FR",label:"Bonjour ici"}]),i=r("General Kenobi"),f=r([]);return{translations1:n,translations2:s,translations3:f,value1:e,value2:l,value3:i}}});function K(e,n,l,s,i,f){return w(),D(U,null,{default:d(()=>[t(o,{label:e.$tr("ui.examples.translation","Translation"),modelValue:e.value1,"onUpdate:modelValue":n[0]||(n[0]=a=>e.value1=a),translations:e.translations1,"onUpdate:translations":n[1]||(n[1]=a=>e.translations1=a)},null,8,["label","modelValue","translations"]),t(c),t(o,{label:e.$tr("ui.examples.required-translation-with-description","Required translation, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,modelValue:e.value2,"onUpdate:modelValue":n[2]||(n[2]=a=>e.value2=a),translations:e.translations2,"onUpdate:translations":n[3]||(n[3]=a=>e.translations2=a)},null,8,["label","description","modelValue","translations"]),t(c),t(o,{label:e.$tr("ui.examples.disabled-translation-with-description","Disabled translation, with description"),description:e.$tr("ui.examples.description"," description"),disabled:!0,modelValue:e.value3,"onUpdate:modelValue":n[4]||(n[4]=a=>e.value3=a),translations:e.translations3,"onUpdate:translations":n[5]||(n[5]=a=>e.translations3=a)},null,8,["label","description","modelValue","translations"])]),_:1})}const N=C(G,[["render",K]]),A=`<template>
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
