import{a as c,b as S}from"./properties-Qw-O9fbT.js";import{F}from"./FSDataTable-sc0la0Vm.js";import r from"./FSBaseGroupingsList-F2hksHqo.js";import"./iframe-KZFTAGMf.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-DhPVywrd.js";import"./useBreakpoints-7nK3XIqQ.js";import"./useColors-C8eBSsqS.js";import"./css-CVvFac3y.js";import"./color-DmKNYxq8.js";import"./elevation-CnLPtxZh.js";import"./FSCol-CzZjqlUv.js";import"./FSRow-DVcnl2k7.js";import"./FSDataTableUI-Cq-2vdQ8.js";import"./FSText-Ca9jLGbY.js";import"./useSlots-qGqrcwWi.js";import"./FSTile-ivNwHxlb.js";import"./FSCard-LqSVA9TF.js";import"./FSRouterLink--h6V-zAw.js";import"./VProgressCircular-29htHq2y.js";import"./intersectionObserver-syuOUpaR.js";import"./size-B6BMzTEx.js";import"./FSCheckbox-DDyIluf4.js";import"./FSIcon-BLA9u7Nx.js";import"./VIcon-Bwb25Jjs.js";import"./FSSpan-CIM7kD4T.js";import"./useRules-Bp52OV5s.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-BGSriAHp.js";import"./VSelectionControl-DYsalvHI.js";import"./density-DV2rsm8C.js";import"./index-BPAdyE_c.js";import"./VLabel-CIXHvRK9.js";import"./VInput-CTdXMZc1.js";import"./index-CVbvLUfJ.js";import"./transition-C2AracA3.js";import"./FSSearchField-CMrgTVwj.js";import"./FSTextField-CU3c0uHo.js";import"./FSBaseField-De38zAqj.js";import"./FSButton-CMhSTukt.js";import"./VTextField-CI-TxZ6q.js";import"./VField-D4AzXiEy.js";import"./loader-BCF-m7Dd.js";import"./VProgressLinear-Caa_JSHX.js";import"./anchor-D_5xqt-F.js";import"./rounded-Cr2z7dM5.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-BXfKN_KU.js";import"./forwardRefs-C-GTDzx5.js";import"./index-D7lp_nxB.js";import"./FSSelectField-DL7QFBeE.js";import"./FSDialogMenu-C6u2qmbn.js";import"./VDialog-C1LRsFjC.js";import"./VOverlay-Dkr046e6.js";import"./lazy-BM0yE3kK.js";import"./router-CKNo5HS_.js";import"./scopeId-DdUs0EoG.js";import"./dialog-transition-DFxnxWDO.js";import"./FSSlideGroup-DAIxHd9P.js";import"./FSButtonNextIcon-CjL6B8DF.js";import"./VSlideGroup-CrRcS0dW.js";import"./group-BkbS6jLU.js";import"./VSlideGroupItem-BCjw-BMt.js";import"./FSToggleSet-Cq4djG_w.js";import"./FSWrapGroup-WpMiwScQ.js";import"./FSFadeOut-BD6t33PG.js";import"./FSRadio-BKNXvH9G.js";import"./VSelect-Be5VttC5.js";import"./VList-DkWYCSoE.js";import"./border-C461qkgJ.js";import"./variant-DTSXvY1x.js";import"./VImg-4Iou7Fyq.js";import"./VMenu-DuByQwcd.js";import"./FSDivider-Dh5slcN7.js";import"./FSChip-BUTvs3Yl.js";import"./FSMenu-BOQmIxyq.js";import"./FSOptionGroup-B2OZkoBL.js";import"./searchTools-BJkFNaqN.js";import"./VBtn-CMeOZm7O.js";import"./position-PoBjAqkV.js";import"./filter-RQCjAY0M.js";import"./composableFactory-DbKIpVTR.js";import"./base-BVx0RwHx.js";import"./FSGroupingTileUI-DiPm3U87.js";import"./FSEntityCountBadge-CW0KXm1K.js";import"./FSColor-dUCDqKYF.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-DfJpMi_V.js";import"./FSIconCard-CsDGnd-f.js";import"./FSImage-DXHdQlD8.js";import"./FSImageUI-33TAhBdL.js";import"./useImages-cSsvCamv.js";import"./base-CmdGny12.js";import"./useAppAuthToken-D7fHdGhs.js";import"./useGroupings-DQeL05l1.js";const pt={title:"Core/Components/Lists/Base Lists/BaseGroupingsList",component:r,tags:["autodocs"],argTypes:{...S([F],r),...c(r)}},o={render:t=>({components:{FSBaseGroupingsList:r},setup(){return{args:t}},template:`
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
