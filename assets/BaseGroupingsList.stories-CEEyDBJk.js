import{a as c,b as S}from"./properties-Qw-O9fbT.js";import{F}from"./FSDataTable-DPpuYFXm.js";import r from"./FSBaseGroupingsList-C8HtSr5i.js";import"./iframe-DXtIDDGi.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-BTXtLmr3.js";import"./useBreakpoints-NU2m1vFX.js";import"./useColors-DbidNPa-.js";import"./css-J5INed-7.js";import"./color-CiZNKEHW.js";import"./elevation-BvyDh-WW.js";import"./FSCol-Xbj7V-5e.js";import"./FSRow-BXvpFw5b.js";import"./FSDataTableUI-CRMCBdlX.js";import"./FSText-CvrXZ9l8.js";import"./useSlots-DAYNJ7Da.js";import"./FSTile-jSQqY7e2.js";import"./FSCard-C4Y7iaLs.js";import"./FSRouterLink-CJmS8FXl.js";import"./VProgressCircular-C78jtxRu.js";import"./intersectionObserver-DE_1t0jw.js";import"./size-BYy0uziP.js";import"./FSCheckbox-B9B1ZIkD.js";import"./FSIcon-DgFNltrl.js";import"./VIcon-CWz0YBAd.js";import"./FSSpan-Bp9Bjgpc.js";import"./useRules-A47m6nC8.js";import"./VCheckboxBtn-C0FTrVqY.js";import"./VSelectionControl-ByepaX_0.js";import"./density-DjRrwrpK.js";import"./index-Dphu82nd.js";import"./VLabel-rvESlPiW.js";import"./VInput-B-gvObcH.js";import"./index-KqrmgjWc.js";import"./transition-9tt8Ko_E.js";import"./FSSearchField-D2zdwnAE.js";import"./FSTextField-ucnxP3l7.js";import"./FSBaseField-CicpQd_5.js";import"./FSButton-k88LjDrh.js";import"./VTextField-Dn2cPFL2.js";import"./VField-D0HKL7t8.js";import"./loader-B4YLcC0o.js";import"./VProgressLinear-gGu_iJU0.js";import"./anchor-DI7QqZxQ.js";import"./rounded-CS5t-qw8.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DH5p6Q02.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Cb9y5HRs.js";import"./FSSelectField-CznRtfGL.js";import"./FSDialogMenu-DKbIWEV3.js";import"./VDialog-ICFWMGEV.js";import"./VOverlay-DX98QLj3.js";import"./lazy-B4swKXLK.js";import"./router-CtsEK4aj.js";import"./scopeId-DehnU50u.js";import"./dialog-transition-DtvWpDVb.js";import"./FSSlideGroup-BPOte5xP.js";import"./FSButtonNextIcon-BF_SISD9.js";import"./VSlideGroup-D9-qW5T3.js";import"./group-CNg0JH4X.js";import"./VSlideGroupItem-CsKMfk6q.js";import"./FSToggleSet-Caj-GfYO.js";import"./FSWrapGroup-BeRpXehG.js";import"./FSFadeOut-Ch8GedMV.js";import"./FSRadio-BIuu5fZv.js";import"./VSelect-DM1zgbBq.js";import"./VList-BngKTfiz.js";import"./border-BfjkqN4K.js";import"./variant-CHfqLUYb.js";import"./VImg-D62Dk3q8.js";import"./VDivider-2ctvbiWL.js";import"./VMenu-CSooX7s1.js";import"./FSDivider-FE380BG3.js";import"./FSChip-BCI4jIyS.js";import"./FSMenu-BgFzv8V8.js";import"./FSOptionGroup-BCIOEmBd.js";import"./filter-C1K_d8Vd.js";import"./VBtn-DLe-xWoa.js";import"./position-sG3bcYow.js";import"./filter-CH2Jx9Qy.js";import"./composableFactory-BFCuaLUG.js";import"./base-DN2r4D2v.js";import"./FSGroupingTileUI-B5qZkab4.js";import"./FSEntityCountBadge-DfljBLOj.js";import"./FSColor-CsumtYcT.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-CKNwu7x6.js";import"./FSIconCard-DLsngm4R.js";import"./FSImage-CAkssBKK.js";import"./FSImageUI-C_gZhTtO.js";import"./useImages-NPpbNHzx.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BVY363Lb.js";import"./useGroupings-DgYZ5ls1.js";const pt={title:"Core/Components/Lists/Base Lists/BaseGroupingsList",component:r,tags:["autodocs"],argTypes:{...S([F],r),...c(r)}},o={render:t=>({components:{FSBaseGroupingsList:r},setup(){return{args:t}},template:`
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
