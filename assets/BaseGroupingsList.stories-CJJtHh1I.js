import{a as c,b as S}from"./properties-Qw-O9fbT.js";import{F}from"./FSDataTable-OUb2-ei6.js";import r from"./FSBaseGroupingsList-CoUlxk7Y.js";import"./iframe-m08o5kpZ.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-BV6nlvdH.js";import"./useBreakpoints-DJoKUrd3.js";import"./useColors-VFE5FEy3.js";import"./css-BGmNJHgH.js";import"./color-0cJ2hAOZ.js";import"./elevation-17sRFhIL.js";import"./FSCol-DAjYLgeg.js";import"./FSRow-B-YPupWd.js";import"./FSDataTableUI-CoiTmibH.js";import"./FSText-CgOKhj6k.js";import"./useSlots-BVLtknpd.js";import"./FSTile-CVhTtUbx.js";import"./FSCard-DX_IczFk.js";import"./FSRouterLink-B5YKTMa9.js";import"./VProgressCircular-Dez56JIs.js";import"./intersectionObserver-DKEwcNCo.js";import"./size-BGGIitHm.js";import"./FSCheckbox-B-WfJmRB.js";import"./FSIcon--LO4mLZP.js";import"./VIcon-D6xuc32a.js";import"./FSSpan-DvAfbAg3.js";import"./useRules-BY99r-tG.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-j4NxNXcQ.js";import"./VSelectionControl-Dvw_saQT.js";import"./density-ZsICmP2G.js";import"./index-CT1GKIer.js";import"./VLabel-CZmQ-LkE.js";import"./VInput-CW1Ju9Ae.js";import"./index-CUJJFIT2.js";import"./transition-CFNV2pCy.js";import"./FSSearchField-W9lwc_FS.js";import"./FSTextField-D2Ee3iEd.js";import"./FSBaseField-DRIwrBIo.js";import"./FSButton-h8Qpb26F.js";import"./VTextField-4OaVuvSd.js";import"./VField-ya82X81y.js";import"./loader-RNd1XoQm.js";import"./VProgressLinear-BqPwsjTk.js";import"./anchor-DFSB0mSO.js";import"./rounded-Cm2f7gqg.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-BZNYYdTM.js";import"./forwardRefs-C-GTDzx5.js";import"./index-gl0j5S3a.js";import"./FSSelectField-sol0eaKP.js";import"./FSDialogMenu-B9HeTslu.js";import"./VDialog-8uW94rY1.js";import"./VOverlay-BUTXUBx9.js";import"./lazy-ESDJ5Hjw.js";import"./router-Cmqb5Smr.js";import"./scopeId-DWEHBu2S.js";import"./dialog-transition-De5zUlqo.js";import"./FSSlideGroup-DhViSbW5.js";import"./FSButtonNextIcon-DJWcjHEc.js";import"./VSlideGroup-BexqpcJi.js";import"./group-B6tj1D2u.js";import"./VSlideGroupItem-w1DMTbXe.js";import"./FSToggleSet-Cp4GWxvJ.js";import"./FSWrapGroup-CvBK7AfS.js";import"./FSFadeOut-BH871G6E.js";import"./FSRadio-B0yucCAZ.js";import"./VSelect-COVOmyCC.js";import"./VList-9d069jEf.js";import"./border-BUoDaK1f.js";import"./variant-Dd6_Hvhf.js";import"./VImg-CzW4H3h-.js";import"./VMenu-D-sXyAKW.js";import"./FSDivider-Dbd6Y9bt.js";import"./FSChip-CNaj_ph8.js";import"./FSMenu-2-Mjh7Fd.js";import"./FSOptionGroup-irT4X3Km.js";import"./searchTools-BJkFNaqN.js";import"./VBtn-Dv01Sm9K.js";import"./position-CqAqlwdF.js";import"./filter-B3U5fa-p.js";import"./composableFactory-Cbe67x2X.js";import"./base-brxmq45a.js";import"./FSGroupingTileUI-tjYOcTqU.js";import"./FSEntityCountBadge-C5FJ3_6C.js";import"./FSColor-4JEJgluz.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-BM7xVND6.js";import"./FSIconCard-4AC4HnCa.js";import"./FSImage-6fErMPSm.js";import"./FSImageUI-DAplvla-.js";import"./useImages-DiCmHzKb.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BKkcV2Ol.js";import"./useGroupings-3hZscuJe.js";const pt={title:"Core/Components/Lists/Base Lists/BaseGroupingsList",component:r,tags:["autodocs"],argTypes:{...S([F],r),...c(r)}},o={render:t=>({components:{FSBaseGroupingsList:r},setup(){return{args:t}},template:`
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
