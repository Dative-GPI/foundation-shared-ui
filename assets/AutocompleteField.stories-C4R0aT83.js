import{ai as q,r,an as y,au as h,ao as D,aq as p,b as o,av as k,aw as U,B as w}from"./iframe-BNPwdpDM.js";import{_ as i}from"./FSAutocompleteField-Dcrd2M7g.js";import{F as C}from"./FSCol-XFdQJ_Q2.js";import{_ as n}from"./FSDivider-pf6DmaZj.js";import{A as O}from"./rules-fMR5rpGC.js";import{_ as T}from"./FSForm-EuUPriD1.js";import{_ as x}from"./FSRow-C7DTK866.js";import{_ as W}from"./FSText-DeWK1YgR.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSearchField-BnPGKEgP.js";import"./FSTextField-DppCt1gR.js";import"./FSBaseField-CB9ixHq7.js";import"./FSSpan-BkweY3rZ.js";import"./useSlots-CDldhK88.js";import"./useTextFonts-DqeYydHx.js";import"./useBreakpoints-eb6EQl02.js";import"./useRules-BaEZxeq_.js";import"./useColors-E_Q6oA-h.js";import"./VInput-VadDcZ20.js";import"./VIcon-0fn6ndsg.js";import"./color-B_cOBvLL.js";import"./size-CCpC8Yt6.js";import"./index-u4cVXQkS.js";import"./transition-cS2hT4Jz.js";import"./density-DodmD8N_.js";import"./FSButton-If7Tyrs8.js";import"./FSRouterLink-CAS2BZex.js";import"./FSIcon-jVq2Stqv.js";import"./css-Cp3D1Kes.js";import"./FSCard-DPHiPHiA.js";import"./VProgressCircular-I90Uds2h.js";import"./intersectionObserver-DbuePb3W.js";import"./attrs-MHE5gvkP.js";import"./VTextField-DuYO7Ppd.js";import"./VField-DHfBhLTe.js";import"./VLabel-BN-VgCSR.js";import"./loader-B8cja14h.js";import"./VProgressLinear-uamv-jB8.js";import"./location-DlS8qjy2.js";import"./anchor-BBlCQvvs.js";import"./rounded-BrsMGifT.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-BqwWm-1I.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Bj9wjnnV.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-DcGaty50.js";import"./VDialog-BVI8km_B.js";import"./VOverlay-CoPB58nf.js";import"./lazy-VRuvpWwm.js";import"./router-CT941tmh.js";import"./scopeId-C6Tcm7w0.js";import"./dialog-transition-C04SYrL5.js";import"./FSSlideGroup-BjmCFoRA.js";import"./FSButtonNextIcon-DvxUUNiT.js";import"./VSlideGroup-Bx_-m0Uy.js";import"./group-BzeQckm9.js";import"./VSlideGroupItem-Bv3I-MVg.js";import"./FSToggleSet-BAB2wY5H.js";import"./FSWrapGroup-DFAJC66A.js";import"./FSCheckbox-CnCGcvLm.js";import"./VCheckboxBtn-DxDKkZ8f.js";import"./VSelectionControl-Cc43_J2B.js";import"./index-CW-9kUM4.js";import"./FSFadeOut-h6KMK7YX.js";import"./FSLoader-96bOnEed.js";import"./elevation-BRAlpqDz.js";import"./FSRadio-X065Rjnu.js";import"./VSelect-BMSGdLzZ.js";import"./VList-1h42_UGl.js";import"./border-DXv5noI3.js";import"./variant-C0YOlNu4.js";import"./VImg-Bfop3LBs.js";import"./VMenu-DE7lflCJ.js";import"./filter-yF1x_knQ.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-VLX0bg-c.js";import"./times-CqUFey1a.js";import"./useDateFormat-BXyvkYEW.js";import"./startOfDay-C4pDH4rb.js";const B=q({name:"AutocompleteFieldVariations",setup(){const e=Array.from(Array(30).keys()).map(t=>({id:t.toString(),label:`Option ${t+1}`})),l=r(null),u=r(null),m=r(["0","1","2"]),a=r("2"),s=r(null);return{items:e,value1:l,value2:u,value3:m,value5:a,value6:s}}});function H(e,l,u,m,a,s){return h(),D(C,null,{default:p(()=>[o(i,{label:e.$tr("ui.examples.autocomplete","Autocomplete"),items:e.items,modelValue:e.value1,"onUpdate:modelValue":l[0]||(l[0]=t=>e.value1=t)},null,8,["label","items","modelValue"]),o(i,{label:e.$tr("ui.examples.autocomplete-with-suffix","Autocomplete with suffix"),suffix:e.$tr("ui.examples.hello-there","Hello there"),items:e.items,modelValue:e.value2,"onUpdate:modelValue":l[1]||(l[1]=t=>e.value2=t)},null,8,["label","suffix","items","modelValue"]),o(n),o(i,{label:e.$tr("ui.examples.multiple-select","Multiple select"),items:e.items,multiple:!0,maxWidth:null,modelValue:e.value3,"onUpdate:modelValue":l[2]||(l[2]=t=>e.value3=t)},null,8,["label","items","modelValue"]),o(n),o(i,{label:e.$tr("ui.examples.required-select-with-description","Required select, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,items:e.items,modelValue:e.value3,"onUpdate:modelValue":l[3]||(l[3]=t=>e.value3=t)},null,8,["label","description","items","modelValue"]),o(n),o(i,{label:e.$tr("ui.examples.disabled-select","Disabled select"),disabled:!0,items:e.items,modelValue:e.value5,"onUpdate:modelValue":l[4]||(l[4]=t=>e.value5=t)},null,8,["label","items","modelValue"]),o(n),o(i,{label:e.$tr("ui.examples.with-toggle-set-enabled","With toggle set enabled"),items:e.items,toggleSet:!0,modelValue:e.value6,"onUpdate:modelValue":l[5]||(l[5]=t=>e.value6=t)},null,8,["label","items","modelValue"])]),_:1})}const M=y(B,[["render",H]]),N=`<template>
  <FSCol>
    <FSAutocompleteField
      :label="$tr('ui.examples.autocomplete', 'Autocomplete')"
      :items="items"
      v-model="value1"
    />
    <FSAutocompleteField
      :label="$tr('ui.examples.autocomplete-with-suffix', 'Autocomplete with suffix')"
      :suffix="$tr('ui.examples.hello-there', 'Hello there')"
      :items="items"
      v-model="value2"
    />
    <FSDivider />
    <FSAutocompleteField
      :label="$tr('ui.examples.multiple-select', 'Multiple select')"
      :items="items"
      :multiple="true"
      :maxWidth="null"
      v-model="value3"
    />
    <FSDivider />
    <FSAutocompleteField
      :label="$tr('ui.examples.required-select-with-description', 'Required select, with description')"
      :description="$tr('ui.examples.description-for-this-field', 'Description for this field')"
      :required="true"
      :items="items"
      v-model="value3"
    />
    <FSDivider />
    <FSAutocompleteField
      :label="$tr('ui.examples.disabled-select', 'Disabled select')"
      :disabled="true"
      :items="items"
      v-model="value5"
    />
    <FSDivider />
    <FSAutocompleteField
      :label="$tr('ui.examples.with-toggle-set-enabled', 'With toggle set enabled')"
      :items="items"
      :toggleSet="true"
      v-model="value6"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "AutocompleteFieldVariations",
  setup() {
    const items = Array.from(Array(30).keys()).map(i => ({
      id: i.toString(),
      label: \`Option \${i + 1}\`
    }));
    const value1 = ref<string | null>(null);
    const value2 = ref<string | null>(null);
    const value3 = ref(["0", "1", "2"]);
    const value5 = ref("2");
    const value6 = ref<string | null>(null);

    return {
      items,
      value1,
      value2,
      value3,
      value5,
      value6
    };
  }
});
<\/script>
`,E=["Alpha","Beta","Charly","Delta","Echo","Foxtrot","Golf","Hotel","India","Juliett","Kilo","Lima","Mike","November","Oscar","Papa","Quebec","Romeo","Sierra","Tango","Uniform","Victor","Whiskey","X-ray","Yankee","Zulu"],I=q({name:"AutocompleteFieldRules",setup(){const e=r(!1),l=Array.from(Array(5).keys()).map(t=>({id:t.toString(),label:`Option ${E[t]}`})),u=r(null),m=r([]),a=r([]),s=r([]);return{AutocompleteRules:O,items:l,valid:e,value1:u,value2:m,value3:a,value4:s}}});function G(e,l,u,m,a,s){return h(),D(T,{modelValue:e.valid,"onUpdate:modelValue":l[4]||(l[4]=t=>e.valid=t),variant:"standard"},{default:p(()=>[o(C,null,{default:p(()=>[o(x,null,{default:p(()=>[o(W,null,{default:p(()=>[k(" Form validity: "+U(e.valid??"false"),1)]),_:1})]),_:1}),o(n),o(i,{label:e.$tr("ui.examples.rules-required","Rules: required"),rules:[e.AutocompleteRules.required()],items:e.items,required:!0,modelValue:e.value1,"onUpdate:modelValue":l[0]||(l[0]=t=>e.value1=t)},null,8,["label","rules","items","modelValue"]),o(n),o(i,{label:e.$tr("ui.examples.rules-min-2-options","Rules: min 2 options"),rules:[e.AutocompleteRules.min(2)],toggleSet:!0,items:e.items,multiple:!0,required:!0,modelValue:e.value2,"onUpdate:modelValue":l[1]||(l[1]=t=>e.value2=t)},null,8,["label","rules","items","modelValue"]),o(n),o(i,{label:e.$tr("ui.examples.rules-required-min-2-options-max","Rules: required & min 2 options & max 3 options"),rules:[e.AutocompleteRules.required(),e.AutocompleteRules.min(2),e.AutocompleteRules.max(3)],items:e.items,multiple:!0,required:!0,modelValue:e.value3,"onUpdate:modelValue":l[2]||(l[2]=t=>e.value3=t)},null,8,["label","rules","items","modelValue"]),o(n),o(i,{label:e.$tr("ui.examples.rules-required-min-2-options-max","Rules: required & min 2 options & max 3 options"),rules:[e.AutocompleteRules.required(),e.AutocompleteRules.min(2),e.AutocompleteRules.max(3)],items:e.items,multiple:!0,required:!0,modelValue:e.value4,"onUpdate:modelValue":l[3]||(l[3]=t=>e.value4=t)},null,8,["label","rules","items","modelValue"])]),_:1})]),_:1},8,["modelValue"])}const J=y(I,[["render",G]]),K=`<template>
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
      <FSAutocompleteField
        :label="$tr('ui.examples.rules-required', 'Rules: required')"
        :rules="[AutocompleteRules.required()]"
        :items="items"
        :required="true"
        v-model="value1"
      />
      <FSDivider />
      <FSAutocompleteField
        :label="$tr('ui.examples.rules-min-2-options', 'Rules: min 2 options')"
        :rules="[AutocompleteRules.min(2)]"
        :toggleSet="true"
        :items="items"
        :multiple="true"
        :required="true"
        v-model="value2"
      />
      <FSDivider />
      <FSAutocompleteField
        :label="$tr('ui.examples.rules-required-min-2-options-max', 'Rules: required & min 2 options & max 3 options')"
        :rules="[AutocompleteRules.required(), AutocompleteRules.min(2), AutocompleteRules.max(3)]"
        :items="items"
        :multiple="true"
        :required="true"
        v-model="value3"
      />
      <FSDivider />
      <FSAutocompleteField
        :label="$tr('ui.examples.rules-required-min-2-options-max', 'Rules: required & min 2 options & max 3 options')"
        :rules="[AutocompleteRules.required(), AutocompleteRules.min(2), AutocompleteRules.max(3)]"
        :items="items"
        :multiple="true"
        :required="true"
        v-model="value4"
      />
    </FSCol>
  </FSForm>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { AutocompleteRules } from "@dative-gpi/foundation-shared-components/models";

const international = ["Alpha", "Beta", "Charly", "Delta", "Echo", "Foxtrot", "Golf", "Hotel", "India", "Juliett", "Kilo", "Lima", "Mike", "November", "Oscar", "Papa", "Quebec", "Romeo", "Sierra", "Tango", "Uniform", "Victor", "Whiskey", "X-ray", "Yankee", "Zulu"];

export default defineComponent({
  name: "AutocompleteFieldRules",
  setup() {
    const valid = ref(false);
    const items = Array.from(Array(5).keys()).map(i => ({
      id: i.toString(),
      label: \`Option \${international[i]}\`
    }));
    const value1 = ref<string | null>(null);
    const value2 = ref<string[]>([]);
    const value3 = ref<string[]>([]);
    const value4 = ref<string[]>([]);

    return {
      AutocompleteRules,
      items,
      valid,
      value1,
      value2,
      value3,
      value4
    };
  }
});
<\/script>
`,bl={title:"Shared/Components/Input fields/AutocompleteField",component:i,args:{items:[{id:"1",label:"Option 1"},{id:"2",label:"Option 2"},{id:"3",label:"Option 3"}]},tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},d={args:{label:"Autocomplete"}},c={render:()=>w(M),parameters:{controls:{disable:!0},docs:{source:{code:N}}}},v={render:()=>w(J),parameters:{controls:{disable:!0},docs:{source:{code:K}}}},Sl=["Default","Variations","Rules"];var f,F,A;d.parameters={...d.parameters,docs:{...(f=d.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    label: "Autocomplete"
  }
}`,...(A=(F=d.parameters)==null?void 0:F.docs)==null?void 0:A.source}}};var b,S,V;c.parameters={...c.parameters,docs:{...(b=c.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: () => h(AutocompleteFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: AutocompleteFieldVariationsSource } } }
}`,...(V=(S=c.parameters)==null?void 0:S.docs)==null?void 0:V.source}}};var R,g,$;v.parameters={...v.parameters,docs:{...(R=v.parameters)==null?void 0:R.docs,source:{originalSource:`{
  render: () => h(AutocompleteFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: AutocompleteFieldRulesSource } } }
}`,...($=(g=v.parameters)==null?void 0:g.docs)==null?void 0:$.source}}};export{d as Default,v as Rules,c as Variations,Sl as __namedExportsOrder,bl as default};
