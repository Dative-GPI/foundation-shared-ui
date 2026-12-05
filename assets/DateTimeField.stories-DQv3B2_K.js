import{aa as V,a6 as y,r as l,af as C,am as q,ag as g,ai as t,b as o,an as B,ao as U,A}from"./iframe-DRYd8-rE.js";import a from"./FSDateTimeField-enWekeQR.js";import{C as h}from"./useColors-DLwV41R9.js";import{_ as u}from"./FSButton-DI7BRigq.js";import{F as k}from"./FSCol-DyMOPWAa.js";import{_ as s}from"./FSDivider-Dru8lwOF.js";import{_ as w}from"./FSRow-C30c82we.js";import{D as j}from"./rules-CZCtsIPE.js";import{_ as G}from"./FSForm-D8xZ9aHv.js";import{_ as K}from"./FSText-2XczAiWf.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-MEi41mfd.js";import"./FSCard-schC8JFg.js";import"./FSRouterLink-uYsjdOmH.js";import"./css-DLqjJy08.js";import"./useBreakpoints-BMjyCyED.js";import"./VProgressCircular-CzDIcpQs.js";import"./color-CwN6KGm-.js";import"./intersectionObserver-tlzbhX34.js";import"./size-CUGKKYUk.js";import"./VDialog-VtSNGK8W.js";import"./VOverlay-BO--9FM4.js";import"./easing-DY7PVvcf.js";import"./anchor-DcLjiaPz.js";import"./lazy-KHo24J4Z.js";import"./router-B2aUiXPD.js";import"./scopeId-DCjQ1-6a.js";import"./transition-BDc_bc7I.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C8yDg7OQ.js";import"./VDefaultsProvider-DcXUL0P7.js";import"./FSTextField-X-ox9_qP.js";import"./FSBaseField-4PjvRxbN.js";import"./FSSpan-Dih4vwh9.js";import"./useSlots-C-JOfHb7.js";import"./useRules-DrjSgQ7q.js";import"./attrs-MHE5gvkP.js";import"./VTextField-CgLU4UZq.js";import"./VField-BP07NVnM.js";import"./index-ClOxyLka.js";import"./VLabel-DHBCZRLN.js";import"./VInput-BfctrBtS.js";import"./VIcon-FY4CLpxi.js";import"./density--IXOrkWl.js";import"./loader-cFGsCbZ9.js";import"./VProgressLinear-BGK88qyr.js";import"./rounded-D4gONot-.js";import"./index-DVw7Hg4U.js";import"./FSIcon-CKa2dZht.js";import"./FSCalendar-BqJcVZUl.js";import"./FSSelectField-Bt95Gh1P.js";import"./FSSlideGroup-B-HH0sn2.js";import"./FSButtonNextIcon-BPi617PT.js";import"./VSlideGroup-udGy0Er5.js";import"./group-ChuQJhr4.js";import"./VSlideGroupItem-B8YlDCtU.js";import"./FSToggleSet-DjAGuuxY.js";import"./FSWrapGroup-BlfIOkTh.js";import"./FSCheckbox-6VPDEYJ1.js";import"./VCheckboxBtn-C7jA5Svl.js";import"./VSelectionControl-BcwJhtUB.js";import"./index-DqUDtr7i.js";import"./FSFadeOut-BZKVEkd3.js";import"./FSLoader-X4jPupJm.js";import"./elevation-qSDz8bRc.js";import"./FSRadio-CF0W97tV.js";import"./VSelect-Qf_gdd1z.js";import"./VList-3jtpHTpd.js";import"./border-C3aagDxB.js";import"./variant-ytOc7xQC.js";import"./VImg-CEcwWO9q.js";import"./VMenu-DX0_TvOK.js";import"./useDateFormat-UgmVtRyB.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-BBXGU-ZG.js";import"./VBtn-DTJXET0X.js";import"./position-Dzay84tJ.js";import"./FSWindow-GKOv7G3b.js";import"./VWindowItem-B2B4SqhT.js";import"./FSClock-DB5d0dKL.js";import"./FSSlider-C8aeGOk-.js";import"./VSlider-CG_B2C6J.js";import"./VSliderTrack-DqnEqxlZ.js";import"./FSMenu-D-7Awe-l.js";import"./time-BEtQLySx.js";import"./times-CqUFey1a.js";const P=V({name:"DateTimeFieldVariations",setup(){const e=y().setAppTimeZone,r=l(null),n=l(1701234e6),m=l(1701234e6);return{ColorEnum:h,setTimeZone:e,value1:r,value2:n,value3:m}}});function x(e,r,n,m,Z,E){return q(),g(k,null,{default:t(()=>[o(w,null,{default:t(()=>[o(u,{label:e.$tr("ui.examples.africa-abidjan","Africa/Abidjan"),onClick:r[0]||(r[0]=i=>e.setTimeZone("Africa/Abidjan"))},null,8,["label"]),o(u,{label:e.$tr("ui.examples.europe-paris","Europe/Paris"),onClick:r[1]||(r[1]=i=>e.setTimeZone("Europe/Paris"))},null,8,["label"]),o(u,{label:e.$tr("ui.examples.america-guatemala","America/Guatemala"),onClick:r[2]||(r[2]=i=>e.setTimeZone("America/Guatemala"))},null,8,["label"]),o(u,{label:e.$tr("ui.examples.asia-kamchatka","Asia/Kamchatka"),onClick:r[3]||(r[3]=i=>e.setTimeZone("Asia/Kamchatka"))},null,8,["label"])]),_:1}),o(a,{label:e.$tr("ui.examples.date-time-primary-color","Date & time, primary color"),modelValue:e.value1,"onUpdate:modelValue":r[4]||(r[4]=i=>e.value1=i)},null,8,["label","modelValue"]),o(s),o(a,{label:e.$tr("ui.examples.required-date-time-warning-color-with","Required date & time, warning color, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),color:e.ColorEnum.Warning,required:!0,modelValue:e.value2,"onUpdate:modelValue":r[5]||(r[5]=i=>e.value2=i)},null,8,["label","description","color","modelValue"]),o(s),o(a,{label:e.$tr("ui.examples.disabled-date-time-error-color-with","Disabled date & time, error color, with description"),description:e.$tr("ui.examples.disabled-description","Disabled description"),color:e.ColorEnum.Error,disabled:!0,modelValue:e.value3,"onUpdate:modelValue":r[6]||(r[6]=i=>e.value3=i)},null,8,["label","description","color","modelValue"])]),_:1})}const N=C(P,[["render",x]]),W=`<template>
  <FSCol>
    <FSRow>
      <FSButton
        :label="$tr('ui.examples.africa-abidjan', 'Africa/Abidjan')"
        @click="setTimeZone('Africa/Abidjan')"
      />
      <FSButton
        :label="$tr('ui.examples.europe-paris', 'Europe/Paris')"
        @click="setTimeZone('Europe/Paris')"
      />
      <FSButton
        :label="$tr('ui.examples.america-guatemala', 'America/Guatemala')"
        @click="setTimeZone('America/Guatemala')"
      />
      <FSButton
        :label="$tr('ui.examples.asia-kamchatka', 'Asia/Kamchatka')"
        @click="setTimeZone('Asia/Kamchatka')"
      />
    </FSRow>
    <FSDateTimeField
      :label="$tr('ui.examples.date-time-primary-color', 'Date & time, primary color')"
      v-model="value1"
    />
    <FSDivider />
    <FSDateTimeField
      :label="$tr('ui.examples.required-date-time-warning-color-with', 'Required date & time, warning color, with description')"
      :description="$tr('ui.examples.description-for-this-field', 'Description for this field')"
      :color="ColorEnum.Warning"
      :required="true"
      v-model="value2"
    />
    <FSDivider />
    <FSDateTimeField
      :label="$tr('ui.examples.disabled-date-time-error-color-with', 'Disabled date & time, error color, with description')"
      :description="$tr('ui.examples.disabled-description', 'Disabled description')"
      :color="ColorEnum.Error"
      :disabled="true"
      v-model="value3"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";
import { useAppTimeZone } from "@dative-gpi/foundation-shared-services/composables";

export default defineComponent({
  name: "DateTimeFieldVariations",
  setup() {
    const setTimeZone = useAppTimeZone().setAppTimeZone;
    const value1 = ref<number | null>(null);
    const value2 = ref(1701234000000);
    const value3 = ref(1701234000000);

    return {
      ColorEnum,
      setTimeZone,
      value1,
      value2,
      value3
    };
  }
});
<\/script>
`,I=V({name:"DateTimeFieldRules",setup(){const e=l(!1),r=l(null),n=l(null),m=l(null);return{DateRules:j,valid:e,value1:r,value2:n,value3:m}}});function O(e,r,n,m,Z,E){return q(),g(G,{modelValue:e.valid,"onUpdate:modelValue":r[3]||(r[3]=i=>e.valid=i)},{default:t(()=>[o(k,null,{default:t(()=>[o(w,null,{default:t(()=>[o(K,null,{default:t(()=>[B(" Form validity: "+U(e.valid??"false"),1)]),_:1})]),_:1}),o(s),o(a,{label:e.$tr("ui.examples.rules-required","Rules: required"),rules:[e.DateRules.required()],required:!0,modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=i=>e.value1=i)},null,8,["label","rules","modelValue"]),o(s),o(a,{label:e.$tr("ui.examples.rules-before-2024-01-31-00","Rules: before 2024-01-31 00:00"),rules:[e.DateRules.max(17067384e5)],required:!0,modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=i=>e.value2=i)},null,8,["label","rules","modelValue"]),o(s),o(a,{label:e.$tr("ui.examples.rules-required-before-2024-01-31","Rules: required & before 2024-01-31 00:00 & after 2024-01-02 00:00"),rules:[e.DateRules.required(),e.DateRules.max(17067384e5),e.DateRules.min(17041464e5)],required:!0,modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=i=>e.value3=i)},null,8,["label","rules","modelValue"])]),_:1})]),_:1},8,["modelValue"])}const z=C(I,[["render",O]]),H=`<template>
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
      <FSDateTimeField
        :label="$tr('ui.examples.rules-required', 'Rules: required')"
        :rules="[DateRules.required()]"
        :required="true"
        v-model="value1"
      />
      <FSDivider />
      <FSDateTimeField
        :label="$tr('ui.examples.rules-before-2024-01-31-00', 'Rules: before 2024-01-31 00:00')"
        :rules="[DateRules.max(1706738400000)]"
        :required="true"
        v-model="value2"
      />
      <FSDivider />
      <FSDateTimeField
        :label="$tr('ui.examples.rules-required-before-2024-01-31', 'Rules: required & before 2024-01-31 00:00 & after 2024-01-02 00:00')"
        :rules="[DateRules.required(), DateRules.max(1706738400000), DateRules.min(1704146400000)]"
        :required="true"
        v-model="value3"
      />
    </FSCol>
  </FSForm>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { DateRules } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "DateTimeFieldRules",
  setup() {
    const valid = ref(false);
    const value1 = ref<number | null>(null);
    const value2 = ref<number | null>(null);
    const value3 = ref<number | null>(null);

    return {
      DateRules,
      valid,
      value1,
      value2,
      value3
    };
  }
});
<\/script>
`,Ar={title:"Shared/Components/Input fields/DateTimeField",component:a,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},p={args:{label:"Date & time"}},d={render:()=>A(N),parameters:{controls:{disable:!0},docs:{source:{code:W}}}},c={render:()=>A(z),parameters:{controls:{disable:!0},docs:{source:{code:H}}}},kr=["Default","Variations","Rules"];var f,v,b;p.parameters={...p.parameters,docs:{...(f=p.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    label: "Date & time"
  }
}`,...(b=(v=p.parameters)==null?void 0:v.docs)==null?void 0:b.source}}};var F,D,S;d.parameters={...d.parameters,docs:{...(F=d.parameters)==null?void 0:F.docs,source:{originalSource:`{
  render: () => h(DateTimeFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: DateTimeFieldVariationsSource } } }
}`,...(S=(D=d.parameters)==null?void 0:D.docs)==null?void 0:S.source}}};var T,$,R;c.parameters={...c.parameters,docs:{...(T=c.parameters)==null?void 0:T.docs,source:{originalSource:`{
  render: () => h(DateTimeFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: DateTimeFieldRulesSource } } }
}`,...(R=($=c.parameters)==null?void 0:$.docs)==null?void 0:R.source}}};export{p as Default,c as Rules,d as Variations,kr as __namedExportsOrder,Ar as default};
