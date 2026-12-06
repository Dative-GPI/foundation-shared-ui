import{a as g,b as u}from"./properties-Bh9z9y1n.js";import D from"./FSSwitch-CuOIr8vg.js";import{F as l}from"./FSTermField-BScd3Kmx.js";import{F as P}from"./FSSelectDashboardDatePreset-KTM58p-y.js";import{F as o}from"./FSDateSelectPresetConfiguration-Bqxwh1wN.js";import{s as n}from"./settings.mock-BbAAf2U9.js";import"./iframe-CkC45jAy.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-DWR0FWec.js";import"./useBreakpoints-CkGckYhj.js";import"./useSlots-CKYINoUb.js";import"./FSCol-DTldi-Hq.js";import"./css-CzU187de.js";import"./FSRow-CfxGF3lD.js";import"./useColors-BPnqWDtq.js";import"./useRules-BXgbV_Io.js";import"./attrs-MHE5gvkP.js";import"./index-BP3LWmJf.js";import"./VDefaultsProvider-BMQtpPZn.js";import"./VInput-CJPu8h-W.js";import"./VIcon-CdtM-kKo.js";import"./color-CeUo9Cvb.js";import"./size-Dpp-Nah2.js";import"./transition-BAHyRWKk.js";import"./density-D_Y6eBsA.js";import"./VSelectionControl-BhqIkav0.js";import"./index-B_wRhrLL.js";import"./VLabel-BxoJ80u_.js";import"./loader-Cwv3c3T7.js";import"./VProgressLinear-Bf389hLX.js";import"./intersectionObserver-B0Nx4cg7.js";import"./anchor-tFamw4V2.js";import"./rounded-C57XKifA.js";import"./VProgressCircular-By3910Lh.js";import"./FSSelectField-BJFJOvxT.js";import"./FSDialogMenu-B8Rx70PO.js";import"./FSCard-DPrAgtxq.js";import"./FSRouterLink-DdMVO48O.js";import"./VDialog-WjMW5I7w.js";import"./VOverlay-BUBVTt7-.js";import"./easing-DY7PVvcf.js";import"./lazy-B7DjjUrR.js";import"./router-CQxsOXnD.js";import"./scopeId-3nkrrvQP.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C-2l8wz5.js";import"./FSSlideGroup-C7vwuNjw.js";import"./FSButtonNextIcon-BT3hKNRR.js";import"./FSButton-2cbrHP3b.js";import"./FSText-DmbNpsZA.js";import"./FSIcon-B99MOAiC.js";import"./VSlideGroup-bvzmESIM.js";import"./group-Ccn3b0dJ.js";import"./VSlideGroupItem-CpTUKd2a.js";import"./FSToggleSet-6B5bup07.js";import"./FSWrapGroup-Ccx_h4Fg.js";import"./FSBaseField-CoM_WPvN.js";import"./FSTextField-Bu1jQwms.js";import"./VTextField-BBwFQ8Gz.js";import"./VField-Ba_y-uGj.js";import"./index-eEZOnZF6.js";import"./FSCheckbox-C6AEqwzG.js";import"./VCheckboxBtn-CtxEOnNx.js";import"./FSFadeOut-GmNMJsYw.js";import"./FSLoader-B1eMTG5o.js";import"./elevation-Bxu9WcxU.js";import"./FSRadio-CKKcTzzK.js";import"./VSelect-B0XHBCym.js";import"./VList-CyfPbjDy.js";import"./border-SOpmvUX3.js";import"./variant-Bdbixva5.js";import"./VImg-B0nrH3ec.js";import"./VMenu-DOjS2EKI.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-BBsx1gGb.js";import"./FSDialogSubmit-BkNzm9DT.js";import"./FSDialog-PgV8sxpo.js";import"./FSForm-TblrW0Cd.js";import"./FSCalendarTwin-BzGJGHqY.js";import"./useDateFormat-Dn2o_tjC.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-DLlrzC0O.js";import"./VBtn-BtAEmVpa.js";import"./position-BrqkQ36v.js";import"./FSClock-CiWHNtJn.js";import"./FSSlider-Zdvqxy3-.js";import"./VSlider-CbcYA7tz.js";import"./VSliderTrack-BVDLh88A.js";import"./useConfirmEdit-1N5_7JVr.js";import"./FSNumberField-BeZpBbjm.js";import"./props-CkbQL5BV.js";import"./useCompositeValue-CT5Ox4X_.js";import"./rules-H7bDcZKl.js";import"./time-BQGg2vKJ.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const sr={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
      <FSDateSelectPresetConfiguration
        v-model:useDatePreset="args.useDatePreset"
        v-model:datePresetCode="args.datePresetCode"
        v-model:startDate="args.startDate"
        v-model:endDate="args.endDate"
        v-bind="args"
      />
    `})},t={...d,args:{settings:n,useDatePreset:!1,datePresetCode:"",startDate:"now - 1d",endDate:"now"}},r={...d,args:{settings:n,useDatePreset:!0,datePresetCode:"last-week",startDate:"now - 1d",endDate:"now"}},ar=["CustomDate","UsePreset"];var e,m,i;t.parameters={...t.parameters,docs:{...(e=t.parameters)==null?void 0:e.docs,source:{originalSource:`{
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
}`,...(a=(s=r.parameters)==null?void 0:s.docs)==null?void 0:a.source}}};export{t as CustomDate,r as UsePreset,ar as __namedExportsOrder,sr as default};
