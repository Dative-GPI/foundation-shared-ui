import{ag as b,r as v,c as V,ah as T,ao as F,ai as S,ak as s,b as l,ap as E,aq as R,B as _,s as k}from"./iframe-BH4-ANPI.js";import{a as C}from"./properties-Bh9z9y1n.js";import p from"./FSPlotPerField-BIe6wqtP.js";import{P as m}from"./charts-CcTvxvUc.js";import{_ as h}from"./FSButton-DJyeefwW.js";import{F as G}from"./FSCol-DN5hATBE.js";import{_ as I}from"./FSText-D6D59gb_.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSelectPlotPer-DZFv1-RI.js";import"./FSAutocompleteField-CcMI7B69.js";import"./FSSearchField-gHvTFjKN.js";import"./FSTextField-B_RoYreF.js";import"./FSBaseField-PjyyTPcu.js";import"./FSSpan-BL9yI-eD.js";import"./useBreakpoints-C_4cc6EY.js";import"./useSlots-DXLDqfrS.js";import"./FSRow-CYsqV3ei.js";import"./css-veo0I_SR.js";import"./useRules-BvF8CjO6.js";import"./useColors-b9iW5NUu.js";import"./VInput-CPA_bpAY.js";import"./VIcon-0QF0XkUq.js";import"./color-CVWm3h_d.js";import"./size-BHwM4Oob.js";import"./index-B-Qutnfi.js";import"./transition-DVqul4Lb.js";import"./density-ByJsg2Df.js";import"./attrs-MHE5gvkP.js";import"./VTextField-BKmxq8Su.js";import"./VField-CLgoD6OQ.js";import"./VLabel-B2MRPALN.js";import"./loader-DjrS8I41.js";import"./VProgressLinear-BCLY0ADM.js";import"./intersectionObserver-DaRZEz1_.js";import"./anchor-kKhaUkDv.js";import"./rounded-Bn7wwJ26.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DbarXfNY.js";import"./forwardRefs-C-GTDzx5.js";import"./index-TzuLTxkm.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-D8LmO9FI.js";import"./FSCard-BXDuTvED.js";import"./FSRouterLink-E2Jh4vVX.js";import"./VProgressCircular-C61OlY_a.js";import"./VDialog-lDljvBb2.js";import"./VOverlay-CzAD_2-G.js";import"./lazy-Bvwr_vlf.js";import"./router-DMfhxDrR.js";import"./scopeId-Bet7CSwW.js";import"./dialog-transition-7o-_ky7u.js";import"./FSSlideGroup-DVZUJeyr.js";import"./FSButtonNextIcon-DkBBy9zh.js";import"./VSlideGroup-zbbZ3Arp.js";import"./group-BP4wtDAl.js";import"./VSlideGroupItem-CxYvpGOv.js";import"./FSToggleSet-C1LMcdKe.js";import"./FSWrapGroup-BZ0pGfKS.js";import"./FSCheckbox--LTy2tYt.js";import"./FSIcon-BychSWsL.js";import"./VCheckboxBtn-D_5uOXkd.js";import"./VSelectionControl-CeGilEh2.js";import"./index-DWfEsNbz.js";import"./FSFadeOut-D8HC-V5G.js";import"./FSLoader-DQw6XwiG.js";import"./elevation-D74fCQWm.js";import"./FSRadio-ChWnAhXi.js";import"./VSelect-Bye9LVDc.js";import"./VList-BfbOr7JR.js";import"./border-fdcCeNVY.js";import"./variant-CApI8qPr.js";import"./VImg-CLc_QuuD.js";import"./VMenu-C1-24HG7.js";import"./filter-DRj73PIy.js";import"./enumTools-BEsapygt.js";import"./chartsTools-CG4mG8Ym.js";import"./applications-WAjZkOx7.js";import"./FSAutocompleteGrouping-CqfnbBw8.js";import"./useGroupings-BDZ_jHox.js";import"./composableFactory-C-_zaoeK.js";import"./base-Una2ec1U.js";import"./useAutocomplete-Dp5qjASd.js";import"./useCompositeValue-2r0BggVM.js";const D=b({name:"PlotPerFieldEmptiedPart",setup(){const e=v({plotPer:m.Grouping,groupingId:"1"}),o=V(()=>JSON.stringify(e.value));return{plotPer:e,valueLabel:o,onReset:()=>{e.value=null}}}});function L(e,o,r,z,O,A){return F(),S(G,null,{default:s(()=>[l(p,{clearable:!0,modelValue:e.plotPer,"onUpdate:modelValue":o[0]||(o[0]=x=>e.plotPer=x)},null,8,["modelValue"]),l(I,null,{default:s(()=>[E(R(e.$tr("ui.examples.value","Value: {0}",e.valueLabel)),1)]),_:1}),l(h,{label:e.$tr("ui.examples.reset","Reset"),onClick:e.onReset},null,8,["label","onClick"])]),_:1})}const N=T(D,[["render",L]]),$=`<template>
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
