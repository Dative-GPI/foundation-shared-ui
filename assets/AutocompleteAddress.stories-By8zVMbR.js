import{aa as h,r as i,af as C,am as c,ag as f,ai as o,b as n,an as V,ao as l,al as I,A as R}from"./iframe-CqaQTXhi.js";import{F as S,u as k}from"./FSAutoCompleteAddress-CAxJ-9pf.js";import{A as y}from"./address-CE2z3AEI.js";import{F as A}from"./FSCol-Cwu5D1SH.js";import{_ as g}from"./FSText-D37cMHUP.js";import"./preload-helper-Dp1pzeXC.js";import"./FSAutocompleteField-CbVneVHT.js";import"./FSSearchField-Wm6K5J4p.js";import"./FSTextField-CyLMPtJU.js";import"./FSBaseField-DvrmTAzk.js";import"./FSSpan-Cigt6HQ5.js";import"./useBreakpoints-7I0ayDPc.js";import"./useSlots-j8gPBmhn.js";import"./FSRow-KyG-G4t4.js";import"./css-CTi5GDz8.js";import"./useColors-CW83VpO0.js";import"./FSButton-DCNW1ZiI.js";import"./FSRouterLink-Bcec8x0Q.js";import"./FSIcon-BsqnJI98.js";import"./VIcon-DOwf5xO9.js";import"./color-uQlCN3pX.js";import"./size-DyCck3zO.js";import"./FSCard-DJEuwrFk.js";import"./VProgressCircular-Bj1JBNa6.js";import"./intersectionObserver-BbWUxd57.js";import"./attrs-MHE5gvkP.js";import"./useRules-GoBI7Ym2.js";import"./VTextField-BY6wN4kB.js";import"./VField-2tInPkDC.js";import"./index-GbsXjlHU.js";import"./transition-cZksfqAw.js";import"./VLabel-B1MvBBM5.js";import"./VInput-CUxohOSp.js";import"./density-HjwagAH_.js";import"./loader-C-V43v27.js";import"./VProgressLinear-DHTzBir_.js";import"./anchor-ubzqal2j.js";import"./rounded-DuTI7A7b.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-WTYbr8Xj.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Cqbt-H4n.js";import"./FSDialogMenu-B_4ssB9X.js";import"./VDialog-B-DsH36Q.js";import"./VOverlay-BQLULMKj.js";import"./lazy-C8epJqyf.js";import"./router-D6I3ueXX.js";import"./scopeId-DjJhUbGJ.js";import"./dialog-transition-BSLxIYEQ.js";import"./FSSlideGroup-DFA1sMf8.js";import"./FSButtonNextIcon-DG0PNbIs.js";import"./VSlideGroup-BwcSqDQX.js";import"./group-CV58SCwO.js";import"./VSlideGroupItem-BrIPr7cD.js";import"./FSToggleSet-BXxMcn-N.js";import"./FSWrapGroup-BX7fND-5.js";import"./FSCheckbox-rhLLa7bD.js";import"./VCheckboxBtn-CK1eLeOJ.js";import"./VSelectionControl-BuX0H___.js";import"./index-CMGC8Mb5.js";import"./FSFadeOut-TuKQc4Tg.js";import"./FSLoader-Cn4ADndb.js";import"./elevation-DTU_jagA.js";import"./FSRadio-BO3CpRHs.js";import"./VSelect-Cms6cEl2.js";import"./VList-CtI1gibM.js";import"./border-BjmTW0h-.js";import"./variant-CpBki0WJ.js";import"./VImg-Cp6dxyK8.js";import"./VMenu-Rxocd_tY.js";import"./filter-_3Z7BdRK.js";import"./useAutocomplete-DsFIKGfU.js";const B=h({name:"AutocompleteAddressDefault",setup(){const e=i(new y({placeId:"ChIJg7vu-43P9EcRRNrbyDxFMDY",placeLabel:"Dative, Rue de Norvège, Colombier-Saugnieu, France",formattedAddress:" 100 Rue de Norvège, 69125 Colombier-Saugnieu",locality:"Colombier-Saugnieu",country:"France",latitude:45.711741,longitude:5.071675}));return{Address:y,modelValue:e}}});function J(e,r,s,v,t,F){return c(),f(A,null,{default:o(()=>[n(S,{modelValue:e.modelValue,"onUpdate:modelValue":r[0]||(r[0]=a=>e.modelValue=a)},null,8,["modelValue"])]),_:1})}const L=C(B,[["render",J]]),Y=`<template>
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
