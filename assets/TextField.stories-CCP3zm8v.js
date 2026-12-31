import{ah as h,r as a,am as $,at as w,an as q,ap as s,b as r,au as B,av as k,B as g,s as U}from"./iframe-Bg2LHfbk.js";import{F as n}from"./FSTextField-BzW_7zut.js";import{F as C}from"./FSCol-B-fQlsqm.js";import{_ as u}from"./FSDivider-CepBM9S_.js";import{T as H}from"./rules-C9TjJmeU.js";import{_ as E}from"./FSForm-CBB3SCc_.js";import{_ as O}from"./FSRow-BXcZH9Yg.js";import{_ as K}from"./FSText-BrIEZV9y.js";import"./preload-helper-Dp1pzeXC.js";import"./FSBaseField-Dmhu1o2Y.js";import"./FSSpan-CHn65PXH.js";import"./useSlots-BY5ciB7c.js";import"./useTextFonts-s_LcCzLB.js";import"./useBreakpoints-BxP3qh29.js";import"./useRules-CuMqfMco.js";import"./useColors-D9zcCcLj.js";import"./VInput-Aamkoi3v.js";import"./VIcon-Cyg6lLFJ.js";import"./color-DBZ401Qc.js";import"./size-BcjBLUuf.js";import"./index-BL6Fe43C.js";import"./transition-C5t6RN5C.js";import"./density-DbeSM5FU.js";import"./FSButton-IOjgFtgv.js";import"./FSRouterLink-K3jD-Apa.js";import"./FSIcon-DgVXcX6T.js";import"./css-FmQSOGkq.js";import"./FSCard-BnBuM8J3.js";import"./VProgressCircular-CX-ksFPS.js";import"./intersectionObserver-CfzksODW.js";import"./attrs-MHE5gvkP.js";import"./VTextField-DG1HdYMr.js";import"./VField-BRM9DguZ.js";import"./VLabel-Bf3QwykE.js";import"./loader-DlUsJnP1.js";import"./VProgressLinear-C0UuMv6j.js";import"./anchor-DE1dbtGr.js";import"./rounded-uxzZ7CDI.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-CdMpZFiy.js";import"./forwardRefs-C-GTDzx5.js";import"./index-CeMmhNdC.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-CX5f5Sgd.js";import"./times-CqUFey1a.js";import"./useDateFormat-DDJQ0alO.js";import"./startOfDay-C4pDH4rb.js";const G=h({name:"TextFieldVariations",setup(){const e=a(null),l=a(null),i=a("Hello there"),o=a("General Kenobi");return{value1:e,value2:l,value3:i,value4:o}}});function N(e,l,i,o,D,y){return w(),q(C,null,{default:s(()=>[r(n,{label:e.$tr("ui.examples.text","Text"),modelValue:e.value1,"onUpdate:modelValue":l[0]||(l[0]=t=>e.value1=t)},null,8,["label","modelValue"]),r(n,{label:e.$tr("ui.examples.text-with-suffix","Text with suffix"),suffix:e.$tr("ui.examples.hello-there","Hello there"),modelValue:e.value2,"onUpdate:modelValue":l[1]||(l[1]=t=>e.value2=t)},null,8,["label","suffix","modelValue"]),r(u),r(n,{label:e.$tr("ui.examples.required-text-with-description","Required text, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,maxWidth:null,modelValue:e.value3,"onUpdate:modelValue":l[2]||(l[2]=t=>e.value3=t)},null,8,["label","description","modelValue"]),r(u),r(n,{label:e.$tr("ui.examples.disabled-text-with-description","Disabled text, with description"),description:e.$tr("ui.examples.description","description"),disabled:!0,modelValue:e.value4,"onUpdate:modelValue":l[3]||(l[3]=t=>e.value4=t)},null,8,["label","description","modelValue"])]),_:1})}const W=$(G,[["render",N]]),I=`<template>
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
`,L=h({name:"TextFieldRules",setup(){const e=a(!1),l=a(""),i=a(""),o=a("");return{TextRules:H,valid:e,value1:l,value2:i,value3:o}}});function M(e,l,i,o,D,y){return w(),q(E,{modelValue:e.valid,"onUpdate:modelValue":l[3]||(l[3]=t=>e.valid=t),variant:"standard"},{default:s(()=>[r(C,null,{default:s(()=>[r(O,null,{default:s(()=>[r(K,null,{default:s(()=>[B(" Form validity: "+k(e.valid??"false"),1)]),_:1})]),_:1}),r(u),r(n,{label:e.$tr("ui.examples.rules-required-min-10-characters","Rules: required & min 10 characters"),rules:[e.TextRules.required(),e.TextRules.min(10)],required:!0,modelValue:e.value1,"onUpdate:modelValue":l[0]||(l[0]=t=>e.value1=t)},null,8,["label","rules","modelValue"]),r(u),r(n,{label:e.$tr("ui.examples.rules-max-10-characters","Rules: max 10 characters"),rules:[e.TextRules.max(10)],required:!0,modelValue:e.value2,"onUpdate:modelValue":l[1]||(l[1]=t=>e.value2=t)},null,8,["label","rules","modelValue"]),r(u),r(n,{label:e.$tr("ui.examples.rules-required-min-10-characters-at","Rules: required & min 10 characters & at least one special & at least one uppercase & at least one lowercase & at least one digit"),rules:[e.TextRules.required(),e.TextRules.min(10),e.TextRules.special(),e.TextRules.uppercase(),e.TextRules.lowercase(),e.TextRules.digit()],required:!0,modelValue:e.value3,"onUpdate:modelValue":l[2]||(l[2]=t=>e.value3=t)},null,8,["label","rules","modelValue"])]),_:1})]),_:1},8,["modelValue"])}const Y=$(L,[["render",M]]),j=`<template>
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
`;U();const{expect:c,fn:z}=__STORYBOOK_MODULE_TEST__,Ie={title:"Shared/Components/Input fields/TextField",component:n,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},d={args:{label:"Text",onClick:z()},play:async({canvas:e,userEvent:l,args:i})=>{await c(await e.findByText("Text")).toBeVisible(),await l.click(e.getByRole("textbox")),await c(i.onClick).toHaveBeenCalledTimes(1)}},m={render:()=>g(W),parameters:{controls:{disable:!0},docs:{source:{code:I}}}},p={render:()=>g(Y),parameters:{controls:{disable:!0},docs:{source:{code:j}}}},Le=["Default","Variations","Rules"];var x,v,f;d.parameters={...d.parameters,docs:{...(x=d.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    label: "Text",
    onClick: fn()
  },
  play: async ({ canvas, userEvent, args }) => {
    await expect(await canvas.findByText("Text")).toBeVisible();
    await userEvent.click(canvas.getByRole("textbox"));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  }
}`,...(f=(v=d.parameters)==null?void 0:v.docs)==null?void 0:f.source}}};var T,F,R;m.parameters={...m.parameters,docs:{...(T=m.parameters)==null?void 0:T.docs,source:{originalSource:`{
  render: () => h(TextFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TextFieldVariationsSource } } }
}`,...(R=(F=m.parameters)==null?void 0:F.docs)==null?void 0:R.source}}};var b,S,V;p.parameters={...p.parameters,docs:{...(b=p.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: () => h(TextFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: TextFieldRulesSource } } }
}`,...(V=(S=p.parameters)==null?void 0:S.docs)==null?void 0:V.source}}};export{d as Default,p as Rules,m as Variations,Le as __namedExportsOrder,Ie as default};
