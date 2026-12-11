import{s as v}from"./iframe-DYrOfB0-.js";import{a as S}from"./properties-BMq2UD_t.js";import{F as i}from"./FSSelectPlotPer-CGLJ9xj8.js";import{P as e}from"./charts-CcTvxvUc.js";import"./preload-helper-Dp1pzeXC.js";import"./FSAutocompleteField-Dybfa9cB.js";import"./FSSearchField-BSjEX7qz.js";import"./FSTextField-Dw2lc1iA.js";import"./FSBaseField-DMMkpiF2.js";import"./FSSpan-De6pWvYa.js";import"./useBreakpoints-By5wChpW.js";import"./useSlots-rzjKwVv1.js";import"./FSCol-DmvFj65y.js";import"./css-DgSz3KQb.js";import"./FSRow-CngEgrH8.js";import"./useRules-CeVomHsU.js";import"./useColors-Da6DB1f5.js";import"./VInput-B-4dh-n6.js";import"./VIcon-By5JXaO3.js";import"./color-CDLOe4ns.js";import"./size-CwVR4NAN.js";import"./index-BZmU3gUN.js";import"./transition-BBC3DTGV.js";import"./density-B5-Jnt1p.js";import"./FSButton-DTKiSQgP.js";import"./FSRouterLink-UhHVjO7M.js";import"./FSText-MVCHgY9z.js";import"./FSIcon-DBU9YXSn.js";import"./FSCard-2vAhYZlM.js";import"./VProgressCircular-B-ztZj6o.js";import"./intersectionObserver-DA1T39dV.js";import"./attrs-MHE5gvkP.js";import"./VTextField-BIkipThq.js";import"./VField-DTR-bNrv.js";import"./VLabel-Dz5LA2CW.js";import"./loader-C-9sQSV1.js";import"./VProgressLinear-ClKDgd-T.js";import"./anchor-CohdFJn6.js";import"./rounded-CH54MlZ8.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-B55PBrFR.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BAgk6rcu.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-Bk76Bq4s.js";import"./VDialog-pX8sYBrv.js";import"./VOverlay-3qQCghCn.js";import"./lazy-B1THSnbk.js";import"./router-J_LcR9uA.js";import"./scopeId-CYpU7zqZ.js";import"./dialog-transition-BR_t5EYr.js";import"./FSSlideGroup-DmwH1h3C.js";import"./FSButtonNextIcon-Dc0ssEQN.js";import"./VSlideGroup-CKm7I6_N.js";import"./group-Cjp5G90B.js";import"./VSlideGroupItem-7n3N_k3E.js";import"./FSToggleSet-00Jtmav4.js";import"./FSWrapGroup-BZZ-PWLQ.js";import"./FSCheckbox-DepDDl28.js";import"./VCheckboxBtn-DD8VNNo3.js";import"./VSelectionControl-BQTPg_B6.js";import"./index-Qb3EliSM.js";import"./FSFadeOut-B8XsoSHY.js";import"./FSLoader-FzBjhKub.js";import"./elevation-DyyD9Et5.js";import"./FSRadio-6psmSuXA.js";import"./VSelect-BROpFTIM.js";import"./VList-B3TUcUEW.js";import"./border-BdGu89EY.js";import"./variant-DJNjMTiY.js";import"./VImg-DWjBSeFs.js";import"./VMenu-BZwURk7r.js";import"./filter-BLJ77kqS.js";import"./enumTools-BEsapygt.js";import"./chartsTools-Cj-uY3fq.js";import"./applications-WAjZkOx7.js";v();const{expect:a,fn:y,within:g}=__STORYBOOK_MODULE_TEST__,Gt={title:"Shared/Components/Selects/SelectPlotPer",component:i,tags:["autodocs"],argTypes:{...S(i)}},o={args:{allowedPlotPers:[e.Model,e.Device],modelValue:e.Device,"onUpdate:modelValue":y()},play:async({canvas:t,canvasElement:m,userEvent:p,args:n})=>{await p.click(await t.findByRole("combobox"));const w=g(m.ownerDocument.body);await p.click(await w.findByText("Model")),await a(m.ownerDocument.body.querySelectorAll(".v-autocomplete__content .v-list-item")).toHaveLength(2),await a(n["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await a(n["onUpdate:modelValue"]).toHaveBeenLastCalledWith(e.Model)}},r={args:{modelValue:e.Grouping},render:t=>({components:{FSSelectPlotPer:i},setup(){return{args:t}},template:`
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
