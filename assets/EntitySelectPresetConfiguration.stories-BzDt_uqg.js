import{a as g,b as u}from"./properties-Qw-O9fbT.js";import l from"./FSSwitch-DKBIDrB2.js";import{F as E}from"./FSSelectEntitiesField-BPtTw1hv.js";import{F as P}from"./FSSelectDashboardEntityPreset-B4GzjCaJ.js";import{F as r}from"./FSEntitySelectPresetConfiguration-D-jti_zC.js";import{s as a}from"./settings.mock-0vEXUjry.js";import{E as y}from"./applications-WAjZkOx7.js";import"./iframe-D-Lm1ZSB.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-D1Gg2fZl.js";import"./useBreakpoints-BDWaL2c-.js";import"./useSlots-CGiAkX1m.js";import"./FSCol-Dhfbj6jn.js";import"./css-WAlZBjis.js";import"./FSRow-BbuXmPKh.js";import"./useColors-7DlMpR-s.js";import"./useRules-DstKq576.js";import"./attrs-MHE5gvkP.js";import"./index-DTDTfZix.js";import"./VDefaultsProvider-BCuxqd4x.js";import"./VInput-C-cFOsq3.js";import"./VIcon-Ni5f6OF3.js";import"./color-Dn05MXIw.js";import"./size-DpIwAbtt.js";import"./transition-oDenVfbm.js";import"./density-CLLpncyX.js";import"./VSelectionControl-DU6nfXYt.js";import"./index-5TXHSCBV.js";import"./VLabel-VnTgF_Sj.js";import"./loader-C2WMh4vi.js";import"./VProgressLinear-BNfm_e3K.js";import"./intersectionObserver-Dh3z5og5.js";import"./anchor-RG79y_xj.js";import"./rounded-CtzIO5kl.js";import"./VProgressCircular-2GgbkSvj.js";import"./FSEntityField-C_qfjt8n.js";import"./FSBaseField-C7ATNmjV.js";import"./FSSelectField-ChJ5_Uu_.js";import"./FSDialogMenu-DdjDGhd8.js";import"./FSCard-BGN562bP.js";import"./FSRouterLink-fvZvQwqw.js";import"./VDialog-CEjfRRMV.js";import"./VOverlay-BrYByvNc.js";import"./easing-DY7PVvcf.js";import"./lazy-DxYvXh6p.js";import"./router-B8aW_YU5.js";import"./scopeId-ozRD-iDR.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition--9x4uNxZ.js";import"./FSSlideGroup-B3k4r1Oq.js";import"./FSButtonNextIcon-DsdVWPg_.js";import"./FSButton-BP_GE6yv.js";import"./FSText-KUhZRMY_.js";import"./FSIcon-3DroAcs3.js";import"./VSlideGroup-DX8KDi6W.js";import"./group-D50vDqz0.js";import"./VSlideGroupItem-BP5S6Thj.js";import"./FSToggleSet-Bn7tDTTW.js";import"./FSWrapGroup-CxBGpwUu.js";import"./FSTextField-CQnVw9ug.js";import"./VTextField-vsPNGcEK.js";import"./VField-DoQ4cbbo.js";import"./index-DmbtDRSw.js";import"./FSCheckbox--XRAklh5.js";import"./VCheckboxBtn-BxHnrIhq.js";import"./FSFadeOut-C3KIs8RU.js";import"./FSLoader-CEftw9S3.js";import"./elevation-fU45MskV.js";import"./FSRadio-BPtFY5Uf.js";import"./VSelect-Bm3KSsNd.js";import"./VList-B-h5USn-.js";import"./border-_jP9IVAV.js";import"./variant-Ce_A6UMl.js";import"./VImg-iUNtCste.js";import"./VMenu-BIT6Xmha.js";import"./FSColor-CnXDhZam.js";import"./FSDialogSelectEntities-DauCKt4m.js";import"./FSDialogSubmit-CSoJNCcp.js";import"./FSDialog-fhYbE_oE.js";import"./FSAutocompleteField-DWgGU1cf.js";import"./FSSearchField-f0DrDrBd.js";import"./filter-7snlkHr5.js";const Nt={title:"Core/Components/WidgetConfigurations/EntitySelectPresetConfiguration",component:r,tags:["autodocs"],argTypes:{...u([l,P,E],r),...g(r)}},c={render:d=>({components:{FSEntitySelectPresetConfiguration:r},setup(){return{args:d}},template:`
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
