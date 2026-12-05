import e from"./FSBaseUserOrganisationsList-UMyXlCtA.js";import{F as l}from"./FSDataTable-C8yYdPEj.js";import"./iframe-BWkz3moe.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-DNuaPEmR.js";import"./useBreakpoints-B_E0ZNeP.js";import"./useSlots-fY0k5LI2.js";import"./FSImage-DoGK3GMn.js";import"./FSImageUI-D4q3SFyX.js";import"./FSLoader-Cj_cPNHi.js";import"./useColors-BZLP6eyM.js";import"./css-DthV2IIm.js";import"./color-DNw7zZea.js";import"./elevation-BXbr4dMt.js";import"./VImg-l5EkgzGt.js";import"./rounded-E0l9Ck73.js";import"./transition-Du38m7OC.js";import"./index-Bd-Te2RF.js";import"./useImages-Cx518tZx.js";import"./composableFactory-TiGgp6mQ.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BQ7PJ087.js";import"./FSTagGroup-DmBZudcL.js";import"./FSSlideGroup-CYmEhgtF.js";import"./FSButtonNextIcon-BkGGa_q5.js";import"./FSButton-BWu-75nM.js";import"./FSRouterLink-BKlGeId2.js";import"./FSText-C8cGhKZA.js";import"./FSIcon-DylxsUMw.js";import"./VIcon-ni9uYMG4.js";import"./size-MudPYcKk.js";import"./FSCard-x9TF_mlB.js";import"./FSRow-BVT90Aq6.js";import"./VProgressCircular-7Xm89zxN.js";import"./intersectionObserver-C_gYZRgl.js";import"./FSCol-DNgwMTem.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-CdRwRqKp.js";import"./index-CxnwP1z-.js";import"./group-D8bX04xK.js";import"./VSlideGroupItem-jxIzabHs.js";import"./FSWrapGroup-CY9gkC0Z.js";import"./FSTag-DpgFf5rH.js";import"./VBtn-BrCbN3FO.js";import"./border-5am16LL9.js";import"./density-D00MT1Gd.js";import"./variant-_rBHkymP.js";import"./loader-9F1vTXhP.js";import"./VProgressLinear-D9aOv36K.js";import"./anchor-BGOO4Sn4.js";import"./position-CbZ1pH02.js";import"./router-0W64Gj1q.js";import"./index-ChQ5F09q.js";import"./VDefaultsProvider-DQoZsRbw.js";import"./FSIconCheck-AmiFFbEE.js";import"./FSUserOrganisationTileUI-DpSjaMeA.js";import"./FSTile-C7QRE12D.js";import"./FSCheckbox-K534x01d.js";import"./useRules-CQH34zgf.js";import"./VCheckboxBtn-CKT2KWPV.js";import"./VSelectionControl-DqnJhW3A.js";import"./VLabel-DM1p1dGO.js";import"./VInput-CQOh_CcD.js";import"./useDateFormat-8_gO0fd2.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./users-MubcwcU7.js";import"./useUserOrganisations-Cn3H0WD5.js";import"./permissionInfos-BPDgTHQl.js";import"./base-vxZwiQVZ.js";import"./FSDataTableUI-Cnow2RUs.js";import"./FSSearchField-0fyPEmfD.js";import"./FSTextField-Bu7t3PY8.js";import"./FSBaseField-N7mV4Iut.js";import"./VTextField-DuQim-hk.js";import"./VField-QqBXE1kS.js";import"./easing-DY7PVvcf.js";import"./forwardRefs-C-GTDzx5.js";import"./FSSelectField-CE2XjqVU.js";import"./FSDialogMenu-CzsSacQ0.js";import"./VDialog-CMLC_GJ_.js";import"./VOverlay-DBawod3d.js";import"./lazy-CqqP5H-f.js";import"./scopeId-CJKzNKrK.js";import"./dialog-transition-S0c_ghjs.js";import"./FSToggleSet-CdJ2fcpd.js";import"./FSFadeOut-wvefsOxF.js";import"./FSRadio-Bd9gLhbM.js";import"./VSelect-DBurz_rO.js";import"./VList-Bqf-FEKk.js";import"./VMenu-BrOJIzrE.js";import"./FSDivider-zmN1rgDI.js";import"./FSChip-TW_tmcP7.js";import"./FSMenu-CjFA7NeI.js";import"./FSOptionGroup-DGzqwUEV.js";import"./searchTools-BJkFNaqN.js";import"./filter-DHS_4-1c.js";const tt={title:"Core/Components/Lists/Base Lists/BaseUserOrganisationsList",component:e,subcomponents:{FSDataTable:l},tags:["autodocs"],argTypes:{tableCode:{control:"select",options:["users1","users2"]}}},r={render:o=>({components:{FSBaseUserOrganisationsList:e},setup(){return{args:o}},template:`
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
