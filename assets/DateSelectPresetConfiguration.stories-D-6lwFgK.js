import{a as g,b as u}from"./properties-BMq2UD_t.js";import D from"./FSSwitch-Bpw1nop-.js";import{F as l}from"./FSTermField-B1kNBM37.js";import{F as P}from"./FSSelectDashboardDatePreset-CptKRL4c.js";import{F as o}from"./FSDateSelectPresetConfiguration-BwuYj_tO.js";import{s as n}from"./settings.mock-BnlOpzCR.js";import"./iframe-Bg2LHfbk.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-CHn65PXH.js";import"./useSlots-BY5ciB7c.js";import"./useTextFonts-s_LcCzLB.js";import"./useBreakpoints-BxP3qh29.js";import"./FSCol-B-fQlsqm.js";import"./css-FmQSOGkq.js";import"./FSRow-BXcZH9Yg.js";import"./useColors-D9zcCcLj.js";import"./useRules-CuMqfMco.js";import"./attrs-MHE5gvkP.js";import"./index-BL6Fe43C.js";import"./VDefaultsProvider-CdMpZFiy.js";import"./VInput-Aamkoi3v.js";import"./VIcon-Cyg6lLFJ.js";import"./color-DBZ401Qc.js";import"./size-BcjBLUuf.js";import"./transition-C5t6RN5C.js";import"./density-DbeSM5FU.js";import"./VSelectionControl-D-0TZaGQ.js";import"./index-CDQf8tef.js";import"./VLabel-Bf3QwykE.js";import"./loader-DlUsJnP1.js";import"./VProgressLinear-C0UuMv6j.js";import"./intersectionObserver-CfzksODW.js";import"./anchor-DE1dbtGr.js";import"./rounded-uxzZ7CDI.js";import"./VProgressCircular-CX-ksFPS.js";import"./FSSelectField-ntV3IPNK.js";import"./FSDialogMenu-BfHY41PK.js";import"./FSCard-BnBuM8J3.js";import"./FSRouterLink-K3jD-Apa.js";import"./VDialog-s5PH2yIz.js";import"./VOverlay-DA8SJlpx.js";import"./easing-DY7PVvcf.js";import"./lazy-BkR7gRkd.js";import"./router-D1oVUHuh.js";import"./scopeId-DrXc3xPE.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CyPpdojl.js";import"./FSSlideGroup-mYGFmBNc.js";import"./FSButtonNextIcon-DHWZaopS.js";import"./FSButton-IOjgFtgv.js";import"./FSText-BrIEZV9y.js";import"./FSIcon-DgVXcX6T.js";import"./VSlideGroup-BVFpSSpR.js";import"./group-CsIgG3wi.js";import"./VSlideGroupItem-Cyd3XMu6.js";import"./FSToggleSet-DB14Vr_5.js";import"./FSWrapGroup-Dwja3nYn.js";import"./FSBaseField-Dmhu1o2Y.js";import"./FSTextField-BzW_7zut.js";import"./VTextField-DG1HdYMr.js";import"./VField-BRM9DguZ.js";import"./index-CeMmhNdC.js";import"./FSCheckbox-CuBZTVlv.js";import"./VCheckboxBtn-Dr6xaTJw.js";import"./FSFadeOut-D4dDLL3V.js";import"./FSLoader-BsUUol5X.js";import"./elevation-xB319f6L.js";import"./FSRadio-CFaiaPrZ.js";import"./VSelect-g9gcISAN.js";import"./VList-DwVBH2Es.js";import"./border-CHyTgpqB.js";import"./variant-D_dPUd-D.js";import"./VImg-B8O2Rfkt.js";import"./VMenu-BDO7gyAa.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-BzxvHb_l.js";import"./FSDialogSubmit-37HDLdkX.js";import"./FSDialog-C8chxlPe.js";import"./FSForm-CBB3SCc_.js";import"./FSCalendarTwin-DVDFtZez.js";import"./useDateFormat-DDJQ0alO.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-Clgs69p7.js";import"./VBtn-BJCouO8G.js";import"./position-Dk_ryqf2.js";import"./FSClock-CwPxHymK.js";import"./FSSlider-qxZjdioU.js";import"./VSlider-B7iR5_Om.js";import"./VSliderTrack-DpWjNbvb.js";import"./useConfirmEdit-Cvw6vQDZ.js";import"./FSNumberField-CA6ozon0.js";import"./props-CkbQL5BV.js";import"./useCompositeValue-CfDRRp-I.js";import"./rules-C9TjJmeU.js";import"./time-CX5f5Sgd.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const ar={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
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
}`,...(a=(s=r.parameters)==null?void 0:s.docs)==null?void 0:a.source}}};export{t as CustomDate,r as UsePreset,nr as __namedExportsOrder,ar as default};
