import{a as c,b as S}from"./properties-Qw-O9fbT.js";import{F}from"./FSDataTable-DriAKtvW.js";import r from"./FSBaseGroupingsList-CCrYu_zp.js";import"./iframe-BLABslcA.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-BTkQBooF.js";import"./useBreakpoints-DEKJD3yG.js";import"./useColors-B_RR8NxV.js";import"./css-BShYoEb2.js";import"./color-B0QKD4bL.js";import"./elevation-B8Ao1zoo.js";import"./FSCol-DiPaTAkA.js";import"./FSRow-BXWANU1p.js";import"./FSDataTableUI-BZL-p38r.js";import"./FSText-D647Is6L.js";import"./useSlots-o1z9LVjW.js";import"./FSTile-CRjjG7r7.js";import"./FSCard-CHBr1EHn.js";import"./FSRouterLink-BNi9GFNO.js";import"./VProgressCircular-CxhHH9LR.js";import"./intersectionObserver-BeJaePnW.js";import"./size-NJfOwu-k.js";import"./FSCheckbox-Cq08HnBr.js";import"./FSIcon-DohsfEt7.js";import"./VIcon-GTk-gYnb.js";import"./FSSpan-C-67PSUF.js";import"./useRules-u74hfuQ2.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-H3vzT63d.js";import"./VSelectionControl-CvhkjUWg.js";import"./density-C8-U44e3.js";import"./index-ImEa95Qn.js";import"./VLabel-LUv6YQrx.js";import"./VInput-L9ZyA0n9.js";import"./index-bkX_RLxa.js";import"./transition-CNQ9Vglj.js";import"./FSSearchField-BQfvw5o0.js";import"./FSTextField-Cm5COgPR.js";import"./FSBaseField-SWgEGULj.js";import"./FSButton-lJqBl8o6.js";import"./VTextField-BGkPUZXz.js";import"./VField-CM1lz4sd.js";import"./loader-2NQ5w6tM.js";import"./VProgressLinear-DbY5UScF.js";import"./anchor-BJnWncwy.js";import"./rounded-COCIalTU.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-CFkVDe4h.js";import"./forwardRefs-C-GTDzx5.js";import"./index-CBT8kLnQ.js";import"./FSSelectField-Uv0nZNTo.js";import"./FSDialogMenu-BfATSDMR.js";import"./VDialog-CJ1Z_uhJ.js";import"./VOverlay-C9CczUmX.js";import"./lazy-CyIZ6XPL.js";import"./router-jS55-256.js";import"./scopeId-IvSaPffR.js";import"./dialog-transition-xNw52-a2.js";import"./FSSlideGroup-BG_ScbV-.js";import"./FSButtonNextIcon-BOOOOT1p.js";import"./VSlideGroup-CvefnJKy.js";import"./group-CUNb5ZcD.js";import"./VSlideGroupItem-C6ci6kMA.js";import"./FSToggleSet-bIgrgM2V.js";import"./FSWrapGroup-BvDeMeo5.js";import"./FSFadeOut-B7T5XVc4.js";import"./FSRadio-B7J0k5hz.js";import"./VSelect-N1VbybhH.js";import"./VList-Bj1kea6z.js";import"./border-MkgD_E7k.js";import"./variant-Ckpdt4t8.js";import"./VImg-Gu8ZvylG.js";import"./VMenu-CkaaqDbL.js";import"./FSDivider-7TrckBst.js";import"./FSChip-BTf1qFdM.js";import"./FSMenu-DRNCi3L7.js";import"./FSOptionGroup-m6jAK9Qd.js";import"./searchTools-BJkFNaqN.js";import"./VBtn-DfOsgOOv.js";import"./position-CmTDaCMH.js";import"./filter-C-hSXmXo.js";import"./composableFactory-CwtsEmWU.js";import"./base-CPR7AnGy.js";import"./FSGroupingTileUI-CszWVSN0.js";import"./FSEntityCountBadge-wYhn4sOW.js";import"./FSColor-BRt2A7cj.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-DP5jFSUG.js";import"./FSIconCard-CCuN8vtZ.js";import"./FSImage-gGBGy6Oy.js";import"./FSImageUI-C4OUSJN6.js";import"./useImages-DNnGH9DP.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BebDCnCr.js";import"./useGroupings-BF5ufXij.js";const pt={title:"Core/Components/Lists/Base Lists/BaseGroupingsList",component:r,tags:["autodocs"],argTypes:{...S([F],r),...c(r)}},o={render:t=>({components:{FSBaseGroupingsList:r},setup(){return{args:t}},template:`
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
