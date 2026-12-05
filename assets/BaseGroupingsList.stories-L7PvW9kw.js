import{a as c,b as S}from"./properties-Bh9z9y1n.js";import{F}from"./FSDataTable-C9Gty8CM.js";import r from"./FSBaseGroupingsList-BEx7krsj.js";import"./iframe-CTGJ999y.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-ByKUGuPb.js";import"./useBreakpoints-D8HUYyiC.js";import"./useColors-DMbWQhWE.js";import"./css-IlWIxs4w.js";import"./color-CrtKpKh_.js";import"./elevation-CHOzWQ59.js";import"./FSCol-CyzNIZtc.js";import"./FSRow-CLxBRoty.js";import"./FSDataTableUI-C_j6cm5r.js";import"./FSText-DyHD-Cuu.js";import"./useSlots-Ddz-sUtT.js";import"./FSTile-DfI_ct_d.js";import"./FSCard-hSklYW75.js";import"./FSRouterLink-BCp2XJD5.js";import"./VProgressCircular-CNqPFnao.js";import"./intersectionObserver-CRRJyIGA.js";import"./size-EMVy5Yhj.js";import"./FSCheckbox-C_wQJrZ5.js";import"./FSIcon-DBs46x4g.js";import"./VIcon-sFfiDdBu.js";import"./FSSpan-DjgYHPTN.js";import"./useRules-CErDn-1w.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-D2N3aDfz.js";import"./VSelectionControl-DRGMBADs.js";import"./density-DuAIjBIs.js";import"./index-B-ZQox0K.js";import"./VLabel-mndI3ltD.js";import"./VInput-OrlgBXV-.js";import"./index-BI76OI2z.js";import"./transition-tS_9Udhu.js";import"./FSSearchField-CYopNG-l.js";import"./FSTextField-seKhnypE.js";import"./FSBaseField-BiDNsAMQ.js";import"./FSButton-D-Lpw9Qj.js";import"./VTextField-sq3WGqSj.js";import"./VField-L6T5yIEm.js";import"./loader-C4YuPl3o.js";import"./VProgressLinear-Dsi52Kp0.js";import"./anchor-DfzNPNkh.js";import"./rounded-D3Z7T7lV.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-B0zUP4vD.js";import"./forwardRefs-C-GTDzx5.js";import"./index-C1DMMsgz.js";import"./props-CkbQL5BV.js";import"./FSSelectField-Cy9BkzD9.js";import"./FSDialogMenu-CsDV6v7V.js";import"./VDialog-jcMHEpwC.js";import"./VOverlay-CfVoqppg.js";import"./lazy-DBWlOFNv.js";import"./router-DeCoamTe.js";import"./scopeId-DpCZgRWV.js";import"./dialog-transition-DKwObtlr.js";import"./FSSlideGroup-GnR-cfFw.js";import"./FSButtonNextIcon-CKnNIaea.js";import"./VSlideGroup-Co-hwGYY.js";import"./group-Dw12Lgju.js";import"./VSlideGroupItem-CjDatIFR.js";import"./FSToggleSet-CFmthXWd.js";import"./FSWrapGroup-D-tBdWYZ.js";import"./FSFadeOut-DyhT_Iqj.js";import"./FSRadio-BY_rwNXz.js";import"./VSelect-QwCruI6O.js";import"./VList-D8MowK1t.js";import"./border-CrIG6yb7.js";import"./variant-DVY32myd.js";import"./VImg-BhO_DhkL.js";import"./VMenu-DNPCrgL-.js";import"./FSDivider-BTo-OxiR.js";import"./FSChip-CLzilrP2.js";import"./FSMenu-Dbc06Mzt.js";import"./FSOptionGroup-BW52RA4E.js";import"./searchTools-BJkFNaqN.js";import"./VBtn-BfXk30cC.js";import"./position-Bb-wFA7S.js";import"./filter-Djvxy2sR.js";import"./composableFactory-BKJ4MQ5N.js";import"./base-zvXfQ6fG.js";import"./FSGroupingTileUI-Cxdj1D3q.js";import"./FSEntityCountBadge-DxDkMUVO.js";import"./FSColor-Dzukon6w.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-iiv20BsH.js";import"./FSIconCard-BPR4u7Kf.js";import"./FSImage-DyhxPlNJ.js";import"./FSImageUI-BpqK-xlQ.js";import"./useImages-EUeAn5Qw.js";import"./base-CmdGny12.js";import"./useAppAuthToken-SNj9OxyH.js";import"./useGroupings-GuK2W92-.js";const it={title:"Core/Components/Lists/Base Lists/BaseGroupingsList",component:r,tags:["autodocs"],argTypes:{...S([F],r),...c(r)}},o={render:t=>({components:{FSBaseGroupingsList:r},setup(){return{args:t}},template:`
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
