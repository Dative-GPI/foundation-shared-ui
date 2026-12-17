import{a as g,b as u}from"./properties-BMq2UD_t.js";import D from"./FSSwitch-CAi0QVCU.js";import{F as l}from"./FSTermField-B6OGJGnv.js";import{F as P}from"./FSSelectDashboardDatePreset-DQhhVSyh.js";import{F as o}from"./FSDateSelectPresetConfiguration-D17v_b46.js";import{s as n}from"./settings.mock-DIoRHKJL.js";import"./iframe-B4pK-IKK.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-D__xtPXl.js";import"./useSlots-_vXim9Ks.js";import"./useTextFonts-yUQu_fel.js";import"./useBreakpoints-CU-rq_Bp.js";import"./FSCol-BoTXoxNu.js";import"./css-DJb9Hz50.js";import"./FSRow-DNH4slfy.js";import"./useColors-mqfpXsmO.js";import"./useRules-7d5QhEFm.js";import"./attrs-MHE5gvkP.js";import"./index-nc_5LqLx.js";import"./VDefaultsProvider-D_tJYghF.js";import"./VInput-ACMQU6yY.js";import"./VIcon-B_ynWHT8.js";import"./color-CYSonI7u.js";import"./size-BlSHxfGZ.js";import"./transition-ioqhlhLR.js";import"./density-BAC7rnVs.js";import"./VSelectionControl-CaqPOOoy.js";import"./index-DSoKD-cV.js";import"./VLabel-DmK8_2Sf.js";import"./loader-AzfzDzS0.js";import"./VProgressLinear-belKh7j7.js";import"./intersectionObserver-DzKo3Atn.js";import"./anchor-B_aSHcVB.js";import"./rounded-yrQoEyeS.js";import"./VProgressCircular-Zho1nol-.js";import"./FSSelectField-W2QKME_e.js";import"./FSDialogMenu-DtrwfbN6.js";import"./FSCard-Drjh_a42.js";import"./FSRouterLink-MniU8QuP.js";import"./VDialog-B3Kot8Bm.js";import"./VOverlay-CF3ahyCI.js";import"./easing-DY7PVvcf.js";import"./lazy-BUdmyeZg.js";import"./router-BZensKhh.js";import"./scopeId-zPPhnEhB.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CaZO3Sjo.js";import"./FSSlideGroup-ChLbMr1t.js";import"./FSButtonNextIcon-CFBbKqoA.js";import"./FSButton-CP8xiyWj.js";import"./FSText-BKQzWpfn.js";import"./FSIcon-fd8zgc1y.js";import"./VSlideGroup-U0HgitXK.js";import"./group-CmkgsT9t.js";import"./VSlideGroupItem-DLI7SCac.js";import"./FSToggleSet-DUkpoVJK.js";import"./FSWrapGroup-DXjpPo5S.js";import"./FSBaseField-Cjj2sVJl.js";import"./FSTextField-giR4Iv0n.js";import"./VTextField-CqCcaAVf.js";import"./VField-Bhtp1Hqd.js";import"./index-Dgu8HksN.js";import"./FSCheckbox-CmqEcEG-.js";import"./VCheckboxBtn-ShPWscRP.js";import"./FSFadeOut-_MH2rMvq.js";import"./FSLoader-BLGLkYtk.js";import"./elevation-CNhtlUtL.js";import"./FSRadio-BFMFyEWo.js";import"./VSelect-oM4U-foj.js";import"./VList-CQFztBze.js";import"./border-CHPbctqB.js";import"./variant-_Qgg_40W.js";import"./VImg-DtLkQOZW.js";import"./VMenu-DPx82jNy.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-CLCgM5Jh.js";import"./FSDialogSubmit-CbpRJl5n.js";import"./FSDialog-BuS3EBW6.js";import"./FSForm-C_vKetxV.js";import"./FSCalendarTwin-Jg0rYKcK.js";import"./useDateFormat-DtvuNfe2.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-cN9zqBp7.js";import"./VBtn-xwA6omSL.js";import"./position-CvhLb3wz.js";import"./FSClock-CnDf7wrU.js";import"./FSSlider-5Fu6B_ol.js";import"./VSlider-Be9wZ0SL.js";import"./VSliderTrack-o1yg7d_6.js";import"./useConfirmEdit-CyqFGL6K.js";import"./FSNumberField-CWpePOtG.js";import"./props-CkbQL5BV.js";import"./useCompositeValue-BY-UyAvK.js";import"./rules-HEfbd8sx.js";import"./time-BXiodxPN.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const ar={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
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
