import e from"./FSBaseUserOrganisationsList-CA_Venek.js";import{F as l}from"./FSDataTable-Itm4DBOU.js";import"./iframe-Cj2ttLEu.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-DOE4Ga_2.js";import"./useBreakpoints-AKP3XcxB.js";import"./useSlots-BCLRn2H4.js";import"./FSImage-mX7pKVD8.js";import"./FSImageUI-DmaRjYyo.js";import"./FSLoader-B_kONFug.js";import"./useColors-nOdo2XZ2.js";import"./css-DsfpuPmX.js";import"./color-Bv9JFTUI.js";import"./elevation-DFd_OhsK.js";import"./VImg-CY5Q6A1W.js";import"./rounded-v9l-in7i.js";import"./transition-CN7hegjx.js";import"./index-BbGajGbl.js";import"./useImages-BGG_Z_GW.js";import"./composableFactory-DT0jZi-t.js";import"./base-CmdGny12.js";import"./useAppAuthToken-Cigt_R1y.js";import"./FSTagGroup-DAqMuWfe.js";import"./FSSlideGroup-D5elD6ZD.js";import"./FSButtonNextIcon-DHVwtzjq.js";import"./FSButton-rojmkbRL.js";import"./FSRouterLink-BFYwQFcw.js";import"./FSText-CsyEJBoc.js";import"./FSIcon-BBsQHmYN.js";import"./VIcon-CWaX5SSm.js";import"./size-Bbp2depq.js";import"./FSCard-CxEDYwGB.js";import"./FSRow-BSlmTsCq.js";import"./VProgressCircular-Dhcfg2kl.js";import"./intersectionObserver-Dj6ccKpx.js";import"./FSCol-DHHZv121.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-DJN6PIG2.js";import"./index-CrqLqI5l.js";import"./group-BBzqqZdw.js";import"./VSlideGroupItem-CAnppEGw.js";import"./FSWrapGroup-B6uuRrjx.js";import"./FSTag-C1Ct2eLs.js";import"./VBtn-D8YmihV8.js";import"./border-Bc8JJ6yi.js";import"./density-Dm6Mlz-a.js";import"./variant-CycCFDKT.js";import"./loader-Cbg3Y0Vf.js";import"./VProgressLinear-RvPbLduh.js";import"./anchor-CQvTtae8.js";import"./position-BcLJ4qTf.js";import"./router-BZm7qkai.js";import"./index-BUVokY3D.js";import"./VDefaultsProvider-tu-Vxr-2.js";import"./FSIconCheck-Cn_rEnES.js";import"./FSUserOrganisationTileUI-CCioNieD.js";import"./FSTile-B4YIWYrw.js";import"./FSCheckbox-k4OsyMXy.js";import"./useRules-BLoUbczm.js";import"./VCheckboxBtn-DdyRYrFv.js";import"./VSelectionControl-ZxFsSXB6.js";import"./VLabel-Cf7YjJ7N.js";import"./VInput-BkF0QTdO.js";import"./useDateFormat-DM8lWumx.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./users-CiSsQVcZ.js";import"./useUserOrganisations-77lVrZSk.js";import"./permissionInfos-BPDgTHQl.js";import"./base-Cw0qdHrJ.js";import"./FSDataTableUI-3vaRoL_J.js";import"./FSSearchField-kUVy8Hq2.js";import"./FSTextField-Dg_5M2MH.js";import"./FSBaseField-Dr0Q4XzG.js";import"./VTextField-1tIGNa-i.js";import"./VField-CsCQsDzP.js";import"./easing-DY7PVvcf.js";import"./forwardRefs-C-GTDzx5.js";import"./FSSelectField-QJuFjnOF.js";import"./FSDialogMenu-BDoQNSQE.js";import"./VDialog-CqBMPX7-.js";import"./VOverlay-z2HSrnNE.js";import"./lazy-CGIAKWhl.js";import"./scopeId-CG86n1Mt.js";import"./dialog-transition-dTKbjZ-1.js";import"./FSToggleSet-BTK0xCRg.js";import"./FSFadeOut-A_NF1uyt.js";import"./FSRadio-BUPEtPTQ.js";import"./VSelect-BkwuCpOB.js";import"./VList-anxP2ZfH.js";import"./VDivider-dVqls8K9.js";import"./VMenu-CVjtczrw.js";import"./FSDivider-DWAN6bqU.js";import"./FSChip-DF0gbTwE.js";import"./FSMenu-C3RA8a69.js";import"./FSOptionGroup-t4xvl5ZJ.js";import"./searchTools-BJkFNaqN.js";import"./filter-D4WrW7qZ.js";const ot={title:"Core/Components/Lists/Base Lists/BaseUserOrganisationsList",component:e,subcomponents:{FSDataTable:l},tags:["autodocs"],argTypes:{tableCode:{control:"select",options:["users1","users2"]}}},r={render:o=>({components:{FSBaseUserOrganisationsList:e},setup(){return{args:o}},template:`
      <FSBaseUserOrganisationsList
        v-model:modelValue="args.modelValue"
        :tableCode="args.tableCode"
      />
    `}),args:{modelValue:[],tableCode:"users1"}},t={render:o=>({components:{FSBaseUserOrganisationsList:e},setup(){return{args:o}},template:`
      <FSBaseUserOrganisationsList
        v-model:modelValue="args.modelValue"
        :tableCode="args.tableCode"
      />
    `}),args:{modelValue:[],tableCode:"users2"}},et=["Default","Variant1"];var m,i,p;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
}`,...(n=(a=t.parameters)==null?void 0:a.docs)==null?void 0:n.source}}};export{r as Default,t as Variant1,et as __namedExportsOrder,ot as default};
