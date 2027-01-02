import{s as g}from"./iframe-DE0PSNpF.js";import{u as n}from"./visibility-BMPy-HuH.js";import{_ as f}from"./FSDialogAcknowledgeAlert-BmOMFN2h.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogSubmit-CoGdx7q8.js";import"./FSFadeOut-DWZAwtgT.js";import"./useBreakpoints-C6_F8sBy.js";import"./useColors-Fl1lmcuN.js";import"./css-Vx_gdQ6_.js";import"./FSButton-C8y4Fd45.js";import"./FSRouterLink-peYKLZ9L.js";import"./FSText-BHJjQfdE.js";import"./useSlots-8z78zF_U.js";import"./useTextFonts-UiDDq2-4.js";import"./FSSpan-Dc3tA2yx.js";import"./FSIcon-D691SAmY.js";import"./VIcon-BtfoQ3Lm.js";import"./color-CSCN9iko.js";import"./size-_Zvqg3hZ.js";import"./FSCard-DTGX-Qok.js";import"./FSRow-4-fufKzE.js";import"./VProgressCircular-CfHOzanm.js";import"./intersectionObserver-DXovxQU9.js";import"./FSCol-SFln5q6S.js";import"./attrs-MHE5gvkP.js";import"./FSDialog-f-gyeEv0.js";import"./VDialog-BPRIqT-e.js";import"./VOverlay-CcFeu1Q3.js";import"./easing-DY7PVvcf.js";import"./anchor-BSGtnJlr.js";import"./lazy-Bde-i1Y5.js";import"./router-DYlWxc7o.js";import"./scopeId-BYkTf7IS.js";import"./transition-CCN_XYGc.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-PBeQc2dR.js";import"./VDefaultsProvider-CU2E4UAU.js";import"./FSErrorToast-CkzCvgxQ.js";import"./hubFactory-Ca58VyVq.js";import"./useAppAuthToken-CG3T0r92.js";import"./composableFactory-C5I9e1F_.js";import"./base-DETXzOHY.js";g();const{expect:a,fn:y,screen:w,waitFor:B,within:u}=__STORYBOOK_MODULE_TEST__,lt={title:"Core/Components/Lists/Alerts/DialogAcknowledgeAlert",component:f,tags:["autodocs"],args:{alertId:"alert-2",modelValue:!0,"onUpdate:modelValue":y()}},o={play:async({args:e,userEvent:r})=>{const t=u(await w.findByRole("dialog"));await a(await n(await t.findByText("Do you want to acknowledge this alert?"))).toBeVisible(),await r.click(await n(await t.findByRole("button",{name:"Validate"}))),await B(()=>a(e["onUpdate:modelValue"]).toHaveBeenCalledTimes(1)),await a(e["onUpdate:modelValue"]).toHaveBeenCalledWith(!1)}},i={tags:["!autodocs"],args:{alertId:"removed-alert"},play:async({args:e,userEvent:r})=>{const t=u(await w.findByRole("dialog"));await r.click(await n(await t.findByRole("button",{name:"Validate"}))),await a(await t.findByText("Entity not found")).toBeVisible(),await a(e["onUpdate:modelValue"]).not.toHaveBeenCalled()}},dt=["Default","Refused"];var l,d,m;o.parameters={...o.parameters,docs:{...(l=o.parameters)==null?void 0:l.docs,source:{originalSource:`{
  play: async ({ args, userEvent }) => {
    const dialog = within(await screen.findByRole("dialog"));
    await expect(await untilClickable(await dialog.findByText("Do you want to acknowledge this alert?"))).toBeVisible();
    await userEvent.click(await untilClickable(await dialog.findByRole("button", { name: "Validate" })));
    await waitFor(() => expect(args["onUpdate:modelValue"]).toHaveBeenCalledTimes(1));
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledWith(false);
  }
}`,...(m=(d=o.parameters)==null?void 0:d.docs)==null?void 0:m.source}}};var s,p,c;i.parameters={...i.parameters,docs:{...(s=i.parameters)==null?void 0:s.docs,source:{originalSource:`{
  tags: ["!autodocs"],
  args: {
    alertId: "removed-alert"
  },
  play: async ({ args, userEvent }) => {
    const dialog = within(await screen.findByRole("dialog"));
    await userEvent.click(await untilClickable(await dialog.findByRole("button", { name: "Validate" })));
    await expect(await dialog.findByText("Entity not found")).toBeVisible();
    await expect(args["onUpdate:modelValue"]).not.toHaveBeenCalled();
  }
}`,...(c=(p=i.parameters)==null?void 0:p.docs)==null?void 0:c.source}}};export{o as Default,i as Refused,dt as __namedExportsOrder,lt as default};
