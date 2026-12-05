import{a as c,b as S}from"./properties-Qw-O9fbT.js";import{F}from"./FSDataTable-DAzJvwdE.js";import r from"./FSBaseGroupingsList-BL0480M8.js";import"./iframe-DCShB-YT.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-DqBrYnTa.js";import"./useBreakpoints-SI6kURv0.js";import"./useColors-DV2JO-RJ.js";import"./css-B95V08Qz.js";import"./color-D-eh9wYE.js";import"./elevation-cW7DwKlx.js";import"./FSCol-CW9w_jFJ.js";import"./FSRow-BRUz8C5e.js";import"./FSDataTableUI-B5QVeV-2.js";import"./FSText-BhZEvkyh.js";import"./useSlots-BCTY6I8h.js";import"./FSTile-CxS5eceN.js";import"./FSCard-BX1Lphlb.js";import"./FSRouterLink-BwOfIvKL.js";import"./VProgressCircular-Cge7DoVz.js";import"./intersectionObserver-BEsCRQVN.js";import"./size-BeVhU3ol.js";import"./FSCheckbox-CZgBZNn_.js";import"./FSIcon-BMPa4YUc.js";import"./VIcon-DENSUaUO.js";import"./FSSpan-BmIWtC-4.js";import"./useRules-Dxh9h8F9.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-DRt2q_tW.js";import"./VSelectionControl-DcqPXNMY.js";import"./density-SMNsfjKz.js";import"./index-B_6q26Ko.js";import"./VLabel-UyGS8-Mo.js";import"./VInput-wklDkECJ.js";import"./index-BWWq-r2K.js";import"./transition-zT-vWVdu.js";import"./FSSearchField-CCRRQoO4.js";import"./FSTextField-3PvWni6A.js";import"./FSBaseField-BPTLlCSs.js";import"./FSButton-CXvVxdTp.js";import"./VTextField-CG-V1ahL.js";import"./VField-DSjFWGHl.js";import"./loader-BhzQ4rl6.js";import"./VProgressLinear-XX5CdX_K.js";import"./anchor-B8Qnrq2Q.js";import"./rounded-D7XKqZwP.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-CJEuOC_M.js";import"./forwardRefs-C-GTDzx5.js";import"./index-UiRQittj.js";import"./FSSelectField-M3S5bxmn.js";import"./FSDialogMenu-C725ksaX.js";import"./VDialog-Dc4bXxUx.js";import"./VOverlay-G62JdHKg.js";import"./lazy-CVTjXEbE.js";import"./router-zEdBB9lq.js";import"./scopeId-8_ulc5q_.js";import"./dialog-transition-Db6f4Ci_.js";import"./FSSlideGroup-CCCJcvGX.js";import"./FSButtonNextIcon-aqL0Zoso.js";import"./VSlideGroup-BowKuZQZ.js";import"./group-D7Bet1N3.js";import"./VSlideGroupItem-DFcWIViM.js";import"./FSToggleSet-DznGkzbJ.js";import"./FSWrapGroup-Bia2GT6y.js";import"./FSFadeOut-mPGfDtM9.js";import"./FSRadio-Dx1f-x0q.js";import"./VSelect-BCcziGiK.js";import"./VList-BRiyuE7r.js";import"./border-BFSXOvKu.js";import"./variant-B2FcwuGG.js";import"./VImg-n3OB9Ox1.js";import"./VMenu-BOQh3k5G.js";import"./FSDivider-Ddabp1Nv.js";import"./FSChip-iYhhD5MK.js";import"./FSMenu-CIfk7Vey.js";import"./FSOptionGroup-NQVrQ-eO.js";import"./searchTools-BJkFNaqN.js";import"./VBtn-CEMYX4Vq.js";import"./position-CYoph8Bw.js";import"./filter-DuEF_Riv.js";import"./composableFactory-Xnzj5c_Y.js";import"./base-CE7vTLiH.js";import"./FSGroupingTileUI-thamKf1V.js";import"./FSEntityCountBadge-Bk9x8j1E.js";import"./FSColor-BQESLsEe.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-f3B_RAr9.js";import"./FSIconCard-J98aUy16.js";import"./FSImage-DKqE3YO1.js";import"./FSImageUI-DE1Mp9-d.js";import"./useImages-Dx0E8Del.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CQwMK_B1.js";import"./useGroupings-CxWn-rqe.js";const pt={title:"Core/Components/Lists/Base Lists/BaseGroupingsList",component:r,tags:["autodocs"],argTypes:{...S([F],r),...c(r)}},o={render:t=>({components:{FSBaseGroupingsList:r},setup(){return{args:t}},template:`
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
