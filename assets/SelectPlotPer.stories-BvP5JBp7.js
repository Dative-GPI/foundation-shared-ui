import{s as v}from"./iframe-Bg2LHfbk.js";import{a as S}from"./properties-BMq2UD_t.js";import{F as i}from"./FSSelectPlotPer-C8FbfgXW.js";import{P as e}from"./charts-CcTvxvUc.js";import"./preload-helper-Dp1pzeXC.js";import"./FSAutocompleteField-W-2nSvjx.js";import"./FSSearchField-CizmVuxP.js";import"./FSTextField-BzW_7zut.js";import"./FSBaseField-Dmhu1o2Y.js";import"./FSSpan-CHn65PXH.js";import"./useSlots-BY5ciB7c.js";import"./useTextFonts-s_LcCzLB.js";import"./useBreakpoints-BxP3qh29.js";import"./FSCol-B-fQlsqm.js";import"./css-FmQSOGkq.js";import"./FSRow-BXcZH9Yg.js";import"./useRules-CuMqfMco.js";import"./useColors-D9zcCcLj.js";import"./VInput-Aamkoi3v.js";import"./VIcon-Cyg6lLFJ.js";import"./color-DBZ401Qc.js";import"./size-BcjBLUuf.js";import"./index-BL6Fe43C.js";import"./transition-C5t6RN5C.js";import"./density-DbeSM5FU.js";import"./FSButton-IOjgFtgv.js";import"./FSRouterLink-K3jD-Apa.js";import"./FSText-BrIEZV9y.js";import"./FSIcon-DgVXcX6T.js";import"./FSCard-BnBuM8J3.js";import"./VProgressCircular-CX-ksFPS.js";import"./intersectionObserver-CfzksODW.js";import"./attrs-MHE5gvkP.js";import"./VTextField-DG1HdYMr.js";import"./VField-BRM9DguZ.js";import"./VLabel-Bf3QwykE.js";import"./loader-DlUsJnP1.js";import"./VProgressLinear-C0UuMv6j.js";import"./anchor-DE1dbtGr.js";import"./rounded-uxzZ7CDI.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-CdMpZFiy.js";import"./forwardRefs-C-GTDzx5.js";import"./index-CeMmhNdC.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-BfHY41PK.js";import"./VDialog-s5PH2yIz.js";import"./VOverlay-DA8SJlpx.js";import"./lazy-BkR7gRkd.js";import"./router-D1oVUHuh.js";import"./scopeId-DrXc3xPE.js";import"./dialog-transition-CyPpdojl.js";import"./FSSlideGroup-mYGFmBNc.js";import"./FSButtonNextIcon-DHWZaopS.js";import"./VSlideGroup-BVFpSSpR.js";import"./group-CsIgG3wi.js";import"./VSlideGroupItem-Cyd3XMu6.js";import"./FSToggleSet-DB14Vr_5.js";import"./FSWrapGroup-Dwja3nYn.js";import"./FSCheckbox-CuBZTVlv.js";import"./VCheckboxBtn-Dr6xaTJw.js";import"./VSelectionControl-D-0TZaGQ.js";import"./index-CDQf8tef.js";import"./FSFadeOut-D4dDLL3V.js";import"./FSLoader-BsUUol5X.js";import"./elevation-xB319f6L.js";import"./FSRadio-CFaiaPrZ.js";import"./VSelect-g9gcISAN.js";import"./VList-DwVBH2Es.js";import"./border-CHyTgpqB.js";import"./variant-D_dPUd-D.js";import"./VImg-B8O2Rfkt.js";import"./VMenu-BDO7gyAa.js";import"./filter-BkIcJp1X.js";import"./enumTools-BEsapygt.js";import"./chartsTools-CijoPR__.js";import"./applications-WAjZkOx7.js";v();const{expect:a,fn:y,within:g}=__STORYBOOK_MODULE_TEST__,Kt={title:"Shared/Components/Selects/SelectPlotPer",component:i,tags:["autodocs"],argTypes:{...S(i)}},o={args:{allowedPlotPers:[e.Model,e.Device],modelValue:e.Device,"onUpdate:modelValue":y()},play:async({canvas:t,canvasElement:m,userEvent:p,args:n})=>{await p.click(await t.findByRole("combobox"));const w=g(m.ownerDocument.body);await p.click(await w.findByText("Model")),await a(m.ownerDocument.body.querySelectorAll(".v-autocomplete__content .v-list-item")).toHaveLength(2),await a(n["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await a(n["onUpdate:modelValue"]).toHaveBeenLastCalledWith(e.Model)}},r={args:{modelValue:e.Grouping},render:t=>({components:{FSSelectPlotPer:i},setup(){return{args:t}},template:`
      <FSSelectPlotPer v-bind="args">
        <template #default="{ plotPer }">
          <span>Mode {{ plotPer }}</span>
        </template>
      </FSSelectPlotPer>
    `}),play:async({canvas:t})=>{await a(await t.findByText("Mode 6")).toBeVisible()}},Yt=["AllowedPlotPers","WithSlot"];var l,s,c;o.parameters={...o.parameters,docs:{...(l=o.parameters)==null?void 0:l.docs,source:{originalSource:`{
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
}`,...(P=(u=r.parameters)==null?void 0:u.docs)==null?void 0:P.source}}};export{o as AllowedPlotPers,r as WithSlot,Yt as __namedExportsOrder,Kt as default};
