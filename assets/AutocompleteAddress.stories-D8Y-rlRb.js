import{ag as h,r as i,al as C,as as c,am as f,ao as o,b as n,at as V,au as l,ar as I,B as R}from"./iframe-CHdT1Dsh.js";import{F as S,u as k}from"./FSAutoCompleteAddress-Jkh9AB_K.js";import{A as y}from"./address-CE2z3AEI.js";import{F as A}from"./FSCol-TykoByYv.js";import{_ as g}from"./FSText-jkujOz3O.js";import"./preload-helper-Dp1pzeXC.js";import"./FSAutocompleteField-X1icxEVX.js";import"./FSSearchField-BqmCCG5j.js";import"./FSTextField-BMT2L2o3.js";import"./FSBaseField-BiUOwbOl.js";import"./FSSpan-DOgtGiXg.js";import"./useSlots-C9B7MCtF.js";import"./useTextFonts-CWMYelCo.js";import"./useBreakpoints-DPNULOQ8.js";import"./FSRow-C4Mzg3R8.js";import"./css-D4F6Be9X.js";import"./useRules-BvobiXJL.js";import"./useColors-DcO9tLdB.js";import"./VInput-mSPIOScr.js";import"./VIcon-B6j4Vz2Z.js";import"./color-DRFkTEW5.js";import"./size-BDsGud4c.js";import"./index-CBbud8R4.js";import"./transition-DigiY9AW.js";import"./density-nJawhpsL.js";import"./FSButton-DE2717xg.js";import"./FSRouterLink-5wM8jwoh.js";import"./FSIcon-CVpC2YIh.js";import"./FSCard-DR1Ecsgv.js";import"./VProgressCircular-Dg1_B1gU.js";import"./intersectionObserver-BeJ1z5HJ.js";import"./attrs-MHE5gvkP.js";import"./VTextField-CjpJLxZ7.js";import"./VField-Dc79OTNM.js";import"./VLabel-Cv-ZJtce.js";import"./loader-DZ3h9BHh.js";import"./VProgressLinear-BeudnimG.js";import"./anchor-B4n-pRPM.js";import"./rounded-CgkkBhiK.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-Ddjv852W.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BK0plS3N.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-BHCNP743.js";import"./VDialog-Dcwh8kk_.js";import"./VOverlay-vdqufRfq.js";import"./lazy-DjLRdmY-.js";import"./router-BJ_66DnL.js";import"./scopeId-Bzd1ySwb.js";import"./dialog-transition-CIn-DG6_.js";import"./FSSlideGroup-DdW0G3s5.js";import"./FSButtonNextIcon-C1m9zoxz.js";import"./VSlideGroup-DnKj0cO9.js";import"./group-BLl2H1a5.js";import"./VSlideGroupItem-ClF-3XfQ.js";import"./FSToggleSet-B1k-Lysj.js";import"./FSWrapGroup-DyMG4Rgn.js";import"./FSCheckbox--TL5otHD.js";import"./VCheckboxBtn-mMMLpdfE.js";import"./VSelectionControl-CShT1_dL.js";import"./index-YDQUipiA.js";import"./FSFadeOut-CmTR45D5.js";import"./FSLoader-DV8SqFEO.js";import"./elevation-CjaLGctB.js";import"./FSRadio-EnvGNsmy.js";import"./VSelect-BpH0aFN0.js";import"./VList-D899alZ5.js";import"./border-dd7fQwHN.js";import"./variant-CusdPm6l.js";import"./VImg-yNZvnhdu.js";import"./VMenu-BjTgnYuc.js";import"./filter-sc8W92y7.js";import"./useAutocomplete-LUxMX_AE.js";const B=h({name:"AutocompleteAddressDefault",setup(){const e=i(new y({placeId:"ChIJg7vu-43P9EcRRNrbyDxFMDY",placeLabel:"Dative, Rue de Norvège, Colombier-Saugnieu, France",formattedAddress:" 100 Rue de Norvège, 69125 Colombier-Saugnieu",locality:"Colombier-Saugnieu",country:"France",latitude:45.711741,longitude:5.071675}));return{Address:y,modelValue:e}}});function J(e,r,s,v,t,F){return c(),f(A,null,{default:o(()=>[n(S,{modelValue:e.modelValue,"onUpdate:modelValue":r[0]||(r[0]=a=>e.modelValue=a)},null,8,["modelValue"])]),_:1})}const L=C(B,[["render",J]]),Y=`<template>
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
