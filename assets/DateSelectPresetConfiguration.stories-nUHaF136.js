import{a as g,b as u}from"./properties-Qw-O9fbT.js";import D from"./FSSwitch-DKBIDrB2.js";import{F as l}from"./FSTermField-LOStFHjK.js";import{F as P}from"./FSSelectDashboardDatePreset-DZQm_j_3.js";import{F as o}from"./FSDateSelectPresetConfiguration-CwJEl88r.js";import{s as n}from"./settings.mock-0vEXUjry.js";import"./iframe-D-Lm1ZSB.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-D1Gg2fZl.js";import"./useBreakpoints-BDWaL2c-.js";import"./useSlots-CGiAkX1m.js";import"./FSCol-Dhfbj6jn.js";import"./css-WAlZBjis.js";import"./FSRow-BbuXmPKh.js";import"./useColors-7DlMpR-s.js";import"./useRules-DstKq576.js";import"./attrs-MHE5gvkP.js";import"./index-DTDTfZix.js";import"./VDefaultsProvider-BCuxqd4x.js";import"./VInput-C-cFOsq3.js";import"./VIcon-Ni5f6OF3.js";import"./color-Dn05MXIw.js";import"./size-DpIwAbtt.js";import"./transition-oDenVfbm.js";import"./density-CLLpncyX.js";import"./VSelectionControl-DU6nfXYt.js";import"./index-5TXHSCBV.js";import"./VLabel-VnTgF_Sj.js";import"./loader-C2WMh4vi.js";import"./VProgressLinear-BNfm_e3K.js";import"./intersectionObserver-Dh3z5og5.js";import"./anchor-RG79y_xj.js";import"./rounded-CtzIO5kl.js";import"./VProgressCircular-2GgbkSvj.js";import"./FSSelectField-ChJ5_Uu_.js";import"./FSDialogMenu-DdjDGhd8.js";import"./FSCard-BGN562bP.js";import"./FSRouterLink-fvZvQwqw.js";import"./VDialog-CEjfRRMV.js";import"./VOverlay-BrYByvNc.js";import"./easing-DY7PVvcf.js";import"./lazy-DxYvXh6p.js";import"./router-B8aW_YU5.js";import"./scopeId-ozRD-iDR.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition--9x4uNxZ.js";import"./FSSlideGroup-B3k4r1Oq.js";import"./FSButtonNextIcon-DsdVWPg_.js";import"./FSButton-BP_GE6yv.js";import"./FSText-KUhZRMY_.js";import"./FSIcon-3DroAcs3.js";import"./VSlideGroup-DX8KDi6W.js";import"./group-D50vDqz0.js";import"./VSlideGroupItem-BP5S6Thj.js";import"./FSToggleSet-Bn7tDTTW.js";import"./FSWrapGroup-CxBGpwUu.js";import"./FSBaseField-C7ATNmjV.js";import"./FSTextField-CQnVw9ug.js";import"./VTextField-vsPNGcEK.js";import"./VField-DoQ4cbbo.js";import"./index-DmbtDRSw.js";import"./FSCheckbox--XRAklh5.js";import"./VCheckboxBtn-BxHnrIhq.js";import"./FSFadeOut-C3KIs8RU.js";import"./FSLoader-CEftw9S3.js";import"./elevation-fU45MskV.js";import"./FSRadio-BPtFY5Uf.js";import"./VSelect-Bm3KSsNd.js";import"./VList-B-h5USn-.js";import"./border-_jP9IVAV.js";import"./variant-Ce_A6UMl.js";import"./VImg-iUNtCste.js";import"./VMenu-BIT6Xmha.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-BhGfTb4L.js";import"./FSDialogSubmit-CSoJNCcp.js";import"./FSDialog-fhYbE_oE.js";import"./FSCalendarTwin-CqvC9gEY.js";import"./useDateFormat-CYbT-Fsp.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-C6Qv8gDj.js";import"./VBtn-Dz3g9vOj.js";import"./position-y70WVV6i.js";import"./FSClock-CYXl5B1u.js";import"./FSSlider-BI--AYyN.js";import"./VSlider-DgUcxyjY.js";import"./VSliderTrack-DLkbdSDc.js";import"./FSNumberField-BFln1h1K.js";import"./FSForm-DiA52jG4.js";import"./rules-CZA8-NFA.js";import"./time-CfALTlqk.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const mr={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
      <FSDateSelectPresetConfiguration
        v-model:useDatePreset="args.useDatePreset"
        v-model:datePresetCode="args.datePresetCode"
        v-model:startDate="args.startDate"
        v-model:endDate="args.endDate"
        v-bind="args"
      />
    `})},t={...d,args:{settings:n,useDatePreset:!1,datePresetCode:"",startDate:"now - 1d",endDate:"now"}},r={...d,args:{settings:n,useDatePreset:!0,datePresetCode:"last-week",startDate:"now - 1d",endDate:"now"}},ir=["CustomDate","UsePreset"];var e,m,i;t.parameters={...t.parameters,docs:{...(e=t.parameters)==null?void 0:e.docs,source:{originalSource:`{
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
}`,...(a=(s=r.parameters)==null?void 0:s.docs)==null?void 0:a.source}}};export{t as CustomDate,r as UsePreset,ir as __namedExportsOrder,mr as default};
