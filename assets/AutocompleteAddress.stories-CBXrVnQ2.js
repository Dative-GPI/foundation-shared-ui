import{ag as h,r as i,ah as C,ao as c,ai as f,ak as o,b as n,ap as V,aq as l,an as k,B as R}from"./iframe-CKilQI4c.js";import{F as S,u as I}from"./FSAutoCompleteAddress-CnJonCkS.js";import{A as y}from"./address-CE2z3AEI.js";import{F as A}from"./FSCol-CZSh5uzs.js";import{_ as g}from"./FSText-CIoynTuL.js";import"./preload-helper-Dp1pzeXC.js";import"./FSAutocompleteField-DhIKCUCf.js";import"./FSSearchField-BXyyynRy.js";import"./FSTextField-DILkgZzN.js";import"./FSBaseField-yFApXu8A.js";import"./FSSpan-Cua4FIjD.js";import"./useBreakpoints-DTbx8TBI.js";import"./useSlots-D1QMvMfv.js";import"./FSRow-DCBHNBHG.js";import"./css-CACgQNej.js";import"./useRules-D-fbIG61.js";import"./useColors-CFEi0U2U.js";import"./VInput-DvrF___V.js";import"./VIcon-D87a05-2.js";import"./color-BRfzNRlU.js";import"./size-DO0hS7yA.js";import"./index-BRZHt_Jf.js";import"./transition-BdvIprwd.js";import"./density-D8Fs-fK0.js";import"./FSButton-AWeELm6Z.js";import"./FSRouterLink-Cdem03Sr.js";import"./FSIcon-BRKRp60x.js";import"./FSCard-CRAiuq5y.js";import"./VProgressCircular-KSA_5I51.js";import"./intersectionObserver-BEEqzo2X.js";import"./attrs-MHE5gvkP.js";import"./VTextField-CB5JHa9M.js";import"./VField-ClflXIo4.js";import"./VLabel-v9l0qirZ.js";import"./loader-Cx06MQxb.js";import"./VProgressLinear-A6G2TM2s.js";import"./anchor-iU8-btvJ.js";import"./rounded-BtzQ90Ch.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DUKDRVoO.js";import"./forwardRefs-C-GTDzx5.js";import"./index-gWD5sSY8.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-C17A0evB.js";import"./VDialog-DtFNQzF4.js";import"./VOverlay-BaF7pTPb.js";import"./lazy-PnGfbgRm.js";import"./router-BfYA4_7P.js";import"./scopeId-CTwmbqMg.js";import"./dialog-transition-C5CBb9rL.js";import"./FSSlideGroup-DOfxBeV6.js";import"./FSButtonNextIcon-DZkh7K7l.js";import"./VSlideGroup-DBM_t-_x.js";import"./group-h-2EUSXq.js";import"./VSlideGroupItem-BqeVRitb.js";import"./FSToggleSet-DeL0hF7H.js";import"./FSWrapGroup-0BU4zIcq.js";import"./FSCheckbox-DYsg6zRO.js";import"./VCheckboxBtn-BlkKqAR1.js";import"./VSelectionControl-Ba5n-nUf.js";import"./index-C9d3CDR-.js";import"./FSFadeOut-BJF8IKUS.js";import"./FSLoader-CmsDb6Yu.js";import"./elevation-C_WM1T65.js";import"./FSRadio-CtbCitVH.js";import"./VSelect-CZtPld8N.js";import"./VList-bkjbazOO.js";import"./border-CeE1D1f8.js";import"./variant-rBWI3Fdk.js";import"./VImg-Bt9np9iF.js";import"./VMenu-CYj1x3sQ.js";import"./filter-Cl6u8Jj_.js";import"./useAutocomplete-DbFaAwCP.js";const B=h({name:"AutocompleteAddressDefault",setup(){const e=i(new y({placeId:"ChIJg7vu-43P9EcRRNrbyDxFMDY",placeLabel:"Dative, Rue de Norvège, Colombier-Saugnieu, France",formattedAddress:" 100 Rue de Norvège, 69125 Colombier-Saugnieu",locality:"Colombier-Saugnieu",country:"France",latitude:45.711741,longitude:5.071675}));return{Address:y,modelValue:e}}});function J(e,r,s,v,t,F){return c(),f(A,null,{default:o(()=>[n(S,{modelValue:e.modelValue,"onUpdate:modelValue":r[0]||(r[0]=a=>e.modelValue=a)},null,8,["modelValue"])]),_:1})}const L=C(B,[["render",J]]),Y=`<template>
  <FSCol>
    <FSAutoCompleteAddress
      v-model="modelValue"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { Address } from "@dative-gpi/foundation-shared-domain/models";

export default defineComponent({
  name: "AutocompleteAddressDefault",
  setup() {
    const modelValue = ref(new Address({
      placeId: "ChIJg7vu-43P9EcRRNrbyDxFMDY",
      placeLabel: "Dative, Rue de Norvège, Colombier-Saugnieu, France",
      formattedAddress: " 100 Rue de Norvège, 69125 Colombier-Saugnieu",
      locality: "Colombier-Saugnieu",
      country: "France",
      latitude: 45.711741,
      longitude: 5.071675
    }));

    return {
      Address,
      modelValue
    };
  }
});
<\/script>
`,q=h({name:"AutocompleteAddressVariationEmpty",setup(){return{modelValue:i(null)}}});function O(e,r,s,v,t,F){return c(),f(A,null,{default:o(()=>[n(S,{modelValue:e.modelValue,"onUpdate:modelValue":r[0]||(r[0]=a=>e.modelValue=a)},null,8,["modelValue"])]),_:1})}const j=C(q,[["render",O]]),z=`<template>
  <FSCol>
    <FSAutoCompleteAddress
      v-model="modelValue"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import type { Address } from "@dative-gpi/foundation-shared-domain/models";

export default defineComponent({
  name: "AutocompleteAddressVariationEmpty",
  setup() {
    const modelValue = ref<Address | null>(null);

    return {
      modelValue
    };
  }
});
<\/script>
`,G=h({name:"AutocompleteAddressReverseSearch",setup(){const{reverseSearch:e}=I(),r=i(null),s=i(null);return{modelValue:r,reverseSearchResult:s,onUpdateModelValue:async t=>{t&&(s.value=await e(t.latitude,t.longitude))}}}});function H(e,r,s,v,t,F){return c(),f(A,null,{default:o(()=>[n(S,{modelValue:e.modelValue,"onUpdate:modelValue":[r[0]||(r[0]=a=>e.modelValue=a),e.onUpdateModelValue]},null,8,["modelValue","onUpdate:modelValue"]),e.reverseSearchResult?(c(),f(A,{key:0},{default:o(()=>[n(g,{font:"text-button"},{default:o(()=>[V(l(e.$tr("ui.examples.reverse-search-result","Reverse search result")),1)]),_:1}),n(g,null,{default:o(()=>[V(l(e.reverseSearchResult.formattedAddress),1)]),_:1}),n(g,null,{default:o(()=>[V(l(e.reverseSearchResult.latitude)+", "+l(e.reverseSearchResult.longitude),1)]),_:1})]),_:1})):k("",!0)]),_:1})}const K=C(G,[["render",H]]),Q=`<template>
  <FSCol>
    <FSAutoCompleteAddress
      v-model="modelValue"
      @update:modelValue="onUpdateModelValue"
    />
    <FSCol
      v-if="reverseSearchResult"
    >
      <FSText
        font="text-button"
      >
        {{ $tr("ui.examples.reverse-search-result", "Reverse search result") }}
      </FSText>
      <FSText>
        {{ reverseSearchResult.formattedAddress }}
      </FSText>
      <FSText>
        {{ reverseSearchResult.latitude }}, {{ reverseSearchResult.longitude }}
      </FSText>
    </FSCol>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { useAddress } from "@dative-gpi/foundation-shared-components/composables";
import type { Address } from "@dative-gpi/foundation-shared-domain/models";

export default defineComponent({
  name: "AutocompleteAddressReverseSearch",
  setup() {
    const { reverseSearch } = useAddress();

    const modelValue = ref<Address | null>(null);
    const reverseSearchResult = ref<Address | null>(null);

    const onUpdateModelValue = async (value: Address | null): Promise<void> => {
      if (value) {
        reverseSearchResult.value = await reverseSearch(value.latitude, value.longitude);
      }
    };

    return {
      modelValue,
      reverseSearchResult,
      onUpdateModelValue
    };
  }
});
<\/script>
`,Sr={title:"Shared/Components/Autocompletes/AutocompleteAddress",component:S,tags:["autodocs"],argTypes:{"onUpdate:modelValue":{action:"update:modelValue"}}},d={args:{label:"Address"}},m={render:()=>R(L),parameters:{controls:{disable:!0},docs:{source:{code:Y}}}},u={render:()=>R(j),parameters:{controls:{disable:!0},docs:{source:{code:z}}}},p={render:()=>R(K),parameters:{controls:{disable:!0},docs:{source:{code:Q}}}},vr=["Playground","Default","VariationEmpty","ReverseSearch"];var b,$,D;d.parameters={...d.parameters,docs:{...(b=d.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    label: "Address"
  }
}`,...(D=($=d.parameters)==null?void 0:$.docs)==null?void 0:D.source}}};var _,x,E;m.parameters={...m.parameters,docs:{...(_=m.parameters)==null?void 0:_.docs,source:{originalSource:`{
  render: () => h(AutocompleteAddressDefault),
  parameters: { controls: { disable: true }, docs: { source: { code: AutocompleteAddressDefaultSource } } }
}`,...(E=(x=m.parameters)==null?void 0:x.docs)==null?void 0:E.source}}};var U,N,T;u.parameters={...u.parameters,docs:{...(U=u.parameters)==null?void 0:U.docs,source:{originalSource:`{
  render: () => h(AutocompleteAddressVariationEmpty),
  parameters: { controls: { disable: true }, docs: { source: { code: AutocompleteAddressVariationEmptySource } } }
}`,...(T=(N=u.parameters)==null?void 0:N.docs)==null?void 0:T.source}}};var M,w,P;p.parameters={...p.parameters,docs:{...(M=p.parameters)==null?void 0:M.docs,source:{originalSource:`{
  render: () => h(AutocompleteAddressReverseSearch),
  parameters: { controls: { disable: true }, docs: { source: { code: AutocompleteAddressReverseSearchSource } } }
}`,...(P=(w=p.parameters)==null?void 0:w.docs)==null?void 0:P.source}}};export{m as Default,d as Playground,p as ReverseSearch,u as VariationEmpty,vr as __namedExportsOrder,Sr as default};
