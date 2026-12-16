import{a as g,b as u}from"./properties-BMq2UD_t.js";import l from"./FSSwitch-Bm13kEoF.js";import{F as E}from"./FSSelectEntitiesField-CVFrOjqM.js";import{F as P}from"./FSSelectDashboardEntityPreset-M7oI56ep.js";import{F as r}from"./FSEntitySelectPresetConfiguration-G7EySRpn.js";import{s as a}from"./settings.mock-psEy6wL3.js";import{E as y}from"./applications-WAjZkOx7.js";import"./iframe-N_eZX91G.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-CxZdmX1U.js";import"./useBreakpoints-YVsobryZ.js";import"./useSlots-BQMmUBEX.js";import"./FSCol-Bs5xjseE.js";import"./css-B6jVcL5O.js";import"./FSRow-Cr7N7pe6.js";import"./useColors-DCqw6_4O.js";import"./useRules-D7ZJnK71.js";import"./attrs-MHE5gvkP.js";import"./index-D7R-gjYM.js";import"./VDefaultsProvider-C_bkVv5R.js";import"./VInput-D5Ac0r-T.js";import"./VIcon-D9X-vKoW.js";import"./color-CcxwSv-O.js";import"./size-t5A3ubR6.js";import"./transition-CSCRBuTx.js";import"./density-CGzq8DKi.js";import"./VSelectionControl-CIDpuITK.js";import"./index-BxcPz0vl.js";import"./VLabel-6P2145jJ.js";import"./loader-CtezURM-.js";import"./VProgressLinear-DlbcXLFo.js";import"./intersectionObserver-BiGmHNAq.js";import"./anchor-D411j8ez.js";import"./rounded-sbOa14q5.js";import"./VProgressCircular-CFEaSesD.js";import"./FSEntityField-B170fuzd.js";import"./FSBaseField-DuRXDtZI.js";import"./FSSelectField-Brkr7Yey.js";import"./FSDialogMenu-DbR0BLEy.js";import"./FSCard-Ci3-P-3B.js";import"./FSRouterLink-DAiQaDKM.js";import"./VDialog-D-eXikkp.js";import"./VOverlay-7lnC6GMd.js";import"./easing-DY7PVvcf.js";import"./lazy-EebY3Qgy.js";import"./router-CNMQSaeg.js";import"./scopeId-DwtMSXKN.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-QRyaR1iR.js";import"./FSSlideGroup-CFQZMCd2.js";import"./FSButtonNextIcon-Cd2xWu1C.js";import"./FSButton-Bwbj26pX.js";import"./FSText-BdWKA7sD.js";import"./FSIcon-CWXYB0Ys.js";import"./VSlideGroup-DKKjo6Gh.js";import"./group-DGuShm_D.js";import"./VSlideGroupItem-B6mUn909.js";import"./FSToggleSet-gAQs2rm3.js";import"./FSWrapGroup-CnXU9up9.js";import"./FSTextField-e7WXZuTj.js";import"./VTextField-BVxLkhu_.js";import"./VField-DBuFvs83.js";import"./index-B9wc0nUu.js";import"./FSCheckbox-CiqnKaCk.js";import"./VCheckboxBtn-DJwN5vLT.js";import"./FSFadeOut-AVZkGDTU.js";import"./FSLoader-Bi3O1pRM.js";import"./elevation-Bc4__Yqa.js";import"./FSRadio-DnEPaRAg.js";import"./VSelect-C2oiGim3.js";import"./VList-sLt6pqW9.js";import"./border-UxPqMvk7.js";import"./variant-9VfTcORH.js";import"./VImg-CaTLa4no.js";import"./VMenu-DH1VE8XG.js";import"./FSColor-C7aKXFiv.js";import"./FSDialogSelectEntities-CC-dy-YK.js";import"./FSDialogSubmit-S0xHMz_x.js";import"./FSDialog-61aAN8av.js";import"./FSAutocompleteField-BgS-1B-q.js";import"./FSSearchField-CItOGVfy.js";import"./props-CkbQL5BV.js";import"./filter-DBFYps9W.js";const Qt={title:"Core/Components/WidgetConfigurations/EntitySelectPresetConfiguration",component:r,tags:["autodocs"],argTypes:{...u([l,P,E],r),...g(r)}},c={render:d=>({components:{FSEntitySelectPresetConfiguration:r},setup(){return{args:d}},template:`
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
