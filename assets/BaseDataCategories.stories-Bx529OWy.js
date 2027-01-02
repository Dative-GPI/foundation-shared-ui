import{ai as g,af as C,s as y}from"./iframe-DE0PSNpF.js";import{F as i}from"./FSBaseDataCategoriesList-B2r70zr9.js";import{F as b}from"./FSDataTable-DHwfvjOX.js";import{a as h,b as w}from"./properties-BMq2UD_t.js";import{_ as x}from"./FSDataTableUI-DbKkzeqg.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCol-SFln5q6S.js";import"./css-Vx_gdQ6_.js";import"./useBreakpoints-C6_F8sBy.js";import"./FSRow-4-fufKzE.js";import"./FSCard-DTGX-Qok.js";import"./FSRouterLink-peYKLZ9L.js";import"./useColors-Fl1lmcuN.js";import"./VProgressCircular-CfHOzanm.js";import"./color-CSCN9iko.js";import"./intersectionObserver-DXovxQU9.js";import"./size-_Zvqg3hZ.js";import"./FSIcon-D691SAmY.js";import"./VIcon-BtfoQ3Lm.js";import"./FSSpan-Dc3tA2yx.js";import"./useSlots-8z78zF_U.js";import"./useTextFonts-UiDDq2-4.js";import"./FSFadeOut-DWZAwtgT.js";import"./FSSearchField-I55_4ZuF.js";import"./FSTextField-CCN-qLav.js";import"./FSBaseField-C0jsUpQy.js";import"./useRules-BZhNjTTp.js";import"./VInput-BsWhr38M.js";import"./index-MUeCrDeF.js";import"./transition-CCN_XYGc.js";import"./density-D8tUBPLx.js";import"./FSButton-C8y4Fd45.js";import"./FSText-BHJjQfdE.js";import"./attrs-MHE5gvkP.js";import"./VTextField-B2EGZlaI.js";import"./VField-B7J62Tqd.js";import"./VLabel-B2mtnjlP.js";import"./loader-aoK7dGbT.js";import"./VProgressLinear-Bu19yu2l.js";import"./location-BbSjO5nV.js";import"./anchor-BSGtnJlr.js";import"./rounded-DdyJDo-i.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-CU2E4UAU.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BgljU0R7.js";import"./props-CkbQL5BV.js";import"./FSButtonCheckbox-C0G9MaSI.js";import"./useDataCategories-Ch6W12vD.js";import"./composableFactory-C5I9e1F_.js";import"./modelInfos-C734A82I.js";import"./base-DETXzOHY.js";import"./VSpacer-CQJ3MGj5.js";import"./VList-BzuzIay3.js";import"./border-p01P-H_n.js";import"./elevation-DGIbz1Az.js";import"./router-DYlWxc7o.js";import"./variant-8ww4ZRAC.js";import"./index-DQCVmCfB.js";import"./VImg-D_d_1EC7.js";import"./FSLoadDataTable-B0yYzpSw.js";import"./FSLoader-oD3FVGdl.js";import"./FSDataIteratorItem-B4o_W4R0.js";import"./FSTile-DN2Kw3Ip.js";import"./FSCheckbox-D7zG8xv_.js";import"./VCheckboxBtn-BIgCmpN8.js";import"./VSelectionControl-B7e4C8Ih.js";import"./FSSelectField-DUf-nPuu.js";import"./FSDialogMenu-u6fEl1Ug.js";import"./VDialog-BPRIqT-e.js";import"./VOverlay-CcFeu1Q3.js";import"./lazy-Bde-i1Y5.js";import"./scopeId-BYkTf7IS.js";import"./dialog-transition-PBeQc2dR.js";import"./FSSlideGroup-BJBIZ8Qy.js";import"./FSButtonNextIcon-RW3dzcGt.js";import"./VSlideGroup-steRAFu2.js";import"./group-MUhr319V.js";import"./VSlideGroupItem-CNNGemtt.js";import"./FSToggleSet-AH5_TPDK.js";import"./FSWrapGroup-Cz9PA8a1.js";import"./FSRadio-B_PkJHwQ.js";import"./VSelect-uoFXS5JY.js";import"./VMenu-BeNx_Y0H.js";import"./FSDivider-_22DEC3e.js";import"./FSChip-KV5fKH1L.js";import"./FSMenu-CVtC-E_d.js";import"./FSOptionGroup-CEVNvNvc.js";import"./sort-CeEdGYWz.js";import"./searchTools-BJkFNaqN.js";import"./VBtn-DKRmqglV.js";import"./position-BY71hR0B.js";import"./filter-DjxJzCZx.js";y();const{expect:e,waitFor:T}=__STORYBOOK_MODULE_TEST__,mr={title:"Core/Components/Lists/Base Lists/BaseDataCategoriesList",component:i,tags:["autodocs"],argTypes:{...w([b,x],i),...h(i),tableCode:{control:"select",options:["dataCategories1"]}}},d=t=>({components:{FSBaseDataCategoriesList:i},setup(){return{args:t}},template:`
    <FSBaseDataCategoriesList
      v-model="args.modelValue"
      v-bind="args"
    />
  `}),o={render:d,args:{tableCode:"dataCategories1"}},a={render:d,args:{tableCode:"dataCategories1",dataCategoryFilters:{search:"temperatures",correlated:!0}},play:async({canvas:t,userEvent:u})=>{const r=()=>C(/\/data-categories(\?|$)/).at(-1);await t.findByText(g[1].label),await e(r()).toMatch(/[?&]search=temperatures(&|$)/),await e(r()).toMatch(/[?&]correlated=true(&|$)/),await u.type(t.getByRole("textbox"),"energy"),await T(()=>e(r()).toMatch(/[?&]search=energy(&|$)/)),await e(r()).toMatch(/[?&]correlated=true(&|$)/)}},sr=["Default","ParentFilters"];var p,m,s;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render,
  args: {
    tableCode: "dataCategories1",
  },
}`,...(s=(m=o.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};var n,c,l;a.parameters={...a.parameters,docs:{...(n=a.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render,
  args: {
    tableCode: "dataCategories1",
    dataCategoryFilters: { search: "temperatures", correlated: true }
  },
  play: async ({ canvas, userEvent }) => {
    const lastRequest = () => requestedUrls(/\\/data-categories(\\?|$)/).at(-1);
    await canvas.findByText(DATACATEGORIES[1].label);
    await expect(lastRequest()).toMatch(/[?&]search=temperatures(&|$)/);
    await expect(lastRequest()).toMatch(/[?&]correlated=true(&|$)/);

    await userEvent.type(canvas.getByRole("textbox"), "energy");
    await waitFor(() => expect(lastRequest()).toMatch(/[?&]search=energy(&|$)/));
    await expect(lastRequest()).toMatch(/[?&]correlated=true(&|$)/);
  }
}`,...(l=(c=a.parameters)==null?void 0:c.docs)==null?void 0:l.source}}};export{o as Default,a as ParentFilters,sr as __namedExportsOrder,mr as default};
