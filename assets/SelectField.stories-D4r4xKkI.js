import{ai as w,r,an as y,au as h,ao as D,aq as p,b as i,av as k,aw as A,B as C}from"./iframe-BNPwdpDM.js";import{F as n}from"./FSSelectField-C18bD9hR.js";import{F as U}from"./FSCol-XFdQJ_Q2.js";import{_ as s}from"./FSDivider-pf6DmaZj.js";import{S as O}from"./rules-fMR5rpGC.js";import{_ as x}from"./FSForm-EuUPriD1.js";import{_ as T}from"./FSRow-C7DTK866.js";import{_ as B}from"./FSText-DeWK1YgR.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-DcGaty50.js";import"./FSCard-DPHiPHiA.js";import"./FSRouterLink-CAS2BZex.js";import"./useColors-E_Q6oA-h.js";import"./css-Cp3D1Kes.js";import"./useBreakpoints-eb6EQl02.js";import"./VProgressCircular-I90Uds2h.js";import"./color-B_cOBvLL.js";import"./intersectionObserver-DbuePb3W.js";import"./size-CCpC8Yt6.js";import"./VDialog-BVI8km_B.js";import"./VOverlay-CoPB58nf.js";import"./easing-DY7PVvcf.js";import"./anchor-BBlCQvvs.js";import"./lazy-VRuvpWwm.js";import"./router-CT941tmh.js";import"./scopeId-C6Tcm7w0.js";import"./transition-cS2hT4Jz.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C04SYrL5.js";import"./VDefaultsProvider-BqwWm-1I.js";import"./FSSlideGroup-BjmCFoRA.js";import"./FSButtonNextIcon-DvxUUNiT.js";import"./FSButton-If7Tyrs8.js";import"./FSSpan-BkweY3rZ.js";import"./useSlots-CDldhK88.js";import"./useTextFonts-DqeYydHx.js";import"./FSIcon-jVq2Stqv.js";import"./VIcon-0fn6ndsg.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-Bx_-m0Uy.js";import"./index-u4cVXQkS.js";import"./group-BzeQckm9.js";import"./VSlideGroupItem-Bv3I-MVg.js";import"./FSToggleSet-BAB2wY5H.js";import"./FSWrapGroup-DFAJC66A.js";import"./VInput-VadDcZ20.js";import"./density-DodmD8N_.js";import"./FSBaseField-CB9ixHq7.js";import"./useRules-BaEZxeq_.js";import"./FSTextField-DppCt1gR.js";import"./VTextField-DuYO7Ppd.js";import"./VField-DHfBhLTe.js";import"./VLabel-BN-VgCSR.js";import"./loader-B8cja14h.js";import"./VProgressLinear-uamv-jB8.js";import"./location-DlS8qjy2.js";import"./rounded-BrsMGifT.js";import"./index-Bj9wjnnV.js";import"./FSCheckbox-CnCGcvLm.js";import"./VCheckboxBtn-DxDKkZ8f.js";import"./VSelectionControl-Cc43_J2B.js";import"./index-CW-9kUM4.js";import"./FSFadeOut-h6KMK7YX.js";import"./FSLoader-96bOnEed.js";import"./elevation-BRAlpqDz.js";import"./FSRadio-X065Rjnu.js";import"./VSelect-BMSGdLzZ.js";import"./VList-1h42_UGl.js";import"./border-DXv5noI3.js";import"./variant-C0YOlNu4.js";import"./VImg-Bfop3LBs.js";import"./VMenu-DE7lflCJ.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-VLX0bg-c.js";import"./times-CqUFey1a.js";import"./useDateFormat-BXyvkYEW.js";import"./startOfDay-C4pDH4rb.js";const H=w({name:"SelectFieldVariations",setup(){const e=Array.from(Array(5).keys()).map(t=>({id:t.toString(),label:`Option ${t+1}`})),l=r(null),a=r(null),m=r(["0","1","2"]),u=r("2"),o=r("2");return{items:e,value1:l,value2:a,value3:m,value4:u,value5:o}}});function M(e,l,a,m,u,o){return h(),D(U,null,{default:p(()=>[i(n,{label:e.$tr("ui.examples.select","Select"),items:e.items,modelValue:e.value1,"onUpdate:modelValue":l[0]||(l[0]=t=>e.value1=t)},null,8,["label","items","modelValue"]),i(n,{label:e.$tr("ui.examples.select-with-suffix","Select with suffix"),suffix:e.$tr("ui.examples.hello-there","Hello there"),items:e.items,modelValue:e.value2,"onUpdate:modelValue":l[1]||(l[1]=t=>e.value2=t)},null,8,["label","suffix","items","modelValue"]),i(s),i(n,{label:e.$tr("ui.examples.multiple-select","Multiple select"),items:e.items,multiple:!0,maxWidth:200,modelValue:e.value3,"onUpdate:modelValue":l[2]||(l[2]=t=>e.value3=t)},null,8,["label","items","modelValue"]),i(s),i(n,{label:e.$tr("ui.examples.required-select-with-description","Required select, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,items:e.items,modelValue:e.value4,"onUpdate:modelValue":l[3]||(l[3]=t=>e.value4=t)},null,8,["label","description","items","modelValue"]),i(s),i(n,{label:e.$tr("ui.examples.disabled-select-with-description","Disabled select, with description"),description:e.$tr("ui.examples.description","description"),disabled:!0,items:e.items,modelValue:e.value5,"onUpdate:modelValue":l[4]||(l[4]=t=>e.value5=t)},null,8,["label","description","items","modelValue"])]),_:1})}const N=y(H,[["render",M]]),W=`<template>
  <FSCol>
    <FSSelectField
      :label="$tr('ui.examples.select', 'Select')"
      :items="items"
      v-model="value1"
    />
    <FSSelectField
      :label="$tr('ui.examples.select-with-suffix', 'Select with suffix')"
      :suffix="$tr('ui.examples.hello-there', 'Hello there')"
      :items="items"
      v-model="value2"
    />
    <FSDivider />
    <FSSelectField
      :label="$tr('ui.examples.multiple-select', 'Multiple select')"
      :items="items"
      :multiple="true"
      :maxWidth="200"
      v-model="value3"
    />
    <FSDivider />
    <FSSelectField
      :label="$tr('ui.examples.required-select-with-description', 'Required select, with description')"
      :description="$tr('ui.examples.description-for-this-field', 'Description for this field')"
      :required="true"
      :items="items"
      v-model="value4"
    />
    <FSDivider />
    <FSSelectField
      :label="$tr('ui.examples.disabled-select-with-description', 'Disabled select, with description')"
      :description="$tr('ui.examples.description', 'description')"
      :disabled="true"
      :items="items"
      v-model="value5"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "SelectFieldVariations",
  setup() {
    const items = Array.from(Array(5).keys()).map(i => ({
      id: i.toString(),
      label: \`Option \${i + 1}\`
    }));
    const value1 = ref<string | null>(null);
    const value2 = ref<string | null>(null);
    const value3 = ref(["0", "1", "2"]);
    const value4 = ref("2");
    const value5 = ref("2");

    return {
      items,
      value1,
      value2,
      value3,
      value4,
      value5
    };
  }
});
<\/script>
`,E=w({name:"SelectFieldRules",setup(){const e=r(!1),l=Array.from(Array(5).keys()).map(o=>({id:o.toString(),label:`Option ${o+1}`})),a=r(null),m=r([]),u=r([]);return{SelectRules:O,items:l,valid:e,value1:a,value2:m,value3:u}}});function I(e,l,a,m,u,o){return h(),D(x,{modelValue:e.valid,"onUpdate:modelValue":l[3]||(l[3]=t=>e.valid=t),variant:"standard"},{default:p(()=>[i(U,null,{default:p(()=>[i(T,null,{default:p(()=>[i(B,null,{default:p(()=>[k(" Form validity: "+A(e.valid??"false"),1)]),_:1})]),_:1}),i(s),i(n,{label:e.$tr("ui.examples.rules-required","Rules: required"),rules:[e.SelectRules.required()],items:e.items,required:!0,modelValue:e.value1,"onUpdate:modelValue":l[0]||(l[0]=t=>e.value1=t)},null,8,["label","rules","items","modelValue"]),i(s),i(n,{label:e.$tr("ui.examples.rules-min-2-options","Rules: min 2 options"),rules:[e.SelectRules.min(2)],items:e.items,multiple:!0,required:!0,modelValue:e.value2,"onUpdate:modelValue":l[1]||(l[1]=t=>e.value2=t)},null,8,["label","rules","items","modelValue"]),i(s),i(n,{label:e.$tr("ui.examples.rules-required-min-2-options-max","Rules: required & min 2 options & max 3 options"),rules:[e.SelectRules.required(),e.SelectRules.min(2),e.SelectRules.max(3)],items:e.items,multiple:!0,required:!0,modelValue:e.value3,"onUpdate:modelValue":l[2]||(l[2]=t=>e.value3=t)},null,8,["label","rules","items","modelValue"])]),_:1})]),_:1},8,["modelValue"])}const j=y(E,[["render",I]]),z=`<template>
  <FSForm
    v-model="valid"
    variant="standard"
  >
    <FSCol>
      <FSRow>
        <FSText>
          Form validity: {{ valid ?? "false" }}
        </FSText>
      </FSRow>
      <FSDivider />
      <FSSelectField
        :label="$tr('ui.examples.rules-required', 'Rules: required')"
        :rules="[SelectRules.required()]"
        :items="items"
        :required="true"
        v-model="value1"
      />
      <FSDivider />
      <FSSelectField
        :label="$tr('ui.examples.rules-min-2-options', 'Rules: min 2 options')"
        :rules="[SelectRules.min(2)]"
        :items="items"
        :multiple="true"
        :required="true"
        v-model="value2"
      />
      <FSDivider />
      <FSSelectField
        :label="$tr('ui.examples.rules-required-min-2-options-max', 'Rules: required & min 2 options & max 3 options')"
        :rules="[SelectRules.required(), SelectRules.min(2), SelectRules.max(3)]"
        :items="items"
        :multiple="true"
        :required="true"
        v-model="value3"
      />
    </FSCol>
  </FSForm>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { SelectRules } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "SelectFieldRules",
  setup() {
    const valid = ref(false);
    const items = Array.from(Array(5).keys()).map(i => ({
      id: i.toString(),
      label: \`Option \${i + 1}\`
    }));
    const value1 = ref<string | null>(null);
    const value2 = ref<string[]>([]);
    const value3 = ref<string[]>([]);

    return {
      SelectRules,
      items,
      valid,
      value1,
      value2,
      value3
    };
  }
});
<\/script>
`,Sl={title:"Shared/Components/Input fields/SelectField",component:n,args:{items:[{id:"1",label:"Option 1"},{id:"2",label:"Option 2"},{id:"3",label:"Option 3"}]},tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},d={args:{label:"Select"}},c={render:()=>C(N),parameters:{controls:{disable:!0},docs:{source:{code:W}}}},S={render:()=>C(j),parameters:{controls:{disable:!0},docs:{source:{code:z}}}},vl=["Default","Variations","Rules"];var v,f,F;d.parameters={...d.parameters,docs:{...(v=d.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    label: "Select"
  }
}`,...(F=(f=d.parameters)==null?void 0:f.docs)==null?void 0:F.source}}};var b,V,$;c.parameters={...c.parameters,docs:{...(b=c.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: () => h(SelectFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: SelectFieldVariationsSource } } }
}`,...($=(V=c.parameters)==null?void 0:V.docs)==null?void 0:$.source}}};var R,q,g;S.parameters={...S.parameters,docs:{...(R=S.parameters)==null?void 0:R.docs,source:{originalSource:`{
  render: () => h(SelectFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: SelectFieldRulesSource } } }
}`,...(g=(q=S.parameters)==null?void 0:q.docs)==null?void 0:g.source}}};export{d as Default,S as Rules,c as Variations,vl as __namedExportsOrder,Sl as default};
