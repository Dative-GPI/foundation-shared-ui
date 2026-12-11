import{r as n,s as p}from"./iframe-DYrOfB0-.js";import{_ as s}from"./FSButton-DTKiSQgP.js";import{F as m}from"./FSTextField-Dw2lc1iA.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRouterLink-UhHVjO7M.js";import"./FSText-MVCHgY9z.js";import"./useColors-Da6DB1f5.js";import"./useBreakpoints-By5wChpW.js";import"./useSlots-rzjKwVv1.js";import"./FSSpan-De6pWvYa.js";import"./FSIcon-DBU9YXSn.js";import"./css-DgSz3KQb.js";import"./VIcon-By5JXaO3.js";import"./color-CDLOe4ns.js";import"./size-CwVR4NAN.js";import"./FSCard-2vAhYZlM.js";import"./FSRow-CngEgrH8.js";import"./VProgressCircular-B-ztZj6o.js";import"./intersectionObserver-DA1T39dV.js";import"./FSCol-DmvFj65y.js";import"./attrs-MHE5gvkP.js";import"./FSBaseField-DMMkpiF2.js";import"./useRules-CeVomHsU.js";import"./VInput-B-4dh-n6.js";import"./index-BZmU3gUN.js";import"./transition-BBC3DTGV.js";import"./density-B5-Jnt1p.js";import"./VTextField-BIkipThq.js";import"./VField-DTR-bNrv.js";import"./VLabel-Dz5LA2CW.js";import"./loader-C-9sQSV1.js";import"./VProgressLinear-ClKDgd-T.js";import"./anchor-CohdFJn6.js";import"./rounded-CH54MlZ8.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-B55PBrFR.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BAgk6rcu.js";p();const{expect:t}=__STORYBOOK_MODULE_TEST__,V={title:"Tests/PropsReactivity",tags:["!dev","!autodocs","!manifest"]},r={render:()=>({components:{FSButton:s,FSTextField:m},setup(){const e=n("Before"),o=n(!1);return{label:e,disabled:o,change:()=>{e.value="After",o.value=!0}}},template:`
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
