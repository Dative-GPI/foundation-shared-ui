import{aa as $,r as l,ag as q,an as C,ah as D,aj as t,b as i,ao as x,ap as E,A as g}from"./iframe-Cj2ttLEu.js";import n from"./FSTimeField-DzcsOMBB.js";import{C as y}from"./useColors-nOdo2XZ2.js";import{F as w}from"./FSCol-DHHZv121.js";import{_ as s}from"./FSDivider-DWAN6bqU.js";import{F as h}from"./FSText-CsyEJBoc.js";import{a as A}from"./rules-Cdk9DLJR.js";import{_ as B}from"./FSForm-BG7dAxZI.js";import{F as N}from"./FSRow-BSlmTsCq.js";import"./preload-helper-Dp1pzeXC.js";import"./FSNumberField-4abkYlNP.js";import"./FSTextField-Dg_5M2MH.js";import"./FSBaseField-Dr0Q4XzG.js";import"./FSSpan-DOE4Ga_2.js";import"./useBreakpoints-AKP3XcxB.js";import"./useSlots-BCLRn2H4.js";import"./FSButton-rojmkbRL.js";import"./FSRouterLink-BFYwQFcw.js";import"./FSIcon-BBsQHmYN.js";import"./css-DsfpuPmX.js";import"./VIcon-CWaX5SSm.js";import"./color-Bv9JFTUI.js";import"./size-Bbp2depq.js";import"./FSCard-CxEDYwGB.js";import"./VProgressCircular-Dhcfg2kl.js";import"./intersectionObserver-Dj6ccKpx.js";import"./attrs-MHE5gvkP.js";import"./useRules-BLoUbczm.js";import"./VTextField-1tIGNa-i.js";import"./VField-CsCQsDzP.js";import"./index-CrqLqI5l.js";import"./transition-CN7hegjx.js";import"./VLabel-Cf7YjJ7N.js";import"./VInput-BkF0QTdO.js";import"./density-Dm6Mlz-a.js";import"./loader-Cbg3Y0Vf.js";import"./VProgressLinear-RvPbLduh.js";import"./anchor-CQvTtae8.js";import"./rounded-v9l-in7i.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-tu-Vxr-2.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BbGajGbl.js";import"./FSSelectField-QJuFjnOF.js";import"./FSDialogMenu-BDoQNSQE.js";import"./VDialog-CqBMPX7-.js";import"./VOverlay-z2HSrnNE.js";import"./lazy-CGIAKWhl.js";import"./router-BZm7qkai.js";import"./scopeId-CG86n1Mt.js";import"./dialog-transition-dTKbjZ-1.js";import"./FSSlideGroup-D5elD6ZD.js";import"./FSButtonNextIcon-DHVwtzjq.js";import"./VSlideGroup-DJN6PIG2.js";import"./group-BBzqqZdw.js";import"./VSlideGroupItem-CAnppEGw.js";import"./FSToggleSet-BTK0xCRg.js";import"./FSWrapGroup-B6uuRrjx.js";import"./FSCheckbox-k4OsyMXy.js";import"./VCheckboxBtn-DdyRYrFv.js";import"./VSelectionControl-ZxFsSXB6.js";import"./index-BUVokY3D.js";import"./FSFadeOut-A_NF1uyt.js";import"./FSLoader-B_kONFug.js";import"./elevation-DFd_OhsK.js";import"./FSRadio-BUPEtPTQ.js";import"./VSelect-BkwuCpOB.js";import"./VList-anxP2ZfH.js";import"./border-Bc8JJ6yi.js";import"./variant-CycCFDKT.js";import"./VImg-CY5Q6A1W.js";import"./VDivider-dVqls8K9.js";import"./VMenu-CVjtczrw.js";import"./time-CvkhM9MF.js";import"./times-CqUFey1a.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./useDateFormat-DM8lWumx.js";import"./startOfDay-C4pDH4rb.js";const P=$({name:"TimeFieldVariations",setup(){const e=l(null),r=l(3600),m=l(691200);return{ColorEnum:y,value1:e,value2:r,value3:m}}});function j(e,r,m,p,U,k){return C(),D(w,null,{default:t(()=>[i(h,{font:"text-h2",color:e.ColorEnum.Error},{default:t(()=>[x(E(e.$tr("ui.examples.deprecated-use-fstimestepfield-instead","DEPRECATED : use FSTimeStepField instead")),1)]),_:1},8,["color"]),i(n,{label:e.$tr("ui.examples.time","Time"),modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=o=>e.value1=o)},null,8,["label","modelValue"]),i(s),i(n,{label:e.$tr("ui.examples.required-time-with-description","Required time, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=o=>e.value2=o)},null,8,["label","description","modelValue"]),i(s),i(n,{label:e.$tr("ui.examples.disabled-time-with-description","Disabled time, with description"),description:e.$tr("ui.examples.description","description"),disabled:!0,modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=o=>e.value3=o)},null,8,["label","description","modelValue"])]),_:1})}const I=q(P,[["render",j]]),O=`<template>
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
`,Fr={title:"Shared/Components/Input fields/TimeField",component:n,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},a={args:{label:"Time"}},u={render:()=>g(I),parameters:{controls:{disable:!0},docs:{source:{code:O}}}},d={render:()=>g(H),parameters:{controls:{disable:!0},docs:{source:{code:J}}}},Tr=["Default","Variations","Rules"];var c,f,v;a.parameters={...a.parameters,docs:{...(c=a.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    label: "Time"
  }
}`,...(v=(f=a.parameters)==null?void 0:f.docs)==null?void 0:v.source}}};var F,T,S;u.parameters={...u.parameters,docs:{...(F=u.parameters)==null?void 0:F.docs,source:{originalSource:`{
  render: () => h(TimeFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TimeFieldVariationsSource } } }
}`,...(S=(T=u.parameters)==null?void 0:T.docs)==null?void 0:S.source}}};var b,R,V;d.parameters={...d.parameters,docs:{...(b=d.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: () => h(TimeFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: TimeFieldRulesSource } } }
}`,...(V=(R=d.parameters)==null?void 0:R.docs)==null?void 0:V.source}}};export{a as Default,d as Rules,u as Variations,Tr as __namedExportsOrder,Fr as default};
