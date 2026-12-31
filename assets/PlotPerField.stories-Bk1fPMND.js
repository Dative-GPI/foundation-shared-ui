import{ah as b,r as v,c as V,am as T,at as F,an as S,ap as s,b as l,au as E,av as R,B as _,s as k}from"./iframe-CBSP965r.js";import{a as C}from"./properties-BMq2UD_t.js";import p from"./FSPlotPerField-ClMMYOde.js";import{P as m}from"./charts-CcTvxvUc.js";import{_ as h}from"./FSButton-CYG9BlzJ.js";import{F as G}from"./FSCol-C6hAAl5_.js";import{_ as I}from"./FSText-al-eTlJz.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSelectPlotPer-CdTDA37R.js";import"./FSAutocompleteField-CoqQ-U1L.js";import"./FSSearchField-C2-W5Czl.js";import"./FSTextField-bvyGMNxG.js";import"./FSBaseField-iElY2A4s.js";import"./FSSpan-YX63x6Ec.js";import"./useSlots-CoufHin3.js";import"./useTextFonts-C3Na6Fk5.js";import"./useBreakpoints-5qf3p28L.js";import"./FSRow-BKKDkAVt.js";import"./css-CZjRhrIJ.js";import"./useRules-DHEvbS3S.js";import"./useColors-B9Ga33B2.js";import"./VInput-BVzWMLQy.js";import"./VIcon-DdkXg_v-.js";import"./color-D1yWOD9O.js";import"./size-BueL-okc.js";import"./index-DMtYqd5e.js";import"./transition-DHheypKH.js";import"./density-2fyjpbgA.js";import"./attrs-MHE5gvkP.js";import"./VTextField-NL2NxOef.js";import"./VField-BmagWA9R.js";import"./VLabel-BOd7wQti.js";import"./loader-6RlyesZp.js";import"./VProgressLinear-CtWTcz5x.js";import"./intersectionObserver-C9Rszfpe.js";import"./anchor-CcvQLfZ_.js";import"./rounded-CvjzUscB.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-BJhUJ9cQ.js";import"./forwardRefs-C-GTDzx5.js";import"./index-CtBmc7AS.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-hwPkcA2U.js";import"./FSCard-Du7tz7Zp.js";import"./FSRouterLink-BSvu3ADS.js";import"./VProgressCircular-PvWtt3gy.js";import"./VDialog-B7LUOe3Y.js";import"./VOverlay-HjrGNQ60.js";import"./lazy-BJeLx-0v.js";import"./router-Bz2Ev0be.js";import"./scopeId-DtteNiQB.js";import"./dialog-transition-zJH15o0d.js";import"./FSSlideGroup-CfR2b6Zk.js";import"./FSButtonNextIcon-oIxmMABG.js";import"./VSlideGroup-BHwcKWNJ.js";import"./group-CgvxjNTS.js";import"./VSlideGroupItem-BLzbx9_T.js";import"./FSToggleSet-LhM5myRm.js";import"./FSWrapGroup-DAG8KBSw.js";import"./FSCheckbox-Bzy5CU0a.js";import"./FSIcon-BX4CHYfq.js";import"./VCheckboxBtn-WYe6H9eF.js";import"./VSelectionControl-DPXMyEEO.js";import"./index-ALzfwDaQ.js";import"./FSFadeOut-YGyWmHQL.js";import"./FSLoader-DZ4iOeM7.js";import"./elevation-DcLv3nwd.js";import"./FSRadio-BFgghQEm.js";import"./VSelect-wYGUmG8B.js";import"./VList-BAgZ15fx.js";import"./border-Dy1r9YLN.js";import"./variant-DDZTu_MN.js";import"./VImg-CfkcXqpR.js";import"./VMenu-bmi8pWVg.js";import"./filter-DVvxZtTd.js";import"./enumTools-BEsapygt.js";import"./chartsTools-KFOTxkYW.js";import"./applications-WAjZkOx7.js";import"./FSAutocompleteGrouping-3D_UQSV6.js";import"./useGroupings-D5G-tFXD.js";import"./composableFactory-CZKaiH44.js";import"./base-DmUoVSbk.js";import"./useAutocomplete-DtvQAgcc.js";import"./useCompositeValue-Bja54LDy.js";const D=b({name:"PlotPerFieldEmptiedPart",setup(){const e=v({plotPer:m.Grouping,groupingId:"1"}),o=V(()=>JSON.stringify(e.value));return{plotPer:e,valueLabel:o,onReset:()=>{e.value=null}}}});function L(e,o,r,O,q,A){return F(),S(G,null,{default:s(()=>[l(p,{clearable:!0,modelValue:e.plotPer,"onUpdate:modelValue":o[0]||(o[0]=x=>e.plotPer=x)},null,8,["modelValue"]),l(I,null,{default:s(()=>[E(R(e.$tr("ui.examples.value","Value: {0}",e.valueLabel)),1)]),_:1}),l(h,{label:e.$tr("ui.examples.reset","Reset"),onClick:e.onReset},null,8,["label","onClick"])]),_:1})}const N=T(D,[["render",L]]),$=`<template>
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
`;k();const{expect:t,within:z}=__STORYBOOK_MODULE_TEST__,wt={title:"Core/Components/Fields/PlotPerField",component:p,tags:["autodocs"],argTypes:{...C(p)}},i={args:{modelValue:{plotPer:m.Device,groupingId:null}}},a={args:{hidePlotPer:!0,modelValue:{plotPer:m.Grouping,groupingId:"1"}},play:async({canvas:e})=>{await t(await e.findByText("Grouping 1")).toBeVisible(),await t(e.queryByText("Personalized")).toBeNull()}},n={render:()=>_(N),parameters:{controls:{disable:!0},docs:{source:{code:$}}},play:async({canvas:e,canvasElement:o,userEvent:r})=>{await t(await e.findByText("Grouping 1")).toBeVisible(),await r.click([...o.querySelectorAll(".mdi-close")].at(-1).closest("button")),await t(await e.findByText("Value: null")).toBeVisible(),await t(e.getByText("Personalized")).toBeVisible(),await r.click(e.getAllByRole("combobox")[1]),await r.click(await z(o.ownerDocument.body).findByText("Grouping 2")),await t(await e.findByText('Value: {"plotPer":6,"groupingId":"2"}')).toBeVisible(),await r.click(e.getByRole("button",{name:"Reset"})),await t(await e.findByText("Value: null")).toBeVisible(),await t(e.queryByText("Personalized")).toBeNull()}},xt=["Default","HidePlotPer","EmptiedPart"];var u,c,d;i.parameters={...i.parameters,docs:{...(u=i.parameters)==null?void 0:u.docs,source:{originalSource:`{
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
}`,...(w=(y=n.parameters)==null?void 0:y.docs)==null?void 0:w.source}}};export{i as Default,n as EmptiedPart,a as HidePlotPer,xt as __namedExportsOrder,wt as default};
