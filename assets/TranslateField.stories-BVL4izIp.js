import{af as g,r,ak as V,ar as S,al as w,an as o,b as l,as as K,at as N,c as W,B as y,s as z}from"./iframe-DroBzPkr.js";import{F as i}from"./FSTranslateField-xK94UoaY.js";import{F as C}from"./FSCol-Dz7iMIFH.js";import{_ as F}from"./FSDivider-CdC3nMxj.js";import{T as I}from"./rules-Dqf5-uXf.js";import{_ as Y}from"./FSForm-BpDdaU9P.js";import{_ as A}from"./FSRow-BGc1z4Ma.js";import{_ as G}from"./FSText-vgHZ-RwU.js";import"./preload-helper-Dp1pzeXC.js";import"./FSTextField-BTeXLLlw.js";import"./FSBaseField-Bz4dzW7-.js";import"./FSSpan-Cw5dnHah.js";import"./useBreakpoints-CJdN3H02.js";import"./useSlots-DgjIzSMg.js";import"./useRules-CIlIEWKU.js";import"./useColors-C-alLrGn.js";import"./VInput-B2Dw3prb.js";import"./VIcon-D5wfO4vS.js";import"./color-Do4nOKER.js";import"./size-CkgZIkpb.js";import"./index-DAqgCEPG.js";import"./transition-D8RmgN6H.js";import"./density-BKysrYra.js";import"./FSButton-Dl3kH6aE.js";import"./FSRouterLink-BxnzvJHV.js";import"./FSIcon-BgZN47n8.js";import"./css-CJa-9T-X.js";import"./FSCard-CQrRD5Y9.js";import"./VProgressCircular-BJkWZ1-h.js";import"./intersectionObserver-Db-64NSk.js";import"./attrs-MHE5gvkP.js";import"./VTextField-C6VbxGBC.js";import"./VField-COtVctcA.js";import"./VLabel-D81aA4U9.js";import"./loader-BoBzRyGh.js";import"./VProgressLinear-B5W0bmV_.js";import"./anchor-DH_rRwF3.js";import"./rounded-OxW_wOKs.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DWL1EUTH.js";import"./forwardRefs-C-GTDzx5.js";import"./index-D_n6BQb4.js";import"./FSDialogSubmit-DXH3_J6_.js";import"./FSFadeOut-DVFrzpvh.js";import"./FSDialog-S0Kumf0D.js";import"./VDialog-DVRp50wG.js";import"./VOverlay-BZF6cYsY.js";import"./lazy-D99iZadC.js";import"./router-RYvRcL8K.js";import"./scopeId-CaFK2p0s.js";import"./dialog-transition-D--AuTLU.js";import"./useConfirmEdit-BXdze9oP.js";import"./props-CkbQL5BV.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-Aaf67y1H.js";import"./times-CqUFey1a.js";import"./useDateFormat-Czydfr7V.js";import"./startOfDay-C4pDH4rb.js";const P=g({name:"TranslateFieldVariations",setup(){const e=r(null),a=r([]),t=r("Hello there"),s=r([{languageCode:"fr-FR",label:"Bonjour ici"}]),u=r("General Kenobi"),m=r([]);return{translations1:a,translations2:s,translations3:m,value1:e,value2:t,value3:u}}});function Q(e,a,t,s,u,m){return S(),w(C,null,{default:o(()=>[l(i,{label:e.$tr("ui.examples.translation","Translation"),modelValue:e.value1,"onUpdate:modelValue":a[0]||(a[0]=n=>e.value1=n),translations:e.translations1,"onUpdate:translations":a[1]||(a[1]=n=>e.translations1=n)},null,8,["label","modelValue","translations"]),l(F),l(i,{label:e.$tr("ui.examples.required-translation-with-description","Required translation, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,modelValue:e.value2,"onUpdate:modelValue":a[2]||(a[2]=n=>e.value2=n),translations:e.translations2,"onUpdate:translations":a[3]||(a[3]=n=>e.translations2=n)},null,8,["label","description","modelValue","translations"]),l(F),l(i,{label:e.$tr("ui.examples.disabled-translation-with-description","Disabled translation, with description"),description:e.$tr("ui.examples.description"," description"),disabled:!0,modelValue:e.value3,"onUpdate:modelValue":a[4]||(a[4]=n=>e.value3=n),translations:e.translations3,"onUpdate:translations":a[5]||(a[5]=n=>e.translations3=n)},null,8,["label","description","modelValue","translations"])]),_:1})}const X=V(P,[["render",Q]]),Z=`<template>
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
`,_=g({name:"TranslateFieldRules",setup(){const e=r(!1),a=r(""),t=r([]),s=r(""),u=r([]);return{TextRules:I,translations1:t,translations2:u,valid:e,value1:a,value2:s}}});function ee(e,a,t,s,u,m){return S(),w(Y,{modelValue:e.valid,"onUpdate:modelValue":a[4]||(a[4]=n=>e.valid=n)},{default:o(()=>[l(C,null,{default:o(()=>[l(A,null,{default:o(()=>[l(G,null,{default:o(()=>[K(" Form validity: "+N(e.valid??"false"),1)]),_:1})]),_:1}),l(F),l(i,{label:e.$tr("ui.examples.rules-required-min-10-characters","Rules: required & min 10 characters"),rules:[e.TextRules.required(),e.TextRules.min(10)],required:!0,modelValue:e.value1,"onUpdate:modelValue":a[0]||(a[0]=n=>e.value1=n),translations:e.translations1,"onUpdate:translations":a[1]||(a[1]=n=>e.translations1=n)},null,8,["label","rules","modelValue","translations"]),l(F),l(i,{label:e.$tr("ui.examples.rules-max-10-characters","Rules: max 10 characters"),rules:[e.TextRules.max(10)],required:!0,modelValue:e.value2,"onUpdate:modelValue":a[2]||(a[2]=n=>e.value2=n),translations:e.translations2,"onUpdate:translations":a[3]||(a[3]=n=>e.translations2=n)},null,8,["label","rules","modelValue","translations"])]),_:1})]),_:1},8,["modelValue"])}const ae=V(_,[["render",ee]]),ne=`<template>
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
`,te=g({name:"TranslateFieldCancel",setup(){const e=r("Hello"),a=r([{languageCode:"fr-FR",label:"Bonjour"}]),t=W(()=>JSON.stringify(a.value));return{label:e,translations:a,translationsLabel:t}}});function le(e,a,t,s,u,m){return S(),w(C,null,{default:o(()=>[l(i,{label:e.$tr("ui.examples.label","Label"),modelValue:e.label,"onUpdate:modelValue":a[0]||(a[0]=n=>e.label=n),translations:e.translations,"onUpdate:translations":a[1]||(a[1]=n=>e.translations=n)},null,8,["label","modelValue","translations"]),l(G,null,{default:o(()=>[K(N(e.$tr("ui.examples.value","Value: {0}",e.translationsLabel)),1)]),_:1})]),_:1})}const re=V(te,[["render",le]]),se=`<template>
  <FSCol>
    <FSTranslateField
      :label="$tr('ui.examples.label', 'Label')"
      v-model="label"
      v-model:translations="translations"
    />
    <FSText>
      {{ $tr("ui.examples.value", "Value: {0}", translationsLabel) }}
    </FSText>
  </FSCol>
</template>

<script lang="ts">
import { computed, defineComponent, ref } from "vue";

// Les traductions se modifient dans un dialog : rien ne change chez le parent avant « Validate ».
export default defineComponent({
  name: "TranslateFieldCancel",
  setup() {
    const label = ref<string | null>("Hello");
    const translations = ref([{ languageCode: "fr-FR", label: "Bonjour" }]);

    const translationsLabel = computed((): string => JSON.stringify(translations.value));

    return {
      label,
      translations,
      translationsLabel
    };
  }
});
<\/script>
`;z();const{expect:p,fn:J,screen:d}=__STORYBOOK_MODULE_TEST__,ma={title:"Shared/Components/Input fields/TranslateField",component:i,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},c={args:{label:"Translated text",modelValue:"Hello there",onClick:J()},play:async({canvas:e,userEvent:a,args:t})=>{await p(await e.findByText("Translated text")).toBeVisible(),await a.click(e.getByRole("textbox")),await p(t.onClick).toHaveBeenCalledTimes(1)}},f={render:()=>y(X),parameters:{controls:{disable:!0},docs:{source:{code:Z}}}},v={render:()=>y(ae),parameters:{controls:{disable:!0},docs:{source:{code:ne}}}},b={args:{label:"Translated text",modelValue:"Hello",translations:[{languageCode:"fr-FR",label:"Bonjour"}],"onUpdate:translations":J()},play:async({canvasElement:e,userEvent:a,args:t})=>{await a.click(e.querySelector(".mdi-translate").closest("button, .fs-button"));const s=await d.findByDisplayValue("Bonjour");await a.click(s.closest(".v-field").querySelector(".v-field__clearable .v-icon")),await a.click(await d.findByRole("button",{name:"Validate"})),await p(t["onUpdate:translations"]).toHaveBeenCalledWith([{languageCode:"fr-FR",label:""}])}},T={render:()=>y(re),parameters:{controls:{disable:!0},docs:{source:{code:se}}},play:async({canvas:e,canvasElement:a,userEvent:t})=>{const s=()=>t.click(a.querySelector(".mdi-translate").closest("button, .fs-button"));await s(),await t.type(await d.findByDisplayValue("Bonjour")," !"),await t.click(await d.findByRole("button",{name:"Cancel"})),await p(await e.findByText('Value: [{"languageCode":"fr-FR","label":"Bonjour"}]')).toBeVisible(),await s(),await p(await d.findByDisplayValue("Bonjour")).toBeVisible()}},ca=["Default","Variations","Rules","ClearTranslation","CancelKeepsTranslations"];var B,R,$;c.parameters={...c.parameters,docs:{...(B=c.parameters)==null?void 0:B.docs,source:{originalSource:`{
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
}`,...($=(R=c.parameters)==null?void 0:R.docs)==null?void 0:$.source}}};var x,D,q;f.parameters={...f.parameters,docs:{...(x=f.parameters)==null?void 0:x.docs,source:{originalSource:`{
  render: () => h(TranslateFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TranslateFieldVariationsSource } } }
}`,...(q=(D=f.parameters)==null?void 0:D.docs)==null?void 0:q.source}}};var k,E,U;v.parameters={...v.parameters,docs:{...(k=v.parameters)==null?void 0:k.docs,source:{originalSource:`{
  render: () => h(TranslateFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: TranslateFieldRulesSource } } }
}`,...(U=(E=v.parameters)==null?void 0:E.docs)==null?void 0:U.source}}};var H,j,L;b.parameters={...b.parameters,docs:{...(H=b.parameters)==null?void 0:H.docs,source:{originalSource:`{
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
}`,...(L=(j=b.parameters)==null?void 0:j.docs)==null?void 0:L.source}}};var h,O,M;T.parameters={...T.parameters,docs:{...(h=T.parameters)==null?void 0:h.docs,source:{originalSource:`{
  render: () => h(TranslateFieldCancel),
  parameters: { controls: { disable: true }, docs: { source: { code: TranslateFieldCancelSource } } },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const openDialog = () => userEvent.click(canvasElement.querySelector<HTMLElement>(".mdi-translate")!.closest<HTMLElement>("button, .fs-button")!);
    await openDialog();
    await userEvent.type(await screen.findByDisplayValue("Bonjour"), " !");
    await userEvent.click(await screen.findByRole("button", { name: "Cancel" }));
    await expect(await canvas.findByText('Value: [{"languageCode":"fr-FR","label":"Bonjour"}]')).toBeVisible();
    await openDialog();
    await expect(await screen.findByDisplayValue("Bonjour")).toBeVisible();
  }
}`,...(M=(O=T.parameters)==null?void 0:O.docs)==null?void 0:M.source}}};export{T as CancelKeepsTranslations,b as ClearTranslation,c as Default,v as Rules,f as Variations,ca as __namedExportsOrder,ma as default};
