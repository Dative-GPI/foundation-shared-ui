import{r as n,s as p}from"./iframe-DroBzPkr.js";import{_ as s}from"./FSButton-Dl3kH6aE.js";import{F as m}from"./FSTextField-BTeXLLlw.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRouterLink-BxnzvJHV.js";import"./FSText-vgHZ-RwU.js";import"./useColors-C-alLrGn.js";import"./useBreakpoints-CJdN3H02.js";import"./useSlots-DgjIzSMg.js";import"./FSSpan-Cw5dnHah.js";import"./FSIcon-BgZN47n8.js";import"./css-CJa-9T-X.js";import"./VIcon-D5wfO4vS.js";import"./color-Do4nOKER.js";import"./size-CkgZIkpb.js";import"./FSCard-CQrRD5Y9.js";import"./FSRow-BGc1z4Ma.js";import"./VProgressCircular-BJkWZ1-h.js";import"./intersectionObserver-Db-64NSk.js";import"./FSCol-Dz7iMIFH.js";import"./attrs-MHE5gvkP.js";import"./FSBaseField-Bz4dzW7-.js";import"./useRules-CIlIEWKU.js";import"./VInput-B2Dw3prb.js";import"./index-DAqgCEPG.js";import"./transition-D8RmgN6H.js";import"./density-BKysrYra.js";import"./VTextField-C6VbxGBC.js";import"./VField-COtVctcA.js";import"./VLabel-D81aA4U9.js";import"./loader-BoBzRyGh.js";import"./VProgressLinear-B5W0bmV_.js";import"./anchor-DH_rRwF3.js";import"./rounded-OxW_wOKs.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DWL1EUTH.js";import"./forwardRefs-C-GTDzx5.js";import"./index-D_n6BQb4.js";p();const{expect:t}=__STORYBOOK_MODULE_TEST__,V={title:"Tests/PropsReactivity",tags:["!dev","!autodocs","!manifest"]},r={render:()=>({components:{FSButton:s,FSTextField:m},setup(){const e=n("Before"),o=n(!1);return{label:e,disabled:o,change:()=>{e.value="After",o.value=!0}}},template:`
      <FSButton label="Change" @click="change" />
      <FSButton :label="label" />
      <FSTextField label="Field" :disabled="disabled" />
    `}),play:async({canvas:e,userEvent:o})=>{t(await e.findByText("Before")).toBeTruthy(),t(e.getByRole("textbox")).toBeEnabled(),await o.click(e.getByText("Change")),t(await e.findByText("After")).toBeTruthy(),t(e.queryByText("Before")).toBeNull(),t(e.getByRole("textbox")).toBeDisabled()}},X=["ChildRerendersWhenParentChangesAProp"];var a,i,l;r.parameters={...r.parameters,docs:{...(a=r.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: () => ({
    components: { FSButton, FSTextField },
    setup() {
      const label = ref("Before");
      const disabled = ref(false);
      const change = () => {
        label.value = "After";
        disabled.value = true;
      };
      return { label, disabled, change };
    },
    template: \`
      <FSButton label="Change" @click="change" />
      <FSButton :label="label" />
      <FSTextField label="Field" :disabled="disabled" />
    \`
  }),
  play: async ({ canvas, userEvent }) => {
    expect(await canvas.findByText("Before")).toBeTruthy();
    expect(canvas.getByRole("textbox")).toBeEnabled();

    await userEvent.click(canvas.getByText("Change"));

    expect(await canvas.findByText("After")).toBeTruthy();
    expect(canvas.queryByText("Before")).toBeNull();
    expect(canvas.getByRole("textbox")).toBeDisabled();
  }
}`,...(l=(i=r.parameters)==null?void 0:i.docs)==null?void 0:l.source}}};export{r as ChildRerendersWhenParentChangesAProp,X as __namedExportsOrder,V as default};
