import{ag as q,r,ah as y,ao as h,ai as D,ak as p,b as o,ap as w,aq as U,B as k}from"./iframe-BjKqRKjf.js";import{_ as i}from"./FSAutocompleteField-B3KOdSOy.js";import{F as C}from"./FSCol-CCdNWctZ.js";import{_ as n}from"./FSDivider-IUdOQRX6.js";import{A as O}from"./rules-CAloxzh3.js";import{_ as T}from"./FSForm-DdjKxDAd.js";import{_ as x}from"./FSRow-db5Savue.js";import{_ as W}from"./FSText-59EQn7HA.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSearchField-BSh1OvWk.js";import"./FSTextField-pnRmGB5F.js";import"./FSBaseField-DhCOOgo7.js";import"./FSSpan-CptWd6s3.js";import"./useBreakpoints-DAjHR5jx.js";import"./useSlots-_VsQYTYt.js";import"./useColors-8Q79w0Aq.js";import"./FSButton-C7hepGYw.js";import"./FSRouterLink-DR1lI0mp.js";import"./FSIcon-DiTzNv1a.js";import"./css-CxSVYPaV.js";import"./VIcon-BFBF-o8D.js";import"./color-DQV-D7Li.js";import"./size-Dz1OuoDj.js";import"./FSCard-QsgI82m7.js";import"./VProgressCircular-BM9FaBBs.js";import"./intersectionObserver-CnXGshdi.js";import"./attrs-MHE5gvkP.js";import"./useRules-DJ48aKeo.js";import"./VTextField-Brq70SAH.js";import"./VField-Cj8DvyzI.js";import"./index-DLxzKD-b.js";import"./transition-DYJ_HvHG.js";import"./VLabel-CFp-shOv.js";import"./VInput-CHGPHqv7.js";import"./density-DFlYXXFG.js";import"./loader-CbmABDgj.js";import"./VProgressLinear-BhuvWe8g.js";import"./anchor-yCZ_Od4W.js";import"./rounded-ClhruRe4.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-p-48zu_S.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Dx9YzAaq.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-0RgV_d43.js";import"./VDialog-BLv1Vj66.js";import"./VOverlay-hGfTeV9J.js";import"./lazy-nedrOgTl.js";import"./router-r_MgOrPY.js";import"./scopeId-Dw-daf99.js";import"./dialog-transition-C2nmxwe8.js";import"./FSSlideGroup-CYz0MAee.js";import"./FSButtonNextIcon-CT3FvmZ0.js";import"./VSlideGroup-gFlpt_9Z.js";import"./group-B6tWHnpc.js";import"./VSlideGroupItem-CzNvuByq.js";import"./FSToggleSet-OnPsv24d.js";import"./FSWrapGroup-ygtgCwxo.js";import"./FSCheckbox-Dpwr0o8F.js";import"./VCheckboxBtn-DMPd840T.js";import"./VSelectionControl-CGZPy1gn.js";import"./index-7YoCBqbs.js";import"./FSFadeOut-rsE1CZRl.js";import"./FSLoader-DTUki_Gf.js";import"./elevation-hXkfG4lr.js";import"./FSRadio-aKFkhZan.js";import"./VSelect-5dwQB3qd.js";import"./VList-BbIEK9ZW.js";import"./border-DpMXtjfv.js";import"./variant-KYUdknnb.js";import"./VImg-C0lXfi3g.js";import"./VMenu-DdrBH4Pw.js";import"./filter-B9bwBNhR.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-BsLgJyQW.js";import"./times-CqUFey1a.js";import"./useDateFormat-k403Fmas.js";import"./startOfDay-C4pDH4rb.js";const B=q({name:"AutocompleteFieldVariations",setup(){const e=Array.from(Array(30).keys()).map(t=>({id:t.toString(),label:`Option ${t+1}`})),l=r(null),u=r(null),m=r(["0","1","2"]),a=r("2"),s=r(null);return{items:e,value1:l,value2:u,value3:m,value5:a,value6:s}}});function H(e,l,u,m,a,s){return h(),D(C,null,{default:p(()=>[o(i,{label:e.$tr("ui.examples.autocomplete","Autocomplete"),items:e.items,modelValue:e.value1,"onUpdate:modelValue":l[0]||(l[0]=t=>e.value1=t)},null,8,["label","items","modelValue"]),o(i,{label:e.$tr("ui.examples.autocomplete-with-suffix","Autocomplete with suffix"),suffix:e.$tr("ui.examples.hello-there","Hello there"),items:e.items,modelValue:e.value2,"onUpdate:modelValue":l[1]||(l[1]=t=>e.value2=t)},null,8,["label","suffix","items","modelValue"]),o(n),o(i,{label:e.$tr("ui.examples.multiple-select","Multiple select"),items:e.items,multiple:!0,maxWidth:null,modelValue:e.value3,"onUpdate:modelValue":l[2]||(l[2]=t=>e.value3=t)},null,8,["label","items","modelValue"]),o(n),o(i,{label:e.$tr("ui.examples.required-select-with-description","Required select, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,items:e.items,modelValue:e.value3,"onUpdate:modelValue":l[3]||(l[3]=t=>e.value3=t)},null,8,["label","description","items","modelValue"]),o(n),o(i,{label:e.$tr("ui.examples.disabled-select","Disabled select"),disabled:!0,items:e.items,modelValue:e.value5,"onUpdate:modelValue":l[4]||(l[4]=t=>e.value5=t)},null,8,["label","items","modelValue"]),o(n),o(i,{label:e.$tr("ui.examples.with-toggle-set-enabled","With toggle set enabled"),items:e.items,toggleSet:!0,modelValue:e.value6,"onUpdate:modelValue":l[5]||(l[5]=t=>e.value6=t)},null,8,["label","items","modelValue"])]),_:1})}const M=y(B,[["render",H]]),N=`<template>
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
`,E=["Alpha","Beta","Charly","Delta","Echo","Foxtrot","Golf","Hotel","India","Juliett","Kilo","Lima","Mike","November","Oscar","Papa","Quebec","Romeo","Sierra","Tango","Uniform","Victor","Whiskey","X-ray","Yankee","Zulu"],I=q({name:"AutocompleteFieldRules",setup(){const e=r(!1),l=Array.from(Array(5).keys()).map(t=>({id:t.toString(),label:`Option ${E[t]}`})),u=r(null),m=r([]),a=r([]),s=r([]);return{AutocompleteRules:O,items:l,valid:e,value1:u,value2:m,value3:a,value4:s}}});function G(e,l,u,m,a,s){return h(),D(T,{modelValue:e.valid,"onUpdate:modelValue":l[4]||(l[4]=t=>e.valid=t),variant:"standard"},{default:p(()=>[o(C,null,{default:p(()=>[o(x,null,{default:p(()=>[o(W,null,{default:p(()=>[w(" Form validity: "+U(e.valid??"false"),1)]),_:1})]),_:1}),o(n),o(i,{label:e.$tr("ui.examples.rules-required","Rules: required"),rules:[e.AutocompleteRules.required()],items:e.items,required:!0,modelValue:e.value1,"onUpdate:modelValue":l[0]||(l[0]=t=>e.value1=t)},null,8,["label","rules","items","modelValue"]),o(n),o(i,{label:e.$tr("ui.examples.rules-min-2-options","Rules: min 2 options"),rules:[e.AutocompleteRules.min(2)],toggleSet:!0,items:e.items,multiple:!0,required:!0,modelValue:e.value2,"onUpdate:modelValue":l[1]||(l[1]=t=>e.value2=t)},null,8,["label","rules","items","modelValue"]),o(n),o(i,{label:e.$tr("ui.examples.rules-required-min-2-options-max","Rules: required & min 2 options & max 3 options"),rules:[e.AutocompleteRules.required(),e.AutocompleteRules.min(2),e.AutocompleteRules.max(3)],items:e.items,multiple:!0,required:!0,modelValue:e.value3,"onUpdate:modelValue":l[2]||(l[2]=t=>e.value3=t)},null,8,["label","rules","items","modelValue"]),o(n),o(i,{label:e.$tr("ui.examples.rules-required-min-2-options-max","Rules: required & min 2 options & max 3 options"),rules:[e.AutocompleteRules.required(),e.AutocompleteRules.min(2),e.AutocompleteRules.max(3)],items:e.items,multiple:!0,required:!0,modelValue:e.value4,"onUpdate:modelValue":l[3]||(l[3]=t=>e.value4=t)},null,8,["label","rules","items","modelValue"])]),_:1})]),_:1},8,["modelValue"])}const J=y(I,[["render",G]]),K=`<template>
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
`,Fl={title:"Shared/Components/Input fields/AutocompleteField",component:i,args:{items:[{id:"1",label:"Option 1"},{id:"2",label:"Option 2"},{id:"3",label:"Option 3"}]},tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},d={args:{label:"Autocomplete"}},c={render:()=>k(M),parameters:{controls:{disable:!0},docs:{source:{code:N}}}},v={render:()=>k(J),parameters:{controls:{disable:!0},docs:{source:{code:K}}}},Al=["Default","Variations","Rules"];var f,F,A;d.parameters={...d.parameters,docs:{...(f=d.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    label: "Autocomplete"
  }
}`,...(A=(F=d.parameters)==null?void 0:F.docs)==null?void 0:A.source}}};var b,S,V;c.parameters={...c.parameters,docs:{...(b=c.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: () => h(AutocompleteFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: AutocompleteFieldVariationsSource } } }
}`,...(V=(S=c.parameters)==null?void 0:S.docs)==null?void 0:V.source}}};var g,R,$;v.parameters={...v.parameters,docs:{...(g=v.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: () => h(AutocompleteFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: AutocompleteFieldRulesSource } } }
}`,...($=(R=v.parameters)==null?void 0:R.docs)==null?void 0:$.source}}};export{d as Default,v as Rules,c as Variations,Al as __namedExportsOrder,Fl as default};
