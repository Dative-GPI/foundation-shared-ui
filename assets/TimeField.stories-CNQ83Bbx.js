import{ac as $,r as l,ah as q,ao as C,ai as D,ak as t,b as i,ap as x,aq as E,A as g}from"./iframe-BWkz3moe.js";import n from"./FSTimeField-DaCBDZrV.js";import{C as y}from"./useColors-BZLP6eyM.js";import{F as w}from"./FSCol-DNgwMTem.js";import{_ as s}from"./FSDivider-zmN1rgDI.js";import{_ as h}from"./FSText-C8cGhKZA.js";import{b as A}from"./rules-ChfIfp38.js";import{_ as B}from"./FSForm-CDdtGDyN.js";import{_ as N}from"./FSRow-BVT90Aq6.js";import"./preload-helper-Dp1pzeXC.js";import"./FSNumberField-CURWtZJL.js";import"./FSTextField-Bu7t3PY8.js";import"./FSBaseField-N7mV4Iut.js";import"./FSSpan-DNuaPEmR.js";import"./useBreakpoints-B_E0ZNeP.js";import"./useSlots-fY0k5LI2.js";import"./FSButton-BWu-75nM.js";import"./FSRouterLink-BKlGeId2.js";import"./FSIcon-DylxsUMw.js";import"./css-DthV2IIm.js";import"./VIcon-ni9uYMG4.js";import"./color-DNw7zZea.js";import"./size-MudPYcKk.js";import"./FSCard-x9TF_mlB.js";import"./VProgressCircular-7Xm89zxN.js";import"./intersectionObserver-C_gYZRgl.js";import"./attrs-MHE5gvkP.js";import"./useRules-CQH34zgf.js";import"./VTextField-DuQim-hk.js";import"./VField-QqBXE1kS.js";import"./index-CxnwP1z-.js";import"./transition-Du38m7OC.js";import"./VLabel-DM1p1dGO.js";import"./VInput-CQOh_CcD.js";import"./density-D00MT1Gd.js";import"./loader-9F1vTXhP.js";import"./VProgressLinear-D9aOv36K.js";import"./anchor-BGOO4Sn4.js";import"./rounded-E0l9Ck73.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DQoZsRbw.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Bd-Te2RF.js";import"./FSSelectField-CE2XjqVU.js";import"./FSDialogMenu-CzsSacQ0.js";import"./VDialog-CMLC_GJ_.js";import"./VOverlay-DBawod3d.js";import"./lazy-CqqP5H-f.js";import"./router-0W64Gj1q.js";import"./scopeId-CJKzNKrK.js";import"./dialog-transition-S0c_ghjs.js";import"./FSSlideGroup-CYmEhgtF.js";import"./FSButtonNextIcon-BkGGa_q5.js";import"./VSlideGroup-CdRwRqKp.js";import"./group-D8bX04xK.js";import"./VSlideGroupItem-jxIzabHs.js";import"./FSToggleSet-CdJ2fcpd.js";import"./FSWrapGroup-CY9gkC0Z.js";import"./FSCheckbox-K534x01d.js";import"./VCheckboxBtn-CKT2KWPV.js";import"./VSelectionControl-DqnJhW3A.js";import"./index-ChQ5F09q.js";import"./FSFadeOut-wvefsOxF.js";import"./FSLoader-Cj_cPNHi.js";import"./elevation-BXbr4dMt.js";import"./FSRadio-Bd9gLhbM.js";import"./VSelect-DBurz_rO.js";import"./VList-Bqf-FEKk.js";import"./border-5am16LL9.js";import"./variant-_rBHkymP.js";import"./VImg-l5EkgzGt.js";import"./VMenu-BrOJIzrE.js";import"./time-CJGUn6gZ.js";import"./times-CqUFey1a.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./useDateFormat-8_gO0fd2.js";import"./startOfDay-C4pDH4rb.js";const P=$({name:"TimeFieldVariations",setup(){const e=l(null),r=l(3600),m=l(691200);return{ColorEnum:y,value1:e,value2:r,value3:m}}});function I(e,r,m,p,U,k){return C(),D(w,null,{default:t(()=>[i(h,{font:"text-h2",color:e.ColorEnum.Error},{default:t(()=>[x(E(e.$tr("ui.examples.deprecated-use-fstimestepfield-instead","DEPRECATED : use FSTimeStepField instead")),1)]),_:1},8,["color"]),i(n,{label:e.$tr("ui.examples.time","Time"),modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=o=>e.value1=o)},null,8,["label","modelValue"]),i(s),i(n,{label:e.$tr("ui.examples.required-time-with-description","Required time, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=o=>e.value2=o)},null,8,["label","description","modelValue"]),i(s),i(n,{label:e.$tr("ui.examples.disabled-time-with-description","Disabled time, with description"),description:e.$tr("ui.examples.description","description"),disabled:!0,modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=o=>e.value3=o)},null,8,["label","description","modelValue"])]),_:1})}const O=q(P,[["render",I]]),j=`<template>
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
