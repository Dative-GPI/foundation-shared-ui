import{aa as q,r as o,af as $,am as g,ag as D,ai as a,b as l,an as T,ao as x,A as w}from"./iframe-m08o5kpZ.js";import u from"./FSNumberField-DVeMyn8V.js";import{F as C}from"./FSCol-DAjYLgeg.js";import{_ as t}from"./FSDivider-Dbd6Y9bt.js";import{N as y}from"./rules-CzNRaCTE.js";import{_ as k}from"./FSForm-7tWzP2_y.js";import{_ as B}from"./FSRow-B-YPupWd.js";import{_ as A}from"./FSText-CgOKhj6k.js";import"./preload-helper-Dp1pzeXC.js";import"./FSTextField-D2Ee3iEd.js";import"./FSBaseField-DRIwrBIo.js";import"./FSSpan-DvAfbAg3.js";import"./useBreakpoints-DJoKUrd3.js";import"./useSlots-BVLtknpd.js";import"./useColors-VFE5FEy3.js";import"./FSButton-h8Qpb26F.js";import"./FSRouterLink-B5YKTMa9.js";import"./FSIcon--LO4mLZP.js";import"./css-BGmNJHgH.js";import"./VIcon-D6xuc32a.js";import"./color-0cJ2hAOZ.js";import"./size-BGGIitHm.js";import"./FSCard-DX_IczFk.js";import"./VProgressCircular-Dez56JIs.js";import"./intersectionObserver-DKEwcNCo.js";import"./attrs-MHE5gvkP.js";import"./useRules-BY99r-tG.js";import"./VTextField-4OaVuvSd.js";import"./VField-ya82X81y.js";import"./index-CUJJFIT2.js";import"./transition-CFNV2pCy.js";import"./VLabel-CZmQ-LkE.js";import"./VInput-CW1Ju9Ae.js";import"./density-ZsICmP2G.js";import"./loader-RNd1XoQm.js";import"./VProgressLinear-BqPwsjTk.js";import"./anchor-DFSB0mSO.js";import"./rounded-Cm2f7gqg.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-BZNYYdTM.js";import"./forwardRefs-C-GTDzx5.js";import"./index-gl0j5S3a.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-Dga7M6Ko.js";import"./times-CqUFey1a.js";import"./useDateFormat-AyCVSn7-.js";import"./startOfDay-C4pDH4rb.js";const E=q({name:"NumberFieldVariations",setup(){const e=o(0),r=o(500),i=o(1500);return{value1:e,value2:r,value3:i}}});function I(e,r,i,p,U,h){return g(),D(C,null,{default:a(()=>[l(u,{label:e.$tr("ui.examples.number","Number"),modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=n=>e.value1=n)},null,8,["label","modelValue"]),l(t),l(u,{label:e.$tr("ui.examples.required-number-with-description","Required number, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=n=>e.value2=n)},null,8,["label","description","modelValue"]),l(t),l(u,{label:e.$tr("ui.examples.disabled-number-with-description","Disabled number, with description"),disabled:!0,modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=n=>e.value3=n)},null,8,["label","modelValue"])]),_:1})}const O=$(E,[["render",I]]),j=`<template>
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
