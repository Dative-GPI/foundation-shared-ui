import{ag as F,r as w,c as V,ah as v,ao as g,ai as b,ak as l,b as s,ap as B,aq as S,B as A,s as x}from"./iframe-BjKqRKjf.js";import{a as R}from"./properties-Bh9z9y1n.js";import{F as n}from"./FSMapAddressField-Ccgou5p9.js";import{_}from"./FSRow-db5Savue.js";import{A as M}from"./address-CE2z3AEI.js";import{_ as h}from"./FSButton-C7hepGYw.js";import{F as E}from"./FSCol-CCdNWctZ.js";import{_ as L}from"./FSText-59EQn7HA.js";import"./preload-helper-Dp1pzeXC.js";import"./FSAutoCompleteAddress-CCLotsB9.js";import"./FSAutocompleteField-B3KOdSOy.js";import"./FSSearchField-BSh1OvWk.js";import"./FSTextField-pnRmGB5F.js";import"./FSBaseField-DhCOOgo7.js";import"./FSSpan-CptWd6s3.js";import"./useBreakpoints-DAjHR5jx.js";import"./useSlots-_VsQYTYt.js";import"./useColors-8Q79w0Aq.js";import"./useRules-DJ48aKeo.js";import"./attrs-MHE5gvkP.js";import"./VTextField-Brq70SAH.js";import"./VField-Cj8DvyzI.js";import"./index-DLxzKD-b.js";import"./transition-DYJ_HvHG.js";import"./VLabel-CFp-shOv.js";import"./VInput-CHGPHqv7.js";import"./VIcon-BFBF-o8D.js";import"./color-DQV-D7Li.js";import"./size-Dz1OuoDj.js";import"./density-DFlYXXFG.js";import"./loader-CbmABDgj.js";import"./VProgressLinear-BhuvWe8g.js";import"./intersectionObserver-CnXGshdi.js";import"./anchor-yCZ_Od4W.js";import"./rounded-ClhruRe4.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-p-48zu_S.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Dx9YzAaq.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-0RgV_d43.js";import"./FSCard-QsgI82m7.js";import"./FSRouterLink-DR1lI0mp.js";import"./css-CxSVYPaV.js";import"./VProgressCircular-BM9FaBBs.js";import"./VDialog-BLv1Vj66.js";import"./VOverlay-hGfTeV9J.js";import"./lazy-nedrOgTl.js";import"./router-r_MgOrPY.js";import"./scopeId-Dw-daf99.js";import"./dialog-transition-C2nmxwe8.js";import"./FSSlideGroup-CYz0MAee.js";import"./FSButtonNextIcon-CT3FvmZ0.js";import"./VSlideGroup-gFlpt_9Z.js";import"./group-B6tWHnpc.js";import"./VSlideGroupItem-CzNvuByq.js";import"./FSToggleSet-OnPsv24d.js";import"./FSWrapGroup-ygtgCwxo.js";import"./FSCheckbox-Dpwr0o8F.js";import"./FSIcon-DiTzNv1a.js";import"./VCheckboxBtn-DMPd840T.js";import"./VSelectionControl-CGZPy1gn.js";import"./index-7YoCBqbs.js";import"./FSFadeOut-rsE1CZRl.js";import"./FSLoader-DTUki_Gf.js";import"./elevation-hXkfG4lr.js";import"./FSRadio-aKFkhZan.js";import"./VSelect-5dwQB3qd.js";import"./VList-BbIEK9ZW.js";import"./border-DpMXtjfv.js";import"./variant-KYUdknnb.js";import"./VImg-C0lXfi3g.js";import"./VMenu-DdrBH4Pw.js";import"./filter-B9bwBNhR.js";import"./useAutocomplete-EWjgsl8C.js";import"./FSNumberField-C_8MF1PI.js";import"./useCompositeValue-BG_rJNUC.js";import"./FSMap-DDCTxK0v.js";import"./FSDialog-CILIKuF_.js";import"./map-B1EyTHGK.js";import"./rules-CAloxzh3.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-BsLgJyQW.js";import"./times-CqUFey1a.js";import"./useDateFormat-k403Fmas.js";import"./startOfDay-C4pDH4rb.js";const T=F({name:"MapAddressFieldEmptiedPart",setup(){const e=w(new M({placeId:"1",placeLabel:"Lyon",formattedAddress:"Lyon, France",locality:"Lyon",country:"France",latitude:45.75,longitude:4.85})),t=V(()=>e.value==null?"null":`${e.value.latitude}, ${e.value.longitude}`);return{address:e,valueLabel:t,onReset:()=>{e.value=null}}}});function $(e,t,r,D,P,O){return g(),b(E,null,{default:l(()=>[s(n,{label:e.$tr("ui.examples.address","Address"),icon:"mdi-map-marker",modelValue:e.address,"onUpdate:modelValue":t[0]||(t[0]=f=>e.address=f)},null,8,["label","modelValue"]),s(L,null,{default:l(()=>[B(S(e.$tr("ui.examples.value","Value: {0}",e.valueLabel)),1)]),_:1}),s(h,{label:e.$tr("ui.examples.reset","Reset"),onClick:e.onReset},null,8,["label","onClick"])]),_:1})}const k=v(T,[["render",$]]),C=`<template>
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
