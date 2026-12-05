import{a as c,b as S}from"./properties-Qw-O9fbT.js";import{F}from"./FSDataTable-CFQr82JN.js";import r from"./FSBaseGroupingsList-B4z2rYyd.js";import"./iframe-CqaQTXhi.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-Cn4ADndb.js";import"./useBreakpoints-7I0ayDPc.js";import"./useColors-CW83VpO0.js";import"./css-CTi5GDz8.js";import"./color-uQlCN3pX.js";import"./elevation-DTU_jagA.js";import"./FSCol-Cwu5D1SH.js";import"./FSRow-KyG-G4t4.js";import"./FSDataTableUI-BNugtB7r.js";import"./FSText-D37cMHUP.js";import"./useSlots-j8gPBmhn.js";import"./FSTile-Dw_6_bqO.js";import"./FSCard-DJEuwrFk.js";import"./FSRouterLink-Bcec8x0Q.js";import"./VProgressCircular-Bj1JBNa6.js";import"./intersectionObserver-BbWUxd57.js";import"./size-DyCck3zO.js";import"./FSCheckbox-rhLLa7bD.js";import"./FSIcon-BsqnJI98.js";import"./VIcon-DOwf5xO9.js";import"./FSSpan-Cigt6HQ5.js";import"./useRules-GoBI7Ym2.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-CK1eLeOJ.js";import"./VSelectionControl-BuX0H___.js";import"./density-HjwagAH_.js";import"./index-CMGC8Mb5.js";import"./VLabel-B1MvBBM5.js";import"./VInput-CUxohOSp.js";import"./index-GbsXjlHU.js";import"./transition-cZksfqAw.js";import"./FSSearchField-Wm6K5J4p.js";import"./FSTextField-CyLMPtJU.js";import"./FSBaseField-DvrmTAzk.js";import"./FSButton-DCNW1ZiI.js";import"./VTextField-BY6wN4kB.js";import"./VField-2tInPkDC.js";import"./loader-C-V43v27.js";import"./VProgressLinear-DHTzBir_.js";import"./anchor-ubzqal2j.js";import"./rounded-DuTI7A7b.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-WTYbr8Xj.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Cqbt-H4n.js";import"./FSSelectField-DiZl7a02.js";import"./FSDialogMenu-B_4ssB9X.js";import"./VDialog-B-DsH36Q.js";import"./VOverlay-BQLULMKj.js";import"./lazy-C8epJqyf.js";import"./router-D6I3ueXX.js";import"./scopeId-DjJhUbGJ.js";import"./dialog-transition-BSLxIYEQ.js";import"./FSSlideGroup-DFA1sMf8.js";import"./FSButtonNextIcon-DG0PNbIs.js";import"./VSlideGroup-BwcSqDQX.js";import"./group-CV58SCwO.js";import"./VSlideGroupItem-BrIPr7cD.js";import"./FSToggleSet-BXxMcn-N.js";import"./FSWrapGroup-BX7fND-5.js";import"./FSFadeOut-TuKQc4Tg.js";import"./FSRadio-BO3CpRHs.js";import"./VSelect-Cms6cEl2.js";import"./VList-CtI1gibM.js";import"./border-BjmTW0h-.js";import"./variant-CpBki0WJ.js";import"./VImg-Cp6dxyK8.js";import"./VMenu-Rxocd_tY.js";import"./FSDivider-BcLxpHxi.js";import"./FSChip-kcyIS3CE.js";import"./FSMenu-CP6G5Jrz.js";import"./FSOptionGroup-CV5WylCP.js";import"./searchTools-BJkFNaqN.js";import"./VBtn-BqhmqllD.js";import"./position-Dbqmfta8.js";import"./filter-_3Z7BdRK.js";import"./composableFactory-BlDK59NH.js";import"./base-BD9mHHcQ.js";import"./FSGroupingTileUI-COjQicXl.js";import"./FSEntityCountBadge-CfuhX2XO.js";import"./FSColor-Da43_VVe.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-4MBIhhMn.js";import"./FSIconCard-I8wtYV9R.js";import"./FSImage-BKJEq3zw.js";import"./FSImageUI-BIMNX4JA.js";import"./useImages-BzI7XPWC.js";import"./base-CmdGny12.js";import"./useAppAuthToken-C1SkQV_7.js";import"./useGroupings-DayWVLM5.js";const pt={title:"Core/Components/Lists/Base Lists/BaseGroupingsList",component:r,tags:["autodocs"],argTypes:{...S([F],r),...c(r)}},o={render:t=>({components:{FSBaseGroupingsList:r},setup(){return{args:t}},template:`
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
