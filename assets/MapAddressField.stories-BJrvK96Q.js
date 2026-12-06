import{ag as F,r as w,c as V,ah as v,ao as g,ai as b,ak as l,b as s,ap as B,aq as S,B as A,s as x}from"./iframe-Bao-OUmR.js";import{a as R}from"./properties-Bh9z9y1n.js";import{F as n}from"./FSMapAddressField-DnArepvg.js";import{_}from"./FSRow-CuOoJEzT.js";import{A as M}from"./address-CE2z3AEI.js";import{_ as h}from"./FSButton-3JpaznIr.js";import{F as E}from"./FSCol-SbtrZ6o0.js";import{_ as L}from"./FSText-CukNoJWl.js";import"./preload-helper-Dp1pzeXC.js";import"./FSAutoCompleteAddress-DLOW4buQ.js";import"./FSAutocompleteField-BzzCoNVh.js";import"./FSSearchField-65xHPwn8.js";import"./FSTextField-BZNWBAs9.js";import"./FSBaseField-BbSOz2li.js";import"./FSSpan-CTB0u2bP.js";import"./useBreakpoints-DDDHtjoh.js";import"./useSlots-CUugBx_z.js";import"./useRules-Bb6RMKS4.js";import"./useColors-Cp5QIfjM.js";import"./VInput-Cw97jCaM.js";import"./VIcon-Cn-eaUuZ.js";import"./color-DI0vkQ8V.js";import"./size-C7C4LaU-.js";import"./index-DQ9etba8.js";import"./transition-Fuy7__FD.js";import"./density-CN0LT2zM.js";import"./attrs-MHE5gvkP.js";import"./VTextField-C4ZyHKKV.js";import"./VField-DzAPgObk.js";import"./VLabel-zSl7MVbt.js";import"./loader-DR1JE9xS.js";import"./VProgressLinear-DbgvSCGy.js";import"./intersectionObserver-DGaMNDBi.js";import"./anchor-BrmyqoI7.js";import"./rounded-Cd5QwxpS.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DmdTxOs3.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BZl4WbYa.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-BIBlUUJt.js";import"./FSCard-EzdnbMrk.js";import"./FSRouterLink-Dv5nvmjp.js";import"./css-DKar_vS8.js";import"./VProgressCircular-Chfbgu5C.js";import"./VDialog-jBjntKK6.js";import"./VOverlay-EP7_lMHl.js";import"./lazy-Dk1T64JE.js";import"./router-CvR4Pr1D.js";import"./scopeId-Cretrb9o.js";import"./dialog-transition-jYHnbbcQ.js";import"./FSSlideGroup-DcWNaZkM.js";import"./FSButtonNextIcon-CUpRrQIt.js";import"./VSlideGroup-2i2Y0TrG.js";import"./group-DkLTWEKd.js";import"./VSlideGroupItem-DshMSwMe.js";import"./FSToggleSet-ChqoEKo4.js";import"./FSWrapGroup-hHTYSIZN.js";import"./FSCheckbox-YC3wt3U4.js";import"./FSIcon-DqizC1PF.js";import"./VCheckboxBtn-CyhrJNa4.js";import"./VSelectionControl-In0ShSlr.js";import"./index-Cpy24sHI.js";import"./FSFadeOut-D7EOxyM8.js";import"./FSLoader-OcbnccS_.js";import"./elevation-Dkr9eXxt.js";import"./FSRadio-aqFTgMzL.js";import"./VSelect-BTAfT0ys.js";import"./VList-C3i2hOlZ.js";import"./border-DA_O84aK.js";import"./variant-B5ExPrKg.js";import"./VImg-CQioRkJR.js";import"./VMenu-DVhGAwnD.js";import"./filter-Bpso-QQ9.js";import"./useAutocomplete-LsiBZwHU.js";import"./FSNumberField-CychDMfR.js";import"./useCompositeValue-CI07F9vJ.js";import"./FSMap-Bmdpx2Vf.js";import"./FSDialog-Dfk9eg7w.js";import"./map-CZNYXXfs.js";import"./rules-DjD-gGyG.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-ZpC19C2_.js";import"./times-CqUFey1a.js";import"./useDateFormat-B5LFD7Tl.js";import"./startOfDay-C4pDH4rb.js";const T=F({name:"MapAddressFieldEmptiedPart",setup(){const e=w(new M({placeId:"1",placeLabel:"Lyon",formattedAddress:"Lyon, France",locality:"Lyon",country:"France",latitude:45.75,longitude:4.85})),t=V(()=>e.value==null?"null":`${e.value.latitude}, ${e.value.longitude}`);return{address:e,valueLabel:t,onReset:()=>{e.value=null}}}});function $(e,t,r,D,P,O){return g(),b(E,null,{default:l(()=>[s(n,{label:e.$tr("ui.examples.address","Address"),icon:"mdi-map-marker",modelValue:e.address,"onUpdate:modelValue":t[0]||(t[0]=f=>e.address=f)},null,8,["label","modelValue"]),s(L,null,{default:l(()=>[B(S(e.$tr("ui.examples.value","Value: {0}",e.valueLabel)),1)]),_:1}),s(h,{label:e.$tr("ui.examples.reset","Reset"),onClick:e.onReset},null,8,["label","onClick"])]),_:1})}const k=v(T,[["render",$]]),C=`<template>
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
`;x();const{expect:a}=__STORYBOOK_MODULE_TEST__,Vt={title:"Shared/Components/MapAddressField",component:n,tags:["autodocs"],args:{icon:"mdi-map-marker"},argTypes:{...R(n)}},o={args:{label:"",icon:"mdi-map-marker",color:"primary",modelValue:null},render:e=>F({components:{FSMapAddressField:n,FSRow:_},inheritAttrs:!1,setup(){return{args:e}},template:`
        <FSRow height="500px">
          <FSMapAddressField
            v-bind="args"
            v-model="args.modelValue"
          />
        </FSRow>
      `})},i={render:()=>A(k),parameters:{controls:{disable:!0},docs:{source:{code:C}}},play:async({canvas:e,userEvent:t})=>{const r=await e.findByDisplayValue("45.75");await t.clear(r),await a(e.getByText("Value: null")).toBeVisible(),await a(e.getByDisplayValue("4.85")).toBeVisible(),await t.type(r,"45.7"),await a(await e.findByText("Value: 45.7, 4.85",{},{timeout:3e3})).toBeVisible(),await t.click(e.getByRole("button",{name:"Reset"})),await a(await e.findByText("Value: null")).toBeVisible(),await a(r).toHaveValue(""),await a(e.queryByDisplayValue("4.85")).toBeNull()}},vt=["MapAddressField","EmptiedPart"];var p,m,d;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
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
}`,...(d=(m=o.parameters)==null?void 0:m.docs)==null?void 0:d.source}}};var u,c,y;i.parameters={...i.parameters,docs:{...(u=i.parameters)==null?void 0:u.docs,source:{originalSource:`{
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
}`,...(y=(c=i.parameters)==null?void 0:c.docs)==null?void 0:y.source}}};export{i as EmptiedPart,o as MapAddressField,vt as __namedExportsOrder,Vt as default};
