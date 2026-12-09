import{a as c,b as S}from"./properties-BMq2UD_t.js";import{F}from"./FSDataTable-CyF1f0So.js";import r from"./FSBaseGroupingsList-DWqS6yKx.js";import"./iframe-CKilQI4c.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-CmsDb6Yu.js";import"./useBreakpoints-DTbx8TBI.js";import"./useColors-CFEi0U2U.js";import"./css-CACgQNej.js";import"./color-BRfzNRlU.js";import"./elevation-C_WM1T65.js";import"./FSCol-CZSh5uzs.js";import"./FSRow-DCBHNBHG.js";import"./FSDataTableUI-C3caSQx7.js";import"./vuetify-CTP8_15k.js";import"./FSText-CIoynTuL.js";import"./useSlots-D1QMvMfv.js";import"./FSTile-BJi2-CmR.js";import"./FSCard-CRAiuq5y.js";import"./FSRouterLink-Cdem03Sr.js";import"./VProgressCircular-KSA_5I51.js";import"./intersectionObserver-BEEqzo2X.js";import"./size-DO0hS7yA.js";import"./FSCheckbox-DYsg6zRO.js";import"./FSIcon-BRKRp60x.js";import"./VIcon-D87a05-2.js";import"./FSSpan-Cua4FIjD.js";import"./useRules-D-fbIG61.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-BlkKqAR1.js";import"./VSelectionControl-Ba5n-nUf.js";import"./density-D8Fs-fK0.js";import"./index-C9d3CDR-.js";import"./VLabel-v9l0qirZ.js";import"./VInput-DvrF___V.js";import"./index-BRZHt_Jf.js";import"./transition-BdvIprwd.js";import"./FSSearchField-BXyyynRy.js";import"./FSTextField-DILkgZzN.js";import"./FSBaseField-yFApXu8A.js";import"./FSButton-AWeELm6Z.js";import"./VTextField-CB5JHa9M.js";import"./VField-ClflXIo4.js";import"./loader-Cx06MQxb.js";import"./VProgressLinear-A6G2TM2s.js";import"./anchor-iU8-btvJ.js";import"./rounded-BtzQ90Ch.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DUKDRVoO.js";import"./forwardRefs-C-GTDzx5.js";import"./index-gWD5sSY8.js";import"./props-CkbQL5BV.js";import"./FSSelectField-CeRK9hYM.js";import"./FSDialogMenu-C17A0evB.js";import"./VDialog-DtFNQzF4.js";import"./VOverlay-BaF7pTPb.js";import"./lazy-PnGfbgRm.js";import"./router-BfYA4_7P.js";import"./scopeId-CTwmbqMg.js";import"./dialog-transition-C5CBb9rL.js";import"./FSSlideGroup-DOfxBeV6.js";import"./FSButtonNextIcon-DZkh7K7l.js";import"./VSlideGroup-DBM_t-_x.js";import"./group-h-2EUSXq.js";import"./VSlideGroupItem-BqeVRitb.js";import"./FSToggleSet-DeL0hF7H.js";import"./FSWrapGroup-0BU4zIcq.js";import"./FSFadeOut-BJF8IKUS.js";import"./FSRadio-CtbCitVH.js";import"./VSelect-CZtPld8N.js";import"./VList-bkjbazOO.js";import"./border-CeE1D1f8.js";import"./variant-rBWI3Fdk.js";import"./VImg-Bt9np9iF.js";import"./VMenu-CYj1x3sQ.js";import"./FSDivider-CzEybi3i.js";import"./FSChip-Dsx99B5R.js";import"./FSMenu-AaAscf0w.js";import"./FSOptionGroup-CJ5or0k_.js";import"./searchTools-BJkFNaqN.js";import"./VBtn-DrNAqljT.js";import"./position-CdoTKsy7.js";import"./filter-Cl6u8Jj_.js";import"./composableFactory-DcW84YF-.js";import"./base-DGf_d_0B.js";import"./FSGroupingTileUI-0hA__6wf.js";import"./FSEntityCountBadge-I6p2rl3Q.js";import"./FSColor-DYPUd49V.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-DRE_RSwe.js";import"./FSIconCard-BFUT9PLU.js";import"./FSImage-RVek8DBS.js";import"./FSImageUI-DnGkkkGK.js";import"./useImages-CeKglbxY.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BRw5j_yO.js";import"./useGroupings-Dt-SQcAQ.js";const mt={title:"Core/Components/Lists/Base Lists/BaseGroupingsList",component:r,tags:["autodocs"],argTypes:{...S([F],r),...c(r)}},o={render:t=>({components:{FSBaseGroupingsList:r},setup(){return{args:t}},template:`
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
