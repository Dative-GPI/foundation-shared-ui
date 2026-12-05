import{ac as $,r as l,ah as q,ao as C,ai as D,ak as t,b as i,ap as x,aq as E,A as g}from"./iframe-gJb_tfno.js";import n from"./FSTimeField-BGxxXzRT.js";import{C as y}from"./useColors-Vs2IEe9j.js";import{F as w}from"./FSCol-CRfJNEao.js";import{_ as s}from"./FSDivider-CbuUWkMU.js";import{_ as h}from"./FSText-BnJiFy9S.js";import{b as A}from"./rules-pKW9TL59.js";import{_ as B}from"./FSForm-rMXD_xsn.js";import{_ as N}from"./FSRow-INmIKFdh.js";import"./preload-helper-Dp1pzeXC.js";import"./FSNumberField-t0p1WPbP.js";import"./FSTextField-DHo1n3FT.js";import"./FSBaseField-BlPpywY8.js";import"./FSSpan-aX1ONj3t.js";import"./useBreakpoints-DqD-EefS.js";import"./useSlots-CBOFDV7Z.js";import"./FSButton-DnvorPLM.js";import"./FSRouterLink-CFF_QY12.js";import"./FSIcon-B3gFqD9v.js";import"./css-SmRiKhXQ.js";import"./VIcon-C4B1HlwY.js";import"./color-BISg-wJ0.js";import"./size-DClJ0Y2o.js";import"./FSCard-BptRxQKu.js";import"./VProgressCircular-Cb6PuPBj.js";import"./intersectionObserver-84nt5_EF.js";import"./attrs-MHE5gvkP.js";import"./useRules-x0QjY4Q1.js";import"./VTextField-CE881Uh_.js";import"./VField-XEOCs5z3.js";import"./index-CDgzm9bu.js";import"./transition-Cn4y-kzG.js";import"./VLabel-Csx90f7h.js";import"./VInput-wAcnv9jX.js";import"./density-idTtANSd.js";import"./loader-BQgnoBI3.js";import"./VProgressLinear-BO9FluKC.js";import"./anchor-CHd9m5zH.js";import"./rounded-NYfqmRVi.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-Cc9yRZlY.js";import"./forwardRefs-C-GTDzx5.js";import"./index-B3ZgTeAF.js";import"./FSSelectField-DNfRbvv8.js";import"./FSDialogMenu-DFPBTODd.js";import"./VDialog-t7DSUz_g.js";import"./VOverlay-DUC-m3jl.js";import"./lazy-D0lTZLJY.js";import"./router-Dmv4gmX-.js";import"./scopeId-UCw_jipm.js";import"./dialog-transition-CKExEw-m.js";import"./FSSlideGroup-CRdCUwSj.js";import"./FSButtonNextIcon-kUhkKSYP.js";import"./VSlideGroup-hB7nw8oN.js";import"./group-BiQ6MY7f.js";import"./VSlideGroupItem-u7UAX1Sr.js";import"./FSToggleSet-U4wfjBcB.js";import"./FSWrapGroup-BzSQum7h.js";import"./FSCheckbox-DIpcimJN.js";import"./VCheckboxBtn-BO0NagNC.js";import"./VSelectionControl-Cny4pj_Z.js";import"./index-CDlFKbNm.js";import"./FSFadeOut-Ry7pW9yW.js";import"./FSLoader-DKJYbotu.js";import"./elevation-BemG7pDp.js";import"./FSRadio-CoWa8G-T.js";import"./VSelect-Bqz1altz.js";import"./VList-CRT9m3Bg.js";import"./border-CAV1mT-d.js";import"./variant-NANEeSka.js";import"./VImg-C135ON4i.js";import"./VMenu-C7fjdsCe.js";import"./time-CeG25Mfe.js";import"./times-CqUFey1a.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./useDateFormat-DMw78emP.js";import"./startOfDay-C4pDH4rb.js";const P=$({name:"TimeFieldVariations",setup(){const e=l(null),r=l(3600),m=l(691200);return{ColorEnum:y,value1:e,value2:r,value3:m}}});function I(e,r,m,p,U,k){return C(),D(w,null,{default:t(()=>[i(h,{font:"text-h2",color:e.ColorEnum.Error},{default:t(()=>[x(E(e.$tr("ui.examples.deprecated-use-fstimestepfield-instead","DEPRECATED : use FSTimeStepField instead")),1)]),_:1},8,["color"]),i(n,{label:e.$tr("ui.examples.time","Time"),modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=o=>e.value1=o)},null,8,["label","modelValue"]),i(s),i(n,{label:e.$tr("ui.examples.required-time-with-description","Required time, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=o=>e.value2=o)},null,8,["label","description","modelValue"]),i(s),i(n,{label:e.$tr("ui.examples.disabled-time-with-description","Disabled time, with description"),description:e.$tr("ui.examples.description","description"),disabled:!0,modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=o=>e.value3=o)},null,8,["label","description","modelValue"])]),_:1})}const O=q(P,[["render",I]]),j=`<template>
  <FSCol>
    <FSText
      font="text-h2"
      :color="ColorEnum.Error"
    >
      {{ $tr("ui.examples.deprecated-use-fstimestepfield-instead", "DEPRECATED : use FSTimeStepField instead") }}
    </FSText>
    <FSTimeField
      :label="$tr('ui.examples.time', 'Time')"
      v-model="value1"
    />
    <FSDivider />
    <FSTimeField
      :label="$tr('ui.examples.required-time-with-description', 'Required time, with description')"
      :description="$tr('ui.examples.description-for-this-field', 'Description for this field')"
      :required="true"
      v-model="value2"
    />
    <FSDivider />
    <FSTimeField
      :label="$tr('ui.examples.disabled-time-with-description', 'Disabled time, with description')"
      :description="$tr('ui.examples.description', 'description')"
      :disabled="true"
      v-model="value3"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "TimeFieldVariations",
  setup() {
    const value1 = ref<number | null>(null);
    const value2 = ref(3600);
    const value3 = ref(691200);

    return {
      ColorEnum,
      value1,
      value2,
      value3
    };
  }
});
<\/script>
`,z=$({name:"TimeFieldRules",setup(){const e=l(!1),r=l(null),m=l(3660),p=l(null);return{TimeRules:A,valid:e,value1:r,value2:m,value3:p}}});function G(e,r,m,p,U,k){return C(),D(B,{modelValue:e.valid,"onUpdate:modelValue":r[3]||(r[3]=o=>e.valid=o)},{default:t(()=>[i(w,null,{default:t(()=>[i(N,null,{default:t(()=>[i(h,null,{default:t(()=>[x(" Form validity: "+E(e.valid??"false"),1)]),_:1})]),_:1}),i(s),i(n,{label:e.$tr("ui.examples.rules-required","Rules: required"),rules:[e.TimeRules.required()],required:!0,modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=o=>e.value1=o)},null,8,["label","rules","modelValue"]),i(s),i(n,{label:e.$tr("ui.examples.rules-max-120-seconds","Rules: max 120 seconds"),rules:[e.TimeRules.max(120)],modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=o=>e.value2=o)},null,8,["label","rules","modelValue"]),i(s),i(n,{label:e.$tr("ui.examples.rules-required-max-7200-seconds-min","Rules: required & max 7200 seconds & min 3600 seconds"),rules:[e.TimeRules.required(),e.TimeRules.max(7200),e.TimeRules.min(3600)],required:!0,modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=o=>e.value3=o)},null,8,["label","rules","modelValue"])]),_:1})]),_:1},8,["modelValue"])}const H=q(z,[["render",G]]),J=`<template>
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
      <FSTimeField
        :label="$tr('ui.examples.rules-required', 'Rules: required')"
        :rules="[TimeRules.required()]"
        :required="true"
        v-model="value1"
      />
      <FSDivider />
      <FSTimeField
        :label="$tr('ui.examples.rules-max-120-seconds', 'Rules: max 120 seconds')"
        :rules="[TimeRules.max(120)]"
        v-model="value2"
      />
      <FSDivider />
      <FSTimeField
        :label="$tr('ui.examples.rules-required-max-7200-seconds-min', 'Rules: required & max 7200 seconds & min 3600 seconds')"
        :rules="[TimeRules.required(), TimeRules.max(7200), TimeRules.min(3600)]"
        :required="true"
        v-model="value3"
      />
    </FSCol>
  </FSForm>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { TimeRules } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "TimeFieldRules",
  setup() {
    const valid = ref(false);
    const value1 = ref<number | null>(null);
    const value2 = ref(3660);
    const value3 = ref<number | null>(null);

    return {
      TimeRules,
      valid,
      value1,
      value2,
      value3
    };
  }
});
<\/script>
`,vr={title:"Shared/Components/Input fields/TimeField",component:n,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},a={args:{label:"Time"}},u={render:()=>g(O),parameters:{controls:{disable:!0},docs:{source:{code:j}}}},d={render:()=>g(H),parameters:{controls:{disable:!0},docs:{source:{code:J}}}},Fr=["Default","Variations","Rules"];var c,f,v;a.parameters={...a.parameters,docs:{...(c=a.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    label: "Time"
  }
}`,...(v=(f=a.parameters)==null?void 0:f.docs)==null?void 0:v.source}}};var F,T,S;u.parameters={...u.parameters,docs:{...(F=u.parameters)==null?void 0:F.docs,source:{originalSource:`{
  render: () => h(TimeFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TimeFieldVariationsSource } } }
}`,...(S=(T=u.parameters)==null?void 0:T.docs)==null?void 0:S.source}}};var b,R,V;d.parameters={...d.parameters,docs:{...(b=d.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: () => h(TimeFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: TimeFieldRulesSource } } }
}`,...(V=(R=d.parameters)==null?void 0:R.docs)==null?void 0:V.source}}};export{a as Default,d as Rules,u as Variations,Fr as __namedExportsOrder,vr as default};
