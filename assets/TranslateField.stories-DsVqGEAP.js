import{ag as k,r,ah as U,ao as D,ai as h,ak as d,b as t,ap as O,aq as L,A as H,a9 as M}from"./iframe-oAv8dEFM.js";import{F as s}from"./FSTranslateField-BFO-6jVz.js";import{F as E}from"./FSCol-Fo5HCwXK.js";import{_ as f}from"./FSDivider-CeT9rKyS.js";import{T as K}from"./rules-BNiP-M58.js";import{_ as G}from"./FSForm-7A2cEX_t.js";import{_ as N}from"./FSRow-CRUcO92-.js";import{_ as W}from"./FSText-t5kZgSLR.js";import"./preload-helper-Dp1pzeXC.js";import"./FSTextField-Dl6qw9d_.js";import"./FSBaseField-BPmuipAs.js";import"./FSSpan-CYzsXPBG.js";import"./useBreakpoints-6lQKgfvh.js";import"./useSlots-ouNS1fsA.js";import"./useColors-eGSZYKOI.js";import"./FSButton-DaV9d4P0.js";import"./FSRouterLink-CI9owGAj.js";import"./FSIcon-BK3rZzTK.js";import"./css-igWhbTIH.js";import"./VIcon-BJBJIl9v.js";import"./color-LjPVRfow.js";import"./size-U9D4Kv4N.js";import"./FSCard-T9mqilgC.js";import"./VProgressCircular-DNtaXojr.js";import"./intersectionObserver-BX5KGs6d.js";import"./attrs-MHE5gvkP.js";import"./useRules-E1O2eHb7.js";import"./VTextField-By975V-6.js";import"./VField-oQPCiUM9.js";import"./index-CAsRS_M4.js";import"./transition-COAzpLhB.js";import"./VLabel-DExzdbov.js";import"./VInput-CsYHE2C6.js";import"./density-DpSC4mCc.js";import"./loader-DavPtIOn.js";import"./VProgressLinear-BBoN9hGh.js";import"./anchor-k5doXiBg.js";import"./rounded-BiragKcv.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-De9HNF_A.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BOvjl7Xe.js";import"./FSDialogSubmit-CngfgfiR.js";import"./FSFadeOut-BXXfyasS.js";import"./FSDialog-CnZF7QQ0.js";import"./VDialog-9syCAXyb.js";import"./VOverlay-BZKjxyJd.js";import"./lazy-VM6Nyvd9.js";import"./router-BGxYELLb.js";import"./scopeId-D9vUVxif.js";import"./dialog-transition-pIioGp8Z.js";import"./props-CkbQL5BV.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-DUUq_6gG.js";import"./times-CqUFey1a.js";import"./useDateFormat-ZPkpVwm_.js";import"./startOfDay-C4pDH4rb.js";const A=k({name:"TranslateFieldVariations",setup(){const e=r(null),a=r([]),l=r("Hello there"),o=r([{languageCode:"fr-FR",label:"Bonjour ici"}]),i=r("General Kenobi"),v=r([]);return{translations1:a,translations2:o,translations3:v,value1:e,value2:l,value3:i}}});function I(e,a,l,o,i,v){return D(),h(E,null,{default:d(()=>[t(s,{label:e.$tr("ui.examples.translation","Translation"),modelValue:e.value1,"onUpdate:modelValue":a[0]||(a[0]=n=>e.value1=n),translations:e.translations1,"onUpdate:translations":a[1]||(a[1]=n=>e.translations1=n)},null,8,["label","modelValue","translations"]),t(f),t(s,{label:e.$tr("ui.examples.required-translation-with-description","Required translation, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,modelValue:e.value2,"onUpdate:modelValue":a[2]||(a[2]=n=>e.value2=n),translations:e.translations2,"onUpdate:translations":a[3]||(a[3]=n=>e.translations2=n)},null,8,["label","description","modelValue","translations"]),t(f),t(s,{label:e.$tr("ui.examples.disabled-translation-with-description","Disabled translation, with description"),description:e.$tr("ui.examples.description"," description"),disabled:!0,modelValue:e.value3,"onUpdate:modelValue":a[4]||(a[4]=n=>e.value3=n),translations:e.translations3,"onUpdate:translations":a[5]||(a[5]=n=>e.translations3=n)},null,8,["label","description","modelValue","translations"])]),_:1})}const Y=U(A,[["render",I]]),z=`<template>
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
`,J=k({name:"TranslateFieldRules",setup(){const e=r(!1),a=r(""),l=r([]),o=r(""),i=r([]);return{TextRules:K,translations1:l,translations2:i,valid:e,value1:a,value2:o}}});function P(e,a,l,o,i,v){return D(),h(G,{modelValue:e.valid,"onUpdate:modelValue":a[4]||(a[4]=n=>e.valid=n)},{default:d(()=>[t(E,null,{default:d(()=>[t(N,null,{default:d(()=>[t(W,null,{default:d(()=>[O(" Form validity: "+L(e.valid??"false"),1)]),_:1})]),_:1}),t(f),t(s,{label:e.$tr("ui.examples.rules-required-min-10-characters","Rules: required & min 10 characters"),rules:[e.TextRules.required(),e.TextRules.min(10)],required:!0,modelValue:e.value1,"onUpdate:modelValue":a[0]||(a[0]=n=>e.value1=n),translations:e.translations1,"onUpdate:translations":a[1]||(a[1]=n=>e.translations1=n)},null,8,["label","rules","modelValue","translations"]),t(f),t(s,{label:e.$tr("ui.examples.rules-max-10-characters","Rules: max 10 characters"),rules:[e.TextRules.max(10)],required:!0,modelValue:e.value2,"onUpdate:modelValue":a[2]||(a[2]=n=>e.value2=n),translations:e.translations2,"onUpdate:translations":a[3]||(a[3]=n=>e.translations2=n)},null,8,["label","rules","modelValue","translations"])]),_:1})]),_:1},8,["modelValue"])}const Q=U(J,[["render",P]]),X=`<template>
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
`;M();const{expect:T,fn:j,screen:F}=__STORYBOOK_MODULE_TEST__,na={title:"Shared/Components/Input fields/TranslateField",component:s,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},u={args:{label:"Translated text",modelValue:"Hello there",onClick:j()},play:async({canvas:e,userEvent:a,args:l})=>{await T(await e.findByText("Translated text")).toBeVisible(),await a.click(e.getByRole("textbox")),await T(l.onClick).toHaveBeenCalledTimes(1)}},m={render:()=>H(Y),parameters:{controls:{disable:!0},docs:{source:{code:z}}}},p={render:()=>H(Q),parameters:{controls:{disable:!0},docs:{source:{code:X}}}},c={args:{label:"Translated text",modelValue:"Hello",translations:[{languageCode:"fr-FR",label:"Bonjour"}],"onUpdate:translations":j()},play:async({canvasElement:e,userEvent:a,args:l})=>{await a.click(e.querySelector(".mdi-translate").closest("button, .fs-button"));const o=await F.findByDisplayValue("Bonjour");await a.click(o.closest(".v-field").querySelector(".v-field__clearable .v-icon")),await a.click(await F.findByRole("button",{name:"Validate"})),await T(l["onUpdate:translations"]).toHaveBeenCalledWith([{languageCode:"fr-FR",label:""}])}},ta=["Default","Variations","Rules","ClearTranslation"];var b,S,V;u.parameters={...u.parameters,docs:{...(b=u.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    label: "Translated text",
    modelValue: "Hello there",
    onClick: fn()
  },
  play: async ({ canvas, userEvent, args }) => {
    await expect(await canvas.findByText("Translated text")).toBeVisible();
    await userEvent.click(canvas.getByRole("textbox"));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  }
}`,...(V=(S=u.parameters)==null?void 0:S.docs)==null?void 0:V.source}}};var R,g,w;m.parameters={...m.parameters,docs:{...(R=m.parameters)==null?void 0:R.docs,source:{originalSource:`{
  render: () => h(TranslateFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TranslateFieldVariationsSource } } }
}`,...(w=(g=m.parameters)==null?void 0:g.docs)==null?void 0:w.source}}};var C,y,x;p.parameters={...p.parameters,docs:{...(C=p.parameters)==null?void 0:C.docs,source:{originalSource:`{
  render: () => h(TranslateFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: TranslateFieldRulesSource } } }
}`,...(x=(y=p.parameters)==null?void 0:y.docs)==null?void 0:x.source}}};var $,B,q;c.parameters={...c.parameters,docs:{...($=c.parameters)==null?void 0:$.docs,source:{originalSource:`{
  args: {
    label: "Translated text",
    modelValue: "Hello",
    translations: [{ languageCode: "fr-FR", label: "Bonjour" }],
    "onUpdate:translations": fn()
  },
  play: async ({ canvasElement, userEvent, args }) => {
    await userEvent.click(canvasElement.querySelector<HTMLElement>(".mdi-translate")!.closest<HTMLElement>("button, .fs-button")!);
    const translation = await screen.findByDisplayValue("Bonjour");
    await userEvent.click(translation.closest(".v-field")!.querySelector<HTMLElement>(".v-field__clearable .v-icon")!);
    await userEvent.click(await screen.findByRole("button", { name: "Validate" }));
    await expect(args["onUpdate:translations"]).toHaveBeenCalledWith([{ languageCode: "fr-FR", label: "" }]);
  }
}`,...(q=(B=c.parameters)==null?void 0:B.docs)==null?void 0:q.source}}};export{c as ClearTranslation,u as Default,p as Rules,m as Variations,ta as __namedExportsOrder,na as default};
