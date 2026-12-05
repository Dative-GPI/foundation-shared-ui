import{aa as q,r as t,ag as C,an as h,ah as w,aj as d,b as r,ao as x,ap as y,A as D}from"./iframe-Cj2ttLEu.js";import{F as l}from"./FSTranslateField-8k9XPm2M.js";import{F as U}from"./FSCol-DHHZv121.js";import{_ as c}from"./FSDivider-DWAN6bqU.js";import{b as k}from"./rules-Cdk9DLJR.js";import{_ as B}from"./FSForm-BG7dAxZI.js";import{F as H}from"./FSRow-BSlmTsCq.js";import{F as j}from"./FSText-CsyEJBoc.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogSubmit-Dm6pSc4x.js";import"./FSFadeOut-A_NF1uyt.js";import"./useBreakpoints-AKP3XcxB.js";import"./useColors-nOdo2XZ2.js";import"./css-DsfpuPmX.js";import"./FSButton-rojmkbRL.js";import"./FSRouterLink-BFYwQFcw.js";import"./FSSpan-DOE4Ga_2.js";import"./useSlots-BCLRn2H4.js";import"./FSIcon-BBsQHmYN.js";import"./VIcon-CWaX5SSm.js";import"./color-Bv9JFTUI.js";import"./size-Bbp2depq.js";import"./FSCard-CxEDYwGB.js";import"./VProgressCircular-Dhcfg2kl.js";import"./intersectionObserver-Dj6ccKpx.js";import"./attrs-MHE5gvkP.js";import"./FSDialog-D9MumRox.js";import"./VDialog-CqBMPX7-.js";import"./VOverlay-z2HSrnNE.js";import"./easing-DY7PVvcf.js";import"./anchor-CQvTtae8.js";import"./lazy-CGIAKWhl.js";import"./router-BZm7qkai.js";import"./scopeId-CG86n1Mt.js";import"./transition-CN7hegjx.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-dTKbjZ-1.js";import"./VDefaultsProvider-tu-Vxr-2.js";import"./FSTextField-Dg_5M2MH.js";import"./FSBaseField-Dr0Q4XzG.js";import"./useRules-BLoUbczm.js";import"./VTextField-1tIGNa-i.js";import"./VField-CsCQsDzP.js";import"./index-CrqLqI5l.js";import"./VLabel-Cf7YjJ7N.js";import"./VInput-BkF0QTdO.js";import"./density-Dm6Mlz-a.js";import"./loader-Cbg3Y0Vf.js";import"./VProgressLinear-RvPbLduh.js";import"./rounded-v9l-in7i.js";import"./index-BbGajGbl.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-CvkhM9MF.js";import"./times-CqUFey1a.js";import"./useDateFormat-DM8lWumx.js";import"./startOfDay-C4pDH4rb.js";const G=q({name:"TranslateFieldVariations",setup(){const e=t(null),n=t([]),o=t("Hello there"),s=t([{languageCode:"fr-FR",label:"Bonjour ici"}]),i=t("General Kenobi"),f=t([]);return{translations1:n,translations2:s,translations3:f,value1:e,value2:o,value3:i}}});function K(e,n,o,s,i,f){return h(),w(U,null,{default:d(()=>[r(l,{label:e.$tr("ui.examples.translation","Translation"),modelValue:e.value1,"onUpdate:modelValue":n[0]||(n[0]=a=>e.value1=a),translations:e.translations1,"onUpdate:translations":n[1]||(n[1]=a=>e.translations1=a)},null,8,["label","modelValue","translations"]),r(c),r(l,{label:e.$tr("ui.examples.required-translation-with-description","Required translation, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,modelValue:e.value2,"onUpdate:modelValue":n[2]||(n[2]=a=>e.value2=a),translations:e.translations2,"onUpdate:translations":n[3]||(n[3]=a=>e.translations2=a)},null,8,["label","description","modelValue","translations"]),r(c),r(l,{label:e.$tr("ui.examples.disabled-translation-with-description","Disabled translation, with description"),description:e.$tr("ui.examples.description"," description"),disabled:!0,modelValue:e.value3,"onUpdate:modelValue":n[4]||(n[4]=a=>e.value3=a),translations:e.translations3,"onUpdate:translations":n[5]||(n[5]=a=>e.translations3=a)},null,8,["label","description","modelValue","translations"])]),_:1})}const N=C(G,[["render",K]]),A=`<template>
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
`,E=q({name:"TranslateFieldRules",setup(){const e=t(!1),n=t(""),o=t([]),s=t(""),i=t([]);return{TextRules:k,translations1:o,translations2:i,valid:e,value1:n,value2:s}}});function I(e,n,o,s,i,f){return h(),w(B,{modelValue:e.valid,"onUpdate:modelValue":n[4]||(n[4]=a=>e.valid=a)},{default:d(()=>[r(U,null,{default:d(()=>[r(H,null,{default:d(()=>[r(j,null,{default:d(()=>[x(" Form validity: "+y(e.valid??"false"),1)]),_:1})]),_:1}),r(c),r(l,{label:e.$tr("ui.examples.rules-required-min-10-characters","Rules: required & min 10 characters"),rules:[e.TextRules.required(),e.TextRules.min(10)],required:!0,modelValue:e.value1,"onUpdate:modelValue":n[0]||(n[0]=a=>e.value1=a),translations:e.translations1,"onUpdate:translations":n[1]||(n[1]=a=>e.translations1=a)},null,8,["label","rules","modelValue","translations"]),r(c),r(l,{label:e.$tr("ui.examples.rules-max-10-characters","Rules: max 10 characters"),rules:[e.TextRules.max(10)],required:!0,modelValue:e.value2,"onUpdate:modelValue":n[2]||(n[2]=a=>e.value2=a),translations:e.translations2,"onUpdate:translations":n[3]||(n[3]=a=>e.translations2=a)},null,8,["label","rules","modelValue","translations"])]),_:1})]),_:1},8,["modelValue"])}const O=C(E,[["render",I]]),z=`<template>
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
`,Pe={title:"Shared/Components/Input fields/TranslateField",component:l,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},u={args:{label:"Translated text",modelValue:"Hello there"}},m={render:()=>D(N),parameters:{controls:{disable:!0},docs:{source:{code:A}}}},p={render:()=>D(O),parameters:{controls:{disable:!0},docs:{source:{code:z}}}},Qe=["Default","Variations","Rules"];var v,F,T;u.parameters={...u.parameters,docs:{...(v=u.parameters)==null?void 0:v.docs,source:{originalSource:`{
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
