import{ag as x,r as o,al as y,as as B,am as D,ao as t,b as l,at as O,au as H,B as T,s as L}from"./iframe-B4pK-IKK.js";import i from"./FSNumberField-CWpePOtG.js";import{F as U}from"./FSCol-BoTXoxNu.js";import{_ as u}from"./FSDivider-YTMX9GiC.js";import{N as W}from"./rules-HEfbd8sx.js";import{_ as I}from"./FSForm-C_vKetxV.js";import{_ as K}from"./FSRow-DNH4slfy.js";import{_ as M}from"./FSText-BKQzWpfn.js";import"./preload-helper-Dp1pzeXC.js";import"./FSTextField-giR4Iv0n.js";import"./FSBaseField-Cjj2sVJl.js";import"./FSSpan-D__xtPXl.js";import"./useSlots-_vXim9Ks.js";import"./useTextFonts-yUQu_fel.js";import"./useBreakpoints-CU-rq_Bp.js";import"./useRules-7d5QhEFm.js";import"./useColors-mqfpXsmO.js";import"./VInput-ACMQU6yY.js";import"./VIcon-B_ynWHT8.js";import"./color-CYSonI7u.js";import"./size-BlSHxfGZ.js";import"./index-nc_5LqLx.js";import"./transition-ioqhlhLR.js";import"./density-BAC7rnVs.js";import"./FSButton-CP8xiyWj.js";import"./FSRouterLink-MniU8QuP.js";import"./FSIcon-fd8zgc1y.js";import"./css-DJb9Hz50.js";import"./FSCard-Drjh_a42.js";import"./VProgressCircular-Zho1nol-.js";import"./intersectionObserver-DzKo3Atn.js";import"./attrs-MHE5gvkP.js";import"./VTextField-CqCcaAVf.js";import"./VField-Bhtp1Hqd.js";import"./VLabel-DmK8_2Sf.js";import"./loader-AzfzDzS0.js";import"./VProgressLinear-belKh7j7.js";import"./anchor-B_aSHcVB.js";import"./rounded-yrQoEyeS.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-D_tJYghF.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Dgu8HksN.js";import"./props-CkbQL5BV.js";import"./useCompositeValue-BY-UyAvK.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-BXiodxPN.js";import"./times-CqUFey1a.js";import"./useDateFormat-DtvuNfe2.js";import"./startOfDay-C4pDH4rb.js";const Y=x({name:"NumberFieldVariations",setup(){const e=o(0),r=o(500),a=o(1500);return{value1:e,value2:r,value3:a}}});function j(e,r,a,b,h,k){return B(),D(U,null,{default:t(()=>[l(i,{label:e.$tr("ui.examples.number","Number"),modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=n=>e.value1=n)},null,8,["label","modelValue"]),l(u),l(i,{label:e.$tr("ui.examples.required-number-with-description","Required number, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=n=>e.value2=n)},null,8,["label","description","modelValue"]),l(u),l(i,{label:e.$tr("ui.examples.disabled-number-with-description","Disabled number, with description"),disabled:!0,modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=n=>e.value3=n)},null,8,["label","modelValue"])]),_:1})}const z=y(Y,[["render",j]]),A=`<template>
  <FSCol>
    <FSNumberField
      :label="$tr('ui.examples.number', 'Number')"
      v-model="value1"
    />
    <FSDivider />
    <FSNumberField
      :label="$tr('ui.examples.required-number-with-description', 'Required number, with description')"
      :description="$tr('ui.examples.description-for-this-field', 'Description for this field')"
      :required="true"
      v-model="value2"
    />
    <FSDivider />
    <FSNumberField
      :label="$tr('ui.examples.disabled-number-with-description', 'Disabled number, with description')"
      :disabled="true"
      v-model="value3"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "NumberFieldVariations",
  setup() {
    const value1 = ref(0);
    const value2 = ref(500);
    const value3 = ref(1500);

    return {
      value1,
      value2,
      value3
    };
  }
});
<\/script>
`,G=x({name:"NumberFieldRules",setup(){const e=o(!1),r=o(0),a=o(500),b=o(1500);return{NumberRules:W,valid:e,value1:r,value2:a,value3:b}}});function J(e,r,a,b,h,k){return B(),D(I,{modelValue:e.valid,"onUpdate:modelValue":r[3]||(r[3]=n=>e.valid=n)},{default:t(()=>[l(U,null,{default:t(()=>[l(K,null,{default:t(()=>[l(M,null,{default:t(()=>[O(" Form validity: "+H(e.valid??"false"),1)]),_:1})]),_:1}),l(u),l(i,{label:e.$tr("ui.examples.rules-required-min-10","Rules: required & min 10"),rules:[e.NumberRules.required(),e.NumberRules.min(10)],required:!0,modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=n=>e.value1=n)},null,8,["label","rules","modelValue"]),l(u),l(i,{label:e.$tr("ui.examples.rules-max-10","Rules: max 10"),rules:[e.NumberRules.max(10)],required:!0,modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=n=>e.value2=n)},null,8,["label","rules","modelValue"]),l(u),l(i,{label:e.$tr("ui.examples.rules-required-min-10-integer","Rules: required & min 10 & integer"),rules:[e.NumberRules.required(),e.NumberRules.min(10),e.NumberRules.integer()],required:!0,modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=n=>e.value3=n)},null,8,["label","rules","modelValue"])]),_:1})]),_:1},8,["modelValue"])}const P=y(G,[["render",J]]),Q=`<template>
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
      <FSNumberField
        :label="$tr('ui.examples.rules-required-min-10', 'Rules: required & min 10')"
        :rules="[NumberRules.required(), NumberRules.min(10)]"
        :required="true"
        v-model="value1"
      />
      <FSDivider />
      <FSNumberField
        :label="$tr('ui.examples.rules-max-10', 'Rules: max 10')"
        :rules="[NumberRules.max(10)]"
        :required="true"
        v-model="value2"
      />
      <FSDivider />
      <FSNumberField
        :label="$tr('ui.examples.rules-required-min-10-integer', 'Rules: required & min 10 & integer')"
        :rules="[NumberRules.required(), NumberRules.min(10), NumberRules.integer()]"
        :required="true"
        v-model="value3"
      />
    </FSCol>
  </FSForm>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { NumberRules } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "NumberFieldRules",
  setup() {
    const valid = ref(false);
    const value1 = ref(0);
    const value2 = ref(500);
    const value3 = ref(1500);

    return {
      NumberRules,
      valid,
      value1,
      value2,
      value3
    };
  }
});
<\/script>
`;L();const{expect:c,fn:E}=__STORYBOOK_MODULE_TEST__,Je={title:"Shared/Components/Input fields/NumberField",component:i,tags:["autodocs"],argTypes:{}},s={args:{label:"Number",onClick:E()},play:async({canvas:e,userEvent:r,args:a})=>{await c(await e.findByText("Number")).toBeVisible(),await r.click(e.getByRole("textbox")),await c(a.onClick).toHaveBeenCalledTimes(1)}},m={render:()=>T(z),parameters:{controls:{disable:!0},docs:{source:{code:A}}}},d={render:()=>T(P),parameters:{controls:{disable:!0},docs:{source:{code:Q}}}},p={args:{label:"Number",modelValue:12,"onUpdate:modelValue":E()},play:async({canvas:e,userEvent:r,args:a})=>{await r.clear(await e.findByRole("textbox")),await c(a["onUpdate:modelValue"]).toHaveBeenLastCalledWith(null)}},Pe=["Default","Variations","Rules","EmptiedEmitsNull"];var v,f,F;s.parameters={...s.parameters,docs:{...(v=s.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    label: "Number",
    onClick: fn()
  },
  play: async ({ canvas, userEvent, args }) => {
    await expect(await canvas.findByText("Number")).toBeVisible();
    await userEvent.click(canvas.getByRole("textbox"));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  }
}`,...(F=(f=s.parameters)==null?void 0:f.docs)==null?void 0:F.source}}};var N,R,S;m.parameters={...m.parameters,docs:{...(N=m.parameters)==null?void 0:N.docs,source:{originalSource:`{
  render: () => h(NumberFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: NumberFieldVariationsSource } } }
}`,...(S=(R=m.parameters)==null?void 0:R.docs)==null?void 0:S.source}}};var V,g,w;d.parameters={...d.parameters,docs:{...(V=d.parameters)==null?void 0:V.docs,source:{originalSource:`{
  render: () => h(NumberFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: NumberFieldRulesSource } } }
}`,...(w=(g=d.parameters)==null?void 0:g.docs)==null?void 0:w.source}}};var q,$,C;p.parameters={...p.parameters,docs:{...(q=p.parameters)==null?void 0:q.docs,source:{originalSource:`{
  args: {
    label: "Number",
    modelValue: 12,
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.clear(await canvas.findByRole("textbox"));
    await expect(args["onUpdate:modelValue"]).toHaveBeenLastCalledWith(null);
  }
}`,...(C=($=p.parameters)==null?void 0:$.docs)==null?void 0:C.source}}};export{s as Default,p as EmptiedEmitsNull,d as Rules,m as Variations,Pe as __namedExportsOrder,Je as default};
