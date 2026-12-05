import{aa as q,r,ag as y,an as h,ah as D,aj as p,b as o,ao as w,ap as O,A as C}from"./iframe-Cj2ttLEu.js";import{_ as i}from"./FSAutocompleteField-DzeyOuYL.js";import{F as k}from"./FSCol-DHHZv121.js";import{_ as n}from"./FSDivider-DWAN6bqU.js";import{A as U}from"./rules-Cdk9DLJR.js";import{_ as T}from"./FSForm-BG7dAxZI.js";import{F as x}from"./FSRow-BSlmTsCq.js";import{F as W}from"./FSText-CsyEJBoc.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSearchField-kUVy8Hq2.js";import"./FSTextField-Dg_5M2MH.js";import"./FSBaseField-Dr0Q4XzG.js";import"./FSSpan-DOE4Ga_2.js";import"./useBreakpoints-AKP3XcxB.js";import"./useSlots-BCLRn2H4.js";import"./useColors-nOdo2XZ2.js";import"./FSButton-rojmkbRL.js";import"./FSRouterLink-BFYwQFcw.js";import"./FSIcon-BBsQHmYN.js";import"./css-DsfpuPmX.js";import"./VIcon-CWaX5SSm.js";import"./color-Bv9JFTUI.js";import"./size-Bbp2depq.js";import"./FSCard-CxEDYwGB.js";import"./VProgressCircular-Dhcfg2kl.js";import"./intersectionObserver-Dj6ccKpx.js";import"./attrs-MHE5gvkP.js";import"./useRules-BLoUbczm.js";import"./VTextField-1tIGNa-i.js";import"./VField-CsCQsDzP.js";import"./index-CrqLqI5l.js";import"./transition-CN7hegjx.js";import"./VLabel-Cf7YjJ7N.js";import"./VInput-BkF0QTdO.js";import"./density-Dm6Mlz-a.js";import"./loader-Cbg3Y0Vf.js";import"./VProgressLinear-RvPbLduh.js";import"./anchor-CQvTtae8.js";import"./rounded-v9l-in7i.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-tu-Vxr-2.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BbGajGbl.js";import"./FSDialogMenu-BDoQNSQE.js";import"./VDialog-CqBMPX7-.js";import"./VOverlay-z2HSrnNE.js";import"./lazy-CGIAKWhl.js";import"./router-BZm7qkai.js";import"./scopeId-CG86n1Mt.js";import"./dialog-transition-dTKbjZ-1.js";import"./FSSlideGroup-D5elD6ZD.js";import"./FSButtonNextIcon-DHVwtzjq.js";import"./VSlideGroup-DJN6PIG2.js";import"./group-BBzqqZdw.js";import"./VSlideGroupItem-CAnppEGw.js";import"./FSToggleSet-BTK0xCRg.js";import"./FSWrapGroup-B6uuRrjx.js";import"./FSCheckbox-k4OsyMXy.js";import"./VCheckboxBtn-DdyRYrFv.js";import"./VSelectionControl-ZxFsSXB6.js";import"./index-BUVokY3D.js";import"./FSFadeOut-A_NF1uyt.js";import"./FSLoader-B_kONFug.js";import"./elevation-DFd_OhsK.js";import"./FSRadio-BUPEtPTQ.js";import"./VSelect-BkwuCpOB.js";import"./VList-anxP2ZfH.js";import"./border-Bc8JJ6yi.js";import"./variant-CycCFDKT.js";import"./VImg-CY5Q6A1W.js";import"./VDivider-dVqls8K9.js";import"./VMenu-CVjtczrw.js";import"./filter-D4WrW7qZ.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-CvkhM9MF.js";import"./times-CqUFey1a.js";import"./useDateFormat-DM8lWumx.js";import"./startOfDay-C4pDH4rb.js";const B=q({name:"AutocompleteFieldVariations",setup(){const e=Array.from(Array(30).keys()).map(t=>({id:t.toString(),label:`Option ${t+1}`})),l=r(null),u=r(null),m=r(["0","1","2"]),a=r("2"),s=r(null);return{items:e,value1:l,value2:u,value3:m,value5:a,value6:s}}});function H(e,l,u,m,a,s){return h(),D(k,null,{default:p(()=>[o(i,{label:e.$tr("ui.examples.autocomplete","Autocomplete"),items:e.items,modelValue:e.value1,"onUpdate:modelValue":l[0]||(l[0]=t=>e.value1=t)},null,8,["label","items","modelValue"]),o(i,{label:e.$tr("ui.examples.autocomplete-with-suffix","Autocomplete with suffix"),suffix:e.$tr("ui.examples.hello-there","Hello there"),items:e.items,modelValue:e.value2,"onUpdate:modelValue":l[1]||(l[1]=t=>e.value2=t)},null,8,["label","suffix","items","modelValue"]),o(n),o(i,{label:e.$tr("ui.examples.multiple-select","Multiple select"),items:e.items,multiple:!0,maxWidth:null,modelValue:e.value3,"onUpdate:modelValue":l[2]||(l[2]=t=>e.value3=t)},null,8,["label","items","modelValue"]),o(n),o(i,{label:e.$tr("ui.examples.required-select-with-description","Required select, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,items:e.items,modelValue:e.value3,"onUpdate:modelValue":l[3]||(l[3]=t=>e.value3=t)},null,8,["label","description","items","modelValue"]),o(n),o(i,{label:e.$tr("ui.examples.disabled-select","Disabled select"),disabled:!0,items:e.items,modelValue:e.value5,"onUpdate:modelValue":l[4]||(l[4]=t=>e.value5=t)},null,8,["label","items","modelValue"]),o(n),o(i,{label:e.$tr("ui.examples.with-toggle-set-enabled","With toggle set enabled"),items:e.items,toggleSet:!0,modelValue:e.value6,"onUpdate:modelValue":l[5]||(l[5]=t=>e.value6=t)},null,8,["label","items","modelValue"])]),_:1})}const M=y(B,[["render",H]]),N=`<template>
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
`,E=["Alpha","Beta","Charly","Delta","Echo","Foxtrot","Golf","Hotel","India","Juliett","Kilo","Lima","Mike","November","Oscar","Papa","Quebec","Romeo","Sierra","Tango","Uniform","Victor","Whiskey","X-ray","Yankee","Zulu"],I=q({name:"AutocompleteFieldRules",setup(){const e=r(!1),l=Array.from(Array(5).keys()).map(t=>({id:t.toString(),label:`Option ${E[t]}`})),u=r(null),m=r([]),a=r([]),s=r([]);return{AutocompleteRules:U,items:l,valid:e,value1:u,value2:m,value3:a,value4:s}}});function G(e,l,u,m,a,s){return h(),D(T,{modelValue:e.valid,"onUpdate:modelValue":l[4]||(l[4]=t=>e.valid=t),variant:"standard"},{default:p(()=>[o(k,null,{default:p(()=>[o(x,null,{default:p(()=>[o(W,null,{default:p(()=>[w(" Form validity: "+O(e.valid??"false"),1)]),_:1})]),_:1}),o(n),o(i,{label:e.$tr("ui.examples.rules-required","Rules: required"),rules:[e.AutocompleteRules.required()],items:e.items,required:!0,modelValue:e.value1,"onUpdate:modelValue":l[0]||(l[0]=t=>e.value1=t)},null,8,["label","rules","items","modelValue"]),o(n),o(i,{label:e.$tr("ui.examples.rules-min-2-options","Rules: min 2 options"),rules:[e.AutocompleteRules.min(2)],toggleSet:!0,items:e.items,multiple:!0,required:!0,modelValue:e.value2,"onUpdate:modelValue":l[1]||(l[1]=t=>e.value2=t)},null,8,["label","rules","items","modelValue"]),o(n),o(i,{label:e.$tr("ui.examples.rules-required-min-2-options-max","Rules: required & min 2 options & max 3 options"),rules:[e.AutocompleteRules.required(),e.AutocompleteRules.min(2),e.AutocompleteRules.max(3)],items:e.items,multiple:!0,required:!0,modelValue:e.value3,"onUpdate:modelValue":l[2]||(l[2]=t=>e.value3=t)},null,8,["label","rules","items","modelValue"]),o(n),o(i,{label:e.$tr("ui.examples.rules-required-min-2-options-max","Rules: required & min 2 options & max 3 options"),rules:[e.AutocompleteRules.required(),e.AutocompleteRules.min(2),e.AutocompleteRules.max(3)],items:e.items,multiple:!0,required:!0,modelValue:e.value4,"onUpdate:modelValue":l[3]||(l[3]=t=>e.value4=t)},null,8,["label","rules","items","modelValue"])]),_:1})]),_:1},8,["modelValue"])}const J=y(I,[["render",G]]),K=`<template>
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
`,Fl={title:"Shared/Components/Input fields/AutocompleteField",component:i,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},d={args:{label:"Autocomplete",items:[{id:"1",label:"Option 1"},{id:"2",label:"Option 2"},{id:"3",label:"Option 3"}]}},c={render:()=>C(M),parameters:{controls:{disable:!0},docs:{source:{code:N}}}},v={render:()=>C(J),parameters:{controls:{disable:!0},docs:{source:{code:K}}}},bl=["Default","Variations","Rules"];var f,F,b;d.parameters={...d.parameters,docs:{...(f=d.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    label: "Autocomplete",
    items: [
      { id: "1", label: "Option 1" },
      { id: "2", label: "Option 2" },
      { id: "3", label: "Option 3" }
    ]
  }
}`,...(b=(F=d.parameters)==null?void 0:F.docs)==null?void 0:b.source}}};var A,S,V;c.parameters={...c.parameters,docs:{...(A=c.parameters)==null?void 0:A.docs,source:{originalSource:`{
  render: () => h(AutocompleteFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: AutocompleteFieldVariationsSource } } }
}`,...(V=(S=c.parameters)==null?void 0:S.docs)==null?void 0:V.source}}};var R,g,$;v.parameters={...v.parameters,docs:{...(R=v.parameters)==null?void 0:R.docs,source:{originalSource:`{
  render: () => h(AutocompleteFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: AutocompleteFieldRulesSource } } }
}`,...($=(g=v.parameters)==null?void 0:g.docs)==null?void 0:$.source}}};export{d as Default,v as Rules,c as Variations,bl as __namedExportsOrder,Fl as default};
