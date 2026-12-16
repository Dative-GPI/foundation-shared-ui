import{a as g,b as u}from"./properties-BMq2UD_t.js";import D from"./FSSwitch-Bm13kEoF.js";import{F as l}from"./FSTermField-cuiJRHzv.js";import{F as P}from"./FSSelectDashboardDatePreset-CEubd6cp.js";import{F as o}from"./FSDateSelectPresetConfiguration-DhpI9CsO.js";import{s as n}from"./settings.mock-psEy6wL3.js";import"./iframe-N_eZX91G.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-CxZdmX1U.js";import"./useBreakpoints-YVsobryZ.js";import"./useSlots-BQMmUBEX.js";import"./FSCol-Bs5xjseE.js";import"./css-B6jVcL5O.js";import"./FSRow-Cr7N7pe6.js";import"./useColors-DCqw6_4O.js";import"./useRules-D7ZJnK71.js";import"./attrs-MHE5gvkP.js";import"./index-D7R-gjYM.js";import"./VDefaultsProvider-C_bkVv5R.js";import"./VInput-D5Ac0r-T.js";import"./VIcon-D9X-vKoW.js";import"./color-CcxwSv-O.js";import"./size-t5A3ubR6.js";import"./transition-CSCRBuTx.js";import"./density-CGzq8DKi.js";import"./VSelectionControl-CIDpuITK.js";import"./index-BxcPz0vl.js";import"./VLabel-6P2145jJ.js";import"./loader-CtezURM-.js";import"./VProgressLinear-DlbcXLFo.js";import"./intersectionObserver-BiGmHNAq.js";import"./anchor-D411j8ez.js";import"./rounded-sbOa14q5.js";import"./VProgressCircular-CFEaSesD.js";import"./FSSelectField-Brkr7Yey.js";import"./FSDialogMenu-DbR0BLEy.js";import"./FSCard-Ci3-P-3B.js";import"./FSRouterLink-DAiQaDKM.js";import"./VDialog-D-eXikkp.js";import"./VOverlay-7lnC6GMd.js";import"./easing-DY7PVvcf.js";import"./lazy-EebY3Qgy.js";import"./router-CNMQSaeg.js";import"./scopeId-DwtMSXKN.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-QRyaR1iR.js";import"./FSSlideGroup-CFQZMCd2.js";import"./FSButtonNextIcon-Cd2xWu1C.js";import"./FSButton-Bwbj26pX.js";import"./FSText-BdWKA7sD.js";import"./FSIcon-CWXYB0Ys.js";import"./VSlideGroup-DKKjo6Gh.js";import"./group-DGuShm_D.js";import"./VSlideGroupItem-B6mUn909.js";import"./FSToggleSet-gAQs2rm3.js";import"./FSWrapGroup-CnXU9up9.js";import"./FSBaseField-DuRXDtZI.js";import"./FSTextField-e7WXZuTj.js";import"./VTextField-BVxLkhu_.js";import"./VField-DBuFvs83.js";import"./index-B9wc0nUu.js";import"./FSCheckbox-CiqnKaCk.js";import"./VCheckboxBtn-DJwN5vLT.js";import"./FSFadeOut-AVZkGDTU.js";import"./FSLoader-Bi3O1pRM.js";import"./elevation-Bc4__Yqa.js";import"./FSRadio-DnEPaRAg.js";import"./VSelect-C2oiGim3.js";import"./VList-sLt6pqW9.js";import"./border-UxPqMvk7.js";import"./variant-9VfTcORH.js";import"./VImg-CaTLa4no.js";import"./VMenu-DH1VE8XG.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-BfrWnGFg.js";import"./FSDialogSubmit-S0xHMz_x.js";import"./FSDialog-61aAN8av.js";import"./FSForm-DvnfT1_S.js";import"./FSCalendarTwin-NWyGQpGJ.js";import"./vuetify-CTP8_15k.js";import"./useDateFormat-BS7zDSFQ.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-B3dMP-D2.js";import"./VBtn-B0R88T3D.js";import"./position-DiOTyEgo.js";import"./FSClock-Dg24n73M.js";import"./FSSlider-BL36GqEa.js";import"./VSlider-B_yV9mlo.js";import"./VSliderTrack-CMB0z27_.js";import"./useConfirmEdit-BbKNxNf2.js";import"./FSNumberField-DHdY2Uaa.js";import"./props-CkbQL5BV.js";import"./useCompositeValue-CebnBNam.js";import"./rules-DQlUHQIj.js";import"./time-CxJBuZjW.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const ar={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
      <FSDateSelectPresetConfiguration
        v-model:useDatePreset="args.useDatePreset"
        v-model:datePresetCode="args.datePresetCode"
        v-model:startDate="args.startDate"
        v-model:endDate="args.endDate"
        v-bind="args"
      />
    `})},t={...d,args:{settings:n,useDatePreset:!1,datePresetCode:"",startDate:"now - 1d",endDate:"now"}},r={...d,args:{settings:n,useDatePreset:!0,datePresetCode:"last-week",startDate:"now - 1d",endDate:"now"}},nr=["CustomDate","UsePreset"];var e,m,i;t.parameters={...t.parameters,docs:{...(e=t.parameters)==null?void 0:e.docs,source:{originalSource:`{
  ...BaseStory,
  args: {
    settings: settingsMock,
    useDatePreset: false,
    datePresetCode: '',
    startDate: 'now - 1d',
    endDate: 'now',
  },
}`,...(i=(m=t.parameters)==null?void 0:m.docs)==null?void 0:i.source}}};var p,s,a;r.parameters={...r.parameters,docs:{...(p=r.parameters)==null?void 0:p.docs,source:{originalSource:`{
  ...BaseStory,
  args: {
    settings: settingsMock,
    useDatePreset: true,
    datePresetCode: 'last-week',
    startDate: 'now - 1d',
    endDate: 'now',
  },
}`,...(a=(s=r.parameters)==null?void 0:s.docs)==null?void 0:a.source}}};export{t as CustomDate,r as UsePreset,nr as __namedExportsOrder,ar as default};
