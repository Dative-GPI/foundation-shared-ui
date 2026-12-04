import{a as g,b as u}from"./properties-Qw-O9fbT.js";import l from"./FSSwitch-BhOu_jYB.js";import{F as E}from"./FSSelectEntitiesField-CGgguSwP.js";import{F as P}from"./FSSelectDashboardEntityPreset-DQdACxJF.js";import{F as r}from"./FSEntitySelectPresetConfiguration-BuCsBxTa.js";import{s as a}from"./settings.mock-C_Bbmwxm.js";import{E as y}from"./applications-WAjZkOx7.js";import"./iframe-C6XcUpek.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-CZVQP_Q4.js";import"./useBreakpoints-jluQhiiN.js";import"./useSlots-q4jxVzfx.js";import"./FSCol-D0cfG9wp.js";import"./css-DRrVMwlv.js";import"./FSRow-DTqjarAx.js";import"./useColors-B7w7mNm3.js";import"./useRules-BEprJMJf.js";import"./index-CQnHMG20.js";import"./VDefaultsProvider-CAo0xeaA.js";import"./VInput-C4uvAjLJ.js";import"./VIcon-CP--Ny1S.js";import"./color-tFOZ4N26.js";import"./size-7DzDip6s.js";import"./transition-CmB_j7Dq.js";import"./density-BkucZmPB.js";import"./VSelectionControl-CNGry0FB.js";import"./index-V1uoEC5M.js";import"./VLabel-oNnt0eYQ.js";import"./loader-Cwi_YUaF.js";import"./VProgressLinear-C5RAIKzb.js";import"./intersectionObserver-3urkT1sl.js";import"./anchor-DV1FndHI.js";import"./rounded-BWTlvFTj.js";import"./VProgressCircular-DwdRW7VI.js";import"./FSEntityField-yJydLD32.js";import"./FSBaseField-BGcmCVNx.js";import"./FSSelectField-CRAqsBuX.js";import"./FSDialogMenu-Du2tv76z.js";import"./FSCard-CKKbtyWX.js";import"./FSRouterLink-C1FAT5Cs.js";import"./VDialog-MrmjKX-Y.js";import"./VOverlay-BRkUYhCX.js";import"./easing-DY7PVvcf.js";import"./lazy-dbb2aW4f.js";import"./router-DDH90FhI.js";import"./scopeId-BvjwtmQS.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C4wsq7PL.js";import"./FSSlideGroup-B7spHzLT.js";import"./FSButtonNextIcon-CkRyPNOh.js";import"./FSButton-B20F41Dg.js";import"./FSText-ByvVNocT.js";import"./FSIcon-BJ6xlTRl.js";import"./VSlideGroup-CQDjKM_t.js";import"./group-BZ-gnG0e.js";import"./VSlideGroupItem-Bqwoo6bM.js";import"./FSToggleSet-uVJu7AKE.js";import"./FSWrapGroup-B-ZxpfwJ.js";import"./FSTextField-CtG38UfA.js";import"./VTextField-C1F91dtj.js";import"./VField-BWDHCCAA.js";import"./index-CuNRufVb.js";import"./FSCheckbox-BmW6Tfkg.js";import"./VCheckboxBtn-lT74oWI5.js";import"./FSFadeOut-Dpe-S69L.js";import"./FSLoader-CDG58GE4.js";import"./elevation-DRkgCbs_.js";import"./FSRadio-fSTxarwk.js";import"./VSelect-WlgpYCHf.js";import"./VList-BwrI6rR0.js";import"./border-cN0-EFWs.js";import"./variant-D_kav9zF.js";import"./VImg-CSoXHrHq.js";import"./VDivider-Cnr9FD91.js";import"./VMenu-DkO-z7uz.js";import"./FSColor-BN7sOF7y.js";import"./FSDialogSelectEntities-jYAqa41u.js";import"./FSDialogSubmit-tp7fHwPj.js";import"./FSDialog-BidQB0P1.js";import"./FSAutocompleteField-BYtu5uwB.js";import"./FSSearchField-B6USTu7q.js";import"./filter-Dw9O-nCm.js";const Nt={title:"Core/Components/WidgetConfigurations/EntitySelectPresetConfiguration",component:r,tags:["autodocs"],argTypes:{...u([l,P,E],r),...g(r)}},c={render:d=>({components:{FSEntitySelectPresetConfiguration:r},setup(){return{args:d}},template:`
      <FSEntitySelectPresetConfiguration
        v-model:useEntityPreset="args.useEntityPreset"
        v-model:entityPresetCode="args.entityPresetCode"
        v-model:entityType="args.entityType"
        v-model:entitiesIds="args.entitiesIds"
        v-bind="args"
      />
    `})},t={...c,args:{settings:a,useEntityPreset:!1,entityPresetCode:"",entityType:y.Device,entitiesIds:[]}},e={...c,args:{settings:a,useEntityPreset:!0,entityPresetCode:"locations",entityType:y.Device,entitiesIds:[]}},Qt=["CustomEntities","UsePreset"];var i,o,s;t.parameters={...t.parameters,docs:{...(i=t.parameters)==null?void 0:i.docs,source:{originalSource:`{
  ...BaseStory,
  args: {
    settings: settingsMock,
    useEntityPreset: false,
    entityPresetCode: '',
    entityType: EntityType.Device,
    entitiesIds: [],
  },
}`,...(s=(o=t.parameters)==null?void 0:o.docs)==null?void 0:s.source}}};var m,p,n;e.parameters={...e.parameters,docs:{...(m=e.parameters)==null?void 0:m.docs,source:{originalSource:`{
  ...BaseStory,
  args: {
    settings: settingsMock,
    useEntityPreset: true,
    entityPresetCode: 'locations',
    entityType: EntityType.Device,
    entitiesIds: [],
  },
}`,...(n=(p=e.parameters)==null?void 0:p.docs)==null?void 0:n.source}}};export{t as CustomEntities,e as UsePreset,Qt as __namedExportsOrder,Nt as default};
