import{a as g,b as u}from"./properties-Qw-O9fbT.js";import l from"./FSSwitch-zXNw7lir.js";import{F as E}from"./FSSelectEntitiesField-D7IOj7kd.js";import{F as P}from"./FSSelectDashboardEntityPreset-BsqwUBgV.js";import{F as r}from"./FSEntitySelectPresetConfiguration-4E-WwhSA.js";import{s as a}from"./settings.mock-CNt6uVoW.js";import{E as y}from"./applications-WAjZkOx7.js";import"./iframe-BA4YvDXV.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-C8ID-C0D.js";import"./useBreakpoints-uE1swXB9.js";import"./useSlots-DGj2SLml.js";import"./FSCol-BkhUY45U.js";import"./css-Dv8y04Ht.js";import"./FSRow-CXpG3h5N.js";import"./useColors-Qw2_e5NM.js";import"./useRules-KhHjjM_C.js";import"./index-TAvX5UWw.js";import"./VDefaultsProvider-BnwK4LrK.js";import"./VInput-AALbDZC4.js";import"./VIcon-DI4mIUoj.js";import"./color-CtvvVvxy.js";import"./size-ChtvE9TN.js";import"./transition-9__N8JpF.js";import"./density-DK8SSnBf.js";import"./VSelectionControl-BZmTmmtK.js";import"./index-BDQp_OpT.js";import"./VLabel-zolNNKkz.js";import"./loader-DprC_eDj.js";import"./VProgressLinear-DB33WBoE.js";import"./intersectionObserver-DXqyntog.js";import"./anchor-CMOPXtNZ.js";import"./rounded-D1GhDbXm.js";import"./VProgressCircular-BHSwQN8w.js";import"./FSEntityField-sLTKSXbP.js";import"./FSBaseField-9KDtNB4R.js";import"./FSSelectField-jlKV7iw_.js";import"./FSDialogMenu-Coa6YlMq.js";import"./FSCard-6ZmDQv0w.js";import"./FSRouterLink-CSHEO-RV.js";import"./VDialog-HXq2c-k3.js";import"./VOverlay-C7yA1o7r.js";import"./easing-DY7PVvcf.js";import"./lazy-CAKVSqNo.js";import"./router-LPP0-oQ6.js";import"./scopeId-Dc9qcj6a.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-0CrSdrYN.js";import"./FSSlideGroup-BGutp82Q.js";import"./FSButtonNextIcon-CtcP4ALE.js";import"./FSButton-Dr79wryi.js";import"./FSText-vlW3Hdvx.js";import"./FSIcon-BAj-WuY7.js";import"./VSlideGroup-B0fOBuHd.js";import"./group-BmeYL8ST.js";import"./VSlideGroupItem-Db8xreso.js";import"./FSToggleSet-DQxmv4ti.js";import"./FSWrapGroup-B9P7ZWms.js";import"./FSTextField-DLxNFMCw.js";import"./VTextField-CtxAJ1i6.js";import"./VField-5SsD88Un.js";import"./index-Cef_DBAF.js";import"./FSCheckbox-CUbUlTBh.js";import"./VCheckboxBtn-DRKJDTeN.js";import"./FSFadeOut-D-qUiHQN.js";import"./FSLoader-CXsyNz-A.js";import"./elevation-BazApoNK.js";import"./FSRadio-mVKfT0-p.js";import"./VSelect-qHV6nsSn.js";import"./VList-9fCtfHhM.js";import"./border-CO7FqMSb.js";import"./variant-DI8eInup.js";import"./VImg-BcS9Qjd9.js";import"./VDivider-B0LXxBVY.js";import"./VMenu-aX5G9uH9.js";import"./FSColor-DiI2_LcP.js";import"./FSDialogSelectEntities-BFYq8oDJ.js";import"./FSDialogSubmit-B08BxDhm.js";import"./FSDialog-BH6Zg2Hn.js";import"./FSAutocompleteField-CY_tekhM.js";import"./FSSearchField-BfwWL2AK.js";import"./filter-CD4OMRSh.js";const Nt={title:"Core/Components/WidgetConfigurations/EntitySelectPresetConfiguration",component:r,tags:["autodocs"],argTypes:{...u([l,P,E],r),...g(r)}},c={render:d=>({components:{FSEntitySelectPresetConfiguration:r},setup(){return{args:d}},template:`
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
