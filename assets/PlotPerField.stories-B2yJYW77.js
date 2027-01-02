import{ah as b,r as v,c as V,am as T,at as F,an as S,ap as s,b as l,au as E,av as R,B as _,s as k}from"./iframe-DMYeYGUI.js";import{a as C}from"./properties-BMq2UD_t.js";import p from"./FSPlotPerField-Da09BLgi.js";import{P as m}from"./charts-CcTvxvUc.js";import{_ as h}from"./FSButton-ByS4w4re.js";import{F as G}from"./FSCol-BAoOJJGY.js";import{_ as I}from"./FSText-DtkbyUf5.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSelectPlotPer-DASGr-Ii.js";import"./FSAutocompleteField-rygul7K9.js";import"./FSSearchField-l5YQYjLe.js";import"./FSTextField-BtIgteeK.js";import"./FSBaseField-B_yJFUU3.js";import"./FSSpan-x0yq0j6-.js";import"./useSlots-B3T6hWKP.js";import"./useTextFonts-Ct4rkgZa.js";import"./useBreakpoints-BF_J-0dC.js";import"./FSRow-C_o03QhH.js";import"./css-BLbJ5VdS.js";import"./useRules-C1gKk26w.js";import"./useColors-DPZe6YlA.js";import"./VInput-DZksS4DW.js";import"./VIcon-BdErpwYE.js";import"./color-pvObJoDH.js";import"./size-CWiToH8d.js";import"./index-CpWU_abl.js";import"./transition-DgG61vSp.js";import"./density-bXHmPrqM.js";import"./attrs-MHE5gvkP.js";import"./VTextField-CDFGwWVn.js";import"./VField-JoPUEgRG.js";import"./VLabel-A79vZljK.js";import"./loader-S--ZLSFc.js";import"./VProgressLinear-DNccTdjZ.js";import"./intersectionObserver-CPraYNp9.js";import"./anchor-BY-X7c2p.js";import"./rounded-BH-_3Qwa.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-Cyb3hRku.js";import"./forwardRefs-C-GTDzx5.js";import"./index-ChzSqQ1s.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-CEwevAbt.js";import"./FSCard-BT4pBvj7.js";import"./FSRouterLink-BAtKjC-j.js";import"./VProgressCircular-tUgnyFMv.js";import"./VDialog-DGvQS_6q.js";import"./VOverlay-BU23YekE.js";import"./lazy-BMi9WkTF.js";import"./router-DbTamx6a.js";import"./scopeId-DKvIwVra.js";import"./dialog-transition-BwFOtVkb.js";import"./FSSlideGroup-DQMZPUqQ.js";import"./FSButtonNextIcon-DK23asq4.js";import"./VSlideGroup-trmmPi5N.js";import"./group-wHAUaqiu.js";import"./VSlideGroupItem-GjbaJINH.js";import"./FSToggleSet-C0Aunw5S.js";import"./FSWrapGroup-DaM_tMpK.js";import"./FSCheckbox-YALrUOol.js";import"./FSIcon-BOJAtHr8.js";import"./VCheckboxBtn-yqYqXgdS.js";import"./VSelectionControl-JffH0eCp.js";import"./index-BSYlTBKE.js";import"./FSFadeOut-jxmk5c1m.js";import"./FSLoader-CQtu96Rq.js";import"./elevation-yPmQR0yC.js";import"./FSRadio--Zbjwd4D.js";import"./VSelect-D1_2wJq0.js";import"./VList-FIqIgGLx.js";import"./border-BD0_9vYZ.js";import"./variant-B6DrS7vZ.js";import"./VImg-DJXOUpAT.js";import"./VMenu-DfmMXha7.js";import"./filter-DTMpn49F.js";import"./enumTools-BEsapygt.js";import"./chartsTools-UT5Z2bed.js";import"./applications-WAjZkOx7.js";import"./FSAutocompleteGrouping-BQ3-xC1v.js";import"./useGroupings-B86WddN9.js";import"./composableFactory-B00h1xWb.js";import"./base-BOZbPj4p.js";import"./useAutocomplete-CEV5DwBh.js";import"./useCompositeValue-yre2O-YH.js";const D=b({name:"PlotPerFieldEmptiedPart",setup(){const e=v({plotPer:m.Grouping,groupingId:"1"}),o=V(()=>JSON.stringify(e.value));return{plotPer:e,valueLabel:o,onReset:()=>{e.value=null}}}});function L(e,o,r,O,q,A){return F(),S(G,null,{default:s(()=>[l(p,{clearable:!0,modelValue:e.plotPer,"onUpdate:modelValue":o[0]||(o[0]=x=>e.plotPer=x)},null,8,["modelValue"]),l(I,null,{default:s(()=>[E(R(e.$tr("ui.examples.value","Value: {0}",e.valueLabel)),1)]),_:1}),l(h,{label:e.$tr("ui.examples.reset","Reset"),onClick:e.onReset},null,8,["label","onClick"])]),_:1})}const N=T(D,[["render",L]]),$=`<template>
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
