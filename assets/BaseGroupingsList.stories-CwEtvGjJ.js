import{a as c,b as S}from"./properties-Qw-O9fbT.js";import{F}from"./FSDataTable-pEzrc5X9.js";import r from"./FSBaseGroupingsList-RVwF1IvF.js";import"./iframe-ppFgzJ8E.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-iWozeFrY.js";import"./useBreakpoints-B_r3QWd7.js";import"./useColors-D7kjvMUA.js";import"./css-ByeDdacI.js";import"./color-DqIjgtG9.js";import"./elevation-CCrZPlNS.js";import"./FSCol-DCWHRCug.js";import"./FSRow-Bpg41V8x.js";import"./FSDataTableUI-B55ePRRJ.js";import"./FSText-DkBOd410.js";import"./useSlots-BTEAcmOX.js";import"./FSTile-Bh-X4yMz.js";import"./FSCard-Dl9topPq.js";import"./FSRouterLink-BtdQPii8.js";import"./VProgressCircular-Cf6KGA9m.js";import"./intersectionObserver-jaWODp6l.js";import"./size-CHQVpzsu.js";import"./FSCheckbox-CCBI43xJ.js";import"./FSIcon-DepzVkr4.js";import"./VIcon-D_8kZPtG.js";import"./FSSpan-625qdm_i.js";import"./useRules-DEqXviGL.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-DtyNkNJt.js";import"./VSelectionControl-BTYeWk_v.js";import"./density-CUsFU21N.js";import"./index-B5RYUIZG.js";import"./VLabel-XtXR-qQO.js";import"./VInput-DjaPfJEa.js";import"./index-Dn5VVAVP.js";import"./transition-D2-Y7a0H.js";import"./FSSearchField-CI4wCwYZ.js";import"./FSTextField-Bf3Wpsgd.js";import"./FSBaseField-p4otrOET.js";import"./FSButton-1w0FEPc7.js";import"./VTextField-CUKzQZlX.js";import"./VField-Bvf6H-ad.js";import"./loader-CFs4RR7k.js";import"./VProgressLinear-BBGIhbOm.js";import"./anchor-sqiP4xta.js";import"./rounded-CLFqG-lF.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-CXuLbqar.js";import"./forwardRefs-C-GTDzx5.js";import"./index-tCUyo4De.js";import"./FSSelectField-B3S3iDDw.js";import"./FSDialogMenu-66Ykp1c-.js";import"./VDialog-GFAC0mWb.js";import"./VOverlay-BhoTeQWk.js";import"./lazy-pdCrHzM5.js";import"./router-Dz17XxTY.js";import"./scopeId-DY9F8mgM.js";import"./dialog-transition-DWWGX-4Y.js";import"./FSSlideGroup-BuO7IA2l.js";import"./FSButtonNextIcon-Cg-brLbu.js";import"./VSlideGroup-EuKzLccE.js";import"./group-DPMxKbdl.js";import"./VSlideGroupItem-CBFj4-Ir.js";import"./FSToggleSet-l29Attvp.js";import"./FSWrapGroup-CPUKj4eU.js";import"./FSFadeOut-C4fP6hv8.js";import"./FSRadio-zYNY0KHy.js";import"./VSelect-BXeU9TWR.js";import"./VList-Cu69hH46.js";import"./border-BckHgNlX.js";import"./variant-Do_C3kP5.js";import"./VImg-BEsNtKHl.js";import"./VMenu-DQXN8VRn.js";import"./FSDivider-SRm3QyQ-.js";import"./FSChip-CunLXUcN.js";import"./FSMenu-q2KFdqrn.js";import"./FSOptionGroup-BrOKFTU6.js";import"./searchTools-BJkFNaqN.js";import"./VBtn-BumHsgx7.js";import"./position-D00iF9WQ.js";import"./filter-BQ05XyMo.js";import"./composableFactory-Ev4AdjbI.js";import"./base-B4hAk7v1.js";import"./FSGroupingTileUI-DGXG3no4.js";import"./FSEntityCountBadge-ElptplkL.js";import"./FSColor-vCckibyP.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-BnAbC_n-.js";import"./FSIconCard-4KyK-ceR.js";import"./FSImage-BYIU6o3J.js";import"./FSImageUI-BFY6g4J_.js";import"./useImages-Bit_wbEp.js";import"./base-CmdGny12.js";import"./useAppAuthToken-Bzeu1ZjG.js";import"./useGroupings-BOishkQv.js";const pt={title:"Core/Components/Lists/Base Lists/BaseGroupingsList",component:r,tags:["autodocs"],argTypes:{...S([F],r),...c(r)}},o={render:t=>({components:{FSBaseGroupingsList:r},setup(){return{args:t}},template:`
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
