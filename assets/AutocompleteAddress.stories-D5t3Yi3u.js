import{aa as h,r as i,af as C,am as c,ag as f,ai as o,b as n,an as V,ao as l,al as I,A as R}from"./iframe-B8YepOro.js";import{F as S,u as k}from"./FSAutoCompleteAddress-CmXHYbEh.js";import{A as y}from"./address-CE2z3AEI.js";import{F as A}from"./FSCol-BvyOe-yP.js";import{_ as g}from"./FSText-Cn0lP3yO.js";import"./preload-helper-Dp1pzeXC.js";import"./FSAutocompleteField-zq_SeJgZ.js";import"./FSSearchField-CjFxRVwK.js";import"./FSTextField-BUn0FN5x.js";import"./FSBaseField-C6KCvYAE.js";import"./FSSpan-CziVWfZl.js";import"./useBreakpoints-XKpBvjrG.js";import"./useSlots-CRV3_pPB.js";import"./FSRow-CiLrY2wG.js";import"./css-BnW3eQ5r.js";import"./useColors-B6TlYfGH.js";import"./FSButton-n08zyHoS.js";import"./FSRouterLink-DGi3i_jk.js";import"./FSIcon-DKZEoRu2.js";import"./VIcon-D-RiFyjn.js";import"./color-CUj4VDfd.js";import"./size-CamllrmH.js";import"./FSCard-CLFG7mfo.js";import"./VProgressCircular-DlpKDaJe.js";import"./intersectionObserver-A8LIiICj.js";import"./attrs-MHE5gvkP.js";import"./useRules-BufYHsl4.js";import"./VTextField-DF05eOPi.js";import"./VField-0WP9AGOJ.js";import"./index-D66PGx9_.js";import"./transition-ConSulZV.js";import"./VLabel-DfuMeJEv.js";import"./VInput-CI6pL4Fs.js";import"./density--4t82qc_.js";import"./loader-QrjOrM-r.js";import"./VProgressLinear-B90HPMf_.js";import"./anchor-Cbs8B6hd.js";import"./rounded-CmagqhO7.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DLTru_BU.js";import"./forwardRefs-C-GTDzx5.js";import"./index-8DiCeQLw.js";import"./FSDialogMenu-C_Elt5xH.js";import"./VDialog-R83M-T6D.js";import"./VOverlay-BBqEdeCf.js";import"./lazy-mnF_dDUX.js";import"./router-DSFsmOgy.js";import"./scopeId-DgEbyaWM.js";import"./dialog-transition-BTiTQNJF.js";import"./FSSlideGroup-BKLEguuS.js";import"./FSButtonNextIcon-Cz1TexF9.js";import"./VSlideGroup-BvOfKodl.js";import"./group-CxM5OJRx.js";import"./VSlideGroupItem-CCTkl_Ut.js";import"./FSToggleSet-D9oHNVz-.js";import"./FSWrapGroup-C9vVX5iy.js";import"./FSCheckbox-BcPMfl2P.js";import"./VCheckboxBtn-y5RZWRNz.js";import"./VSelectionControl-NXY81Iaz.js";import"./index-DMotR1rk.js";import"./FSFadeOut-DL-LxH1P.js";import"./FSLoader-XUGGupGj.js";import"./elevation-BvmG6Eal.js";import"./FSRadio-DJ65oDhX.js";import"./VSelect-CCRgCEhb.js";import"./VList-mskF_hoM.js";import"./border-EFjuCKA6.js";import"./variant-B2xcEujI.js";import"./VImg-BaDURwT1.js";import"./VMenu-CGScAQoy.js";import"./filter-BP0cMEqf.js";import"./useAutocomplete-BahZjTrl.js";const B=h({name:"AutocompleteAddressDefault",setup(){const e=i(new y({placeId:"ChIJg7vu-43P9EcRRNrbyDxFMDY",placeLabel:"Dative, Rue de Norvège, Colombier-Saugnieu, France",formattedAddress:" 100 Rue de Norvège, 69125 Colombier-Saugnieu",locality:"Colombier-Saugnieu",country:"France",latitude:45.711741,longitude:5.071675}));return{Address:y,modelValue:e}}});function J(e,r,s,v,t,F){return c(),f(A,null,{default:o(()=>[n(S,{modelValue:e.modelValue,"onUpdate:modelValue":r[0]||(r[0]=a=>e.modelValue=a)},null,8,["modelValue"])]),_:1})}const L=C(B,[["render",J]]),Y=`<template>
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
`,O=h({name:"AutocompleteAddressVariationEmpty",setup(){return{modelValue:i(null)}}});function j(e,r,s,v,t,F){return c(),f(A,null,{default:o(()=>[n(S,{modelValue:e.modelValue,"onUpdate:modelValue":r[0]||(r[0]=a=>e.modelValue=a)},null,8,["modelValue"])]),_:1})}const q=C(O,[["render",j]]),z=`<template>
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
`,G=h({name:"AutocompleteAddressReverseSearch",setup(){const{reverseSearch:e}=k(),r=i(null),s=i(null);return{modelValue:r,reverseSearchResult:s,onUpdateModelValue:async t=>{t&&(s.value=await e(t.latitude,t.longitude))}}}});function H(e,r,s,v,t,F){return c(),f(A,null,{default:o(()=>[n(S,{modelValue:e.modelValue,"onUpdate:modelValue":[r[0]||(r[0]=a=>e.modelValue=a),e.onUpdateModelValue]},null,8,["modelValue","onUpdate:modelValue"]),e.reverseSearchResult?(c(),f(A,{key:0},{default:o(()=>[n(g,{font:"text-button"},{default:o(()=>[V(l(e.$tr("ui.examples.reverse-search-result","Reverse search result")),1)]),_:1}),n(g,null,{default:o(()=>[V(l(e.reverseSearchResult.formattedAddress),1)]),_:1}),n(g,null,{default:o(()=>[V(l(e.reverseSearchResult.latitude)+", "+l(e.reverseSearchResult.longitude),1)]),_:1})]),_:1})):I("",!0)]),_:1})}const K=C(G,[["render",H]]),Q=`<template>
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
`,Ar={title:"Shared/Components/Autocompletes/AutocompleteAddress",component:S,tags:["autodocs"],argTypes:{"onUpdate:modelValue":{action:"update:modelValue"}}},d={args:{label:"Address"}},m={render:()=>R(L),parameters:{controls:{disable:!0},docs:{source:{code:Y}}}},u={render:()=>R(q),parameters:{controls:{disable:!0},docs:{source:{code:z}}}},p={render:()=>R(K),parameters:{controls:{disable:!0},docs:{source:{code:Q}}}},Sr=["Playground","Default","VariationEmpty","ReverseSearch"];var b,$,D;d.parameters={...d.parameters,docs:{...(b=d.parameters)==null?void 0:b.docs,source:{originalSource:`{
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
}`,...(P=(w=p.parameters)==null?void 0:w.docs)==null?void 0:P.source}}};export{m as Default,d as Playground,p as ReverseSearch,u as VariationEmpty,Sr as __namedExportsOrder,Ar as default};
