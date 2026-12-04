import e from"./FSBaseUserOrganisationsList-D3-3q_bD.js";import{F as l}from"./FSDataTable-DPpuYFXm.js";import"./iframe-DXtIDDGi.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-Bp9Bjgpc.js";import"./useBreakpoints-NU2m1vFX.js";import"./useSlots-DAYNJ7Da.js";import"./FSImage-CAkssBKK.js";import"./FSImageUI-C_gZhTtO.js";import"./FSLoader-BTXtLmr3.js";import"./useColors-DbidNPa-.js";import"./css-J5INed-7.js";import"./color-CiZNKEHW.js";import"./elevation-BvyDh-WW.js";import"./VImg-D62Dk3q8.js";import"./rounded-CS5t-qw8.js";import"./transition-9tt8Ko_E.js";import"./index-Cb9y5HRs.js";import"./useImages-NPpbNHzx.js";import"./composableFactory-BFCuaLUG.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BVY363Lb.js";import"./FSTagGroup-B4zRfNUQ.js";import"./FSSlideGroup-BPOte5xP.js";import"./FSButtonNextIcon-BF_SISD9.js";import"./FSButton-k88LjDrh.js";import"./FSRouterLink-CJmS8FXl.js";import"./FSText-CvrXZ9l8.js";import"./FSIcon-DgFNltrl.js";import"./VIcon-CWz0YBAd.js";import"./size-BYy0uziP.js";import"./FSCard-C4Y7iaLs.js";import"./FSRow-BXvpFw5b.js";import"./VProgressCircular-C78jtxRu.js";import"./intersectionObserver-DE_1t0jw.js";import"./FSCol-Xbj7V-5e.js";import"./VSlideGroup-D9-qW5T3.js";import"./index-KqrmgjWc.js";import"./group-CNg0JH4X.js";import"./VSlideGroupItem-CsKMfk6q.js";import"./FSWrapGroup-BeRpXehG.js";import"./FSTag-BjdITIfd.js";import"./VBtn-DLe-xWoa.js";import"./border-BfjkqN4K.js";import"./density-DjRrwrpK.js";import"./variant-CHfqLUYb.js";import"./loader-B4YLcC0o.js";import"./VProgressLinear-gGu_iJU0.js";import"./anchor-DI7QqZxQ.js";import"./position-sG3bcYow.js";import"./router-CtsEK4aj.js";import"./index-Dphu82nd.js";import"./VDefaultsProvider-DH5p6Q02.js";import"./FSIconCheck-N1WIdK_s.js";import"./FSUserOrganisationTileUI-DWIc6pSE.js";import"./FSTile-jSQqY7e2.js";import"./FSCheckbox-B9B1ZIkD.js";import"./useRules-A47m6nC8.js";import"./VCheckboxBtn-C0FTrVqY.js";import"./VSelectionControl-ByepaX_0.js";import"./VLabel-rvESlPiW.js";import"./VInput-B-gvObcH.js";import"./useDateFormat-TEzOQ1Eo.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./users-DI-xn2ah.js";import"./useUserOrganisations-DJ-bfiaw.js";import"./permissionInfos-BPDgTHQl.js";import"./base-DN2r4D2v.js";import"./FSDataTableUI-CRMCBdlX.js";import"./FSSearchField-D2zdwnAE.js";import"./FSTextField-ucnxP3l7.js";import"./FSBaseField-CicpQd_5.js";import"./VTextField-Dn2cPFL2.js";import"./VField-D0HKL7t8.js";import"./easing-DY7PVvcf.js";import"./forwardRefs-C-GTDzx5.js";import"./FSSelectField-CznRtfGL.js";import"./FSDialogMenu-DKbIWEV3.js";import"./VDialog-ICFWMGEV.js";import"./VOverlay-DX98QLj3.js";import"./lazy-B4swKXLK.js";import"./scopeId-DehnU50u.js";import"./dialog-transition-DtvWpDVb.js";import"./FSToggleSet-Caj-GfYO.js";import"./FSFadeOut-Ch8GedMV.js";import"./FSRadio-BIuu5fZv.js";import"./VSelect-DM1zgbBq.js";import"./VList-BngKTfiz.js";import"./VDivider-2ctvbiWL.js";import"./VMenu-CSooX7s1.js";import"./FSDivider-FE380BG3.js";import"./FSChip-BCI4jIyS.js";import"./FSMenu-BgFzv8V8.js";import"./FSOptionGroup-BCIOEmBd.js";import"./filter-C1K_d8Vd.js";import"./filter-CH2Jx9Qy.js";const tt={title:"Core/Components/Lists/Base Lists/BaseUserOrganisationsList",component:e,subcomponents:{FSDataTable:l},tags:["autodocs"],argTypes:{tableCode:{control:"select",options:["users1","users2"]}}},r={render:o=>({components:{FSBaseUserOrganisationsList:e},setup(){return{args:o}},template:`
      <FSBaseUserOrganisationsList
        v-model:modelValue="args.modelValue"
        :tableCode="args.tableCode"
      />
    `}),args:{modelValue:[],tableCode:"users1"}},t={render:o=>({components:{FSBaseUserOrganisationsList:e},setup(){return{args:o}},template:`
      <FSBaseUserOrganisationsList
        v-model:modelValue="args.modelValue"
        :tableCode="args.tableCode"
      />
    `}),args:{modelValue:[],tableCode:"users2"}},ot=["Default","Variant1"];var m,i,p;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSBaseUserOrganisationsList },
    setup() {
      return { args };
    },
    template: \`
      <FSBaseUserOrganisationsList
        v-model:modelValue="args.modelValue"
        :tableCode="args.tableCode"
      />
    \`,
  }),
  args: {
    modelValue: [],
    tableCode: 'users1'
  },
}`,...(p=(i=r.parameters)==null?void 0:i.docs)==null?void 0:p.source}}};var s,a,n;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSBaseUserOrganisationsList },
    setup() {
      return { args };
    },
    template: \`
      <FSBaseUserOrganisationsList
        v-model:modelValue="args.modelValue"
        :tableCode="args.tableCode"
      />
    \`,
  }),
  args: {
    modelValue: [],
    tableCode: 'users2'
  },
}`,...(n=(a=t.parameters)==null?void 0:a.docs)==null?void 0:n.source}}};export{r as Default,t as Variant1,ot as __namedExportsOrder,tt as default};
