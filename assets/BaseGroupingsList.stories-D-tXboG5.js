import{a as c,b as S}from"./properties-BMq2UD_t.js";import{F}from"./FSDataTable-DP92SiUA.js";import r from"./FSBaseGroupingsList-77CjQtP3.js";import"./iframe-Bg2LHfbk.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-BsUUol5X.js";import"./useBreakpoints-BxP3qh29.js";import"./useColors-D9zcCcLj.js";import"./css-FmQSOGkq.js";import"./color-DBZ401Qc.js";import"./elevation-xB319f6L.js";import"./FSCol-B-fQlsqm.js";import"./FSRow-BXcZH9Yg.js";import"./FSDataTableUI-B4v2zQmc.js";import"./FSText-BrIEZV9y.js";import"./useSlots-BY5ciB7c.js";import"./useTextFonts-s_LcCzLB.js";import"./FSTile-ho6pHa8E.js";import"./FSCard-BnBuM8J3.js";import"./FSRouterLink-K3jD-Apa.js";import"./VProgressCircular-CX-ksFPS.js";import"./intersectionObserver-CfzksODW.js";import"./size-BcjBLUuf.js";import"./FSCheckbox-CuBZTVlv.js";import"./FSIcon-DgVXcX6T.js";import"./VIcon-Cyg6lLFJ.js";import"./FSSpan-CHn65PXH.js";import"./useRules-CuMqfMco.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-Dr6xaTJw.js";import"./VSelectionControl-D-0TZaGQ.js";import"./density-DbeSM5FU.js";import"./index-CDQf8tef.js";import"./VLabel-Bf3QwykE.js";import"./VInput-Aamkoi3v.js";import"./index-BL6Fe43C.js";import"./transition-C5t6RN5C.js";import"./FSSearchField-CizmVuxP.js";import"./FSTextField-BzW_7zut.js";import"./FSBaseField-Dmhu1o2Y.js";import"./FSButton-IOjgFtgv.js";import"./VTextField-DG1HdYMr.js";import"./VField-BRM9DguZ.js";import"./loader-DlUsJnP1.js";import"./VProgressLinear-C0UuMv6j.js";import"./anchor-DE1dbtGr.js";import"./rounded-uxzZ7CDI.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-CdMpZFiy.js";import"./forwardRefs-C-GTDzx5.js";import"./index-CeMmhNdC.js";import"./props-CkbQL5BV.js";import"./FSSelectField-ntV3IPNK.js";import"./FSDialogMenu-BfHY41PK.js";import"./VDialog-s5PH2yIz.js";import"./VOverlay-DA8SJlpx.js";import"./lazy-BkR7gRkd.js";import"./router-D1oVUHuh.js";import"./scopeId-DrXc3xPE.js";import"./dialog-transition-CyPpdojl.js";import"./FSSlideGroup-mYGFmBNc.js";import"./FSButtonNextIcon-DHWZaopS.js";import"./VSlideGroup-BVFpSSpR.js";import"./group-CsIgG3wi.js";import"./VSlideGroupItem-Cyd3XMu6.js";import"./FSToggleSet-DB14Vr_5.js";import"./FSWrapGroup-Dwja3nYn.js";import"./FSFadeOut-D4dDLL3V.js";import"./FSRadio-CFaiaPrZ.js";import"./VSelect-g9gcISAN.js";import"./VList-DwVBH2Es.js";import"./border-CHyTgpqB.js";import"./variant-D_dPUd-D.js";import"./VImg-B8O2Rfkt.js";import"./VMenu-BDO7gyAa.js";import"./FSDivider-CepBM9S_.js";import"./FSChip-Bsqu5MF8.js";import"./FSMenu-COrbBVIu.js";import"./FSOptionGroup-BwvvpCEo.js";import"./searchTools-BJkFNaqN.js";import"./VBtn-BJCouO8G.js";import"./position-Dk_ryqf2.js";import"./filter-BkIcJp1X.js";import"./composableFactory-CO8lbYrC.js";import"./base-C5IwzoqL.js";import"./FSGroupingTileUI-CkPEWoBj.js";import"./FSEntityCountBadge-8HOsRcIl.js";import"./FSColor-BqaC5ANw.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-C69xKIId.js";import"./FSIconCard-D5YwFRKK.js";import"./FSImage-9zukxFkU.js";import"./FSImageUI-PZV8llbU.js";import"./useImages-BocUr17x.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BMTakxF3.js";import"./useGroupings-BSfe1svV.js";const mt={title:"Core/Components/Lists/Base Lists/BaseGroupingsList",component:r,tags:["autodocs"],argTypes:{...S([F],r),...c(r)}},o={render:t=>({components:{FSBaseGroupingsList:r},setup(){return{args:t}},template:`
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
    `}),args:{modelValue:[],groupingFilters:{},selectable:!0,singleSelect:!0}},st=["Default","Selectable","SingleSelect"];var i,m,s;o.parameters={...o.parameters,docs:{...(i=o.parameters)==null?void 0:i.docs,source:{originalSource:`{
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
}`,...(d=(g=p.parameters)==null?void 0:g.docs)==null?void 0:d.source}}};export{o as Default,e as Selectable,p as SingleSelect,st as __namedExportsOrder,mt as default};
