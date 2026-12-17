import{a as g,b as u}from"./properties-BMq2UD_t.js";import l from"./FSSwitch-CAi0QVCU.js";import{F as E}from"./FSSelectEntitiesField-D7lSThO9.js";import{F as P}from"./FSSelectDashboardEntityPreset-DZCTVVWL.js";import{F as r}from"./FSEntitySelectPresetConfiguration-BSJCmutf.js";import{s as a}from"./settings.mock-DIoRHKJL.js";import{E as y}from"./applications-WAjZkOx7.js";import"./iframe-B4pK-IKK.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-D__xtPXl.js";import"./useSlots-_vXim9Ks.js";import"./useTextFonts-yUQu_fel.js";import"./useBreakpoints-CU-rq_Bp.js";import"./FSCol-BoTXoxNu.js";import"./css-DJb9Hz50.js";import"./FSRow-DNH4slfy.js";import"./useColors-mqfpXsmO.js";import"./useRules-7d5QhEFm.js";import"./attrs-MHE5gvkP.js";import"./index-nc_5LqLx.js";import"./VDefaultsProvider-D_tJYghF.js";import"./VInput-ACMQU6yY.js";import"./VIcon-B_ynWHT8.js";import"./color-CYSonI7u.js";import"./size-BlSHxfGZ.js";import"./transition-ioqhlhLR.js";import"./density-BAC7rnVs.js";import"./VSelectionControl-CaqPOOoy.js";import"./index-DSoKD-cV.js";import"./VLabel-DmK8_2Sf.js";import"./loader-AzfzDzS0.js";import"./VProgressLinear-belKh7j7.js";import"./intersectionObserver-DzKo3Atn.js";import"./anchor-B_aSHcVB.js";import"./rounded-yrQoEyeS.js";import"./VProgressCircular-Zho1nol-.js";import"./FSEntityField-Oqpqg-0S.js";import"./FSBaseField-Cjj2sVJl.js";import"./FSSelectField-W2QKME_e.js";import"./FSDialogMenu-DtrwfbN6.js";import"./FSCard-Drjh_a42.js";import"./FSRouterLink-MniU8QuP.js";import"./VDialog-B3Kot8Bm.js";import"./VOverlay-CF3ahyCI.js";import"./easing-DY7PVvcf.js";import"./lazy-BUdmyeZg.js";import"./router-BZensKhh.js";import"./scopeId-zPPhnEhB.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CaZO3Sjo.js";import"./FSSlideGroup-ChLbMr1t.js";import"./FSButtonNextIcon-CFBbKqoA.js";import"./FSButton-CP8xiyWj.js";import"./FSText-BKQzWpfn.js";import"./FSIcon-fd8zgc1y.js";import"./VSlideGroup-U0HgitXK.js";import"./group-CmkgsT9t.js";import"./VSlideGroupItem-DLI7SCac.js";import"./FSToggleSet-DUkpoVJK.js";import"./FSWrapGroup-DXjpPo5S.js";import"./FSTextField-giR4Iv0n.js";import"./VTextField-CqCcaAVf.js";import"./VField-Bhtp1Hqd.js";import"./index-Dgu8HksN.js";import"./FSCheckbox-CmqEcEG-.js";import"./VCheckboxBtn-ShPWscRP.js";import"./FSFadeOut-_MH2rMvq.js";import"./FSLoader-BLGLkYtk.js";import"./elevation-CNhtlUtL.js";import"./FSRadio-BFMFyEWo.js";import"./VSelect-oM4U-foj.js";import"./VList-CQFztBze.js";import"./border-CHPbctqB.js";import"./variant-_Qgg_40W.js";import"./VImg-DtLkQOZW.js";import"./VMenu-DPx82jNy.js";import"./FSColor-CZzDo4nn.js";import"./FSDialogSelectEntities-CiGd3FSB.js";import"./FSDialogSubmit-CbpRJl5n.js";import"./FSDialog-BuS3EBW6.js";import"./FSAutocompleteField-DHmHUxqt.js";import"./FSSearchField-zar1YX7l.js";import"./props-CkbQL5BV.js";import"./filter-B4kWj1eq.js";const Rt={title:"Core/Components/WidgetConfigurations/EntitySelectPresetConfiguration",component:r,tags:["autodocs"],argTypes:{...u([l,P,E],r),...g(r)}},c={render:d=>({components:{FSEntitySelectPresetConfiguration:r},setup(){return{args:d}},template:`
      <FSEntitySelectPresetConfiguration
        v-model:useEntityPreset="args.useEntityPreset"
        v-model:entityPresetCode="args.entityPresetCode"
        v-model:entityType="args.entityType"
        v-model:entitiesIds="args.entitiesIds"
        v-bind="args"
      />
    `})},t={...c,args:{settings:a,useEntityPreset:!1,entityPresetCode:"",entityType:y.Device,entitiesIds:[]}},e={...c,args:{settings:a,useEntityPreset:!0,entityPresetCode:"locations",entityType:y.Device,entitiesIds:[]}},Vt=["CustomEntities","UsePreset"];var i,o,s;t.parameters={...t.parameters,docs:{...(i=t.parameters)==null?void 0:i.docs,source:{originalSource:`{
  ...BaseStory,
  args: {
    settings: settingsMock,
    useEntityPreset: false,
    entityPresetCode: "",
    entityType: EntityType.Device,
    entitiesIds: [],
  },
}`,...(s=(o=t.parameters)==null?void 0:o.docs)==null?void 0:s.source}}};var m,p,n;e.parameters={...e.parameters,docs:{...(m=e.parameters)==null?void 0:m.docs,source:{originalSource:`{
  ...BaseStory,
  args: {
    settings: settingsMock,
    useEntityPreset: true,
    entityPresetCode: "locations",
    entityType: EntityType.Device,
    entitiesIds: [],
  },
}`,...(n=(p=e.parameters)==null?void 0:p.docs)==null?void 0:n.source}}};export{t as CustomEntities,e as UsePreset,Vt as __namedExportsOrder,Rt as default};
