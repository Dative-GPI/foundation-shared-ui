import{a as c,b as S}from"./properties-Bh9z9y1n.js";import{F}from"./FSDataTable-B1gpEirz.js";import r from"./FSBaseGroupingsList-DT851yzA.js";import"./iframe-BH4-ANPI.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-DQw6XwiG.js";import"./useBreakpoints-C_4cc6EY.js";import"./useColors-b9iW5NUu.js";import"./css-veo0I_SR.js";import"./color-CVWm3h_d.js";import"./elevation-D74fCQWm.js";import"./FSCol-DN5hATBE.js";import"./FSRow-CYsqV3ei.js";import"./FSDataTableUI-D4YDjCr_.js";import"./FSText-D6D59gb_.js";import"./useSlots-DXLDqfrS.js";import"./FSTile-B9WV7c2o.js";import"./FSCard-BXDuTvED.js";import"./FSRouterLink-E2Jh4vVX.js";import"./VProgressCircular-C61OlY_a.js";import"./intersectionObserver-DaRZEz1_.js";import"./size-BHwM4Oob.js";import"./FSCheckbox--LTy2tYt.js";import"./FSIcon-BychSWsL.js";import"./VIcon-0QF0XkUq.js";import"./FSSpan-BL9yI-eD.js";import"./useRules-BvF8CjO6.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-D_5uOXkd.js";import"./VSelectionControl-CeGilEh2.js";import"./density-ByJsg2Df.js";import"./index-DWfEsNbz.js";import"./VLabel-B2MRPALN.js";import"./VInput-CPA_bpAY.js";import"./index-B-Qutnfi.js";import"./transition-DVqul4Lb.js";import"./FSSearchField-gHvTFjKN.js";import"./FSTextField-B_RoYreF.js";import"./FSBaseField-PjyyTPcu.js";import"./FSButton-DJyeefwW.js";import"./VTextField-BKmxq8Su.js";import"./VField-CLgoD6OQ.js";import"./loader-DjrS8I41.js";import"./VProgressLinear-BCLY0ADM.js";import"./anchor-kKhaUkDv.js";import"./rounded-Bn7wwJ26.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DbarXfNY.js";import"./forwardRefs-C-GTDzx5.js";import"./index-TzuLTxkm.js";import"./props-CkbQL5BV.js";import"./FSSelectField-BPaeNxI4.js";import"./FSDialogMenu-D8LmO9FI.js";import"./VDialog-lDljvBb2.js";import"./VOverlay-CzAD_2-G.js";import"./lazy-Bvwr_vlf.js";import"./router-DMfhxDrR.js";import"./scopeId-Bet7CSwW.js";import"./dialog-transition-7o-_ky7u.js";import"./FSSlideGroup-DVZUJeyr.js";import"./FSButtonNextIcon-DkBBy9zh.js";import"./VSlideGroup-zbbZ3Arp.js";import"./group-BP4wtDAl.js";import"./VSlideGroupItem-CxYvpGOv.js";import"./FSToggleSet-C1LMcdKe.js";import"./FSWrapGroup-BZ0pGfKS.js";import"./FSFadeOut-D8HC-V5G.js";import"./FSRadio-ChWnAhXi.js";import"./VSelect-Bye9LVDc.js";import"./VList-BfbOr7JR.js";import"./border-fdcCeNVY.js";import"./variant-CApI8qPr.js";import"./VImg-CLc_QuuD.js";import"./VMenu-C1-24HG7.js";import"./FSDivider-D5dmnqd8.js";import"./FSChip-D3WoAPdO.js";import"./FSMenu-DQyHlz15.js";import"./FSOptionGroup-B0BxxbE_.js";import"./searchTools-BJkFNaqN.js";import"./VBtn-L89h7UfE.js";import"./position-BS7OmHWJ.js";import"./filter-DRj73PIy.js";import"./composableFactory-C-_zaoeK.js";import"./base-Una2ec1U.js";import"./FSGroupingTileUI-CFbw3_bf.js";import"./FSEntityCountBadge-DwHJeA5-.js";import"./FSColor-CU2ftEzs.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-CSxUdLyI.js";import"./FSIconCard-C_0Ze-Bb.js";import"./FSImage-Bilcf2am.js";import"./FSImageUI-B_TMEzHp.js";import"./useImages-D2UVarp7.js";import"./base-CmdGny12.js";import"./useAppAuthToken-Bzl0hGiK.js";import"./useGroupings-BDZ_jHox.js";const it={title:"Core/Components/Lists/Base Lists/BaseGroupingsList",component:r,tags:["autodocs"],argTypes:{...S([F],r),...c(r)}},o={render:t=>({components:{FSBaseGroupingsList:r},setup(){return{args:t}},template:`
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
