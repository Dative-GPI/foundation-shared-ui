import{a as g,b as u}from"./properties-BMq2UD_t.js";import D from"./FSSwitch-Drv-KcDq.js";import{F as l}from"./FSTermField-g7Yqmc_-.js";import{F as P}from"./FSSelectDashboardDatePreset-DMzwOavJ.js";import{F as o}from"./FSDateSelectPresetConfiguration-5c8FfIx4.js";import{s as n}from"./settings.mock-CkW5C_wQ.js";import"./iframe-BZsqeLBb.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-DTzyEGSz.js";import"./useSlots-DHV7VP0K.js";import"./useTextFonts-BkQTNUH_.js";import"./useBreakpoints-Bqv-NghI.js";import"./FSCol-8MuK0pJp.js";import"./css-BAeeQ7f6.js";import"./FSRow-vPS4VLa_.js";import"./useColors-DeJ_VLVt.js";import"./useRules-plm0XYDq.js";import"./attrs-MHE5gvkP.js";import"./index-CcIoK1Hz.js";import"./VDefaultsProvider-D4zO_1do.js";import"./VInput-BjY9aN0e.js";import"./VIcon-Ca1xMDHy.js";import"./color-BCnpn5Lp.js";import"./size-CEsXzqhL.js";import"./transition-C0CBrYGi.js";import"./density-C-i1mD14.js";import"./VSelectionControl-Dch71dLt.js";import"./index-vtpbm-lE.js";import"./VLabel-C_FSsjRk.js";import"./loader-CKAm4r3_.js";import"./VProgressLinear-CxtYgJI1.js";import"./intersectionObserver-jHE1q2RO.js";import"./location-BN9TxDKT.js";import"./anchor-Pf-q7_ka.js";import"./rounded-CFzkBKl-.js";import"./VProgressCircular-D8NyXSEG.js";import"./FSSelectField-CrDQ5Epx.js";import"./FSDialogMenu-_9trcx1E.js";import"./FSCard-CncrDUIk.js";import"./FSRouterLink-CMJTjIuI.js";import"./VDialog-CGUDAFSk.js";import"./VOverlay-BLFFqAKd.js";import"./easing-DY7PVvcf.js";import"./lazy-D8nbuEIK.js";import"./router-B8xzW6ez.js";import"./scopeId-i-ue5r_r.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-7uW1tzuc.js";import"./FSSlideGroup-CfcnLteQ.js";import"./FSButtonNextIcon-DTh2JNMQ.js";import"./FSButton-2XzYpCLq.js";import"./FSText-DdvOEDfn.js";import"./FSIcon-DWZ01_in.js";import"./VSlideGroup-3QKz2dsJ.js";import"./group-Demk1ZbX.js";import"./VSlideGroupItem-B71HIYuE.js";import"./FSToggleSet-K__3RLqY.js";import"./FSWrapGroup-N-tzfFVs.js";import"./FSBaseField-DwKxgV5T.js";import"./FSTextField-Bt2jfAa6.js";import"./VTextField-EE_lZaEZ.js";import"./VField-CPRkHaRD.js";import"./index-CZwCX5d2.js";import"./FSCheckbox-DMLQo9QW.js";import"./VCheckboxBtn-deBcOVCS.js";import"./FSFadeOut-B8tReZZ5.js";import"./FSLoader-BpOhitlN.js";import"./elevation-Bw2bGvmO.js";import"./FSRadio-B7lLCQMS.js";import"./VSelect-gyWdEDZn.js";import"./VList-CxKEJCWT.js";import"./border-BlNtXuF2.js";import"./variant-C0drAuqY.js";import"./VImg-BIJCW5vd.js";import"./VMenu-BwHkPzxJ.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-Cy_T6Lpm.js";import"./FSDialogSubmit-BF2dTSED.js";import"./FSDialog-BDGLKYtN.js";import"./FSForm-DBSnBOCa.js";import"./FSCalendarTwin-xcm4Ppg9.js";import"./useDateFormat-CYsAyulJ.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-BwCPixIs.js";import"./VBtn-USpZVull.js";import"./position-ot15ofnr.js";import"./FSClock-Dd7fduwe.js";import"./FSSlider-BmbM5nbq.js";import"./VSlider-nVVODPrW.js";import"./VSliderTrack-BwbMNypK.js";import"./useConfirmEdit-BGCL02yl.js";import"./FSNumberField-DRXudQ-T.js";import"./props-CkbQL5BV.js";import"./useCompositeValue-DL22r6B2.js";import"./rules-B4RtoUUa.js";import"./time-C2drMeIx.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const nr={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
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
