import{a as c,b as S}from"./properties-BMq2UD_t.js";import{F}from"./FSDataTable-DZaelly0.js";import r from"./FSBaseGroupingsList-BwV5cp6_.js";import"./iframe-N_eZX91G.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-Bi3O1pRM.js";import"./useBreakpoints-YVsobryZ.js";import"./useColors-DCqw6_4O.js";import"./css-B6jVcL5O.js";import"./color-CcxwSv-O.js";import"./elevation-Bc4__Yqa.js";import"./FSCol-Bs5xjseE.js";import"./FSRow-Cr7N7pe6.js";import"./FSDataTableUI-DJAWff-s.js";import"./vuetify-CTP8_15k.js";import"./FSText-BdWKA7sD.js";import"./useSlots-BQMmUBEX.js";import"./FSTile-B_3B0vRV.js";import"./FSCard-Ci3-P-3B.js";import"./FSRouterLink-DAiQaDKM.js";import"./VProgressCircular-CFEaSesD.js";import"./intersectionObserver-BiGmHNAq.js";import"./size-t5A3ubR6.js";import"./FSCheckbox-CiqnKaCk.js";import"./FSIcon-CWXYB0Ys.js";import"./VIcon-D9X-vKoW.js";import"./FSSpan-CxZdmX1U.js";import"./useRules-D7ZJnK71.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-DJwN5vLT.js";import"./VSelectionControl-CIDpuITK.js";import"./density-CGzq8DKi.js";import"./index-BxcPz0vl.js";import"./VLabel-6P2145jJ.js";import"./VInput-D5Ac0r-T.js";import"./index-D7R-gjYM.js";import"./transition-CSCRBuTx.js";import"./FSSearchField-CItOGVfy.js";import"./FSTextField-e7WXZuTj.js";import"./FSBaseField-DuRXDtZI.js";import"./FSButton-Bwbj26pX.js";import"./VTextField-BVxLkhu_.js";import"./VField-DBuFvs83.js";import"./loader-CtezURM-.js";import"./VProgressLinear-DlbcXLFo.js";import"./anchor-D411j8ez.js";import"./rounded-sbOa14q5.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-C_bkVv5R.js";import"./forwardRefs-C-GTDzx5.js";import"./index-B9wc0nUu.js";import"./props-CkbQL5BV.js";import"./FSSelectField-Brkr7Yey.js";import"./FSDialogMenu-DbR0BLEy.js";import"./VDialog-D-eXikkp.js";import"./VOverlay-7lnC6GMd.js";import"./lazy-EebY3Qgy.js";import"./router-CNMQSaeg.js";import"./scopeId-DwtMSXKN.js";import"./dialog-transition-QRyaR1iR.js";import"./FSSlideGroup-CFQZMCd2.js";import"./FSButtonNextIcon-Cd2xWu1C.js";import"./VSlideGroup-DKKjo6Gh.js";import"./group-DGuShm_D.js";import"./VSlideGroupItem-B6mUn909.js";import"./FSToggleSet-gAQs2rm3.js";import"./FSWrapGroup-CnXU9up9.js";import"./FSFadeOut-AVZkGDTU.js";import"./FSRadio-DnEPaRAg.js";import"./VSelect-C2oiGim3.js";import"./VList-sLt6pqW9.js";import"./border-UxPqMvk7.js";import"./variant-9VfTcORH.js";import"./VImg-CaTLa4no.js";import"./VMenu-DH1VE8XG.js";import"./FSDivider-ByHA7SN3.js";import"./FSChip-CqkSIZi1.js";import"./FSMenu-C6z6gl4R.js";import"./FSOptionGroup-pY5kaxd4.js";import"./searchTools-BJkFNaqN.js";import"./VBtn-B0R88T3D.js";import"./position-DiOTyEgo.js";import"./filter-DBFYps9W.js";import"./composableFactory-BWuivuWL.js";import"./base-CHNTGjx2.js";import"./FSGroupingTileUI-BwMjvPap.js";import"./FSEntityCountBadge-DXu4l6fI.js";import"./FSColor-C7aKXFiv.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-CEKwBOC3.js";import"./FSIconCard-BRuymwd_.js";import"./FSImage-C4bveyB1.js";import"./FSImageUI-DwTwK_h7.js";import"./useImages-Cn108Sk9.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CTkzEeDX.js";import"./useGroupings-DjEbAGU5.js";const mt={title:"Core/Components/Lists/Base Lists/BaseGroupingsList",component:r,tags:["autodocs"],argTypes:{...S([F],r),...c(r)}},o={render:t=>({components:{FSBaseGroupingsList:r},setup(){return{args:t}},template:`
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
