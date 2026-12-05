import{ac as q,r as o,ah as $,ao as g,ai as D,ak as a,b as l,ap as T,aq as x,A as w}from"./iframe-gJb_tfno.js";import u from"./FSNumberField-t0p1WPbP.js";import{F as C}from"./FSCol-CRfJNEao.js";import{_ as t}from"./FSDivider-CbuUWkMU.js";import{N as y}from"./rules-pKW9TL59.js";import{_ as k}from"./FSForm-rMXD_xsn.js";import{_ as B}from"./FSRow-INmIKFdh.js";import{_ as A}from"./FSText-BnJiFy9S.js";import"./preload-helper-Dp1pzeXC.js";import"./FSTextField-DHo1n3FT.js";import"./FSBaseField-BlPpywY8.js";import"./FSSpan-aX1ONj3t.js";import"./useBreakpoints-DqD-EefS.js";import"./useSlots-CBOFDV7Z.js";import"./useColors-Vs2IEe9j.js";import"./FSButton-DnvorPLM.js";import"./FSRouterLink-CFF_QY12.js";import"./FSIcon-B3gFqD9v.js";import"./css-SmRiKhXQ.js";import"./VIcon-C4B1HlwY.js";import"./color-BISg-wJ0.js";import"./size-DClJ0Y2o.js";import"./FSCard-BptRxQKu.js";import"./VProgressCircular-Cb6PuPBj.js";import"./intersectionObserver-84nt5_EF.js";import"./attrs-MHE5gvkP.js";import"./useRules-x0QjY4Q1.js";import"./VTextField-CE881Uh_.js";import"./VField-XEOCs5z3.js";import"./index-CDgzm9bu.js";import"./transition-Cn4y-kzG.js";import"./VLabel-Csx90f7h.js";import"./VInput-wAcnv9jX.js";import"./density-idTtANSd.js";import"./loader-BQgnoBI3.js";import"./VProgressLinear-BO9FluKC.js";import"./anchor-CHd9m5zH.js";import"./rounded-NYfqmRVi.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-Cc9yRZlY.js";import"./forwardRefs-C-GTDzx5.js";import"./index-B3ZgTeAF.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-CeG25Mfe.js";import"./times-CqUFey1a.js";import"./useDateFormat-DMw78emP.js";import"./startOfDay-C4pDH4rb.js";const E=q({name:"NumberFieldVariations",setup(){const e=o(0),r=o(500),i=o(1500);return{value1:e,value2:r,value3:i}}});function I(e,r,i,p,h,U){return g(),D(C,null,{default:a(()=>[l(u,{label:e.$tr("ui.examples.number","Number"),modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=n=>e.value1=n)},null,8,["label","modelValue"]),l(t),l(u,{label:e.$tr("ui.examples.required-number-with-description","Required number, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=n=>e.value2=n)},null,8,["label","description","modelValue"]),l(t),l(u,{label:e.$tr("ui.examples.disabled-number-with-description","Disabled number, with description"),disabled:!0,modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=n=>e.value3=n)},null,8,["label","modelValue"])]),_:1})}const O=$(E,[["render",I]]),j=`<template>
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
`,z=q({name:"NumberFieldRules",setup(){const e=o(!1),r=o(0),i=o(500),p=o(1500);return{NumberRules:y,valid:e,value1:r,value2:i,value3:p}}});function G(e,r,i,p,h,U){return g(),D(k,{modelValue:e.valid,"onUpdate:modelValue":r[3]||(r[3]=n=>e.valid=n)},{default:a(()=>[l(C,null,{default:a(()=>[l(B,null,{default:a(()=>[l(A,null,{default:a(()=>[T(" Form validity: "+x(e.valid??"false"),1)]),_:1})]),_:1}),l(t),l(u,{label:e.$tr("ui.examples.rules-required-min-10","Rules: required & min 10"),rules:[e.NumberRules.required(),e.NumberRules.min(10)],required:!0,modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=n=>e.value1=n)},null,8,["label","rules","modelValue"]),l(t),l(u,{label:e.$tr("ui.examples.rules-max-10","Rules: max 10"),rules:[e.NumberRules.max(10)],required:!0,modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=n=>e.value2=n)},null,8,["label","rules","modelValue"]),l(t),l(u,{label:e.$tr("ui.examples.rules-required-min-10-integer","Rules: required & min 10 & integer"),rules:[e.NumberRules.required(),e.NumberRules.min(10),e.NumberRules.integer()],required:!0,modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=n=>e.value3=n)},null,8,["label","rules","modelValue"])]),_:1})]),_:1},8,["modelValue"])}const H=$(z,[["render",G]]),J=`<template>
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
}`,...(f=(v=m.parameters)==null?void 0:v.docs)==null?void 0:f.source}}};var c,F,N;s.parameters={...s.parameters,docs:{...(c=s.parameters)==null?void 0:c.docs,source:{originalSource:`{
  render: () => h(NumberFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: NumberFieldVariationsSource } } }
}`,...(N=(F=s.parameters)==null?void 0:F.docs)==null?void 0:N.source}}};var S,R,V;d.parameters={...d.parameters,docs:{...(S=d.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: () => h(NumberFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: NumberFieldRulesSource } } }
}`,...(V=(R=d.parameters)==null?void 0:R.docs)==null?void 0:V.source}}};export{m as Default,d as Rules,s as Variations,je as __namedExportsOrder,Oe as default};
