import{aa as q,r as o,af as $,am as g,ag as D,ai as a,b as l,an as T,ao as x,A as w}from"./iframe-De564Lvy.js";import u from"./FSNumberField-Bk8iYnDs.js";import{F as C}from"./FSCol-DWYCFRJ_.js";import{_ as t}from"./FSDivider-ClaeVaXt.js";import{N as y}from"./rules-DgFuT5C1.js";import{_ as k}from"./FSForm-K1dv3G_U.js";import{_ as B}from"./FSRow-Bc1yQcyV.js";import{_ as A}from"./FSText-CNxgkCgG.js";import"./preload-helper-Dp1pzeXC.js";import"./FSTextField-BcWANB9A.js";import"./FSBaseField-pEuhmNA0.js";import"./FSSpan-NdrW4Ufv.js";import"./useBreakpoints-B_yvx5Ag.js";import"./useSlots-BcFBxyLv.js";import"./useColors-BWhAc6hj.js";import"./FSButton-g4jUB-bX.js";import"./FSRouterLink-DPG4bpex.js";import"./FSIcon-jJ3SMmGH.js";import"./css-B2gyzWSq.js";import"./VIcon-CSI-R79Y.js";import"./color-Dew67lZ5.js";import"./size-DwV3e8PF.js";import"./FSCard-Czht5O4F.js";import"./VProgressCircular-BLQwFda8.js";import"./intersectionObserver-CGOawXOz.js";import"./attrs-MHE5gvkP.js";import"./useRules-Djw0cvfd.js";import"./VTextField-CV0iuRnu.js";import"./VField-DX4H6ylp.js";import"./index-VQR60qMC.js";import"./transition-CF66bC4x.js";import"./VLabel-sK8Ev69S.js";import"./VInput-DewRWV_j.js";import"./density-Bl9AYoQi.js";import"./loader-BzuVwr0b.js";import"./VProgressLinear-Z731IhGj.js";import"./anchor-CCs4m8hj.js";import"./rounded-CAyt5aWE.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-CykbZMRH.js";import"./forwardRefs-C-GTDzx5.js";import"./index-3iFR3_JY.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-D8lxsBDK.js";import"./times-CqUFey1a.js";import"./useDateFormat-GUk6l3a7.js";import"./startOfDay-C4pDH4rb.js";const E=q({name:"NumberFieldVariations",setup(){const e=o(0),r=o(500),i=o(1500);return{value1:e,value2:r,value3:i}}});function I(e,r,i,p,U,h){return g(),D(C,null,{default:a(()=>[l(u,{label:e.$tr("ui.examples.number","Number"),modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=n=>e.value1=n)},null,8,["label","modelValue"]),l(t),l(u,{label:e.$tr("ui.examples.required-number-with-description","Required number, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=n=>e.value2=n)},null,8,["label","description","modelValue"]),l(t),l(u,{label:e.$tr("ui.examples.disabled-number-with-description","Disabled number, with description"),disabled:!0,modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=n=>e.value3=n)},null,8,["label","modelValue"])]),_:1})}const O=$(E,[["render",I]]),j=`<template>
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
