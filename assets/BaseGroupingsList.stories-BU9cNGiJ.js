import{a as c,b as S}from"./properties-Bh9z9y1n.js";import{F}from"./FSDataTable-C76hTfUL.js";import r from"./FSBaseGroupingsList-DSIBpbrQ.js";import"./iframe-CkC45jAy.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-B1eMTG5o.js";import"./useBreakpoints-CkGckYhj.js";import"./useColors-BPnqWDtq.js";import"./css-CzU187de.js";import"./color-CeUo9Cvb.js";import"./elevation-Bxu9WcxU.js";import"./FSCol-DTldi-Hq.js";import"./FSRow-CfxGF3lD.js";import"./FSDataTableUI--9LKAnWP.js";import"./FSText-DmbNpsZA.js";import"./useSlots-CKYINoUb.js";import"./FSTile-BZN4_F4Z.js";import"./FSCard-DPrAgtxq.js";import"./FSRouterLink-DdMVO48O.js";import"./VProgressCircular-By3910Lh.js";import"./intersectionObserver-B0Nx4cg7.js";import"./size-Dpp-Nah2.js";import"./FSCheckbox-C6AEqwzG.js";import"./FSIcon-B99MOAiC.js";import"./VIcon-CdtM-kKo.js";import"./FSSpan-DWR0FWec.js";import"./useRules-BXgbV_Io.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-CtxEOnNx.js";import"./VSelectionControl-BhqIkav0.js";import"./density-D_Y6eBsA.js";import"./index-B_wRhrLL.js";import"./VLabel-BxoJ80u_.js";import"./VInput-CJPu8h-W.js";import"./index-BP3LWmJf.js";import"./transition-BAHyRWKk.js";import"./FSSearchField-C0ZPRHFr.js";import"./FSTextField-Bu1jQwms.js";import"./FSBaseField-CoM_WPvN.js";import"./FSButton-2cbrHP3b.js";import"./VTextField-BBwFQ8Gz.js";import"./VField-Ba_y-uGj.js";import"./loader-Cwv3c3T7.js";import"./VProgressLinear-Bf389hLX.js";import"./anchor-tFamw4V2.js";import"./rounded-C57XKifA.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-BMQtpPZn.js";import"./forwardRefs-C-GTDzx5.js";import"./index-eEZOnZF6.js";import"./props-CkbQL5BV.js";import"./FSSelectField-BJFJOvxT.js";import"./FSDialogMenu-B8Rx70PO.js";import"./VDialog-WjMW5I7w.js";import"./VOverlay-BUBVTt7-.js";import"./lazy-B7DjjUrR.js";import"./router-CQxsOXnD.js";import"./scopeId-3nkrrvQP.js";import"./dialog-transition-C-2l8wz5.js";import"./FSSlideGroup-C7vwuNjw.js";import"./FSButtonNextIcon-BT3hKNRR.js";import"./VSlideGroup-bvzmESIM.js";import"./group-Ccn3b0dJ.js";import"./VSlideGroupItem-CpTUKd2a.js";import"./FSToggleSet-6B5bup07.js";import"./FSWrapGroup-Ccx_h4Fg.js";import"./FSFadeOut-GmNMJsYw.js";import"./FSRadio-CKKcTzzK.js";import"./VSelect-B0XHBCym.js";import"./VList-CyfPbjDy.js";import"./border-SOpmvUX3.js";import"./variant-Bdbixva5.js";import"./VImg-B0nrH3ec.js";import"./VMenu-DOjS2EKI.js";import"./FSDivider-ChFI4fu3.js";import"./FSChip-DmNSvJV4.js";import"./FSMenu-Dg6wbJjK.js";import"./FSOptionGroup-EM_bMUC7.js";import"./searchTools-BJkFNaqN.js";import"./VBtn-BtAEmVpa.js";import"./position-BrqkQ36v.js";import"./filter-FKtfzr6C.js";import"./composableFactory-BTru4etf.js";import"./base-CmNQKn1t.js";import"./FSGroupingTileUI-ImqUGS5Q.js";import"./FSEntityCountBadge-CDfc9lnE.js";import"./FSColor-C9yQn3WY.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-nistjFfv.js";import"./FSIconCard-DbwGMtaM.js";import"./FSImage-CywfENen.js";import"./FSImageUI-DMwk3lKm.js";import"./useImages-SNANDCXo.js";import"./base-CmdGny12.js";import"./useAppAuthToken-AioeS6a9.js";import"./useGroupings-CWlLVGGW.js";const it={title:"Core/Components/Lists/Base Lists/BaseGroupingsList",component:r,tags:["autodocs"],argTypes:{...S([F],r),...c(r)}},o={render:t=>({components:{FSBaseGroupingsList:r},setup(){return{args:t}},template:`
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
