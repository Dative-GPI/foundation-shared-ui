import{ai as b,r as v,c as V,an as T,au as F,ao as S,aq as s,b as l,av as E,aw as R,B as _,s as k}from"./iframe-BZsqeLBb.js";import{a as C}from"./properties-BMq2UD_t.js";import p from"./FSPlotPerField-C_Ss_m7-.js";import{P as m}from"./charts-CcTvxvUc.js";import{_ as h}from"./FSButton-2XzYpCLq.js";import{F as G}from"./FSCol-8MuK0pJp.js";import{_ as I}from"./FSText-DdvOEDfn.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSelectPlotPer-BUnVAahc.js";import"./FSAutocompleteField-BjB65kqN.js";import"./FSSearchField-YGR9fB_t.js";import"./FSTextField-Bt2jfAa6.js";import"./FSBaseField-DwKxgV5T.js";import"./FSSpan-DTzyEGSz.js";import"./useSlots-DHV7VP0K.js";import"./useTextFonts-BkQTNUH_.js";import"./useBreakpoints-Bqv-NghI.js";import"./FSRow-vPS4VLa_.js";import"./css-BAeeQ7f6.js";import"./useRules-plm0XYDq.js";import"./useColors-DeJ_VLVt.js";import"./VInput-BjY9aN0e.js";import"./VIcon-Ca1xMDHy.js";import"./color-BCnpn5Lp.js";import"./size-CEsXzqhL.js";import"./index-CcIoK1Hz.js";import"./transition-C0CBrYGi.js";import"./density-C-i1mD14.js";import"./attrs-MHE5gvkP.js";import"./VTextField-EE_lZaEZ.js";import"./VField-CPRkHaRD.js";import"./VLabel-C_FSsjRk.js";import"./loader-CKAm4r3_.js";import"./VProgressLinear-CxtYgJI1.js";import"./intersectionObserver-jHE1q2RO.js";import"./location-BN9TxDKT.js";import"./anchor-Pf-q7_ka.js";import"./rounded-CFzkBKl-.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-D4zO_1do.js";import"./forwardRefs-C-GTDzx5.js";import"./index-CZwCX5d2.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-_9trcx1E.js";import"./FSCard-CncrDUIk.js";import"./FSRouterLink-CMJTjIuI.js";import"./VProgressCircular-D8NyXSEG.js";import"./VDialog-CGUDAFSk.js";import"./VOverlay-BLFFqAKd.js";import"./lazy-D8nbuEIK.js";import"./router-B8xzW6ez.js";import"./scopeId-i-ue5r_r.js";import"./dialog-transition-7uW1tzuc.js";import"./FSSlideGroup-CfcnLteQ.js";import"./FSButtonNextIcon-DTh2JNMQ.js";import"./VSlideGroup-3QKz2dsJ.js";import"./group-Demk1ZbX.js";import"./VSlideGroupItem-B71HIYuE.js";import"./FSToggleSet-K__3RLqY.js";import"./FSWrapGroup-N-tzfFVs.js";import"./FSCheckbox-DMLQo9QW.js";import"./FSIcon-DWZ01_in.js";import"./VCheckboxBtn-deBcOVCS.js";import"./VSelectionControl-Dch71dLt.js";import"./index-vtpbm-lE.js";import"./FSFadeOut-B8tReZZ5.js";import"./FSLoader-BpOhitlN.js";import"./elevation-Bw2bGvmO.js";import"./FSRadio-B7lLCQMS.js";import"./VSelect-gyWdEDZn.js";import"./VList-CxKEJCWT.js";import"./border-BlNtXuF2.js";import"./variant-C0drAuqY.js";import"./VImg-BIJCW5vd.js";import"./VMenu-BwHkPzxJ.js";import"./filter-Br4YL1b9.js";import"./enumTools-BEsapygt.js";import"./chartsTools-jaAh_ot7.js";import"./applications-WAjZkOx7.js";import"./FSAutocompleteGrouping-BH3cD6K3.js";import"./useGroupings-g6qmhCEF.js";import"./composableFactory-BIR6QH2K.js";import"./base-Brf6TVDP.js";import"./useAutocomplete-Bzjhk7Ej.js";import"./useCompositeValue-DL22r6B2.js";const D=b({name:"PlotPerFieldEmptiedPart",setup(){const e=v({plotPer:m.Grouping,groupingId:"1"}),o=V(()=>JSON.stringify(e.value));return{plotPer:e,valueLabel:o,onReset:()=>{e.value=null}}}});function L(e,o,r,z,O,A){return F(),S(G,null,{default:s(()=>[l(p,{clearable:!0,modelValue:e.plotPer,"onUpdate:modelValue":o[0]||(o[0]=x=>e.plotPer=x)},null,8,["modelValue"]),l(I,null,{default:s(()=>[E(R(e.$tr("ui.examples.value","Value: {0}",e.valueLabel)),1)]),_:1}),l(h,{label:e.$tr("ui.examples.reset","Reset"),onClick:e.onReset},null,8,["label","onClick"])]),_:1})}const N=T(D,[["render",L]]),$=`<template>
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
`;k();const{expect:t,within:q}=__STORYBOOK_MODULE_TEST__,xt={title:"Core/Components/Fields/PlotPerField",component:p,tags:["autodocs"],argTypes:{...C(p)}},i={args:{modelValue:{plotPer:m.Device,groupingId:null}}},a={args:{hidePlotPer:!0,modelValue:{plotPer:m.Grouping,groupingId:"1"}},play:async({canvas:e})=>{await t(await e.findByText("Grouping 1")).toBeVisible(),await t(e.queryByText("Personalized")).toBeNull()}},n={render:()=>_(N),parameters:{controls:{disable:!0},docs:{source:{code:$}}},play:async({canvas:e,canvasElement:o,userEvent:r})=>{await t(await e.findByText("Grouping 1")).toBeVisible(),await r.click([...o.querySelectorAll(".mdi-close")].at(-1).closest("button")),await t(await e.findByText("Value: null")).toBeVisible(),await t(e.getByText("Personalized")).toBeVisible(),await r.click(e.getAllByRole("combobox")[1]),await r.click(await q(o.ownerDocument.body).findByText("Grouping 2")),await t(await e.findByText('Value: {"plotPer":6,"groupingId":"2"}')).toBeVisible(),await r.click(e.getByRole("button",{name:"Reset"})),await t(await e.findByText("Value: null")).toBeVisible(),await t(e.queryByText("Personalized")).toBeNull()}},bt=["Default","HidePlotPer","EmptiedPart"];var u,c,d;i.parameters={...i.parameters,docs:{...(u=i.parameters)==null?void 0:u.docs,source:{originalSource:`{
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
}`,...(f=(g=a.parameters)==null?void 0:g.docs)==null?void 0:f.source}}};var B,w,y;n.parameters={...n.parameters,docs:{...(B=n.parameters)==null?void 0:B.docs,source:{originalSource:`{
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
}`,...(y=(w=n.parameters)==null?void 0:w.docs)==null?void 0:y.source}}};export{i as Default,n as EmptiedPart,a as HidePlotPer,bt as __namedExportsOrder,xt as default};
