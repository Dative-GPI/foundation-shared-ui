import{a as c,b as S}from"./properties-BMq2UD_t.js";import{F}from"./FSDataTable-vimygQyQ.js";import r from"./FSBaseGroupingsList-CKVjE6jK.js";import"./iframe-BuabV4aR.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-BORkIKyP.js";import"./useBreakpoints-CHtCcuGl.js";import"./useColors-Bp5teqI9.js";import"./css-Ct5Cx4CD.js";import"./color-B3ryLaME.js";import"./elevation-liCdYPpd.js";import"./FSCol-6ZnQ5Nna.js";import"./FSRow-YYPS-wX9.js";import"./FSDataTableUI-CZ1gDaw8.js";import"./vuetify-CTP8_15k.js";import"./FSText-DyAHu9ZO.js";import"./useSlots-CXGi5-BT.js";import"./FSTile-vRHlVrvi.js";import"./FSCard-3HVhtEPx.js";import"./FSRouterLink-DpY-GFvn.js";import"./VProgressCircular-CEAjdkQu.js";import"./intersectionObserver-BGzEi87u.js";import"./size-CgWW4P6j.js";import"./FSCheckbox-DYrBPLe7.js";import"./FSIcon-L7xyclwD.js";import"./VIcon-CYeE684j.js";import"./FSSpan-P1VVDxmF.js";import"./useRules-FU8jjCOW.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-Djif_M78.js";import"./VSelectionControl-B7jD6uXJ.js";import"./density-CJI9eDgw.js";import"./index-CIX_40UB.js";import"./VLabel-DfLRbPfk.js";import"./VInput-ClyGyYdF.js";import"./index-C-StIGJx.js";import"./transition-zQ425ypI.js";import"./FSSearchField-qvjVInh3.js";import"./FSTextField-BJ2yJvo3.js";import"./FSBaseField-DyliRPQz.js";import"./FSButton-D5PQo3XK.js";import"./VTextField-C0T9Y9yl.js";import"./VField-Cv8QMa1C.js";import"./loader-eTP3Sk_s.js";import"./VProgressLinear-dWLqZRoJ.js";import"./anchor-0sdB4fbN.js";import"./rounded-CqJzQq8w.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DuDdkhb4.js";import"./forwardRefs-C-GTDzx5.js";import"./index-LqNL-8N0.js";import"./props-CkbQL5BV.js";import"./FSSelectField-Dn_pO1OS.js";import"./FSDialogMenu-PAMMYnD4.js";import"./VDialog-CNap3xvB.js";import"./VOverlay-SLH7PaqT.js";import"./lazy-hh_SHvjk.js";import"./router-DpLTZfLb.js";import"./scopeId-BkKOIfh5.js";import"./dialog-transition-D3cSt0On.js";import"./FSSlideGroup-SnMnfEel.js";import"./FSButtonNextIcon-YKzAWwHP.js";import"./VSlideGroup-CuFLQqvZ.js";import"./group-BZuwE2X-.js";import"./VSlideGroupItem-FCjQIsfv.js";import"./FSToggleSet-C-n3wDOM.js";import"./FSWrapGroup-DSPKyUYq.js";import"./FSFadeOut-iCdwo-OR.js";import"./FSRadio-DPQqtpKB.js";import"./VSelect-BLGN-ryE.js";import"./VList-B6xhISWx.js";import"./border-PFnq0NGN.js";import"./variant-lvU1d9u-.js";import"./VImg-DWFuitYq.js";import"./VMenu-CuY68KrB.js";import"./FSDivider-DWQAndu2.js";import"./FSChip-BMj5a5DP.js";import"./FSMenu-BmOho5DI.js";import"./FSOptionGroup-DO02NOaC.js";import"./searchTools-BJkFNaqN.js";import"./VBtn-DTIzzUqs.js";import"./position-CdSEfbkM.js";import"./filter-B0yeQYV1.js";import"./composableFactory-CfbOSGvi.js";import"./base-Casr_G12.js";import"./FSGroupingTileUI-CukBJN3k.js";import"./FSEntityCountBadge-BWmxYjar.js";import"./FSColor-DW080F96.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-BKx5odvO.js";import"./FSIconCard-BjetUAaT.js";import"./FSImage-C1iyWyP8.js";import"./FSImageUI-DEyxKC_q.js";import"./useImages-B_xN8QwN.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CqtsMFxQ.js";import"./useGroupings-BRyFW5C_.js";const mt={title:"Core/Components/Lists/Base Lists/BaseGroupingsList",component:r,tags:["autodocs"],argTypes:{...S([F],r),...c(r)}},o={render:t=>({components:{FSBaseGroupingsList:r},setup(){return{args:t}},template:`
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
