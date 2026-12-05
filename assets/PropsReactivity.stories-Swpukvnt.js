import{r as a,a9 as p}from"./iframe-CTGJ999y.js";import{_ as s}from"./FSButton-D-Lpw9Qj.js";import{F as m}from"./FSTextField-seKhnypE.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRouterLink-BCp2XJD5.js";import"./FSText-DyHD-Cuu.js";import"./useColors-DMbWQhWE.js";import"./useBreakpoints-D8HUYyiC.js";import"./useSlots-Ddz-sUtT.js";import"./FSSpan-DjgYHPTN.js";import"./FSIcon-DBs46x4g.js";import"./css-IlWIxs4w.js";import"./VIcon-sFfiDdBu.js";import"./color-CrtKpKh_.js";import"./size-EMVy5Yhj.js";import"./FSCard-hSklYW75.js";import"./FSRow-CLxBRoty.js";import"./VProgressCircular-CNqPFnao.js";import"./intersectionObserver-CRRJyIGA.js";import"./FSCol-CyzNIZtc.js";import"./attrs-MHE5gvkP.js";import"./FSBaseField-BiDNsAMQ.js";import"./useRules-CErDn-1w.js";import"./VTextField-sq3WGqSj.js";import"./VField-L6T5yIEm.js";import"./index-BI76OI2z.js";import"./transition-tS_9Udhu.js";import"./VLabel-mndI3ltD.js";import"./VInput-OrlgBXV-.js";import"./density-DuAIjBIs.js";import"./loader-C4YuPl3o.js";import"./VProgressLinear-Dsi52Kp0.js";import"./anchor-DfzNPNkh.js";import"./rounded-D3Z7T7lV.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-B0zUP4vD.js";import"./forwardRefs-C-GTDzx5.js";import"./index-C1DMMsgz.js";p();const{expect:t}=__STORYBOOK_MODULE_TEST__,V={title:"Tests/PropsReactivity",tags:["!dev","!autodocs","!manifest"]},r={render:()=>({components:{FSButton:s,FSTextField:m},setup(){const e=a("Before"),o=a(!1);return{label:e,disabled:o,change:()=>{e.value="After",o.value=!0}}},template:`
      <FSButton label="Change" @click="change" />
      <FSButton :label="label" />
      <FSTextField label="Field" :disabled="disabled" />
    `}),play:async({canvas:e,userEvent:o})=>{t(await e.findByText("Before")).toBeTruthy(),t(e.getByRole("textbox")).toBeEnabled(),await o.click(e.getByText("Change")),t(await e.findByText("After")).toBeTruthy(),t(e.queryByText("Before")).toBeNull(),t(e.getByRole("textbox")).toBeDisabled()}},X=["ChildRerendersWhenParentChangesAProp"];var n,i,l;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
