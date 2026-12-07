import{a as c,b as S}from"./properties-BMq2UD_t.js";import{F}from"./FSDataTable-e77PVKmF.js";import r from"./FSBaseGroupingsList-CYWciK3E.js";import"./iframe-Dq1Ehh4q.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-C8EXawyW.js";import"./useBreakpoints-DSuMSXmM.js";import"./useColors-DxKxWZRM.js";import"./css-B9V64UKu.js";import"./color-C6JC4OL3.js";import"./elevation-DRsS3IpH.js";import"./FSCol-DCvxQM3q.js";import"./FSRow-DCXGlgzb.js";import"./FSDataTableUI-Bclk8EK7.js";import"./vuetify-CTP8_15k.js";import"./FSText-LAMX95Ai.js";import"./useSlots-BgZlUOGR.js";import"./FSTile-CjfnwC_3.js";import"./FSCard-Clo5ybFh.js";import"./FSRouterLink-D8AawwqJ.js";import"./VProgressCircular-inKIda1-.js";import"./intersectionObserver-BG2eFXjj.js";import"./size-Drv_KcCh.js";import"./FSCheckbox-Cc0AQpPQ.js";import"./FSIcon-BmVDCr68.js";import"./VIcon-aOXE7672.js";import"./FSSpan-Cl21WZfD.js";import"./useRules-TualVcx4.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-B9BQsQ8L.js";import"./VSelectionControl-CxLpy4f5.js";import"./density-RscNfGJd.js";import"./index-ClEsxbkz.js";import"./VLabel-Fj21kCeb.js";import"./VInput-Df3DLbaP.js";import"./index-Bnthc0We.js";import"./transition-CRPs7TJ0.js";import"./FSSearchField-QolVaZ3r.js";import"./FSTextField-BY01MaMW.js";import"./FSBaseField-SQ7FYpq6.js";import"./FSButton-D-jQhIIy.js";import"./VTextField-BIybgdjo.js";import"./VField-B9oxpiEF.js";import"./loader-BD12PpZ3.js";import"./VProgressLinear-ApTqAWDa.js";import"./anchor-Blcq0h28.js";import"./rounded-BXJJwnBn.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-3hTfohez.js";import"./forwardRefs-C-GTDzx5.js";import"./index-DR_ZhA5S.js";import"./props-CkbQL5BV.js";import"./FSSelectField-DmA2Z7jU.js";import"./FSDialogMenu-CSBj9yLI.js";import"./VDialog-C1C1bFjM.js";import"./VOverlay-DRGfGomS.js";import"./lazy-CWGSIwL6.js";import"./router-C2bVSAjt.js";import"./scopeId-eRyiOSUB.js";import"./dialog-transition-__XE_iwA.js";import"./FSSlideGroup-DeDkKPC5.js";import"./FSButtonNextIcon-Db_BwwZw.js";import"./VSlideGroup-Bwy46KNo.js";import"./group-D1avFdnx.js";import"./VSlideGroupItem-Ce1r3ksy.js";import"./FSToggleSet-DI8mY3z8.js";import"./FSWrapGroup-CNoApGBX.js";import"./FSFadeOut-BYrK3E-v.js";import"./FSRadio-2HCPmXVZ.js";import"./VSelect-CR9gJ2Wc.js";import"./VList-rGPN1D6f.js";import"./border-DAHdZIq2.js";import"./variant-BMOsf8k7.js";import"./VImg-B1d_uma7.js";import"./VMenu-BqdMWdC_.js";import"./FSDivider-CJ76Yo4I.js";import"./FSChip-DoBuqXjo.js";import"./FSMenu-B985xhsQ.js";import"./FSOptionGroup-n4NepaXu.js";import"./searchTools-BJkFNaqN.js";import"./VBtn-CreCWYX8.js";import"./position-D4ew7KAM.js";import"./filter-BrUIOryu.js";import"./composableFactory-Dx2oMZtY.js";import"./base-6IIJyVbA.js";import"./FSGroupingTileUI-DQkayUNR.js";import"./FSEntityCountBadge-CZFGBqtk.js";import"./FSColor-B4axZ8xz.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-C0LpdQS3.js";import"./FSIconCard-B8zE3oja.js";import"./FSImage-CWY5aIRr.js";import"./FSImageUI-DI8j9GSZ.js";import"./useImages-OcZxsXJT.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DwNNfRcv.js";import"./useGroupings-D8vPGXEs.js";const mt={title:"Core/Components/Lists/Base Lists/BaseGroupingsList",component:r,tags:["autodocs"],argTypes:{...S([F],r),...c(r)}},o={render:t=>({components:{FSBaseGroupingsList:r},setup(){return{args:t}},template:`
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
