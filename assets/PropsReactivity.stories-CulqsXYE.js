import{r as n,s as p}from"./iframe-B2tmmtrZ.js";import{_ as s}from"./FSButton-D42lPUoY.js";import{F as m}from"./FSTextField-BBgF_lrl.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRouterLink-DeouOJ8A.js";import"./FSText-CKBDuNBO.js";import"./useColors-CjOonG2V.js";import"./useSlots-DjUAJY28.js";import"./useBreakpoints-BgKkZEs2.js";import"./FSSpan-TFmrMckI.js";import"./FSIcon-NesiT0Qb.js";import"./css-CxUcJr3i.js";import"./VIcon-CL07pHB2.js";import"./color-e2DXD-Yc.js";import"./size-IRir-LdZ.js";import"./FSCard-DYwToATe.js";import"./FSRow-D6vQm9fv.js";import"./VProgressCircular-B96aqRDH.js";import"./intersectionObserver-BrlPWFk0.js";import"./FSCol-BZAyVGY5.js";import"./attrs-MHE5gvkP.js";import"./FSBaseField-53jy7ulj.js";import"./useRules-0auqTLxy.js";import"./VInput-BF5cV1lj.js";import"./index-D3lThSxs.js";import"./transition-DaW3Ir8g.js";import"./density-B3qsT9f1.js";import"./VTextField-B3aleaPU.js";import"./VField-DbBXeuEM.js";import"./VLabel-Bp3pqAvw.js";import"./loader-SqxN3W3c.js";import"./VProgressLinear-D3TGtgUr.js";import"./anchor-Bog-mXrk.js";import"./rounded-B7yX6N47.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-BhzperQm.js";import"./forwardRefs-C-GTDzx5.js";import"./index-C2k4QwqR.js";p();const{expect:t}=__STORYBOOK_MODULE_TEST__,V={title:"Tests/PropsReactivity",tags:["!dev","!autodocs","!manifest"]},r={render:()=>({components:{FSButton:s,FSTextField:m},setup(){const e=n("Before"),o=n(!1);return{label:e,disabled:o,change:()=>{e.value="After",o.value=!0}}},template:`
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
