import{a as g,b as u}from"./properties-BMq2UD_t.js";import l from"./FSSwitch-C-Z3-PSm.js";import{F as E}from"./FSSelectEntitiesField-CQpPe5E2.js";import{F as P}from"./FSSelectDashboardEntityPreset-CSARYr5s.js";import{F as r}from"./FSEntitySelectPresetConfiguration-Dp5GnlKk.js";import{s as a}from"./settings.mock-D4A6V0Dx.js";import{E as y}from"./applications-WAjZkOx7.js";import"./iframe-BNPwdpDM.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-BkweY3rZ.js";import"./useSlots-CDldhK88.js";import"./useTextFonts-DqeYydHx.js";import"./useBreakpoints-eb6EQl02.js";import"./FSCol-XFdQJ_Q2.js";import"./css-Cp3D1Kes.js";import"./FSRow-C7DTK866.js";import"./useColors-E_Q6oA-h.js";import"./useRules-BaEZxeq_.js";import"./attrs-MHE5gvkP.js";import"./index-u4cVXQkS.js";import"./VDefaultsProvider-BqwWm-1I.js";import"./VInput-VadDcZ20.js";import"./VIcon-0fn6ndsg.js";import"./color-B_cOBvLL.js";import"./size-CCpC8Yt6.js";import"./transition-cS2hT4Jz.js";import"./density-DodmD8N_.js";import"./VSelectionControl-Cc43_J2B.js";import"./index-CW-9kUM4.js";import"./VLabel-BN-VgCSR.js";import"./loader-B8cja14h.js";import"./VProgressLinear-uamv-jB8.js";import"./intersectionObserver-DbuePb3W.js";import"./location-DlS8qjy2.js";import"./anchor-BBlCQvvs.js";import"./rounded-BrsMGifT.js";import"./VProgressCircular-I90Uds2h.js";import"./FSEntityField-BnGXKiLG.js";import"./FSBaseField-CB9ixHq7.js";import"./FSSelectField-C18bD9hR.js";import"./FSDialogMenu-DcGaty50.js";import"./FSCard-DPHiPHiA.js";import"./FSRouterLink-CAS2BZex.js";import"./VDialog-BVI8km_B.js";import"./VOverlay-CoPB58nf.js";import"./easing-DY7PVvcf.js";import"./lazy-VRuvpWwm.js";import"./router-CT941tmh.js";import"./scopeId-C6Tcm7w0.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C04SYrL5.js";import"./FSSlideGroup-BjmCFoRA.js";import"./FSButtonNextIcon-DvxUUNiT.js";import"./FSButton-If7Tyrs8.js";import"./FSText-DeWK1YgR.js";import"./FSIcon-jVq2Stqv.js";import"./VSlideGroup-Bx_-m0Uy.js";import"./group-BzeQckm9.js";import"./VSlideGroupItem-Bv3I-MVg.js";import"./FSToggleSet-BAB2wY5H.js";import"./FSWrapGroup-DFAJC66A.js";import"./FSTextField-DppCt1gR.js";import"./VTextField-DuYO7Ppd.js";import"./VField-DHfBhLTe.js";import"./index-Bj9wjnnV.js";import"./FSCheckbox-CnCGcvLm.js";import"./VCheckboxBtn-DxDKkZ8f.js";import"./FSFadeOut-h6KMK7YX.js";import"./FSLoader-96bOnEed.js";import"./elevation-BRAlpqDz.js";import"./FSRadio-X065Rjnu.js";import"./VSelect-BMSGdLzZ.js";import"./VList-1h42_UGl.js";import"./border-DXv5noI3.js";import"./variant-C0YOlNu4.js";import"./VImg-Bfop3LBs.js";import"./VMenu-DE7lflCJ.js";import"./FSColor-CK8HbQa5.js";import"./FSDialogSelectEntities-CTss0flm.js";import"./FSDialogSubmit-DgRVeLJ8.js";import"./FSDialog-Bt61dP4G.js";import"./FSAutocompleteField-Dcrd2M7g.js";import"./FSSearchField-BnPGKEgP.js";import"./props-CkbQL5BV.js";import"./filter-yF1x_knQ.js";const Vt={title:"Core/Components/WidgetConfigurations/EntitySelectPresetConfiguration",component:r,tags:["autodocs"],argTypes:{...u([l,P,E],r),...g(r)}},c={render:d=>({components:{FSEntitySelectPresetConfiguration:r},setup(){return{args:d}},template:`
      <FSEntitySelectPresetConfiguration
        v-model:useEntityPreset="args.useEntityPreset"
        v-model:entityPresetCode="args.entityPresetCode"
        v-model:entityType="args.entityType"
        v-model:entitiesIds="args.entitiesIds"
        v-bind="args"
      />
    `})},t={...c,args:{settings:a,useEntityPreset:!1,entityPresetCode:"",entityType:y.Device,entitiesIds:[]}},e={...c,args:{settings:a,useEntityPreset:!0,entityPresetCode:"locations",entityType:y.Device,entitiesIds:[]}},Xt=["CustomEntities","UsePreset"];var i,o,s;t.parameters={...t.parameters,docs:{...(i=t.parameters)==null?void 0:i.docs,source:{originalSource:`{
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
}`,...(n=(p=e.parameters)==null?void 0:p.docs)==null?void 0:n.source}}};export{t as CustomEntities,e as UsePreset,Xt as __namedExportsOrder,Vt as default};
