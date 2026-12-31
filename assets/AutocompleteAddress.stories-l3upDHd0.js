import{ah as g,r as i,am as C,at as c,an as f,ap as o,b as n,au as V,av as l,as as I,B as R}from"./iframe-Bla3ysyI.js";import{F as S,u as k}from"./FSAutoCompleteAddress-BOuWCfPF.js";import{A as y}from"./address-CE2z3AEI.js";import{F as A}from"./FSCol-DWOHqMvw.js";import{_ as h}from"./FSText-BSwaf2eJ.js";import"./preload-helper-Dp1pzeXC.js";import"./FSAutocompleteField-CzKVfuih.js";import"./FSSearchField-DptnknMd.js";import"./FSTextField-CeUTI5zm.js";import"./FSBaseField-BSCN0f2M.js";import"./FSSpan-CIFcnJ1k.js";import"./useSlots-Dc3WPIvm.js";import"./useTextFonts-DFqoQwgg.js";import"./useBreakpoints-C-_RovfE.js";import"./FSRow-BpQ6HypM.js";import"./css-9ijL1Z7D.js";import"./useRules-B2xozqXz.js";import"./useColors-CvWdWTD-.js";import"./VInput-ykbSfnxz.js";import"./VIcon-QyYTs4DH.js";import"./color-C8tM1JjY.js";import"./size-SHR7cyV3.js";import"./index-C7u_LPZA.js";import"./transition-B_sWmcWN.js";import"./density-Bkl6-puU.js";import"./FSButton-CcbGG3Av.js";import"./FSRouterLink-BV1bG_Nk.js";import"./FSIcon-BDu9pm0c.js";import"./FSCard-DXDTY8wP.js";import"./VProgressCircular-BO2luBtg.js";import"./intersectionObserver-jrYND8Ec.js";import"./attrs-MHE5gvkP.js";import"./VTextField-s58IlufD.js";import"./VField-DFFziswe.js";import"./VLabel-BX9n1WbK.js";import"./loader-DUj1pZwm.js";import"./VProgressLinear-Bn717WnV.js";import"./anchor-HyqRjU46.js";import"./rounded-BXn8TchD.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DThSxL_X.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Dm-oDpf6.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-Cbr__OGp.js";import"./VDialog-CRwFBna5.js";import"./VOverlay-BVLGwn0y.js";import"./lazy-DLaO-BZs.js";import"./router-BMmDtuRO.js";import"./scopeId-BmINJOpA.js";import"./dialog-transition-BZ_eh2pD.js";import"./FSSlideGroup-DW4hLikk.js";import"./FSButtonNextIcon-CTLQhOZ7.js";import"./VSlideGroup-BDtNOgzf.js";import"./group-hH3s0td-.js";import"./VSlideGroupItem-BguhmIME.js";import"./FSToggleSet-jfL3jV7b.js";import"./FSWrapGroup-yol8n6RG.js";import"./FSCheckbox-DYwLJhHe.js";import"./VCheckboxBtn-Fu39OrFZ.js";import"./VSelectionControl-CSYycDU3.js";import"./index-BXs9pQTN.js";import"./FSFadeOut-DWMDF0ln.js";import"./FSLoader-t2nLANo3.js";import"./elevation-DpnZQtOp.js";import"./FSRadio-IMR9TUCU.js";import"./VSelect-Dip69I1T.js";import"./VList-BfRKI9Mh.js";import"./border-DiVpHxB4.js";import"./variant-BMW8ohfq.js";import"./VImg-DDoV2nby.js";import"./VMenu-CORnpgvo.js";import"./filter-BkWlqLKv.js";import"./useAutocomplete-ZhqaW0-P.js";const B=g({name:"AutocompleteAddressDefault",setup(){const e=i(new y({placeId:"ChIJg7vu-43P9EcRRNrbyDxFMDY",placeLabel:"Dative, Rue de Norvège, Colombier-Saugnieu, France",formattedAddress:" 100 Rue de Norvège, 69125 Colombier-Saugnieu",locality:"Colombier-Saugnieu",country:"France",latitude:45.711741,longitude:5.071675}));return{Address:y,modelValue:e}}});function J(e,r,s,v,t,F){return c(),f(A,null,{default:o(()=>[n(S,{modelValue:e.modelValue,"onUpdate:modelValue":r[0]||(r[0]=a=>e.modelValue=a)},null,8,["modelValue"])]),_:1})}const L=C(B,[["render",J]]),Y=`<template>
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
`,O=g({name:"AutocompleteAddressVariationEmpty",setup(){return{modelValue:i(null)}}});function j(e,r,s,v,t,F){return c(),f(A,null,{default:o(()=>[n(S,{modelValue:e.modelValue,"onUpdate:modelValue":r[0]||(r[0]=a=>e.modelValue=a)},null,8,["modelValue"])]),_:1})}const q=C(O,[["render",j]]),z=`<template>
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
`,G=g({name:"AutocompleteAddressReverseSearch",setup(){const{reverseSearch:e}=k(),r=i(null),s=i(null);return{modelValue:r,reverseSearchResult:s,onUpdateModelValue:async t=>{t&&(s.value=await e(t.latitude,t.longitude))}}}});function H(e,r,s,v,t,F){return c(),f(A,null,{default:o(()=>[n(S,{modelValue:e.modelValue,"onUpdate:modelValue":[r[0]||(r[0]=a=>e.modelValue=a),e.onUpdateModelValue]},null,8,["modelValue","onUpdate:modelValue"]),e.reverseSearchResult?(c(),f(A,{key:0},{default:o(()=>[n(h,{font:"text-button"},{default:o(()=>[V(l(e.$tr("ui.examples.reverse-search-result","Reverse search result")),1)]),_:1}),n(h,null,{default:o(()=>[V(l(e.reverseSearchResult.formattedAddress),1)]),_:1}),n(h,null,{default:o(()=>[V(l(e.reverseSearchResult.latitude)+", "+l(e.reverseSearchResult.longitude),1)]),_:1})]),_:1})):I("",!0)]),_:1})}const K=C(G,[["render",H]]),Q=`<template>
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
`,vr={title:"Shared/Components/Autocompletes/AutocompleteAddress",component:S,tags:["autodocs"],argTypes:{"onUpdate:modelValue":{action:"update:modelValue"}}},d={args:{label:"Address"}},m={render:()=>R(L),parameters:{controls:{disable:!0},docs:{source:{code:Y}}}},u={render:()=>R(q),parameters:{controls:{disable:!0},docs:{source:{code:z}}}},p={render:()=>R(K),parameters:{controls:{disable:!0},docs:{source:{code:Q}}}},Vr=["Playground","Default","VariationEmpty","ReverseSearch"];var b,$,D;d.parameters={...d.parameters,docs:{...(b=d.parameters)==null?void 0:b.docs,source:{originalSource:`{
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
}`,...(P=(w=p.parameters)==null?void 0:w.docs)==null?void 0:P.source}}};export{m as Default,d as Playground,p as ReverseSearch,u as VariationEmpty,Vr as __namedExportsOrder,vr as default};
