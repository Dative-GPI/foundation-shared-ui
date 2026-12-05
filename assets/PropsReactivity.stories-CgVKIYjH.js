import{r as n,a7 as p}from"./iframe-B8YepOro.js";import{_ as s}from"./FSButton-n08zyHoS.js";import m from"./FSTextField-BUn0FN5x.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRouterLink-DGi3i_jk.js";import"./FSText-Cn0lP3yO.js";import"./useColors-B6TlYfGH.js";import"./useBreakpoints-XKpBvjrG.js";import"./useSlots-CRV3_pPB.js";import"./FSSpan-CziVWfZl.js";import"./FSIcon-DKZEoRu2.js";import"./css-BnW3eQ5r.js";import"./VIcon-D-RiFyjn.js";import"./color-CUj4VDfd.js";import"./size-CamllrmH.js";import"./FSCard-CLFG7mfo.js";import"./FSRow-CiLrY2wG.js";import"./VProgressCircular-DlpKDaJe.js";import"./intersectionObserver-A8LIiICj.js";import"./FSCol-BvyOe-yP.js";import"./attrs-MHE5gvkP.js";import"./FSBaseField-C6KCvYAE.js";import"./useRules-BufYHsl4.js";import"./VTextField-DF05eOPi.js";import"./VField-0WP9AGOJ.js";import"./index-D66PGx9_.js";import"./transition-ConSulZV.js";import"./VLabel-DfuMeJEv.js";import"./VInput-CI6pL4Fs.js";import"./density--4t82qc_.js";import"./loader-QrjOrM-r.js";import"./VProgressLinear-B90HPMf_.js";import"./anchor-Cbs8B6hd.js";import"./rounded-CmagqhO7.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DLTru_BU.js";import"./forwardRefs-C-GTDzx5.js";import"./index-8DiCeQLw.js";p();const{expect:t}=__STORYBOOK_MODULE_TEST__,V={title:"Tests/PropsReactivity",tags:["!dev","!autodocs","!manifest"]},r={render:()=>({components:{FSButton:s,FSTextField:m},setup(){const e=n("Before"),o=n(!1);return{label:e,disabled:o,change:()=>{e.value="After",o.value=!0}}},template:`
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
