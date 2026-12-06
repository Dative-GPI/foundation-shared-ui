import e from"./FSBaseUserOrganisationsList-DBvMozPG.js";import{F as l}from"./FSDataTable-C76hTfUL.js";import"./iframe-CkC45jAy.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-DWR0FWec.js";import"./useBreakpoints-CkGckYhj.js";import"./useSlots-CKYINoUb.js";import"./FSImage-CywfENen.js";import"./FSImageUI-DMwk3lKm.js";import"./FSLoader-B1eMTG5o.js";import"./useColors-BPnqWDtq.js";import"./css-CzU187de.js";import"./color-CeUo9Cvb.js";import"./elevation-Bxu9WcxU.js";import"./VImg-B0nrH3ec.js";import"./rounded-C57XKifA.js";import"./transition-BAHyRWKk.js";import"./index-eEZOnZF6.js";import"./useImages-SNANDCXo.js";import"./composableFactory-BTru4etf.js";import"./base-CmdGny12.js";import"./useAppAuthToken-AioeS6a9.js";import"./FSTagGroup-xhHXXlSl.js";import"./FSSlideGroup-C7vwuNjw.js";import"./FSButtonNextIcon-BT3hKNRR.js";import"./FSButton-2cbrHP3b.js";import"./FSRouterLink-DdMVO48O.js";import"./FSText-DmbNpsZA.js";import"./FSIcon-B99MOAiC.js";import"./VIcon-CdtM-kKo.js";import"./size-Dpp-Nah2.js";import"./FSCard-DPrAgtxq.js";import"./FSRow-CfxGF3lD.js";import"./VProgressCircular-By3910Lh.js";import"./intersectionObserver-B0Nx4cg7.js";import"./FSCol-DTldi-Hq.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-bvzmESIM.js";import"./index-BP3LWmJf.js";import"./group-Ccn3b0dJ.js";import"./VSlideGroupItem-CpTUKd2a.js";import"./FSWrapGroup-Ccx_h4Fg.js";import"./FSTag-CnmZQT5v.js";import"./VBtn-BtAEmVpa.js";import"./border-SOpmvUX3.js";import"./density-D_Y6eBsA.js";import"./variant-Bdbixva5.js";import"./loader-Cwv3c3T7.js";import"./VProgressLinear-Bf389hLX.js";import"./anchor-tFamw4V2.js";import"./position-BrqkQ36v.js";import"./router-CQxsOXnD.js";import"./index-B_wRhrLL.js";import"./VDefaultsProvider-BMQtpPZn.js";import"./FSIconCheck-D2VE35fi.js";import"./FSUserOrganisationTileUI-DUMjXIIT.js";import"./FSTile-BZN4_F4Z.js";import"./FSCheckbox-C6AEqwzG.js";import"./useRules-BXgbV_Io.js";import"./VCheckboxBtn-CtxEOnNx.js";import"./VSelectionControl-BhqIkav0.js";import"./VLabel-BxoJ80u_.js";import"./VInput-CJPu8h-W.js";import"./useDateFormat-Dn2o_tjC.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./users-xznH-MHF.js";import"./useUserOrganisations-BnGljamU.js";import"./permissionInfos-BPDgTHQl.js";import"./base-CmNQKn1t.js";import"./FSDataTableUI--9LKAnWP.js";import"./FSSearchField-C0ZPRHFr.js";import"./FSTextField-Bu1jQwms.js";import"./FSBaseField-CoM_WPvN.js";import"./VTextField-BBwFQ8Gz.js";import"./VField-Ba_y-uGj.js";import"./easing-DY7PVvcf.js";import"./forwardRefs-C-GTDzx5.js";import"./props-CkbQL5BV.js";import"./FSSelectField-BJFJOvxT.js";import"./FSDialogMenu-B8Rx70PO.js";import"./VDialog-WjMW5I7w.js";import"./VOverlay-BUBVTt7-.js";import"./lazy-B7DjjUrR.js";import"./scopeId-3nkrrvQP.js";import"./dialog-transition-C-2l8wz5.js";import"./FSToggleSet-6B5bup07.js";import"./FSFadeOut-GmNMJsYw.js";import"./FSRadio-CKKcTzzK.js";import"./VSelect-B0XHBCym.js";import"./VList-CyfPbjDy.js";import"./VMenu-DOjS2EKI.js";import"./FSDivider-ChFI4fu3.js";import"./FSChip-DmNSvJV4.js";import"./FSMenu-Dg6wbJjK.js";import"./FSOptionGroup-EM_bMUC7.js";import"./searchTools-BJkFNaqN.js";import"./filter-FKtfzr6C.js";const ot={title:"Core/Components/Lists/Base Lists/BaseUserOrganisationsList",component:e,subcomponents:{FSDataTable:l},tags:["autodocs"],argTypes:{tableCode:{control:"select",options:["users1","users2"]}}},r={render:o=>({components:{FSBaseUserOrganisationsList:e},setup(){return{args:o}},template:`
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
