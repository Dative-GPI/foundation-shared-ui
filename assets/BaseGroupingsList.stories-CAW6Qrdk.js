import{a as c,b as S}from"./properties-Qw-O9fbT.js";import{F}from"./FSDataTable-BuZ-RRcP.js";import r from"./FSBaseGroupingsList-KeAsUmcj.js";import"./iframe-o7GgpNdu.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-DdvCd2sP.js";import"./useBreakpoints-6tUIJjJR.js";import"./useColors-BNi1wxOe.js";import"./css-A97KoUEy.js";import"./color-DDM4Y9pa.js";import"./elevation-B_fVqdLU.js";import"./FSCol-CBBt1YBe.js";import"./FSRow-DM2IM-Hj.js";import"./FSDataTableUI-D51aSz6N.js";import"./FSText-D0dKs_t9.js";import"./useSlots-CjW_5Cz9.js";import"./FSTile-DHSuf-M5.js";import"./FSCard-Ddd0yIaT.js";import"./FSRouterLink-BG_A7DIL.js";import"./VProgressCircular-CtxYPqn-.js";import"./intersectionObserver-DX81dqJW.js";import"./size-DhAKDz45.js";import"./FSCheckbox-BwrE-0eJ.js";import"./FSIcon-isME0-an.js";import"./VIcon-D02Iicnb.js";import"./FSSpan-Cp8O4g9-.js";import"./useRules-CGVwkWbl.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-BtLHiER_.js";import"./VSelectionControl-DO2DSXVc.js";import"./density-CZHwXjVL.js";import"./index-2ij-qyu-.js";import"./VLabel-DAzXnBvd.js";import"./VInput-A5Fv9amJ.js";import"./index-gJ20pEED.js";import"./transition-D10ufFqv.js";import"./FSSearchField-lme8CPHi.js";import"./FSTextField-D3vmmlPh.js";import"./FSBaseField-CStME5XA.js";import"./FSButton-CLru_L5p.js";import"./VTextField-t15LRDsE.js";import"./VField-DONdCVzH.js";import"./loader-BSh9PpMF.js";import"./VProgressLinear-DEDWrNei.js";import"./anchor-CyDNMOHR.js";import"./rounded-Cvb6P2KU.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-5t0ixeJt.js";import"./forwardRefs-C-GTDzx5.js";import"./index-XlQsFLJ6.js";import"./FSSelectField-B3gvBWP1.js";import"./FSDialogMenu-u4kPDm1W.js";import"./VDialog-BixeFGuK.js";import"./VOverlay-DI2MrZW_.js";import"./lazy-CcKdUnD5.js";import"./router-DcfpD76d.js";import"./scopeId-Dii2pI2k.js";import"./dialog-transition-BPKwZFaQ.js";import"./FSSlideGroup-BvUPanh2.js";import"./FSButtonNextIcon-Cbh3apXY.js";import"./VSlideGroup-DzDDalKl.js";import"./group-vCi1fCL6.js";import"./VSlideGroupItem-Cazg-bbS.js";import"./FSToggleSet-CIrxWXhC.js";import"./FSWrapGroup-CCpx1n5B.js";import"./FSFadeOut-Dc3RHuYd.js";import"./FSRadio-D9AFPEDd.js";import"./VSelect-A4swySij.js";import"./VList-qWXOEiH5.js";import"./border-3XQmQahu.js";import"./variant-CODucLhw.js";import"./VImg-C3IHoHl8.js";import"./VDivider-AS6PsRxR.js";import"./VMenu-Dl9OL8OS.js";import"./FSDivider-elExXjXD.js";import"./FSChip-C57xlJ6T.js";import"./FSMenu-CJeGlHP2.js";import"./FSOptionGroup-dRs9pdIO.js";import"./searchTools-BJkFNaqN.js";import"./VBtn-BBHEeRNm.js";import"./position-CssFoGFK.js";import"./filter-BOZcc_uL.js";import"./composableFactory-CJj8kFxG.js";import"./base-DfP5nJyS.js";import"./FSGroupingTileUI-BjTmdl1l.js";import"./FSEntityCountBadge-OTyeGUl8.js";import"./FSColor-BKt3asml.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-B4Z54uoY.js";import"./FSIconCard-CNk1mSrq.js";import"./FSImage-D9NQLewT.js";import"./FSImageUI-DxYBZcFS.js";import"./useImages-B3IHY3zq.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BloxA9xi.js";import"./useGroupings-BNI1RrA7.js";const it={title:"Core/Components/Lists/Base Lists/BaseGroupingsList",component:r,tags:["autodocs"],argTypes:{...S([F],r),...c(r)}},o={render:t=>({components:{FSBaseGroupingsList:r},setup(){return{args:t}},template:`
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
