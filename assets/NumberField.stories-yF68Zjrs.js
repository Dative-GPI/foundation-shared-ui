import{ap as x,r as o,aw as y,aD as B,ax as D,az as t,b as l,aE as O,aF as H,B as E,s as L}from"./iframe-DE0PSNpF.js";import i from"./FSNumberField-BZ9cyFE4.js";import{F as T}from"./FSCol-SFln5q6S.js";import{_ as u}from"./FSDivider-_22DEC3e.js";import{N as W}from"./rules-DTgju45E.js";import{_ as z}from"./FSForm-B_CK4I8b.js";import{_ as I}from"./FSRow-4-fufKzE.js";import{_ as K}from"./FSText-BHJjQfdE.js";import"./preload-helper-Dp1pzeXC.js";import"./FSTextField-CCN-qLav.js";import"./FSBaseField-C0jsUpQy.js";import"./FSSpan-Dc3tA2yx.js";import"./useSlots-8z78zF_U.js";import"./useTextFonts-UiDDq2-4.js";import"./useBreakpoints-C6_F8sBy.js";import"./useRules-BZhNjTTp.js";import"./useColors-Fl1lmcuN.js";import"./VInput-BsWhr38M.js";import"./VIcon-BtfoQ3Lm.js";import"./color-CSCN9iko.js";import"./size-_Zvqg3hZ.js";import"./index-MUeCrDeF.js";import"./transition-CCN_XYGc.js";import"./density-D8tUBPLx.js";import"./FSButton-C8y4Fd45.js";import"./FSRouterLink-peYKLZ9L.js";import"./FSIcon-D691SAmY.js";import"./css-Vx_gdQ6_.js";import"./FSCard-DTGX-Qok.js";import"./VProgressCircular-CfHOzanm.js";import"./intersectionObserver-DXovxQU9.js";import"./attrs-MHE5gvkP.js";import"./VTextField-B2EGZlaI.js";import"./VField-B7J62Tqd.js";import"./VLabel-B2mtnjlP.js";import"./loader-aoK7dGbT.js";import"./VProgressLinear-Bu19yu2l.js";import"./location-BbSjO5nV.js";import"./anchor-BSGtnJlr.js";import"./rounded-DdyJDo-i.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-CU2E4UAU.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BgljU0R7.js";import"./props-CkbQL5BV.js";import"./useCompositeValue-DzL5lq06.js";import"./time-6P37cY7x.js";import"./times-CqUFey1a.js";const M=x({name:"NumberFieldVariations",setup(){const e=o(0),r=o(500),a=o(1500);return{value1:e,value2:r,value3:a}}});function Y(e,r,a,b,h,k){return B(),D(T,null,{default:t(()=>[l(i,{label:e.$tr("ui.examples.number","Number"),modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=n=>e.value1=n)},null,8,["label","modelValue"]),l(u),l(i,{label:e.$tr("ui.examples.required-number-with-description","Required number, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=n=>e.value2=n)},null,8,["label","description","modelValue"]),l(u),l(i,{label:e.$tr("ui.examples.disabled-number-with-description","Disabled number, with description"),disabled:!0,modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=n=>e.value3=n)},null,8,["label","modelValue"])]),_:1})}const j=y(M,[["render",Y]]),A=`<template>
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
`,G=x({name:"NumberFieldRules",setup(){const e=o(!1),r=o(0),a=o(500),b=o(1500);return{NumberRules:W,valid:e,value1:r,value2:a,value3:b}}});function J(e,r,a,b,h,k){return B(),D(z,{modelValue:e.valid,"onUpdate:modelValue":r[3]||(r[3]=n=>e.valid=n)},{default:t(()=>[l(T,null,{default:t(()=>[l(I,null,{default:t(()=>[l(K,null,{default:t(()=>[O(" Form validity: "+H(e.valid??"false"),1)]),_:1})]),_:1}),l(u),l(i,{label:e.$tr("ui.examples.rules-required-min-10","Rules: required & min 10"),rules:[e.NumberRules.required(),e.NumberRules.min(10)],required:!0,modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=n=>e.value1=n)},null,8,["label","rules","modelValue"]),l(u),l(i,{label:e.$tr("ui.examples.rules-max-10","Rules: max 10"),rules:[e.NumberRules.max(10)],required:!0,modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=n=>e.value2=n)},null,8,["label","rules","modelValue"]),l(u),l(i,{label:e.$tr("ui.examples.rules-required-min-10-integer","Rules: required & min 10 & integer"),rules:[e.NumberRules.required(),e.NumberRules.min(10),e.NumberRules.integer()],required:!0,modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=n=>e.value3=n)},null,8,["label","rules","modelValue"])]),_:1})]),_:1},8,["modelValue"])}const P=y(G,[["render",J]]),Q=`<template>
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
`;L();const{expect:c,fn:U}=__STORYBOOK_MODULE_TEST__,je={title:"Shared/Components/Input fields/NumberField",component:i,tags:["autodocs"],argTypes:{}},s={args:{label:"Number",onClick:U()},play:async({canvas:e,userEvent:r,args:a})=>{await c(await e.findByText("Number")).toBeVisible(),await r.click(e.getByRole("textbox")),await c(a.onClick).toHaveBeenCalledTimes(1)}},m={render:()=>E(j),parameters:{controls:{disable:!0},docs:{source:{code:A}}}},d={render:()=>E(P),parameters:{controls:{disable:!0},docs:{source:{code:Q}}}},p={args:{label:"Number",modelValue:12,"onUpdate:modelValue":U()},play:async({canvas:e,userEvent:r,args:a})=>{await r.clear(await e.findByRole("textbox")),await c(a["onUpdate:modelValue"]).toHaveBeenLastCalledWith(null)}},Ae=["Default","Variations","Rules","EmptiedEmitsNull"];var v,f,F;s.parameters={...s.parameters,docs:{...(v=s.parameters)==null?void 0:v.docs,source:{originalSource:`{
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
}`,...(S=(R=m.parameters)==null?void 0:R.docs)==null?void 0:S.source}}};var V,w,g;d.parameters={...d.parameters,docs:{...(V=d.parameters)==null?void 0:V.docs,source:{originalSource:`{
  render: () => h(NumberFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: NumberFieldRulesSource } } }
}`,...(g=(w=d.parameters)==null?void 0:w.docs)==null?void 0:g.source}}};var q,$,C;p.parameters={...p.parameters,docs:{...(q=p.parameters)==null?void 0:q.docs,source:{originalSource:`{
  args: {
    label: "Number",
    modelValue: 12,
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.clear(await canvas.findByRole("textbox"));
    await expect(args["onUpdate:modelValue"]).toHaveBeenLastCalledWith(null);
  }
}`,...(C=($=p.parameters)==null?void 0:$.docs)==null?void 0:C.source}}};export{s as Default,p as EmptiedEmitsNull,d as Rules,m as Variations,Ae as __namedExportsOrder,je as default};
