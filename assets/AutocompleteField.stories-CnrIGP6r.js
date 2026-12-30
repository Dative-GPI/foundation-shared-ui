import{ag as q,r,al as y,as as h,am as D,ao as p,b as o,at as w,au as U,B as C}from"./iframe-CkBeCRg1.js";import{_ as i}from"./FSAutocompleteField-C1RegpxZ.js";import{F as k}from"./FSCol-DuxGvjN4.js";import{_ as n}from"./FSDivider-CdK55LpZ.js";import{A as O}from"./rules-kSexWawe.js";import{_ as T}from"./FSForm-DRM4MLZP.js";import{_ as x}from"./FSRow-pvQOH7xM.js";import{_ as W}from"./FSText-CyKReT4f.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSearchField-BD719pDb.js";import"./FSTextField-Bvg3PDbf.js";import"./FSBaseField-CP8PArWt.js";import"./FSSpan-DBfiF-xO.js";import"./useSlots-BabiXxuS.js";import"./useTextFonts-JIGyrvfD.js";import"./useBreakpoints-BTX2vj2k.js";import"./useRules-C3IZK6GJ.js";import"./useColors-DXDGzb1e.js";import"./VInput-CStiaVpG.js";import"./VIcon-Ctu31ROp.js";import"./color-Ct6aOhJY.js";import"./size-DKGPRplY.js";import"./index-CDns08Hh.js";import"./transition-DIJeF4Y_.js";import"./density-CmXovJGs.js";import"./FSButton-DibsBrvU.js";import"./FSRouterLink-CsvEWju6.js";import"./FSIcon-rdcTBtW6.js";import"./css-BsKJOKfv.js";import"./FSCard-B4zJhfCb.js";import"./VProgressCircular-BU66BvjH.js";import"./intersectionObserver-CbgPjvW6.js";import"./attrs-MHE5gvkP.js";import"./VTextField-BOgpQZ-8.js";import"./VField-DkbOvk14.js";import"./VLabel-fAt9ms3k.js";import"./loader-1QOPZvdT.js";import"./VProgressLinear-BjSd6vXX.js";import"./anchor-CeiV1w57.js";import"./rounded-5pa_Yr3u.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-D2oHsLKy.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Dc-Krd6_.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-3J56CBo6.js";import"./VDialog-CRXiEEZ-.js";import"./VOverlay-Ci3oKc1-.js";import"./lazy-DaoKV79x.js";import"./router-CdDLp_WU.js";import"./scopeId-VOBto022.js";import"./dialog-transition-UweVePck.js";import"./FSSlideGroup-ZEHB6RxZ.js";import"./FSButtonNextIcon-CD-qBhCR.js";import"./VSlideGroup-CY3ob_ic.js";import"./group-Butnmyzx.js";import"./VSlideGroupItem-XRvBNSfM.js";import"./FSToggleSet-DQrYcJUh.js";import"./FSWrapGroup-C6MTPZwp.js";import"./FSCheckbox-C3rMB51p.js";import"./VCheckboxBtn-C-uPAjlR.js";import"./VSelectionControl-kxhMmzbM.js";import"./index-CnZgQ0jw.js";import"./FSFadeOut-DCHLZkbs.js";import"./FSLoader-KN3S_Lf-.js";import"./elevation-CKTqC80q.js";import"./FSRadio-B-4Kg8fs.js";import"./VSelect-Dr2SkROj.js";import"./VList-CahlOJM2.js";import"./border-BXlwZ-YJ.js";import"./variant-DgP50nPh.js";import"./VImg-iqPmkQz6.js";import"./VMenu-CGYtmB1Y.js";import"./filter-DjJHCnPl.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-UwKkIkY8.js";import"./times-CqUFey1a.js";import"./useDateFormat-Bcmp5pMr.js";import"./startOfDay-C4pDH4rb.js";const B=q({name:"AutocompleteFieldVariations",setup(){const e=Array.from(Array(30).keys()).map(t=>({id:t.toString(),label:`Option ${t+1}`})),l=r(null),u=r(null),m=r(["0","1","2"]),s=r("2"),a=r(null);return{items:e,value1:l,value2:u,value3:m,value5:s,value6:a}}});function H(e,l,u,m,s,a){return h(),D(k,null,{default:p(()=>[o(i,{label:e.$tr("ui.examples.autocomplete","Autocomplete"),items:e.items,modelValue:e.value1,"onUpdate:modelValue":l[0]||(l[0]=t=>e.value1=t)},null,8,["label","items","modelValue"]),o(i,{label:e.$tr("ui.examples.autocomplete-with-suffix","Autocomplete with suffix"),suffix:e.$tr("ui.examples.hello-there","Hello there"),items:e.items,modelValue:e.value2,"onUpdate:modelValue":l[1]||(l[1]=t=>e.value2=t)},null,8,["label","suffix","items","modelValue"]),o(n),o(i,{label:e.$tr("ui.examples.multiple-select","Multiple select"),items:e.items,multiple:!0,maxWidth:null,modelValue:e.value3,"onUpdate:modelValue":l[2]||(l[2]=t=>e.value3=t)},null,8,["label","items","modelValue"]),o(n),o(i,{label:e.$tr("ui.examples.required-select-with-description","Required select, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,items:e.items,modelValue:e.value3,"onUpdate:modelValue":l[3]||(l[3]=t=>e.value3=t)},null,8,["label","description","items","modelValue"]),o(n),o(i,{label:e.$tr("ui.examples.disabled-select","Disabled select"),disabled:!0,items:e.items,modelValue:e.value5,"onUpdate:modelValue":l[4]||(l[4]=t=>e.value5=t)},null,8,["label","items","modelValue"]),o(n),o(i,{label:e.$tr("ui.examples.with-toggle-set-enabled","With toggle set enabled"),items:e.items,toggleSet:!0,modelValue:e.value6,"onUpdate:modelValue":l[5]||(l[5]=t=>e.value6=t)},null,8,["label","items","modelValue"])]),_:1})}const M=y(B,[["render",H]]),N=`<template>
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
`,E=["Alpha","Beta","Charly","Delta","Echo","Foxtrot","Golf","Hotel","India","Juliett","Kilo","Lima","Mike","November","Oscar","Papa","Quebec","Romeo","Sierra","Tango","Uniform","Victor","Whiskey","X-ray","Yankee","Zulu"],I=q({name:"AutocompleteFieldRules",setup(){const e=r(!1),l=Array.from(Array(5).keys()).map(t=>({id:t.toString(),label:`Option ${E[t]}`})),u=r(null),m=r([]),s=r([]),a=r([]);return{AutocompleteRules:O,items:l,valid:e,value1:u,value2:m,value3:s,value4:a}}});function G(e,l,u,m,s,a){return h(),D(T,{modelValue:e.valid,"onUpdate:modelValue":l[4]||(l[4]=t=>e.valid=t),variant:"standard"},{default:p(()=>[o(k,null,{default:p(()=>[o(x,null,{default:p(()=>[o(W,null,{default:p(()=>[w(" Form validity: "+U(e.valid??"false"),1)]),_:1})]),_:1}),o(n),o(i,{label:e.$tr("ui.examples.rules-required","Rules: required"),rules:[e.AutocompleteRules.required()],items:e.items,required:!0,modelValue:e.value1,"onUpdate:modelValue":l[0]||(l[0]=t=>e.value1=t)},null,8,["label","rules","items","modelValue"]),o(n),o(i,{label:e.$tr("ui.examples.rules-min-2-options","Rules: min 2 options"),rules:[e.AutocompleteRules.min(2)],toggleSet:!0,items:e.items,multiple:!0,required:!0,modelValue:e.value2,"onUpdate:modelValue":l[1]||(l[1]=t=>e.value2=t)},null,8,["label","rules","items","modelValue"]),o(n),o(i,{label:e.$tr("ui.examples.rules-required-min-2-options-max","Rules: required & min 2 options & max 3 options"),rules:[e.AutocompleteRules.required(),e.AutocompleteRules.min(2),e.AutocompleteRules.max(3)],items:e.items,multiple:!0,required:!0,modelValue:e.value3,"onUpdate:modelValue":l[2]||(l[2]=t=>e.value3=t)},null,8,["label","rules","items","modelValue"]),o(n),o(i,{label:e.$tr("ui.examples.rules-required-min-2-options-max","Rules: required & min 2 options & max 3 options"),rules:[e.AutocompleteRules.required(),e.AutocompleteRules.min(2),e.AutocompleteRules.max(3)],items:e.items,multiple:!0,required:!0,modelValue:e.value4,"onUpdate:modelValue":l[3]||(l[3]=t=>e.value4=t)},null,8,["label","rules","items","modelValue"])]),_:1})]),_:1},8,["modelValue"])}const J=y(I,[["render",G]]),K=`<template>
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
`,Al={title:"Shared/Components/Input fields/AutocompleteField",component:i,args:{items:[{id:"1",label:"Option 1"},{id:"2",label:"Option 2"},{id:"3",label:"Option 3"}]},tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},d={args:{label:"Autocomplete"}},c={render:()=>C(M),parameters:{controls:{disable:!0},docs:{source:{code:N}}}},v={render:()=>C(J),parameters:{controls:{disable:!0},docs:{source:{code:K}}}},bl=["Default","Variations","Rules"];var f,F,A;d.parameters={...d.parameters,docs:{...(f=d.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    label: "Autocomplete"
  }
}`,...(A=(F=d.parameters)==null?void 0:F.docs)==null?void 0:A.source}}};var b,S,V;c.parameters={...c.parameters,docs:{...(b=c.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: () => h(AutocompleteFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: AutocompleteFieldVariationsSource } } }
}`,...(V=(S=c.parameters)==null?void 0:S.docs)==null?void 0:V.source}}};var g,R,$;v.parameters={...v.parameters,docs:{...(g=v.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: () => h(AutocompleteFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: AutocompleteFieldRulesSource } } }
}`,...($=(R=v.parameters)==null?void 0:R.docs)==null?void 0:$.source}}};export{d as Default,v as Rules,c as Variations,bl as __namedExportsOrder,Al as default};
