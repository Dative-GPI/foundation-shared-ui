import{a as g,b as u}from"./properties-BMq2UD_t.js";import D from"./FSSwitch-CbnuDQah.js";import{F as l}from"./FSTermField-DNaJdf55.js";import{F as P}from"./FSSelectDashboardDatePreset-BqqprHpo.js";import{F as o}from"./FSDateSelectPresetConfiguration-BGUpH6R-.js";import{s as n}from"./settings.mock-DoDtmp0I.js";import"./iframe-CKilQI4c.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-Cua4FIjD.js";import"./useBreakpoints-DTbx8TBI.js";import"./useSlots-D1QMvMfv.js";import"./FSCol-CZSh5uzs.js";import"./css-CACgQNej.js";import"./FSRow-DCBHNBHG.js";import"./useColors-CFEi0U2U.js";import"./useRules-D-fbIG61.js";import"./attrs-MHE5gvkP.js";import"./index-BRZHt_Jf.js";import"./VDefaultsProvider-DUKDRVoO.js";import"./VInput-DvrF___V.js";import"./VIcon-D87a05-2.js";import"./color-BRfzNRlU.js";import"./size-DO0hS7yA.js";import"./transition-BdvIprwd.js";import"./density-D8Fs-fK0.js";import"./VSelectionControl-Ba5n-nUf.js";import"./index-C9d3CDR-.js";import"./VLabel-v9l0qirZ.js";import"./loader-Cx06MQxb.js";import"./VProgressLinear-A6G2TM2s.js";import"./intersectionObserver-BEEqzo2X.js";import"./anchor-iU8-btvJ.js";import"./rounded-BtzQ90Ch.js";import"./VProgressCircular-KSA_5I51.js";import"./FSSelectField-CeRK9hYM.js";import"./FSDialogMenu-C17A0evB.js";import"./FSCard-CRAiuq5y.js";import"./FSRouterLink-Cdem03Sr.js";import"./VDialog-DtFNQzF4.js";import"./VOverlay-BaF7pTPb.js";import"./easing-DY7PVvcf.js";import"./lazy-PnGfbgRm.js";import"./router-BfYA4_7P.js";import"./scopeId-CTwmbqMg.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C5CBb9rL.js";import"./FSSlideGroup-DOfxBeV6.js";import"./FSButtonNextIcon-DZkh7K7l.js";import"./FSButton-AWeELm6Z.js";import"./FSText-CIoynTuL.js";import"./FSIcon-BRKRp60x.js";import"./VSlideGroup-DBM_t-_x.js";import"./group-h-2EUSXq.js";import"./VSlideGroupItem-BqeVRitb.js";import"./FSToggleSet-DeL0hF7H.js";import"./FSWrapGroup-0BU4zIcq.js";import"./FSBaseField-yFApXu8A.js";import"./FSTextField-DILkgZzN.js";import"./VTextField-CB5JHa9M.js";import"./VField-ClflXIo4.js";import"./index-gWD5sSY8.js";import"./FSCheckbox-DYsg6zRO.js";import"./VCheckboxBtn-BlkKqAR1.js";import"./FSFadeOut-BJF8IKUS.js";import"./FSLoader-CmsDb6Yu.js";import"./elevation-C_WM1T65.js";import"./FSRadio-CtbCitVH.js";import"./VSelect-CZtPld8N.js";import"./VList-bkjbazOO.js";import"./border-CeE1D1f8.js";import"./variant-rBWI3Fdk.js";import"./VImg-Bt9np9iF.js";import"./VMenu-CYj1x3sQ.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-M-8jSqlr.js";import"./FSDialogSubmit-CjdCl9lk.js";import"./FSDialog-C75kb6XS.js";import"./FSForm-CXhwnLk7.js";import"./FSCalendarTwin-CsTkLQGv.js";import"./vuetify-CTP8_15k.js";import"./useDateFormat-DIbOiSOo.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-D6Qr25Qj.js";import"./VBtn-DrNAqljT.js";import"./position-CdoTKsy7.js";import"./FSClock-BlC9kapE.js";import"./FSSlider-_fcakiFR.js";import"./VSlider-2oFE9g1I.js";import"./VSliderTrack-BS6J6m3d.js";import"./useConfirmEdit-ChpXPshW.js";import"./FSNumberField-CAKjNKkT.js";import"./props-CkbQL5BV.js";import"./useCompositeValue-BO4LNZd1.js";import"./rules-BuQPbQ0D.js";import"./time-Bv4tNYsQ.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const ar={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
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
