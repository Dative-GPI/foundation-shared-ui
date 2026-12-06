import{a as g,b as u}from"./properties-Bh9z9y1n.js";import D from"./FSSwitch-BbkLpL5f.js";import{F as l}from"./FSTermField-BP1B1CUY.js";import{F as P}from"./FSSelectDashboardDatePreset-RP0WJLvJ.js";import{F as o}from"./FSDateSelectPresetConfiguration-YKFG7ET2.js";import{s as n}from"./settings.mock-CUjpMhmE.js";import"./iframe-DbScePhi.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-BessVZtE.js";import"./useBreakpoints-CRuIxWVI.js";import"./useSlots-B0rU1NU8.js";import"./FSCol-CKZq2EvR.js";import"./css-DFC7C-8P.js";import"./FSRow-KxCttluq.js";import"./useColors-DZetX1di.js";import"./useRules-Cw6e8bKE.js";import"./attrs-MHE5gvkP.js";import"./index-BdAzZl9u.js";import"./VDefaultsProvider-DsF6priO.js";import"./VInput-DVgxgI8E.js";import"./VIcon-De6Wyq1X.js";import"./color-C3mQ4Jzq.js";import"./size-Dkp-BpgF.js";import"./transition-DsZ9EWaT.js";import"./density-DMBPOIZc.js";import"./VSelectionControl-C1HjXDoT.js";import"./index-loGY-G00.js";import"./VLabel-DrK9rMMS.js";import"./loader-DIj_MF76.js";import"./VProgressLinear-9L4zY-d0.js";import"./intersectionObserver-ze4CBjuC.js";import"./anchor-C1eEl0Tq.js";import"./rounded-lfFEd5Ga.js";import"./VProgressCircular-CAc1zZbz.js";import"./FSSelectField-DiR200h-.js";import"./FSDialogMenu-DVmLqF-5.js";import"./FSCard-BBWKVJLI.js";import"./FSRouterLink-TpoWe-yy.js";import"./VDialog-BGeWwdJM.js";import"./VOverlay-DYBz3pC5.js";import"./easing-DY7PVvcf.js";import"./lazy-bFrQcmNr.js";import"./router-BkDkTpUB.js";import"./scopeId-GFUAXvVa.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DpLZ7r1P.js";import"./FSSlideGroup-C3N-weAx.js";import"./FSButtonNextIcon-CgYSwBxW.js";import"./FSButton-NYV3j1zR.js";import"./FSText-DzRySWY-.js";import"./FSIcon-wxqPtTHy.js";import"./VSlideGroup-D93dHD5J.js";import"./group-DKKhCp81.js";import"./VSlideGroupItem-DWoeHNgx.js";import"./FSToggleSet-Bnv2wZQl.js";import"./FSWrapGroup-BiDnmmt1.js";import"./FSBaseField-DzYnv8zZ.js";import"./FSTextField-DAhXrncv.js";import"./VTextField-CwsUju1E.js";import"./VField-Oo4CAk2V.js";import"./index-BZ2Mj75K.js";import"./FSCheckbox-BSVS-zvf.js";import"./VCheckboxBtn-CN8MxMVC.js";import"./FSFadeOut-B6BfkPSn.js";import"./FSLoader-CwWJAzCZ.js";import"./elevation-BrfciMWJ.js";import"./FSRadio-CElRSnBQ.js";import"./VSelect-DzmVQVhG.js";import"./VList-DcI0WT_M.js";import"./border-Cf6HGaa6.js";import"./variant-CB4J1Ndf.js";import"./VImg-DyQAr-SV.js";import"./VMenu-WJAo7GY6.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-B3l5r5UG.js";import"./FSDialogSubmit-DF1P1_4t.js";import"./FSDialog-CUnJcWj_.js";import"./FSForm-5COpHD18.js";import"./FSCalendarTwin-BYr7fqb3.js";import"./useDateFormat-Dndz8Bor.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-8YjQinGJ.js";import"./VBtn-BKDzlutA.js";import"./position-51JjL6OW.js";import"./FSClock-B9IveU6I.js";import"./FSSlider-Bu7rghlW.js";import"./VSlider-CA7JjDEW.js";import"./VSliderTrack-7qA4KhtK.js";import"./useConfirmEdit-CDqm7Kl9.js";import"./FSNumberField-Bn7AF5uY.js";import"./props-CkbQL5BV.js";import"./useCompositeValue-ofRAbK0t.js";import"./rules-Bf0pp-qp.js";import"./time-DEkBnwBe.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const sr={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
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
