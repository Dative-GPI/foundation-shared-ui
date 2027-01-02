import{a as g,b as u}from"./properties-BMq2UD_t.js";import D from"./FSSwitch-C-Z3-PSm.js";import{F as l}from"./FSTermField-D9VZ5qjM.js";import{F as P}from"./FSSelectDashboardDatePreset-DC1VJLPm.js";import{F as o}from"./FSDateSelectPresetConfiguration-DKcAjLHI.js";import{s as n}from"./settings.mock-D4A6V0Dx.js";import"./iframe-BNPwdpDM.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-BkweY3rZ.js";import"./useSlots-CDldhK88.js";import"./useTextFonts-DqeYydHx.js";import"./useBreakpoints-eb6EQl02.js";import"./FSCol-XFdQJ_Q2.js";import"./css-Cp3D1Kes.js";import"./FSRow-C7DTK866.js";import"./useColors-E_Q6oA-h.js";import"./useRules-BaEZxeq_.js";import"./attrs-MHE5gvkP.js";import"./index-u4cVXQkS.js";import"./VDefaultsProvider-BqwWm-1I.js";import"./VInput-VadDcZ20.js";import"./VIcon-0fn6ndsg.js";import"./color-B_cOBvLL.js";import"./size-CCpC8Yt6.js";import"./transition-cS2hT4Jz.js";import"./density-DodmD8N_.js";import"./VSelectionControl-Cc43_J2B.js";import"./index-CW-9kUM4.js";import"./VLabel-BN-VgCSR.js";import"./loader-B8cja14h.js";import"./VProgressLinear-uamv-jB8.js";import"./intersectionObserver-DbuePb3W.js";import"./location-DlS8qjy2.js";import"./anchor-BBlCQvvs.js";import"./rounded-BrsMGifT.js";import"./VProgressCircular-I90Uds2h.js";import"./FSSelectField-C18bD9hR.js";import"./FSDialogMenu-DcGaty50.js";import"./FSCard-DPHiPHiA.js";import"./FSRouterLink-CAS2BZex.js";import"./VDialog-BVI8km_B.js";import"./VOverlay-CoPB58nf.js";import"./easing-DY7PVvcf.js";import"./lazy-VRuvpWwm.js";import"./router-CT941tmh.js";import"./scopeId-C6Tcm7w0.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C04SYrL5.js";import"./FSSlideGroup-BjmCFoRA.js";import"./FSButtonNextIcon-DvxUUNiT.js";import"./FSButton-If7Tyrs8.js";import"./FSText-DeWK1YgR.js";import"./FSIcon-jVq2Stqv.js";import"./VSlideGroup-Bx_-m0Uy.js";import"./group-BzeQckm9.js";import"./VSlideGroupItem-Bv3I-MVg.js";import"./FSToggleSet-BAB2wY5H.js";import"./FSWrapGroup-DFAJC66A.js";import"./FSBaseField-CB9ixHq7.js";import"./FSTextField-DppCt1gR.js";import"./VTextField-DuYO7Ppd.js";import"./VField-DHfBhLTe.js";import"./index-Bj9wjnnV.js";import"./FSCheckbox-CnCGcvLm.js";import"./VCheckboxBtn-DxDKkZ8f.js";import"./FSFadeOut-h6KMK7YX.js";import"./FSLoader-96bOnEed.js";import"./elevation-BRAlpqDz.js";import"./FSRadio-X065Rjnu.js";import"./VSelect-BMSGdLzZ.js";import"./VList-1h42_UGl.js";import"./border-DXv5noI3.js";import"./variant-C0YOlNu4.js";import"./VImg-Bfop3LBs.js";import"./VMenu-DE7lflCJ.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-CS_VjqNm.js";import"./FSDialogSubmit-DgRVeLJ8.js";import"./FSDialog-Bt61dP4G.js";import"./FSForm-EuUPriD1.js";import"./FSCalendarTwin-CdCNcyaT.js";import"./useDateFormat-BXyvkYEW.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-B0S9rKj8.js";import"./VBtn-BzQ9_tZh.js";import"./position-BQ34b7QR.js";import"./FSClock-9Un24KQt.js";import"./FSSlider-yvyH57bX.js";import"./VSlider-B16ZO0Pb.js";import"./VSliderTrack-B1SyZ6oJ.js";import"./useConfirmEdit-CNUK2Q3h.js";import"./FSNumberField-BdqKLxjP.js";import"./props-CkbQL5BV.js";import"./useCompositeValue-BpNlCX2W.js";import"./rules-fMR5rpGC.js";import"./time-VLX0bg-c.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const nr={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
      <FSDateSelectPresetConfiguration
        v-model:useDatePreset="args.useDatePreset"
        v-model:datePresetCode="args.datePresetCode"
        v-model:startDate="args.startDate"
        v-model:endDate="args.endDate"
        v-bind="args"
      />
    `})},t={...d,args:{settings:n,useDatePreset:!1,datePresetCode:"",startDate:"now - 1d",endDate:"now"}},r={...d,args:{settings:n,useDatePreset:!0,datePresetCode:"last-week",startDate:"now - 1d",endDate:"now"}},dr=["CustomDate","UsePreset"];var e,m,i;t.parameters={...t.parameters,docs:{...(e=t.parameters)==null?void 0:e.docs,source:{originalSource:`{
  ...BaseStory,
  args: {
    settings: settingsMock,
    useDatePreset: false,
    datePresetCode: "",
    startDate: "now - 1d",
    endDate: "now",
  },
}`,...(i=(m=t.parameters)==null?void 0:m.docs)==null?void 0:i.source}}};var p,s,a;r.parameters={...r.parameters,docs:{...(p=r.parameters)==null?void 0:p.docs,source:{originalSource:`{
  ...BaseStory,
  args: {
    settings: settingsMock,
    useDatePreset: true,
    datePresetCode: "last-week",
    startDate: "now - 1d",
    endDate: "now",
  },
}`,...(a=(s=r.parameters)==null?void 0:s.docs)==null?void 0:a.source}}};export{t as CustomDate,r as UsePreset,dr as __namedExportsOrder,nr as default};
