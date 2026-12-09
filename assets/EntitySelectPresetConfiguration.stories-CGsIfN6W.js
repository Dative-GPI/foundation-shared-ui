import{a as g,b as u}from"./properties-BMq2UD_t.js";import l from"./FSSwitch-CbnuDQah.js";import{F as E}from"./FSSelectEntitiesField-OSDUwuyK.js";import{F as P}from"./FSSelectDashboardEntityPreset-BX9_FtUE.js";import{F as r}from"./FSEntitySelectPresetConfiguration-hbTFKyLk.js";import{s as a}from"./settings.mock-DoDtmp0I.js";import{E as y}from"./applications-WAjZkOx7.js";import"./iframe-CKilQI4c.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-Cua4FIjD.js";import"./useBreakpoints-DTbx8TBI.js";import"./useSlots-D1QMvMfv.js";import"./FSCol-CZSh5uzs.js";import"./css-CACgQNej.js";import"./FSRow-DCBHNBHG.js";import"./useColors-CFEi0U2U.js";import"./useRules-D-fbIG61.js";import"./attrs-MHE5gvkP.js";import"./index-BRZHt_Jf.js";import"./VDefaultsProvider-DUKDRVoO.js";import"./VInput-DvrF___V.js";import"./VIcon-D87a05-2.js";import"./color-BRfzNRlU.js";import"./size-DO0hS7yA.js";import"./transition-BdvIprwd.js";import"./density-D8Fs-fK0.js";import"./VSelectionControl-Ba5n-nUf.js";import"./index-C9d3CDR-.js";import"./VLabel-v9l0qirZ.js";import"./loader-Cx06MQxb.js";import"./VProgressLinear-A6G2TM2s.js";import"./intersectionObserver-BEEqzo2X.js";import"./anchor-iU8-btvJ.js";import"./rounded-BtzQ90Ch.js";import"./VProgressCircular-KSA_5I51.js";import"./FSEntityField-C8AkTTwX.js";import"./FSBaseField-yFApXu8A.js";import"./FSSelectField-CeRK9hYM.js";import"./FSDialogMenu-C17A0evB.js";import"./FSCard-CRAiuq5y.js";import"./FSRouterLink-Cdem03Sr.js";import"./VDialog-DtFNQzF4.js";import"./VOverlay-BaF7pTPb.js";import"./easing-DY7PVvcf.js";import"./lazy-PnGfbgRm.js";import"./router-BfYA4_7P.js";import"./scopeId-CTwmbqMg.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C5CBb9rL.js";import"./FSSlideGroup-DOfxBeV6.js";import"./FSButtonNextIcon-DZkh7K7l.js";import"./FSButton-AWeELm6Z.js";import"./FSText-CIoynTuL.js";import"./FSIcon-BRKRp60x.js";import"./VSlideGroup-DBM_t-_x.js";import"./group-h-2EUSXq.js";import"./VSlideGroupItem-BqeVRitb.js";import"./FSToggleSet-DeL0hF7H.js";import"./FSWrapGroup-0BU4zIcq.js";import"./FSTextField-DILkgZzN.js";import"./VTextField-CB5JHa9M.js";import"./VField-ClflXIo4.js";import"./index-gWD5sSY8.js";import"./FSCheckbox-DYsg6zRO.js";import"./VCheckboxBtn-BlkKqAR1.js";import"./FSFadeOut-BJF8IKUS.js";import"./FSLoader-CmsDb6Yu.js";import"./elevation-C_WM1T65.js";import"./FSRadio-CtbCitVH.js";import"./VSelect-CZtPld8N.js";import"./VList-bkjbazOO.js";import"./border-CeE1D1f8.js";import"./variant-rBWI3Fdk.js";import"./VImg-Bt9np9iF.js";import"./VMenu-CYj1x3sQ.js";import"./FSColor-DYPUd49V.js";import"./FSDialogSelectEntities-PbUCumVX.js";import"./FSDialogSubmit-CjdCl9lk.js";import"./FSDialog-C75kb6XS.js";import"./FSAutocompleteField-DhIKCUCf.js";import"./FSSearchField-BXyyynRy.js";import"./props-CkbQL5BV.js";import"./filter-Cl6u8Jj_.js";const Qt={title:"Core/Components/WidgetConfigurations/EntitySelectPresetConfiguration",component:r,tags:["autodocs"],argTypes:{...u([l,P,E],r),...g(r)}},c={render:d=>({components:{FSEntitySelectPresetConfiguration:r},setup(){return{args:d}},template:`
      <FSEntitySelectPresetConfiguration
        v-model:useEntityPreset="args.useEntityPreset"
        v-model:entityPresetCode="args.entityPresetCode"
        v-model:entityType="args.entityType"
        v-model:entitiesIds="args.entitiesIds"
        v-bind="args"
      />
    `})},t={...c,args:{settings:a,useEntityPreset:!1,entityPresetCode:"",entityType:y.Device,entitiesIds:[]}},e={...c,args:{settings:a,useEntityPreset:!0,entityPresetCode:"locations",entityType:y.Device,entitiesIds:[]}},Rt=["CustomEntities","UsePreset"];var i,o,s;t.parameters={...t.parameters,docs:{...(i=t.parameters)==null?void 0:i.docs,source:{originalSource:`{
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
}`,...(n=(p=e.parameters)==null?void 0:p.docs)==null?void 0:n.source}}};export{t as CustomEntities,e as UsePreset,Rt as __namedExportsOrder,Qt as default};
