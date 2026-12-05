import{a as c,b as S}from"./properties-Qw-O9fbT.js";import{F}from"./FSDataTable-BcSd__Dh.js";import r from"./FSBaseGroupingsList-DKr3c_KO.js";import"./iframe-B8YepOro.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-XUGGupGj.js";import"./useBreakpoints-XKpBvjrG.js";import"./useColors-B6TlYfGH.js";import"./css-BnW3eQ5r.js";import"./color-CUj4VDfd.js";import"./elevation-BvmG6Eal.js";import"./FSCol-BvyOe-yP.js";import"./FSRow-CiLrY2wG.js";import"./FSDataTableUI-Bb_tZaZ4.js";import"./FSText-Cn0lP3yO.js";import"./useSlots-CRV3_pPB.js";import"./FSTile-DGNr_2M8.js";import"./FSCard-CLFG7mfo.js";import"./FSRouterLink-DGi3i_jk.js";import"./VProgressCircular-DlpKDaJe.js";import"./intersectionObserver-A8LIiICj.js";import"./size-CamllrmH.js";import"./FSCheckbox-BcPMfl2P.js";import"./FSIcon-DKZEoRu2.js";import"./VIcon-D-RiFyjn.js";import"./FSSpan-CziVWfZl.js";import"./useRules-BufYHsl4.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-y5RZWRNz.js";import"./VSelectionControl-NXY81Iaz.js";import"./density--4t82qc_.js";import"./index-DMotR1rk.js";import"./VLabel-DfuMeJEv.js";import"./VInput-CI6pL4Fs.js";import"./index-D66PGx9_.js";import"./transition-ConSulZV.js";import"./FSSearchField-CjFxRVwK.js";import"./FSTextField-BUn0FN5x.js";import"./FSBaseField-C6KCvYAE.js";import"./FSButton-n08zyHoS.js";import"./VTextField-DF05eOPi.js";import"./VField-0WP9AGOJ.js";import"./loader-QrjOrM-r.js";import"./VProgressLinear-B90HPMf_.js";import"./anchor-Cbs8B6hd.js";import"./rounded-CmagqhO7.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DLTru_BU.js";import"./forwardRefs-C-GTDzx5.js";import"./index-8DiCeQLw.js";import"./FSSelectField-CVMpxGxo.js";import"./FSDialogMenu-C_Elt5xH.js";import"./VDialog-R83M-T6D.js";import"./VOverlay-BBqEdeCf.js";import"./lazy-mnF_dDUX.js";import"./router-DSFsmOgy.js";import"./scopeId-DgEbyaWM.js";import"./dialog-transition-BTiTQNJF.js";import"./FSSlideGroup-BKLEguuS.js";import"./FSButtonNextIcon-Cz1TexF9.js";import"./VSlideGroup-BvOfKodl.js";import"./group-CxM5OJRx.js";import"./VSlideGroupItem-CCTkl_Ut.js";import"./FSToggleSet-D9oHNVz-.js";import"./FSWrapGroup-C9vVX5iy.js";import"./FSFadeOut-DL-LxH1P.js";import"./FSRadio-DJ65oDhX.js";import"./VSelect-CCRgCEhb.js";import"./VList-mskF_hoM.js";import"./border-EFjuCKA6.js";import"./variant-B2xcEujI.js";import"./VImg-BaDURwT1.js";import"./VMenu-CGScAQoy.js";import"./FSDivider-N4fsPtc5.js";import"./FSChip-B7eQfLt6.js";import"./FSMenu-CXxqqUmM.js";import"./FSOptionGroup-CSgHMyql.js";import"./searchTools-BJkFNaqN.js";import"./VBtn-D4-zC13p.js";import"./position-CmwinQ3l.js";import"./filter-BP0cMEqf.js";import"./composableFactory-CXBO47zd.js";import"./base-BE1D56ih.js";import"./FSGroupingTileUI-B29rXOcG.js";import"./FSEntityCountBadge-CpZvidTF.js";import"./FSColor-CdKRXo9v.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-BUdRjKTS.js";import"./FSIconCard-_JlRvfPt.js";import"./FSImage-D4GxVPZV.js";import"./FSImageUI-DyWYtM1m.js";import"./useImages-D6l6JiJW.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BxE0vmaX.js";import"./useGroupings-C-wJPHMi.js";const pt={title:"Core/Components/Lists/Base Lists/BaseGroupingsList",component:r,tags:["autodocs"],argTypes:{...S([F],r),...c(r)}},o={render:t=>({components:{FSBaseGroupingsList:r},setup(){return{args:t}},template:`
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
    `}),args:{modelValue:[],groupingFilters:{},selectable:!0,singleSelect:!0}},it=["Default","Selectable","SingleSelect"];var i,m,s;o.parameters={...o.parameters,docs:{...(i=o.parameters)==null?void 0:i.docs,source:{originalSource:`{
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
}`,...(d=(g=p.parameters)==null?void 0:g.docs)==null?void 0:d.source}}};export{o as Default,e as Selectable,p as SingleSelect,it as __namedExportsOrder,pt as default};
