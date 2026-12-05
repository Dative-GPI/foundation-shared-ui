import{aa as q,r as o,af as $,am as g,ag as D,ai as a,b as l,an as T,ao as x,A as w}from"./iframe-DCShB-YT.js";import u from"./FSNumberField-CA5prRSz.js";import{F as C}from"./FSCol-CW9w_jFJ.js";import{_ as t}from"./FSDivider-Ddabp1Nv.js";import{N as y}from"./rules-BIU1n_Ep.js";import{_ as k}from"./FSForm-DRecX18b.js";import{_ as B}from"./FSRow-BRUz8C5e.js";import{_ as A}from"./FSText-BhZEvkyh.js";import"./preload-helper-Dp1pzeXC.js";import"./FSTextField-3PvWni6A.js";import"./FSBaseField-BPTLlCSs.js";import"./FSSpan-BmIWtC-4.js";import"./useBreakpoints-SI6kURv0.js";import"./useSlots-BCTY6I8h.js";import"./useColors-DV2JO-RJ.js";import"./FSButton-CXvVxdTp.js";import"./FSRouterLink-BwOfIvKL.js";import"./FSIcon-BMPa4YUc.js";import"./css-B95V08Qz.js";import"./VIcon-DENSUaUO.js";import"./color-D-eh9wYE.js";import"./size-BeVhU3ol.js";import"./FSCard-BX1Lphlb.js";import"./VProgressCircular-Cge7DoVz.js";import"./intersectionObserver-BEsCRQVN.js";import"./attrs-MHE5gvkP.js";import"./useRules-Dxh9h8F9.js";import"./VTextField-CG-V1ahL.js";import"./VField-DSjFWGHl.js";import"./index-BWWq-r2K.js";import"./transition-zT-vWVdu.js";import"./VLabel-UyGS8-Mo.js";import"./VInput-wklDkECJ.js";import"./density-SMNsfjKz.js";import"./loader-BhzQ4rl6.js";import"./VProgressLinear-XX5CdX_K.js";import"./anchor-B8Qnrq2Q.js";import"./rounded-D7XKqZwP.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-CJEuOC_M.js";import"./forwardRefs-C-GTDzx5.js";import"./index-UiRQittj.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-DMiHJE_k.js";import"./times-CqUFey1a.js";import"./useDateFormat-DsoHTFnW.js";import"./startOfDay-C4pDH4rb.js";const E=q({name:"NumberFieldVariations",setup(){const e=o(0),r=o(500),i=o(1500);return{value1:e,value2:r,value3:i}}});function I(e,r,i,p,U,h){return g(),D(C,null,{default:a(()=>[l(u,{label:e.$tr("ui.examples.number","Number"),modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=n=>e.value1=n)},null,8,["label","modelValue"]),l(t),l(u,{label:e.$tr("ui.examples.required-number-with-description","Required number, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=n=>e.value2=n)},null,8,["label","description","modelValue"]),l(t),l(u,{label:e.$tr("ui.examples.disabled-number-with-description","Disabled number, with description"),disabled:!0,modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=n=>e.value3=n)},null,8,["label","modelValue"])]),_:1})}const O=$(E,[["render",I]]),j=`<template>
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
`,z=q({name:"NumberFieldRules",setup(){const e=o(!1),r=o(0),i=o(500),p=o(1500);return{NumberRules:y,valid:e,value1:r,value2:i,value3:p}}});function G(e,r,i,p,U,h){return g(),D(k,{modelValue:e.valid,"onUpdate:modelValue":r[3]||(r[3]=n=>e.valid=n)},{default:a(()=>[l(C,null,{default:a(()=>[l(B,null,{default:a(()=>[l(A,null,{default:a(()=>[T(" Form validity: "+x(e.valid??"false"),1)]),_:1})]),_:1}),l(t),l(u,{label:e.$tr("ui.examples.rules-required-min-10","Rules: required & min 10"),rules:[e.NumberRules.required(),e.NumberRules.min(10)],required:!0,modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=n=>e.value1=n)},null,8,["label","rules","modelValue"]),l(t),l(u,{label:e.$tr("ui.examples.rules-max-10","Rules: max 10"),rules:[e.NumberRules.max(10)],required:!0,modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=n=>e.value2=n)},null,8,["label","rules","modelValue"]),l(t),l(u,{label:e.$tr("ui.examples.rules-required-min-10-integer","Rules: required & min 10 & integer"),rules:[e.NumberRules.required(),e.NumberRules.min(10),e.NumberRules.integer()],required:!0,modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=n=>e.value3=n)},null,8,["label","rules","modelValue"])]),_:1})]),_:1},8,["modelValue"])}const H=$(z,[["render",G]]),J=`<template>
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
`,Oe={title:"Shared/Components/Input fields/NumberField",component:u,tags:["autodocs"],argTypes:{}},m={args:{label:"Number"}},s={render:()=>w(O),parameters:{controls:{disable:!0},docs:{source:{code:j}}}},d={render:()=>w(H),parameters:{controls:{disable:!0},docs:{source:{code:J}}}},je=["Default","Variations","Rules"];var b,v,f;m.parameters={...m.parameters,docs:{...(b=m.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    label: "Number"
  }
}`,...(f=(v=m.parameters)==null?void 0:v.docs)==null?void 0:f.source}}};var F,c,N;s.parameters={...s.parameters,docs:{...(F=s.parameters)==null?void 0:F.docs,source:{originalSource:`{
  render: () => h(NumberFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: NumberFieldVariationsSource } } }
}`,...(N=(c=s.parameters)==null?void 0:c.docs)==null?void 0:N.source}}};var S,R,V;d.parameters={...d.parameters,docs:{...(S=d.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: () => h(NumberFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: NumberFieldRulesSource } } }
}`,...(V=(R=d.parameters)==null?void 0:R.docs)==null?void 0:V.source}}};export{m as Default,d as Rules,s as Variations,je as __namedExportsOrder,Oe as default};
