import{s as v}from"./iframe-B2tmmtrZ.js";import{a as S}from"./properties-BMq2UD_t.js";import{F as i}from"./FSSelectPlotPer-DYhJ-JZf.js";import{P as e}from"./charts-CcTvxvUc.js";import"./preload-helper-Dp1pzeXC.js";import"./FSAutocompleteField-DRPG3Oyy.js";import"./FSSearchField-RcUmrG4u.js";import"./FSTextField-BBgF_lrl.js";import"./FSBaseField-53jy7ulj.js";import"./FSSpan-TFmrMckI.js";import"./useBreakpoints-BgKkZEs2.js";import"./useSlots-DjUAJY28.js";import"./FSCol-BZAyVGY5.js";import"./css-CxUcJr3i.js";import"./FSRow-D6vQm9fv.js";import"./useRules-0auqTLxy.js";import"./useColors-CjOonG2V.js";import"./VInput-BF5cV1lj.js";import"./VIcon-CL07pHB2.js";import"./color-e2DXD-Yc.js";import"./size-IRir-LdZ.js";import"./index-D3lThSxs.js";import"./transition-DaW3Ir8g.js";import"./density-B3qsT9f1.js";import"./FSButton-D42lPUoY.js";import"./FSRouterLink-DeouOJ8A.js";import"./FSText-CKBDuNBO.js";import"./FSIcon-NesiT0Qb.js";import"./FSCard-DYwToATe.js";import"./VProgressCircular-B96aqRDH.js";import"./intersectionObserver-BrlPWFk0.js";import"./attrs-MHE5gvkP.js";import"./VTextField-B3aleaPU.js";import"./VField-DbBXeuEM.js";import"./VLabel-Bp3pqAvw.js";import"./loader-SqxN3W3c.js";import"./VProgressLinear-D3TGtgUr.js";import"./anchor-Bog-mXrk.js";import"./rounded-B7yX6N47.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-BhzperQm.js";import"./forwardRefs-C-GTDzx5.js";import"./index-C2k4QwqR.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-gPUH6344.js";import"./VDialog-gSNJpmi2.js";import"./VOverlay-DYOTNFiG.js";import"./lazy-D97vqFh2.js";import"./router-C8Wtp_U4.js";import"./scopeId-DYV3gx-_.js";import"./dialog-transition-CKqoqeWT.js";import"./FSSlideGroup-BTJPcOjB.js";import"./FSButtonNextIcon-CDmmtWzf.js";import"./VSlideGroup-CNkDJRUT.js";import"./group-B7j21ldN.js";import"./VSlideGroupItem-C9jrYm6-.js";import"./FSToggleSet-1LyIk_HQ.js";import"./FSWrapGroup-C2X7-Gdq.js";import"./FSCheckbox-x2EOW7iB.js";import"./VCheckboxBtn-BjqlMOF8.js";import"./VSelectionControl-DGtVOC7r.js";import"./index-D_wKekIb.js";import"./FSFadeOut-Di6Qmclo.js";import"./FSLoader-BXQ5aJwA.js";import"./elevation-DWJKMoZ7.js";import"./FSRadio-BxDu2qIZ.js";import"./VSelect-BXOOyg_h.js";import"./VList-DYNuLI4W.js";import"./border-PimBN43Z.js";import"./variant-CO6FEdyG.js";import"./VImg-Dvfij_oL.js";import"./VMenu-CpaOwXbK.js";import"./filter-CKZauTYl.js";import"./enumTools-BEsapygt.js";import"./chartsTools-B-w5Jo6a.js";import"./applications-WAjZkOx7.js";v();const{expect:a,fn:y,within:g}=__STORYBOOK_MODULE_TEST__,Gt={title:"Shared/Components/Selects/SelectPlotPer",component:i,tags:["autodocs"],argTypes:{...S(i)}},o={args:{allowedPlotPers:[e.Model,e.Device],modelValue:e.Device,"onUpdate:modelValue":y()},play:async({canvas:t,canvasElement:m,userEvent:p,args:n})=>{await p.click(await t.findByRole("combobox"));const w=g(m.ownerDocument.body);await p.click(await w.findByText("Model")),await a(m.ownerDocument.body.querySelectorAll(".v-autocomplete__content .v-list-item")).toHaveLength(2),await a(n["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await a(n["onUpdate:modelValue"]).toHaveBeenLastCalledWith(e.Model)}},r={args:{modelValue:e.Grouping},render:t=>({components:{FSSelectPlotPer:i},setup(){return{args:t}},template:`
      <FSSelectPlotPer v-bind="args">
        <template #default="{ plotPer }">
          <span>Mode {{ plotPer }}</span>
        </template>
      </FSSelectPlotPer>
    `}),play:async({canvas:t})=>{await a(await t.findByText("Mode 6")).toBeVisible()}},Kt=["AllowedPlotPers","WithSlot"];var l,s,c;o.parameters={...o.parameters,docs:{...(l=o.parameters)==null?void 0:l.docs,source:{originalSource:`{
  args: {
    allowedPlotPers: [PlotPer.Model, PlotPer.Device],
    modelValue: PlotPer.Device,
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvas, canvasElement, userEvent, args }) => {
    await userEvent.click(await canvas.findByRole("combobox"));
    // Les éléments du menu de FSAutocompleteField n'ont pas le rôle \`option\` : on les trouve par leur texte.
    const menu = within(canvasElement.ownerDocument.body);
    await userEvent.click(await menu.findByText("Model"));
    await expect(canvasElement.ownerDocument.body.querySelectorAll(".v-autocomplete__content .v-list-item")).toHaveLength(2);
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledTimes(1);
    await expect(args["onUpdate:modelValue"]).toHaveBeenLastCalledWith(PlotPer.Model);
  }
}`,...(c=(s=o.parameters)==null?void 0:s.docs)==null?void 0:c.source}}};var d,u,P;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    modelValue: PlotPer.Grouping
  },
  render: (args) => ({
    components: { FSSelectPlotPer },
    setup() {
      return { args };
    },
    template: \`
      <FSSelectPlotPer v-bind="args">
        <template #default="{ plotPer }">
          <span>Mode {{ plotPer }}</span>
        </template>
      </FSSelectPlotPer>
    \`
  }),
  play: async ({ canvas }) => {
    await expect(await canvas.findByText("Mode 6")).toBeVisible();
  }
}`,...(P=(u=r.parameters)==null?void 0:u.docs)==null?void 0:P.source}}};export{o as AllowedPlotPers,r as WithSlot,Kt as __namedExportsOrder,Gt as default};
