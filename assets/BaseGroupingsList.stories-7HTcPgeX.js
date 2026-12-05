import{a as c,b as S}from"./properties-Bh9z9y1n.js";import{F}from"./FSDataTable-ACNmc_PU.js";import r from"./FSBaseGroupingsList-C1EAiSV6.js";import"./iframe-NOOuIVJP.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-DzclIPYn.js";import"./useBreakpoints-CfpCe0NK.js";import"./useColors-C6HoPENk.js";import"./css-D9NnPETD.js";import"./color-DOKUdgvp.js";import"./elevation-BvLzn9hC.js";import"./FSCol-DTvp4F8g.js";import"./FSRow-CSBPuudd.js";import"./FSDataTableUI-B3hWp6nh.js";import"./FSText-CCa8W54v.js";import"./useSlots-CU67mdLL.js";import"./FSTile-45hhgRqR.js";import"./FSCard-GHn5GFDo.js";import"./FSRouterLink-DTf7F-eB.js";import"./VProgressCircular-DqV_n_Pr.js";import"./intersectionObserver-B0YJ_XsX.js";import"./size-Ct91e7g0.js";import"./FSCheckbox-CYgt_ITW.js";import"./FSIcon-DFcSGj-g.js";import"./VIcon-C3YxqTUP.js";import"./FSSpan-D97HOzGb.js";import"./useRules-D4-NOEXG.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-CXzYbwna.js";import"./VSelectionControl-Dg_MAgmr.js";import"./density-Df1sjp5q.js";import"./index-IJo9QhLB.js";import"./VLabel-DJLauuIs.js";import"./VInput-BxhlSq6N.js";import"./index-BS_pflUw.js";import"./transition-CbLADWSe.js";import"./FSSearchField-BGaEikK2.js";import"./FSTextField-yxpzpg68.js";import"./FSBaseField-BkOwd1uu.js";import"./FSButton-iHA6xtM_.js";import"./VTextField-gHlW_0gV.js";import"./VField-CoKPyKCp.js";import"./loader-kxGo9Cr1.js";import"./VProgressLinear-Ei_bQ49o.js";import"./anchor-Bx57N36O.js";import"./rounded-qLpUP04I.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-PZFtv_1K.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Cf2gz_yp.js";import"./props-CkbQL5BV.js";import"./FSSelectField-CHh760QF.js";import"./FSDialogMenu-DToSUKZ3.js";import"./VDialog-t_d4cKGZ.js";import"./VOverlay-D-zfc0yy.js";import"./lazy-gPqAm9q-.js";import"./router-rhnz5ukw.js";import"./scopeId-D4Vcdz7m.js";import"./dialog-transition-DiV9jh_6.js";import"./FSSlideGroup-D94IRfZr.js";import"./FSButtonNextIcon-CmwpnP3Q.js";import"./VSlideGroup-DTDrPNIu.js";import"./group-0sj8x2E-.js";import"./VSlideGroupItem-EHK_xcwG.js";import"./FSToggleSet-DxK1Y2vA.js";import"./FSWrapGroup-3rklwckF.js";import"./FSFadeOut-DshEFHmU.js";import"./FSRadio-B90MuacX.js";import"./VSelect-DYKgTZuz.js";import"./VList-DXMgK-VI.js";import"./border-Ku6wUD3-.js";import"./variant-DUzHwkW3.js";import"./VImg-cYISC_l7.js";import"./VMenu-BjaxdD8N.js";import"./FSDivider-D_Zzn88V.js";import"./FSChip-Bc3V-4eD.js";import"./FSMenu-C-5Mg_52.js";import"./FSOptionGroup-Da7iD_Y8.js";import"./searchTools-BJkFNaqN.js";import"./VBtn-DUlHoSEn.js";import"./position-2WiCTxP5.js";import"./filter-BQIl1Z2f.js";import"./composableFactory-CEV_0DGi.js";import"./base-Cn1YkkGX.js";import"./FSGroupingTileUI-Bx6RnWvW.js";import"./FSEntityCountBadge-BnsBpTor.js";import"./FSColor-Bmq-WNIz.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-DzVKBCEo.js";import"./FSIconCard-DE53om4w.js";import"./FSImage-DyMRlqQX.js";import"./FSImageUI-BvaDbFas.js";import"./useImages-DzqCkxsC.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CisiTwJd.js";import"./useGroupings-BYGWuGj_.js";const it={title:"Core/Components/Lists/Base Lists/BaseGroupingsList",component:r,tags:["autodocs"],argTypes:{...S([F],r),...c(r)}},o={render:t=>({components:{FSBaseGroupingsList:r},setup(){return{args:t}},template:`
      <FSBaseGroupingsList
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:[],groupingFilters:{}}},e={render:t=>({components:{FSBaseGroupingsList:r},setup(){return{args:t}},template:`
      <FSBaseGroupingsList
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:[],groupingFilters:{},selectable:!0}},p={render:t=>({components:{FSBaseGroupingsList:r},setup(){return{args:t}},template:`
      <FSBaseGroupingsList
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:[],groupingFilters:{},selectable:!0,singleSelect:!0}},mt=["Default","Selectable","SingleSelect"];var i,m,s;o.parameters={...o.parameters,docs:{...(i=o.parameters)==null?void 0:i.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSBaseGroupingsList },
    setup() {
      return { args };
    },
    template: \`
      <FSBaseGroupingsList
        v-model="args.modelValue"
        v-bind="args"
      />
    \`,
  }),
  args: {
    modelValue: [],
    groupingFilters: {}
  },
}`,...(s=(m=o.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};var n,a,l;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSBaseGroupingsList },
    setup() {
      return { args };
    },
    template: \`
      <FSBaseGroupingsList
        v-model="args.modelValue"
        v-bind="args"
      />
    \`,
  }),
  args: {
    modelValue: [],
    groupingFilters: {},
    selectable: true,
  },
}`,...(l=(a=e.parameters)==null?void 0:a.docs)==null?void 0:l.source}}};var u,g,d;p.parameters={...p.parameters,docs:{...(u=p.parameters)==null?void 0:u.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSBaseGroupingsList },
    setup() {
      return { args };
    },
    template: \`
      <FSBaseGroupingsList
        v-model="args.modelValue"
        v-bind="args"
      />
    \`,
  }),
  args: {
    modelValue: [],
    groupingFilters: {},
    selectable: true,
    singleSelect: true,
  },
}`,...(d=(g=p.parameters)==null?void 0:g.docs)==null?void 0:d.source}}};export{o as Default,e as Selectable,p as SingleSelect,mt as __namedExportsOrder,it as default};
