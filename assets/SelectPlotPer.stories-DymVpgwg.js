import{s as v}from"./iframe-DoguCnDT.js";import{a as S}from"./properties-Bh9z9y1n.js";import{F as i}from"./FSSelectPlotPer-DnnytngL.js";import{P as e}from"./charts-CcTvxvUc.js";import"./preload-helper-Dp1pzeXC.js";import"./FSAutocompleteField-CVowmfbO.js";import"./FSSearchField-B4XKb2q0.js";import"./FSTextField-C2LmLqAW.js";import"./FSBaseField-DlE3ee2P.js";import"./FSSpan-BeejNnHE.js";import"./useBreakpoints-COo5Tgpo.js";import"./useSlots-ByY0l9lo.js";import"./FSCol-DuOouvE0.js";import"./css-BaKaIkvX.js";import"./FSRow-Co8OG1sE.js";import"./useRules-Cke-WDiv.js";import"./useColors-Nn-Ebeul.js";import"./VInput-BGMwlsgs.js";import"./VIcon-CPT8_Anq.js";import"./color-lOOmyu8T.js";import"./size-DSbP_aIf.js";import"./index-cQ2iVleI.js";import"./transition-C0LXpayv.js";import"./density-N5OpSi91.js";import"./FSButton-mHowgoy2.js";import"./FSRouterLink-T9G6uijv.js";import"./FSText-D9OKyW96.js";import"./FSIcon-nyFs8vn8.js";import"./FSCard-rCJyisEe.js";import"./VProgressCircular-DCqkCBcB.js";import"./intersectionObserver-Cakl-7bM.js";import"./attrs-MHE5gvkP.js";import"./VTextField-BZzRQgNb.js";import"./VField-D9hNDIgc.js";import"./VLabel-C71MA_Rx.js";import"./loader-D72vtMCP.js";import"./VProgressLinear-C4NRV5g4.js";import"./anchor-BME67w2n.js";import"./rounded-C3YCgItP.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-XV_67NoA.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Bhxp-mXz.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-HG6FeJXi.js";import"./VDialog-DKZ8P4vX.js";import"./VOverlay-r0xMgYf7.js";import"./lazy-BC_l1Rht.js";import"./router-sl8v3z6p.js";import"./scopeId-CfjlAM0l.js";import"./dialog-transition-CrJtEv6t.js";import"./FSSlideGroup-CC8SFHpE.js";import"./FSButtonNextIcon-D5U02zDi.js";import"./VSlideGroup-BUaxQa5H.js";import"./group-Cc6IgI2Q.js";import"./VSlideGroupItem-BECq_IMH.js";import"./FSToggleSet-DCPFJaNK.js";import"./FSWrapGroup-DkcWTcv6.js";import"./FSCheckbox-CWcqkxt7.js";import"./VCheckboxBtn-Boll8EI0.js";import"./VSelectionControl-DG2DOV-V.js";import"./index-D-C7L1PN.js";import"./FSFadeOut-BRnH96d_.js";import"./FSLoader-DSiZwkit.js";import"./elevation-BrHeLl5T.js";import"./FSRadio-CA96BLFK.js";import"./VSelect-BmmLgxQz.js";import"./VList-3M_3x_l7.js";import"./border-HU3yxSm8.js";import"./variant-B0t8jK5k.js";import"./VImg-CPW-KmJl.js";import"./VMenu-WYNra0jb.js";import"./filter-W0e9506g.js";import"./enumTools-BEsapygt.js";import"./chartsTools-pfZW1lUl.js";import"./applications-WAjZkOx7.js";v();const{expect:a,fn:y,within:g}=__STORYBOOK_MODULE_TEST__,Gt={title:"Shared/Components/Selects/SelectPlotPer",component:i,tags:["autodocs"],argTypes:{...S(i)}},o={args:{allowedPlotPers:[e.Model,e.Device],modelValue:e.Device,"onUpdate:modelValue":y()},play:async({canvas:t,canvasElement:m,userEvent:p,args:n})=>{await p.click(await t.findByRole("combobox"));const w=g(m.ownerDocument.body);await p.click(await w.findByText("Model")),await a(m.ownerDocument.body.querySelectorAll(".v-autocomplete__content .v-list-item")).toHaveLength(2),await a(n["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await a(n["onUpdate:modelValue"]).toHaveBeenLastCalledWith(e.Model)}},r={args:{modelValue:e.Grouping},render:t=>({components:{FSSelectPlotPer:i},setup(){return{args:t}},template:`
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
