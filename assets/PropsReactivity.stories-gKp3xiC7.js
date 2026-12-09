import{r as n,s as p}from"./iframe-BuabV4aR.js";import{_ as s}from"./FSButton-D5PQo3XK.js";import{F as m}from"./FSTextField-BJ2yJvo3.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRouterLink-DpY-GFvn.js";import"./FSText-DyAHu9ZO.js";import"./useColors-Bp5teqI9.js";import"./useBreakpoints-CHtCcuGl.js";import"./useSlots-CXGi5-BT.js";import"./FSSpan-P1VVDxmF.js";import"./FSIcon-L7xyclwD.js";import"./css-Ct5Cx4CD.js";import"./VIcon-CYeE684j.js";import"./color-B3ryLaME.js";import"./size-CgWW4P6j.js";import"./FSCard-3HVhtEPx.js";import"./FSRow-YYPS-wX9.js";import"./VProgressCircular-CEAjdkQu.js";import"./intersectionObserver-BGzEi87u.js";import"./FSCol-6ZnQ5Nna.js";import"./attrs-MHE5gvkP.js";import"./FSBaseField-DyliRPQz.js";import"./useRules-FU8jjCOW.js";import"./VInput-ClyGyYdF.js";import"./index-C-StIGJx.js";import"./transition-zQ425ypI.js";import"./density-CJI9eDgw.js";import"./VTextField-C0T9Y9yl.js";import"./VField-Cv8QMa1C.js";import"./VLabel-DfLRbPfk.js";import"./loader-eTP3Sk_s.js";import"./VProgressLinear-dWLqZRoJ.js";import"./anchor-0sdB4fbN.js";import"./rounded-CqJzQq8w.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DuDdkhb4.js";import"./forwardRefs-C-GTDzx5.js";import"./index-LqNL-8N0.js";p();const{expect:t}=__STORYBOOK_MODULE_TEST__,V={title:"Tests/PropsReactivity",tags:["!dev","!autodocs","!manifest"]},r={render:()=>({components:{FSButton:s,FSTextField:m},setup(){const e=n("Before"),o=n(!1);return{label:e,disabled:o,change:()=>{e.value="After",o.value=!0}}},template:`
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
