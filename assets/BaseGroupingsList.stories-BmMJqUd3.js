import{a as c,b as S}from"./properties-Bh9z9y1n.js";import{F}from"./FSDataTable-9BCP-seU.js";import r from"./FSBaseGroupingsList-COLcBFaN.js";import"./iframe-Bao-OUmR.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-OcbnccS_.js";import"./useBreakpoints-DDDHtjoh.js";import"./useColors-Cp5QIfjM.js";import"./css-DKar_vS8.js";import"./color-DI0vkQ8V.js";import"./elevation-Dkr9eXxt.js";import"./FSCol-SbtrZ6o0.js";import"./FSRow-CuOoJEzT.js";import"./FSDataTableUI-qJ2AGtSp.js";import"./FSText-CukNoJWl.js";import"./useSlots-CUugBx_z.js";import"./FSTile-Bs-S6vaV.js";import"./FSCard-EzdnbMrk.js";import"./FSRouterLink-Dv5nvmjp.js";import"./VProgressCircular-Chfbgu5C.js";import"./intersectionObserver-DGaMNDBi.js";import"./size-C7C4LaU-.js";import"./FSCheckbox-YC3wt3U4.js";import"./FSIcon-DqizC1PF.js";import"./VIcon-Cn-eaUuZ.js";import"./FSSpan-CTB0u2bP.js";import"./useRules-Bb6RMKS4.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-CyhrJNa4.js";import"./VSelectionControl-In0ShSlr.js";import"./density-CN0LT2zM.js";import"./index-Cpy24sHI.js";import"./VLabel-zSl7MVbt.js";import"./VInput-Cw97jCaM.js";import"./index-DQ9etba8.js";import"./transition-Fuy7__FD.js";import"./FSSearchField-65xHPwn8.js";import"./FSTextField-BZNWBAs9.js";import"./FSBaseField-BbSOz2li.js";import"./FSButton-3JpaznIr.js";import"./VTextField-C4ZyHKKV.js";import"./VField-DzAPgObk.js";import"./loader-DR1JE9xS.js";import"./VProgressLinear-DbgvSCGy.js";import"./anchor-BrmyqoI7.js";import"./rounded-Cd5QwxpS.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DmdTxOs3.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BZl4WbYa.js";import"./props-CkbQL5BV.js";import"./FSSelectField-ByJAks0D.js";import"./FSDialogMenu-BIBlUUJt.js";import"./VDialog-jBjntKK6.js";import"./VOverlay-EP7_lMHl.js";import"./lazy-Dk1T64JE.js";import"./router-CvR4Pr1D.js";import"./scopeId-Cretrb9o.js";import"./dialog-transition-jYHnbbcQ.js";import"./FSSlideGroup-DcWNaZkM.js";import"./FSButtonNextIcon-CUpRrQIt.js";import"./VSlideGroup-2i2Y0TrG.js";import"./group-DkLTWEKd.js";import"./VSlideGroupItem-DshMSwMe.js";import"./FSToggleSet-ChqoEKo4.js";import"./FSWrapGroup-hHTYSIZN.js";import"./FSFadeOut-D7EOxyM8.js";import"./FSRadio-aqFTgMzL.js";import"./VSelect-BTAfT0ys.js";import"./VList-C3i2hOlZ.js";import"./border-DA_O84aK.js";import"./variant-B5ExPrKg.js";import"./VImg-CQioRkJR.js";import"./VMenu-DVhGAwnD.js";import"./FSDivider-D4W_Xgef.js";import"./FSChip-BGoJ0BT_.js";import"./FSMenu-u9MvufaD.js";import"./FSOptionGroup-CCn_EUKL.js";import"./searchTools-BJkFNaqN.js";import"./VBtn-CtVQTpLJ.js";import"./position-Bgxxz9fE.js";import"./filter-Bpso-QQ9.js";import"./composableFactory-BWXr1naz.js";import"./base-Bon0lED5.js";import"./FSGroupingTileUI-BDVx-c9h.js";import"./FSEntityCountBadge-BxmGcMQq.js";import"./FSColor-BXYY0D4t.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-BgueAbum.js";import"./FSIconCard-B74yEDuw.js";import"./FSImage-C8sEyzg1.js";import"./FSImageUI-CCv2n8Zi.js";import"./useImages-BR5LQWTB.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DIFmPXc9.js";import"./useGroupings-DykLtmDg.js";const it={title:"Core/Components/Lists/Base Lists/BaseGroupingsList",component:r,tags:["autodocs"],argTypes:{...S([F],r),...c(r)}},o={render:t=>({components:{FSBaseGroupingsList:r},setup(){return{args:t}},template:`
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
