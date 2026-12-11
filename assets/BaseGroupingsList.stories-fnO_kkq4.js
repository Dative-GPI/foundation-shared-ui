import{a as c,b as S}from"./properties-BMq2UD_t.js";import{F}from"./FSDataTable-xl5HCHXN.js";import r from"./FSBaseGroupingsList-BBw3Qn6P.js";import"./iframe-CZvzSczF.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-D0ChSUP8.js";import"./useBreakpoints-BcnbFaOV.js";import"./useColors-DzcpmsPr.js";import"./css-Cv83MFiy.js";import"./color-GuHiTvfA.js";import"./elevation-BYBJa_Vl.js";import"./FSCol-CLCV9I-L.js";import"./FSRow-BiHuUjTd.js";import"./FSDataTableUI-BzgXyvlG.js";import"./vuetify-CTP8_15k.js";import"./FSText-B-7ceX49.js";import"./useSlots-BZcqdxTB.js";import"./FSTile-DRzkZcdO.js";import"./FSCard-DnwUEORs.js";import"./FSRouterLink-BnqjnATq.js";import"./VProgressCircular-D893EAKF.js";import"./intersectionObserver-DO2P_26e.js";import"./size-C6G_bHus.js";import"./FSCheckbox-5t9XETxu.js";import"./FSIcon-ohhqx6-S.js";import"./VIcon-5EbARBDh.js";import"./FSSpan-DFQUkiZb.js";import"./useRules-BpTpQiaU.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-AKq8aaIf.js";import"./VSelectionControl-BzhLmjmj.js";import"./density-EQCME-3w.js";import"./index-BCbvzlH2.js";import"./VLabel-C5WE9YmI.js";import"./VInput-BmH2EQHT.js";import"./index-mr02Il3N.js";import"./transition-DUqF5qpf.js";import"./FSSearchField-DRvyaJde.js";import"./FSTextField-C2_GoINw.js";import"./FSBaseField-DIOmbNTi.js";import"./FSButton-gCJcwfeu.js";import"./VTextField-DurapDlO.js";import"./VField-B4539H_r.js";import"./loader-hjFOKNTU.js";import"./VProgressLinear-LS8nH6tp.js";import"./anchor-Bk8QdqYZ.js";import"./rounded-DFOzOPj2.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-CL09IEWS.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Bfo5ZDnN.js";import"./props-CkbQL5BV.js";import"./FSSelectField-CmvKSsRO.js";import"./FSDialogMenu-CViPUcNY.js";import"./VDialog-BcslSSwD.js";import"./VOverlay-BX4pko_g.js";import"./lazy-sZCbLjvk.js";import"./router-Ds44hXap.js";import"./scopeId-DpJUrhj3.js";import"./dialog-transition-CWOoxflm.js";import"./FSSlideGroup-u5aTOqLa.js";import"./FSButtonNextIcon-Cw96oM8x.js";import"./VSlideGroup-BYECd1WJ.js";import"./group-DlhtRY7A.js";import"./VSlideGroupItem-D0WTiW--.js";import"./FSToggleSet-C6yTfCE-.js";import"./FSWrapGroup-C5aR7yHC.js";import"./FSFadeOut-C99ml-C2.js";import"./FSRadio-tdQrG-9Q.js";import"./VSelect-Bg8fPIUz.js";import"./VList-CMDr74ac.js";import"./border-D4EBdGBo.js";import"./variant-BeoxDPGN.js";import"./VImg-COb_6i_p.js";import"./VMenu-CbGVBOPp.js";import"./FSDivider-DbhsKkiC.js";import"./FSChip-8RlXZxhW.js";import"./FSMenu-CCAM-xFI.js";import"./FSOptionGroup-mnnhp7li.js";import"./searchTools-BJkFNaqN.js";import"./VBtn-COiJTq1E.js";import"./position-NDj-2Iol.js";import"./filter-DTIW8oWr.js";import"./composableFactory-OjQdHFCp.js";import"./base-6GWDfMcs.js";import"./FSGroupingTileUI-DZqcf1Ym.js";import"./FSEntityCountBadge-BsK_TGEk.js";import"./FSColor-BxpviI_l.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-Cl8_08Q7.js";import"./FSIconCard-DWuC5eFf.js";import"./FSImage-BQ3dRTwa.js";import"./FSImageUI-CiJJfBQH.js";import"./useImages-C5lMg_Hh.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DFbyp-Af.js";import"./useGroupings-OwOr8TCk.js";const mt={title:"Core/Components/Lists/Base Lists/BaseGroupingsList",component:r,tags:["autodocs"],argTypes:{...S([F],r),...c(r)}},o={render:t=>({components:{FSBaseGroupingsList:r},setup(){return{args:t}},template:`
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
