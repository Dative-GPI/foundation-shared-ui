import{aa as L,ah as st,af as O,s as lt}from"./iframe-DE0PSNpF.js";import{a as ct,b as mt}from"./properties-BMq2UD_t.js";import{u as C}from"./visibility-BMPy-HuH.js";import{_ as wt}from"./FSVirtualTable-Dh-_sIr1.js";import{_ as q}from"./FSBaseAlertsList-BeqPl5wZ.js";import"./preload-helper-Dp1pzeXC.js";import"./FSVirtualTableUI-Cm_7fs1z.js";import"./FSDataIteratorItem-B4o_W4R0.js";import"./FSRow-4-fufKzE.js";import"./css-Vx_gdQ6_.js";import"./useBreakpoints-C6_F8sBy.js";import"./FSCol-SFln5q6S.js";import"./FSText-BHJjQfdE.js";import"./useColors-Fl1lmcuN.js";import"./useSlots-8z78zF_U.js";import"./useTextFonts-UiDDq2-4.js";import"./FSTile-DN2Kw3Ip.js";import"./FSCard-DTGX-Qok.js";import"./FSRouterLink-peYKLZ9L.js";import"./VProgressCircular-CfHOzanm.js";import"./color-CSCN9iko.js";import"./intersectionObserver-DXovxQU9.js";import"./size-_Zvqg3hZ.js";import"./FSCheckbox-D7zG8xv_.js";import"./FSIcon-D691SAmY.js";import"./VIcon-BtfoQ3Lm.js";import"./FSSpan-Dc3tA2yx.js";import"./useRules-BZhNjTTp.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-BIgCmpN8.js";import"./VSelectionControl-B7e4C8Ih.js";import"./density-D8tUBPLx.js";import"./index-DQCVmCfB.js";import"./VLabel-B2mtnjlP.js";import"./VInput-BsWhr38M.js";import"./index-MUeCrDeF.js";import"./transition-CCN_XYGc.js";import"./FSVirtualCol-CDal5CHc.js";import"./FSFadeOut-DWZAwtgT.js";import"./index-D8VqtjGM.js";import"./useEagerImages-CInM4t1o.js";import"./FSSearchField-I55_4ZuF.js";import"./FSTextField-CCN-qLav.js";import"./FSBaseField-C0jsUpQy.js";import"./FSButton-C8y4Fd45.js";import"./VTextField-B2EGZlaI.js";import"./VField-B7J62Tqd.js";import"./loader-aoK7dGbT.js";import"./VProgressLinear-Bu19yu2l.js";import"./location-BbSjO5nV.js";import"./anchor-BSGtnJlr.js";import"./rounded-DdyJDo-i.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-CU2E4UAU.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BgljU0R7.js";import"./props-CkbQL5BV.js";import"./FSLink-D-Qktlf_.js";import"./FSChip-KV5fKH1L.js";import"./FSMenu-CVtC-E_d.js";import"./VMenu-BeNx_Y0H.js";import"./VOverlay-CcFeu1Q3.js";import"./lazy-Bde-i1Y5.js";import"./router-DYlWxc7o.js";import"./scopeId-BYkTf7IS.js";import"./dialog-transition-PBeQc2dR.js";import"./FSDivider-_22DEC3e.js";import"./FSBadge-jx38D_le.js";import"./FSVirtualGrid-BRDW27GD.js";import"./FSVirtualWrap-bNWwv99w.js";import"./FSOptionGroup-CEVNvNvc.js";import"./FSSlideGroup-BJBIZ8Qy.js";import"./FSButtonNextIcon-RW3dzcGt.js";import"./VSlideGroup-steRAFu2.js";import"./group-MUhr319V.js";import"./VSlideGroupItem-CNNGemtt.js";import"./FSWrapGroup-Cz9PA8a1.js";import"./FSLoader-oD3FVGdl.js";import"./elevation-DGIbz1Az.js";import"./FSLoadDataTable-B0yYzpSw.js";import"./composableFactory-C5I9e1F_.js";import"./base-DETXzOHY.js";import"./FSDialogAcknowledgeAlert-BmOMFN2h.js";import"./FSDialogSubmit-CoGdx7q8.js";import"./FSDialog-f-gyeEv0.js";import"./VDialog-BPRIqT-e.js";import"./FSErrorToast-CkzCvgxQ.js";import"./hubFactory-Ca58VyVq.js";import"./useAppAuthToken-CG3T0r92.js";import"./FSTagGroup-CDMyfQZa.js";import"./FSTag-BCLmyGQG.js";import"./VBtn-DKRmqglV.js";import"./border-p01P-H_n.js";import"./variant-8ww4ZRAC.js";import"./position-BY71hR0B.js";import"./FSImage-BDLr84Hw.js";import"./FSImageUI-Cg1VHJX8.js";import"./VImg-D_d_1EC7.js";import"./useImages-qBmENObf.js";import"./base-CmdGny12.js";import"./useClientTable-kITOPHTk.js";import"./sort-CeEdGYWz.js";import"./searchTools-BJkFNaqN.js";import"./alertsTools-Dn_AHC0d.js";lt();const{expect:a,screen:y,spyOn:pt,waitFor:w,within:r}=__STORYBOOK_MODULE_TEST__,ca={title:"Core/Components/Lists/Base Lists/BaseAlertsList",component:q,tags:["autodocs"],argTypes:{...mt([wt],q),...ct(q),tableCode:{control:"select",options:["alerts1","alerts2"]}}},m=t=>({components:{FSBaseAlertsList:q},setup(){return{args:t}},template:`
    <FSBaseAlertsList
      v-model="args.modelValue"
      v-bind="args"
    />
  `}),u={tableCode:"alerts2",hidePending:!0,allowAcknowledge:!0,alertFilters:{scenarioId:"storybook-400-alerts",startDate:"now - 1d",endDate:"now"}},B={...u,alertFilters:{...u.alertFilters,startDate:"now - 1w"}},N=/\/alerts(\?|$)/,p=t=>[...t.querySelectorAll(".fs-virtual-grid__row")],f=t=>getComputedStyle(t,"::before").width==="4px",it=t=>{const e=t.closest(".fs-virtual-table").querySelector(".fs-virtual-grid__header");return getComputedStyle(t).backgroundColor!==getComputedStyle(e).backgroundColor},_=t=>t.children[1].querySelector(".fs-text"),l=t=>w(()=>{const e=p(t);return a(e.length).toBeGreaterThan(1),e},{timeout:5e3}),k=t=>Number(t.querySelector("[aria-rowcount]").getAttribute("aria-rowcount")),b={render:m,args:{tableCode:"alerts1",notAcknowledged:!1,hidePending:!1,modelValue:[],allowAcknowledge:!0},play:async({canvas:t,canvasElement:e,userEvent:o})=>{await l(e),await a(t.queryByRole("button",{name:"Filter History"})).toBeNull();for(const n of["mdi","17"])await o.type(t.getByRole("textbox"),n),await a(await t.findByText("No data")).toBeVisible(),await o.clear(t.getByRole("textbox")),await l(e)}},h={render:m,args:u,play:async({canvasElement:t})=>{const e=await l(t),o=e.map(f),n=o.filter(Boolean).length;await a(n).toBeGreaterThan(1),await a(n).toBeLessThan(e.length),await a(o).toEqual(e.map((d,g)=>g<n)),await a(e.map(it)).toEqual(o);for(const[d,g]of e.entries())await a(r(g).queryAllByRole("button",{name:"Acknowledge"})).toHaveLength(o[d]?1:0),await a(getComputedStyle(_(g)).fontWeight).toBe(o[d]?"700":"500"),await a(r(g).getByRole("img",{name:/^(Error|Warning|Information)$/})).toBeVisible();const i=r(e[0]).getByRole("button",{name:"Acknowledge"}),[c,s]=[i.querySelector(".v-icon"),r(i).getByText("Acknowledge")];await a(getComputedStyle(c).fontSize).toBe(getComputedStyle(s).fontSize);const{left:F,right:x}=i.getBoundingClientRect();await a([c.getBoundingClientRect().left-F,x-s.getBoundingClientRect().right].map(Math.round)).toEqual([9,17]),await a(e.slice(0,n).some(d=>r(d).queryByText("Resolved")!=null)).toBe(!0),await a(t.querySelector(".fs-checkbox")).toBeNull()}},R={render:m,args:{...u,allowAcknowledge:!1},play:async({canvas:t,canvasElement:e})=>{const[o]=await l(e);await a(r(o).getByText("Not acknowledged")).toBeVisible(),await a(t.queryByRole("button",{name:"Acknowledge"})).toBeNull()}},A={render:m,args:{...u,itemTo:t=>({name:"Home",query:{alert:t.id}})},play:async({canvas:t,canvasElement:e,userEvent:o})=>{const n=pt(st,"push").mockImplementation(async()=>{});try{await l(e);const i=()=>t.queryAllByRole("button",{name:"Acknowledge"}),c=i().length;await o.click(i()[0]);const s=r(await y.findByRole("dialog"));await C(await s.findByText("Do you want to acknowledge this alert?")),await o.click(await C(await s.findByRole("button",{name:"Cancel"}))),await w(()=>a(y.queryByText("Do you want to acknowledge this alert?")).toBeNull()),await a(i()).toHaveLength(c),await o.click(i()[0]);const F=r(await y.findByRole("dialog"));await o.click(await C(await F.findByRole("button",{name:"Validate"}))),await w(()=>a(i()).toHaveLength(c-1),{timeout:5e3});const x=p(e).map(f);await a(x.filter(Boolean)).toHaveLength(c-1),await a(p(e).map(it)).toEqual(x),await a(n).not.toHaveBeenCalled(),await w(()=>a(y.queryByRole("dialog")).toBeNull()),await o.click(_(p(e)[0])),await a(n).toHaveBeenCalledTimes(1)}finally{n.mockRestore()}}},v={render:m,args:u,play:async({canvas:t,canvasElement:e,userEvent:o})=>{await l(e);const n=k(e),i=O(N).length;await a(t.queryByRole("button",{name:"Filter Date"})).toBeNull(),await o.type(t.getByRole("textbox"),"8"),await w(()=>a(k(e)).toBeLessThan(n));for(const s of p(e))await a(_(s)).toHaveTextContent("Cold room temperature > 8 °C");await o.clear(t.getByRole("textbox")),await w(()=>a(k(e)).toBe(n)),await o.click(t.getByRole("button",{name:"Criticity"}));const c=r(await y.findByRole("dialog",{name:"Criticity"}));await o.click(await C(await c.findByRole("menuitemcheckbox",{name:"Information"}))),await w(()=>a(k(e)).toBeLessThan(n));for(const s of p(e))await a(r(s).getByRole("img",{name:"Information"})).toBeVisible();await a(O(N)).toHaveLength(i)}},T={render:m,args:{...B,notAcknowledged:!0},play:async({canvasElement:t})=>{const e=await l(t);await a(e.every(f)).toBe(!0)}},S={render:m,args:{...B,hidePending:!1,alertFilters:{...B.alertFilters,acknowledged:!1,statuses:[L.Unresolved,L.Triggered]}},play:async({canvasElement:t})=>{for(const e of await l(t))await a(f(e)).toBe(!0),await a(r(e).getByText(/^(Unresolved|Triggered)$/)).toBeVisible()}},E={render:m,args:{...B,notAcknowledged:!0,hidePending:!0,alertFilters:{...B.alertFilters,acknowledged:!0,statuses:[L.Pending]}},play:async({canvasElement:t})=>{for(const e of await l(t))await a(f(e)).toBe(!1),await a(r(e).getByText("Pending")).toBeVisible()}},ma=["Default","ToAcknowledge","NotAllowed","Acknowledge","SearchAndFilters","NotAcknowledged","ParentFilters","ParentFiltersWin"];var H,V,D;b.parameters={...b.parameters,docs:{...(H=b.parameters)==null?void 0:H.docs,source:{originalSource:`{
  render,
  args: {
    tableCode: "alerts1",
    notAcknowledged: false,
    hidePending: false,
    modelValue: [],
    allowAcknowledge: true,
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    await waitForRows(canvasElement);
    await expect(canvas.queryByRole("button", { name: "Filter History" })).toBeNull();
    for (const term of ["mdi", "17"]) {
      await userEvent.type(canvas.getByRole("textbox"), term);
      await expect(await canvas.findByText("No data")).toBeVisible();
      await userEvent.clear(canvas.getByRole("textbox"));
      await waitForRows(canvasElement);
    }
  }
}`,...(D=(V=b.parameters)==null?void 0:V.docs)==null?void 0:D.source}}};var P,U,W;h.parameters={...h.parameters,docs:{...(P=h.parameters)==null?void 0:P.docs,source:{originalSource:`{
  render,
  args: LAST_DAY,
  play: async ({ canvasElement }) => {
    const rows = await waitForRows(canvasElement);

    const marks = rows.map(isMarked);
    const count = marks.filter(Boolean).length;
    await expect(count).toBeGreaterThan(1);
    await expect(count).toBeLessThan(rows.length);
    await expect(marks).toEqual(rows.map((_, index) => index < count));
    await expect(rows.map(isColored)).toEqual(marks);

    for (const [index, row] of rows.entries()) {
      await expect(within(row).queryAllByRole("button", { name: "Acknowledge" })).toHaveLength(marks[index] ? 1 : 0);
      await expect(getComputedStyle(labelOf(row)).fontWeight).toBe(marks[index] ? "700" : "500");
      await expect(within(row).getByRole("img", { name: /^(Error|Warning|Information)$/ })).toBeVisible();
    }
    // La case du bouton a la taille de son texte, et moins de marge avant elle qu'après lui.
    const button = within(rows[0]).getByRole("button", { name: "Acknowledge" });
    const [checkbox, text] = [button.querySelector(".v-icon")!, within(button).getByText("Acknowledge")];
    await expect(getComputedStyle(checkbox).fontSize).toBe(getComputedStyle(text).fontSize);
    const { left, right } = button.getBoundingClientRect();
    await expect([checkbox.getBoundingClientRect().left - left, right - text.getBoundingClientRect().right].map(Math.round)).toEqual([9, 17]);
    // Une alerte résolue peut rester à acquitter.
    await expect(rows.slice(0, count).some(row => within(row).queryByText("Resolved") != null)).toBe(true);
    await expect(canvasElement.querySelector(".fs-checkbox")).toBeNull();
  }
}`,...(W=(U=h.parameters)==null?void 0:U.docs)==null?void 0:W.source}}};var I,M,K;R.parameters={...R.parameters,docs:{...(I=R.parameters)==null?void 0:I.docs,source:{originalSource:`{
  render,
  args: { ...LAST_DAY, allowAcknowledge: false },
  play: async ({ canvas, canvasElement }) => {
    const [first] = await waitForRows(canvasElement);
    await expect(within(first).getByText("Not acknowledged")).toBeVisible();
    await expect(canvas.queryByRole("button", { name: "Acknowledge" })).toBeNull();
  }
}`,...(K=(M=R.parameters)==null?void 0:M.docs)==null?void 0:K.source}}};var Y,$,z;A.parameters={...A.parameters,docs:{...(Y=A.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  render,
  args: { ...LAST_DAY, itemTo: (alert) => ({ name: "Home", query: { alert: alert.id } }) },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const push = spyOn(router, "push").mockImplementation(async () => {});
    try {
      await waitForRows(canvasElement);
      const buttons = () => canvas.queryAllByRole("button", { name: "Acknowledge" });
      const count = buttons().length;

      await userEvent.click(buttons()[0]);
      const dialog = within(await screen.findByRole("dialog"));
      await untilClickable(await dialog.findByText("Do you want to acknowledge this alert?"));
      await userEvent.click(await untilClickable(await dialog.findByRole("button", { name: "Cancel" })));
      await waitFor(() => expect(screen.queryByText("Do you want to acknowledge this alert?")).toBeNull());
      await expect(buttons()).toHaveLength(count);

      await userEvent.click(buttons()[0]);
      const confirmation = within(await screen.findByRole("dialog"));
      await userEvent.click(await untilClickable(await confirmation.findByRole("button", { name: "Validate" })));
      await waitFor(() => expect(buttons()).toHaveLength(count - 1), { timeout: 5000 });
      const marks = rowsOf(canvasElement).map(isMarked);
      await expect(marks.filter(Boolean)).toHaveLength(count - 1);
      await expect(rowsOf(canvasElement).map(isColored)).toEqual(marks);
      await expect(push).not.toHaveBeenCalled();

      await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
      await userEvent.click(labelOf(rowsOf(canvasElement)[0]));
      await expect(push).toHaveBeenCalledTimes(1);
    }
    finally {
      push.mockRestore();
    }
  }
}`,...(z=($=A.parameters)==null?void 0:$.docs)==null?void 0:z.source}}};var G,Q,j;v.parameters={...v.parameters,docs:{...(G=v.parameters)==null?void 0:G.docs,source:{originalSource:`{
  render,
  args: LAST_DAY,
  play: async ({ canvas, canvasElement, userEvent }) => {
    await waitForRows(canvasElement);
    const total = rowCountOf(canvasElement);
    const requests = requestedUrls(ALERTS_REQUEST).length;
    await expect(canvas.queryByRole("button", { name: "Filter Date" })).toBeNull();

    await userEvent.type(canvas.getByRole("textbox"), "8");
    await waitFor(() => expect(rowCountOf(canvasElement)).toBeLessThan(total));
    for (const row of rowsOf(canvasElement)) {
      await expect(labelOf(row)).toHaveTextContent("Cold room temperature > 8 °C");
    }
    await userEvent.clear(canvas.getByRole("textbox"));
    await waitFor(() => expect(rowCountOf(canvasElement)).toBe(total));

    await userEvent.click(canvas.getByRole("button", { name: "Criticity" }));
    const menu = within(await screen.findByRole("dialog", { name: "Criticity" }));
    await userEvent.click(await untilClickable(await menu.findByRole("menuitemcheckbox", { name: "Information" })));
    await waitFor(() => expect(rowCountOf(canvasElement)).toBeLessThan(total));
    for (const row of rowsOf(canvasElement)) {
      await expect(within(row).getByRole("img", { name: "Information" })).toBeVisible();
    }
    await expect(requestedUrls(ALERTS_REQUEST)).toHaveLength(requests);
  }
}`,...(j=(Q=v.parameters)==null?void 0:Q.docs)==null?void 0:j.source}}};var J,X,Z;T.parameters={...T.parameters,docs:{...(J=T.parameters)==null?void 0:J.docs,source:{originalSource:`{
  render,
  args: { ...LAST_WEEK, notAcknowledged: true },
  play: async ({ canvasElement }) => {
    const rows = await waitForRows(canvasElement);
    await expect(rows.every(isMarked)).toBe(true);
  }
}`,...(Z=(X=T.parameters)==null?void 0:X.docs)==null?void 0:Z.source}}};var tt,et,at;S.parameters={...S.parameters,docs:{...(tt=S.parameters)==null?void 0:tt.docs,source:{originalSource:`{
  render,
  args: {
    ...LAST_WEEK,
    hidePending: false,
    alertFilters: { ...LAST_WEEK.alertFilters, acknowledged: false, statuses: [AlertStatus.Unresolved, AlertStatus.Triggered] }
  },
  play: async ({ canvasElement }) => {
    for (const row of await waitForRows(canvasElement)) {
      await expect(isMarked(row)).toBe(true);
      await expect(within(row).getByText(/^(Unresolved|Triggered)$/)).toBeVisible();
    }
  }
}`,...(at=(et=S.parameters)==null?void 0:et.docs)==null?void 0:at.source}}};var ot,nt,rt;E.parameters={...E.parameters,docs:{...(ot=E.parameters)==null?void 0:ot.docs,source:{originalSource:`{
  render,
  args: {
    ...LAST_WEEK,
    notAcknowledged: true,
    hidePending: true,
    alertFilters: { ...LAST_WEEK.alertFilters, acknowledged: true, statuses: [AlertStatus.Pending] }
  },
  play: async ({ canvasElement }) => {
    for (const row of await waitForRows(canvasElement)) {
      await expect(isMarked(row)).toBe(false);
      await expect(within(row).getByText("Pending")).toBeVisible();
    }
  }
}`,...(rt=(nt=E.parameters)==null?void 0:nt.docs)==null?void 0:rt.source}}};export{A as Acknowledge,b as Default,T as NotAcknowledged,R as NotAllowed,S as ParentFilters,E as ParentFiltersWin,v as SearchAndFilters,h as ToAcknowledge,ma as __namedExportsOrder,ca as default};
