import{s as g}from"./iframe-DE0PSNpF.js";import{_ as F}from"./FSButton-C8y4Fd45.js";import{_ as M}from"./FSCard-DTGX-Qok.js";import{_ as u}from"./FSMenu-CVtC-E_d.js";import{_ as S}from"./FSText-BHJjQfdE.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRouterLink-peYKLZ9L.js";import"./FSSpan-Dc3tA2yx.js";import"./useSlots-8z78zF_U.js";import"./useTextFonts-UiDDq2-4.js";import"./useBreakpoints-C6_F8sBy.js";import"./FSIcon-D691SAmY.js";import"./useColors-Fl1lmcuN.js";import"./css-Vx_gdQ6_.js";import"./VIcon-BtfoQ3Lm.js";import"./color-CSCN9iko.js";import"./size-_Zvqg3hZ.js";import"./FSCol-SFln5q6S.js";import"./FSRow-4-fufKzE.js";import"./attrs-MHE5gvkP.js";import"./VProgressCircular-CfHOzanm.js";import"./intersectionObserver-DXovxQU9.js";import"./VMenu-BeNx_Y0H.js";import"./VOverlay-CcFeu1Q3.js";import"./easing-DY7PVvcf.js";import"./anchor-BSGtnJlr.js";import"./lazy-Bde-i1Y5.js";import"./router-DYlWxc7o.js";import"./scopeId-BYkTf7IS.js";import"./transition-CCN_XYGc.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-PBeQc2dR.js";import"./VDefaultsProvider-CU2E4UAU.js";g();const{expect:t,screen:a,waitFor:o}=__STORYBOOK_MODULE_TEST__,ot={title:"Shared/Components/Menu",component:u,tags:["autodocs"],args:{modelValue:!1},render:e=>({components:{FSMenu:u,FSButton:F,FSCard:M,FSText:S},setup(){return{args:e}},template:`
      <FSMenu
        :closeOnContentClick="false"
        v-bind="args"
      >
        <template #activator="{ props: activatorProps }">
          <FSButton
            label="Open"
            v-bind="activatorProps"
          />
        </template>
        <FSCard padding="16px">
          <FSText>Menu content</FSText>
        </FSCard>
      </FSMenu>
    `})},r={play:async({canvas:e,userEvent:n})=>{await n.click(e.getByRole("button",{name:"Open"})),await o(()=>t(a.getByText("Menu content")).toBeVisible())}},i={args:{lazy:!0},play:async({canvas:e,userEvent:n})=>{const s=e.getByRole("button",{name:"Open"});await t(s).toHaveAttribute("aria-haspopup","menu"),await t(s).toHaveAttribute("aria-expanded","false"),await t(a.queryByText("Menu content")).toBeNull(),await n.click(s),await o(()=>t(a.getByText("Menu content")).toBeVisible());const c=()=>e.getByRole("button",{name:/^Open/});await o(()=>t(c()).toHaveAttribute("aria-expanded","true")),await n.keyboard("{Escape}"),await o(()=>t(a.queryByText("Menu content")).not.toBeVisible()),await n.click(c()),await o(()=>t(a.getByText("Menu content")).toBeVisible())}},p={args:{lazy:!0,modelValue:!0},play:async()=>{await o(()=>t(a.getByText("Menu content")).toBeVisible())}},nt=["Default","Lazy","LazyOpenedByModel"];var m,l,d;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Open" }));
    await waitFor(() => expect(screen.getByText("Menu content")).toBeVisible());
  }
}`,...(d=(l=r.parameters)==null?void 0:l.docs)==null?void 0:d.source}}};var y,B,w;i.parameters={...i.parameters,docs:{...(y=i.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: {
    lazy: true
  },
  play: async ({ canvas, userEvent }) => {
    const activator = canvas.getByRole("button", { name: "Open" });
    await expect(activator).toHaveAttribute("aria-haspopup", "menu");
    await expect(activator).toHaveAttribute("aria-expanded", "false");
    await expect(screen.queryByText("Menu content")).toBeNull();

    await userEvent.click(activator);
    await waitFor(() => expect(screen.getByText("Menu content")).toBeVisible());
    // Monté, le menu est « possédé » par le bouton (\`aria-owns\`), dont le nom accessible comprend alors son contenu.
    const openedActivator = () => canvas.getByRole("button", { name: /^Open/ });
    await waitFor(() => expect(openedActivator()).toHaveAttribute("aria-expanded", "true"));

    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByText("Menu content")).not.toBeVisible());
    await userEvent.click(openedActivator());
    await waitFor(() => expect(screen.getByText("Menu content")).toBeVisible());
  }
}`,...(w=(B=i.parameters)==null?void 0:B.docs)==null?void 0:w.source}}};var x,b,v;p.parameters={...p.parameters,docs:{...(x=p.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    lazy: true,
    modelValue: true
  },
  play: async () => {
    await waitFor(() => expect(screen.getByText("Menu content")).toBeVisible());
  }
}`,...(v=(b=p.parameters)==null?void 0:b.docs)==null?void 0:v.source}}};export{r as Default,i as Lazy,p as LazyOpenedByModel,nt as __namedExportsOrder,ot as default};
