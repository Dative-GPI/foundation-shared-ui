import{s as v}from"./iframe-DroBzPkr.js";import{a as S}from"./properties-BMq2UD_t.js";import{F as i}from"./FSSelectPlotPer-CODZ-Igb.js";import{P as e}from"./charts-CcTvxvUc.js";import"./preload-helper-Dp1pzeXC.js";import"./FSAutocompleteField-Bzim3_Qy.js";import"./FSSearchField-B4l8pwvt.js";import"./FSTextField-BTeXLLlw.js";import"./FSBaseField-Bz4dzW7-.js";import"./FSSpan-Cw5dnHah.js";import"./useBreakpoints-CJdN3H02.js";import"./useSlots-DgjIzSMg.js";import"./FSCol-Dz7iMIFH.js";import"./css-CJa-9T-X.js";import"./FSRow-BGc1z4Ma.js";import"./useRules-CIlIEWKU.js";import"./useColors-C-alLrGn.js";import"./VInput-B2Dw3prb.js";import"./VIcon-D5wfO4vS.js";import"./color-Do4nOKER.js";import"./size-CkgZIkpb.js";import"./index-DAqgCEPG.js";import"./transition-D8RmgN6H.js";import"./density-BKysrYra.js";import"./FSButton-Dl3kH6aE.js";import"./FSRouterLink-BxnzvJHV.js";import"./FSText-vgHZ-RwU.js";import"./FSIcon-BgZN47n8.js";import"./FSCard-CQrRD5Y9.js";import"./VProgressCircular-BJkWZ1-h.js";import"./intersectionObserver-Db-64NSk.js";import"./attrs-MHE5gvkP.js";import"./VTextField-C6VbxGBC.js";import"./VField-COtVctcA.js";import"./VLabel-D81aA4U9.js";import"./loader-BoBzRyGh.js";import"./VProgressLinear-B5W0bmV_.js";import"./anchor-DH_rRwF3.js";import"./rounded-OxW_wOKs.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DWL1EUTH.js";import"./forwardRefs-C-GTDzx5.js";import"./index-D_n6BQb4.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-BOVVIsX2.js";import"./VDialog-DVRp50wG.js";import"./VOverlay-BZF6cYsY.js";import"./lazy-D99iZadC.js";import"./router-RYvRcL8K.js";import"./scopeId-CaFK2p0s.js";import"./dialog-transition-D--AuTLU.js";import"./FSSlideGroup-Bl8dM1Kr.js";import"./FSButtonNextIcon-CZziZLcm.js";import"./VSlideGroup-CLDo7b2Y.js";import"./group-BQOGo2Sd.js";import"./VSlideGroupItem-CC381JtD.js";import"./FSToggleSet-DhtjJ14D.js";import"./FSWrapGroup-BA8hN6qn.js";import"./FSCheckbox-CM3LNM8q.js";import"./VCheckboxBtn-BAEZ-wst.js";import"./VSelectionControl-BcS10KKh.js";import"./index-Dx5SifRc.js";import"./FSFadeOut-DVFrzpvh.js";import"./FSLoader-DTQnvU58.js";import"./elevation-137tbTUW.js";import"./FSRadio-CfiJxwa3.js";import"./VSelect-B6sB5OZB.js";import"./VList-ChzKVL4j.js";import"./border-DCdEYbwJ.js";import"./variant-CUfRobz_.js";import"./VImg-CHM_4w1w.js";import"./VMenu-D7iBYDRT.js";import"./filter-CdvWW0FL.js";import"./enumTools-BEsapygt.js";import"./chartsTools-DRv7rFyH.js";import"./applications-WAjZkOx7.js";v();const{expect:a,fn:y,within:g}=__STORYBOOK_MODULE_TEST__,Gt={title:"Shared/Components/Selects/SelectPlotPer",component:i,tags:["autodocs"],argTypes:{...S(i)}},o={args:{allowedPlotPers:[e.Model,e.Device],modelValue:e.Device,"onUpdate:modelValue":y()},play:async({canvas:t,canvasElement:m,userEvent:p,args:n})=>{await p.click(await t.findByRole("combobox"));const w=g(m.ownerDocument.body);await p.click(await w.findByText("Model")),await a(m.ownerDocument.body.querySelectorAll(".v-autocomplete__content .v-list-item")).toHaveLength(2),await a(n["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await a(n["onUpdate:modelValue"]).toHaveBeenLastCalledWith(e.Model)}},r={args:{modelValue:e.Grouping},render:t=>({components:{FSSelectPlotPer:i},setup(){return{args:t}},template:`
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
