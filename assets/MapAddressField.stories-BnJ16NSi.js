import{af as F,r as w,c as V,ak as v,ar as b,al as g,an as l,b as s,as as B,at as S,B as A,s as x}from"./iframe-N_eZX91G.js";import{a as R}from"./properties-BMq2UD_t.js";import{F as i}from"./FSMapAddressField-COlDDobZ.js";import{_}from"./FSRow-Cr7N7pe6.js";import{A as M}from"./address-CE2z3AEI.js";import{_ as E}from"./FSButton-Bwbj26pX.js";import{F as L}from"./FSCol-Bs5xjseE.js";import{_ as T}from"./FSText-BdWKA7sD.js";import"./preload-helper-Dp1pzeXC.js";import"./FSAutoCompleteAddress-wwCuKR5a.js";import"./FSAutocompleteField-BgS-1B-q.js";import"./FSSearchField-CItOGVfy.js";import"./FSTextField-e7WXZuTj.js";import"./FSBaseField-DuRXDtZI.js";import"./FSSpan-CxZdmX1U.js";import"./useBreakpoints-YVsobryZ.js";import"./useSlots-BQMmUBEX.js";import"./useRules-D7ZJnK71.js";import"./useColors-DCqw6_4O.js";import"./VInput-D5Ac0r-T.js";import"./VIcon-D9X-vKoW.js";import"./color-CcxwSv-O.js";import"./size-t5A3ubR6.js";import"./index-D7R-gjYM.js";import"./transition-CSCRBuTx.js";import"./density-CGzq8DKi.js";import"./attrs-MHE5gvkP.js";import"./VTextField-BVxLkhu_.js";import"./VField-DBuFvs83.js";import"./VLabel-6P2145jJ.js";import"./loader-CtezURM-.js";import"./VProgressLinear-DlbcXLFo.js";import"./intersectionObserver-BiGmHNAq.js";import"./anchor-D411j8ez.js";import"./rounded-sbOa14q5.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-C_bkVv5R.js";import"./forwardRefs-C-GTDzx5.js";import"./index-B9wc0nUu.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-DbR0BLEy.js";import"./FSCard-Ci3-P-3B.js";import"./FSRouterLink-DAiQaDKM.js";import"./css-B6jVcL5O.js";import"./VProgressCircular-CFEaSesD.js";import"./VDialog-D-eXikkp.js";import"./VOverlay-7lnC6GMd.js";import"./lazy-EebY3Qgy.js";import"./router-CNMQSaeg.js";import"./scopeId-DwtMSXKN.js";import"./dialog-transition-QRyaR1iR.js";import"./FSSlideGroup-CFQZMCd2.js";import"./FSButtonNextIcon-Cd2xWu1C.js";import"./VSlideGroup-DKKjo6Gh.js";import"./group-DGuShm_D.js";import"./VSlideGroupItem-B6mUn909.js";import"./FSToggleSet-gAQs2rm3.js";import"./FSWrapGroup-CnXU9up9.js";import"./FSCheckbox-CiqnKaCk.js";import"./FSIcon-CWXYB0Ys.js";import"./VCheckboxBtn-DJwN5vLT.js";import"./VSelectionControl-CIDpuITK.js";import"./index-BxcPz0vl.js";import"./FSFadeOut-AVZkGDTU.js";import"./FSLoader-Bi3O1pRM.js";import"./elevation-Bc4__Yqa.js";import"./FSRadio-DnEPaRAg.js";import"./VSelect-C2oiGim3.js";import"./VList-sLt6pqW9.js";import"./border-UxPqMvk7.js";import"./variant-9VfTcORH.js";import"./VImg-CaTLa4no.js";import"./VMenu-DH1VE8XG.js";import"./filter-DBFYps9W.js";import"./useAutocomplete-BGPmcUMb.js";import"./FSNumberField-DHdY2Uaa.js";import"./useCompositeValue-CebnBNam.js";import"./FSMap-CNNCsFRG.js";import"./FSDialog-61aAN8av.js";import"./map-CQrUkv1F.js";import"./rules-DQlUHQIj.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-CxJBuZjW.js";import"./times-CqUFey1a.js";import"./useDateFormat-BS7zDSFQ.js";import"./startOfDay-C4pDH4rb.js";const $=F({name:"MapAddressFieldEmptiedPart",setup(){const e=w(new M({placeId:"1",placeLabel:"Lyon",formattedAddress:"Lyon, France",locality:"Lyon",country:"France",latitude:45.75,longitude:4.85})),t=V(()=>e.value==null?"null":`${e.value.latitude}, ${e.value.longitude}`);return{address:e,valueLabel:t,onReset:()=>{e.value=null}}}});function h(e,t,r,D,P,O){return b(),g(L,null,{default:l(()=>[s(i,{label:e.$tr("ui.examples.address","Address"),icon:"mdi-map-marker",modelValue:e.address,"onUpdate:modelValue":t[0]||(t[0]=f=>e.address=f)},null,8,["label","modelValue"]),s(T,null,{default:l(()=>[B(S(e.$tr("ui.examples.value","Value: {0}",e.valueLabel)),1)]),_:1}),s(E,{label:e.$tr("ui.examples.reset","Reset"),onClick:e.onReset},null,8,["label","onClick"])]),_:1})}const k=v($,[["render",h]]),C=`<template>
  <FSCol>
    <FSMapAddressField
      :label="$tr('ui.examples.address', 'Address')"
      icon="mdi-map-marker"
      v-model="address"
    />
    <FSText>
      {{ $tr("ui.examples.value", "Value: {0}", valueLabel) }}
    </FSText>
    <FSButton
      :label="$tr('ui.examples.reset', 'Reset')"
      @click="onReset"
    />
  </FSCol>
</template>

<script lang="ts">
import { computed, defineComponent, ref } from "vue";

import { Address } from "@dative-gpi/foundation-shared-domain/models";

// Champ composé : vider une partie émet \`null\` et garde les autres affichées ; « Reset » (\`null\` venu du parent) vide
// tout le champ.
export default defineComponent({
  name: "MapAddressFieldEmptiedPart",
  setup() {
    const address = ref<Address | null>(new Address({
      placeId: "1",
      placeLabel: "Lyon",
      formattedAddress: "Lyon, France",
      locality: "Lyon",
      country: "France",
      latitude: 45.75,
      longitude: 4.85
    }));

    const valueLabel = computed((): string => address.value == null ? "null" : \`\${address.value.latitude}, \${address.value.longitude}\`);

    const onReset = (): void => {
      address.value = null;
    };

    return {
      address,
      valueLabel,
      onReset
    };
  }
});
<\/script>
`;x();const{expect:a}=__STORYBOOK_MODULE_TEST__,Vt={title:"Shared/Components/MapAddressField",component:i,tags:["autodocs"],args:{icon:"mdi-map-marker"},argTypes:{...R(i)}},o={args:{label:"",icon:"mdi-map-marker",color:"primary",modelValue:null},render:e=>F({components:{FSMapAddressField:i,FSRow:_},inheritAttrs:!1,setup(){return{args:e}},template:`
        <FSRow height="500px">
          <FSMapAddressField
            v-bind="args"
            v-model="args.modelValue"
          />
        </FSRow>
      `})},n={render:()=>A(k),parameters:{controls:{disable:!0},docs:{source:{code:C}}},play:async({canvas:e,userEvent:t})=>{const r=await e.findByDisplayValue("45.75");await t.clear(r),await a(e.getByText("Value: null")).toBeVisible(),await a(e.getByDisplayValue("4.85")).toBeVisible(),await t.type(r,"45.7"),await a(await e.findByText("Value: 45.7, 4.85",{},{timeout:3e3})).toBeVisible(),await t.click(e.getByRole("button",{name:"Reset"})),await a(await e.findByText("Value: null")).toBeVisible(),await a(r).toHaveValue(""),await a(e.queryByDisplayValue("4.85")).toBeNull()}},vt=["MapAddressField","EmptiedPart"];var p,m,d;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    label: "",
    icon: "mdi-map-marker",
    color: "primary",
    modelValue: null
  },
  render: (args) =>
    defineComponent({
      components: { 
        FSMapAddressField,
        FSRow
      },
      inheritAttrs: false,
      setup() {
        return { args };
      },
      template: \`
        <FSRow height="500px">
          <FSMapAddressField
            v-bind="args"
            v-model="args.modelValue"
          />
        </FSRow>
      \`,
    }),
}`,...(d=(m=o.parameters)==null?void 0:m.docs)==null?void 0:d.source}}};var u,c,y;n.parameters={...n.parameters,docs:{...(u=n.parameters)==null?void 0:u.docs,source:{originalSource:`{
  render: () => h(MapAddressFieldEmptiedPart),
  parameters: { controls: { disable: true }, docs: { source: { code: MapAddressFieldEmptiedPartSource } } },
  play: async ({ canvas, userEvent }) => {
    const latitude = await canvas.findByDisplayValue("45.75");
    await userEvent.clear(latitude);
    await expect(canvas.getByText("Value: null")).toBeVisible();
    await expect(canvas.getByDisplayValue("4.85")).toBeVisible();
    await userEvent.type(latitude, "45.7");
    await expect(await canvas.findByText("Value: 45.7, 4.85", {}, { timeout: 3000 })).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Reset" }));
    await expect(await canvas.findByText("Value: null")).toBeVisible();
    await expect(latitude).toHaveValue("");
    await expect(canvas.queryByDisplayValue("4.85")).toBeNull();
  }
}`,...(y=(c=n.parameters)==null?void 0:c.docs)==null?void 0:y.source}}};export{n as EmptiedPart,o as MapAddressField,vt as __namedExportsOrder,Vt as default};
