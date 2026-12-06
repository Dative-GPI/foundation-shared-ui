import{ag as b,r as v,c as V,ah as T,ao as F,ai as S,ak as s,b as l,ap as E,aq as R,B as _,s as k}from"./iframe-DbScePhi.js";import{a as C}from"./properties-Bh9z9y1n.js";import p from"./FSPlotPerField-CBXZmEo6.js";import{P as m}from"./charts-CcTvxvUc.js";import{_ as h}from"./FSButton-NYV3j1zR.js";import{F as G}from"./FSCol-CKZq2EvR.js";import{_ as I}from"./FSText-DzRySWY-.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSelectPlotPer-BNRbk_ic.js";import"./FSAutocompleteField-D6EiwdkD.js";import"./FSSearchField-CtgYz-8J.js";import"./FSTextField-DAhXrncv.js";import"./FSBaseField-DzYnv8zZ.js";import"./FSSpan-BessVZtE.js";import"./useBreakpoints-CRuIxWVI.js";import"./useSlots-B0rU1NU8.js";import"./FSRow-KxCttluq.js";import"./css-DFC7C-8P.js";import"./useRules-Cw6e8bKE.js";import"./useColors-DZetX1di.js";import"./VInput-DVgxgI8E.js";import"./VIcon-De6Wyq1X.js";import"./color-C3mQ4Jzq.js";import"./size-Dkp-BpgF.js";import"./index-BdAzZl9u.js";import"./transition-DsZ9EWaT.js";import"./density-DMBPOIZc.js";import"./attrs-MHE5gvkP.js";import"./VTextField-CwsUju1E.js";import"./VField-Oo4CAk2V.js";import"./VLabel-DrK9rMMS.js";import"./loader-DIj_MF76.js";import"./VProgressLinear-9L4zY-d0.js";import"./intersectionObserver-ze4CBjuC.js";import"./anchor-C1eEl0Tq.js";import"./rounded-lfFEd5Ga.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DsF6priO.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BZ2Mj75K.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-DVmLqF-5.js";import"./FSCard-BBWKVJLI.js";import"./FSRouterLink-TpoWe-yy.js";import"./VProgressCircular-CAc1zZbz.js";import"./VDialog-BGeWwdJM.js";import"./VOverlay-DYBz3pC5.js";import"./lazy-bFrQcmNr.js";import"./router-BkDkTpUB.js";import"./scopeId-GFUAXvVa.js";import"./dialog-transition-DpLZ7r1P.js";import"./FSSlideGroup-C3N-weAx.js";import"./FSButtonNextIcon-CgYSwBxW.js";import"./VSlideGroup-D93dHD5J.js";import"./group-DKKhCp81.js";import"./VSlideGroupItem-DWoeHNgx.js";import"./FSToggleSet-Bnv2wZQl.js";import"./FSWrapGroup-BiDnmmt1.js";import"./FSCheckbox-BSVS-zvf.js";import"./FSIcon-wxqPtTHy.js";import"./VCheckboxBtn-CN8MxMVC.js";import"./VSelectionControl-C1HjXDoT.js";import"./index-loGY-G00.js";import"./FSFadeOut-B6BfkPSn.js";import"./FSLoader-CwWJAzCZ.js";import"./elevation-BrfciMWJ.js";import"./FSRadio-CElRSnBQ.js";import"./VSelect-DzmVQVhG.js";import"./VList-DcI0WT_M.js";import"./border-Cf6HGaa6.js";import"./variant-CB4J1Ndf.js";import"./VImg-DyQAr-SV.js";import"./VMenu-WJAo7GY6.js";import"./filter-NGZk1QP9.js";import"./enumTools-BEsapygt.js";import"./chartsTools-CkHIzpXz.js";import"./applications-WAjZkOx7.js";import"./FSAutocompleteGrouping-BQHGB6Ky.js";import"./useGroupings-B1P6kmlF.js";import"./composableFactory-P9GjfhWc.js";import"./base-Bhl0EBuN.js";import"./useAutocomplete-CUHwkXz6.js";import"./useCompositeValue-ofRAbK0t.js";const D=b({name:"PlotPerFieldEmptiedPart",setup(){const e=v({plotPer:m.Grouping,groupingId:"1"}),o=V(()=>JSON.stringify(e.value));return{plotPer:e,valueLabel:o,onReset:()=>{e.value=null}}}});function L(e,o,r,z,O,A){return F(),S(G,null,{default:s(()=>[l(p,{clearable:!0,modelValue:e.plotPer,"onUpdate:modelValue":o[0]||(o[0]=x=>e.plotPer=x)},null,8,["modelValue"]),l(I,null,{default:s(()=>[E(R(e.$tr("ui.examples.value","Value: {0}",e.valueLabel)),1)]),_:1}),l(h,{label:e.$tr("ui.examples.reset","Reset"),onClick:e.onReset},null,8,["label","onClick"])]),_:1})}const N=T(D,[["render",L]]),$=`<template>
  <FSCol>
    <FSPlotPerField
      :clearable="true"
      v-model="plotPer"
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

import { PlotPer } from "@dative-gpi/foundation-shared-domain/enums";

// Champ composé : « Personalized » sans groupement n'est pas une valeur (\`null\`), le mode reste affiché ; « Reset »
// (\`null\` venu du parent) vide tout le champ.
export default defineComponent({
  name: "PlotPerFieldEmptiedPart",
  setup() {
    const plotPer = ref<{ plotPer: PlotPer, groupingId: string | null } | null>({ plotPer: PlotPer.Grouping, groupingId: "1" });

    const valueLabel = computed((): string => JSON.stringify(plotPer.value));

    const onReset = (): void => {
      plotPer.value = null;
    };

    return {
      plotPer,
      valueLabel,
      onReset
    };
  }
});
<\/script>
`;k();const{expect:t,within:q}=__STORYBOOK_MODULE_TEST__,yt={title:"Core/Components/Fields/PlotPerField",component:p,tags:["autodocs"],argTypes:{...C(p)}},i={args:{modelValue:{plotPer:m.Device,groupingId:null}}},a={args:{hidePlotPer:!0,modelValue:{plotPer:m.Grouping,groupingId:"1"}},play:async({canvas:e})=>{await t(await e.findByText("Grouping 1")).toBeVisible(),await t(e.queryByText("Personalized")).toBeNull()}},n={render:()=>_(N),parameters:{controls:{disable:!0},docs:{source:{code:$}}},play:async({canvas:e,canvasElement:o,userEvent:r})=>{await t(await e.findByText("Grouping 1")).toBeVisible(),await r.click([...o.querySelectorAll(".mdi-close")].at(-1).closest("button")),await t(await e.findByText("Value: null")).toBeVisible(),await t(e.getByText("Personalized")).toBeVisible(),await r.click(e.getAllByRole("combobox")[1]),await r.click(await q(o.ownerDocument.body).findByText("Grouping 2")),await t(await e.findByText('Value: {"plotPer":6,"groupingId":"2"}')).toBeVisible(),await r.click(e.getByRole("button",{name:"Reset"})),await t(await e.findByText("Value: null")).toBeVisible(),await t(e.queryByText("Personalized")).toBeNull()}},wt=["Default","HidePlotPer","EmptiedPart"];var u,c,d;i.parameters={...i.parameters,docs:{...(u=i.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    modelValue: { plotPer: PlotPer.Device, groupingId: null }
  }
}`,...(d=(c=i.parameters)==null?void 0:c.docs)==null?void 0:d.source}}};var P,g,f;a.parameters={...a.parameters,docs:{...(P=a.parameters)==null?void 0:P.docs,source:{originalSource:`{
  args: {
    hidePlotPer: true,
    modelValue: { plotPer: PlotPer.Grouping, groupingId: "1" }
  },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText("Grouping 1")).toBeVisible();
    await expect(canvas.queryByText("Personalized")).toBeNull();
  }
}`,...(f=(g=a.parameters)==null?void 0:g.docs)==null?void 0:f.source}}};var B,y,w;n.parameters={...n.parameters,docs:{...(B=n.parameters)==null?void 0:B.docs,source:{originalSource:`{
  render: () => h(PlotPerFieldEmptiedPart),
  parameters: { controls: { disable: true }, docs: { source: { code: PlotPerFieldEmptiedPartSource } } },
  play: async ({ canvas, canvasElement, userEvent }) => {
    await expect(await canvas.findByText("Grouping 1")).toBeVisible();
    // Le bouton d'effacement du groupement, le second champ.
    await userEvent.click([...canvasElement.querySelectorAll(".mdi-close")].at(-1)!.closest("button")!);
    await expect(await canvas.findByText("Value: null")).toBeVisible();
    await expect(canvas.getByText("Personalized")).toBeVisible();
    await userEvent.click(canvas.getAllByRole("combobox")[1]);
    // Les éléments du menu de FSAutocompleteField n'ont pas le rôle \`option\` : on les trouve par leur texte.
    await userEvent.click(await within(canvasElement.ownerDocument.body).findByText("Grouping 2"));
    await expect(await canvas.findByText('Value: {"plotPer":6,"groupingId":"2"}')).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Reset" }));
    await expect(await canvas.findByText("Value: null")).toBeVisible();
    await expect(canvas.queryByText("Personalized")).toBeNull();
  }
}`,...(w=(y=n.parameters)==null?void 0:y.docs)==null?void 0:w.source}}};export{i as Default,n as EmptiedPart,a as HidePlotPer,wt as __namedExportsOrder,yt as default};
