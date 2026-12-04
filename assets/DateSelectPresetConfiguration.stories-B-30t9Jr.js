import{a as g,b as u}from"./properties-Qw-O9fbT.js";import D from"./FSSwitch-C-kvAwEA.js";import{F as l}from"./FSTermField-CLLaN9TJ.js";import{F as P}from"./FSSelectDashboardDatePreset-CPq7rYlp.js";import{F as o}from"./FSDateSelectPresetConfiguration-D16s3k08.js";import{s as n}from"./settings.mock-DTcbrVXq.js";import"./iframe-Bns9NQvz.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-BnfpebKd.js";import"./useBreakpoints-CjVfPaIT.js";import"./useSlots-CBaAnHrY.js";import"./FSCol-BisTvxip.js";import"./css-BndYlxap.js";import"./FSRow-BXtkxrak.js";import"./useColors-DMslDC7c.js";import"./useRules-DOLDUG5s.js";import"./index-7Dv9tkVR.js";import"./VDefaultsProvider-WoZXdPOe.js";import"./VInput-COJnSzAm.js";import"./VIcon-Ctw1uxON.js";import"./color-CsOgBmzK.js";import"./size-BQfbS-ay.js";import"./transition-C8IOkPaZ.js";import"./density-Ck3Cgj2J.js";import"./VSelectionControl-CWX15DCV.js";import"./index-CkJBgXCJ.js";import"./VLabel-CkDZnaC1.js";import"./loader-VtoTlu5j.js";import"./VProgressLinear-BPrzk_ow.js";import"./intersectionObserver-BY0nEVbd.js";import"./anchor-DRO528L2.js";import"./rounded-DRXG9ws9.js";import"./VProgressCircular-qEQFvE5y.js";import"./FSSelectField-DUM_Ln-L.js";import"./FSDialogMenu-BEHqxeXN.js";import"./FSCard-56BXbROH.js";import"./FSRouterLink--Gzry7sP.js";import"./VDialog-DbGyFCi4.js";import"./VOverlay-BnYE_mqJ.js";import"./easing-DY7PVvcf.js";import"./lazy-Bqch8qpe.js";import"./router-0hoWCn6U.js";import"./scopeId-CjhUNWqp.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DdGZtZ0M.js";import"./FSSlideGroup-56Hk-Ipe.js";import"./FSButtonNextIcon-uaq-YbQ5.js";import"./FSButton-Cxf3xCJ4.js";import"./FSText-BTB6CV5U.js";import"./FSIcon-BvPbSLLd.js";import"./VSlideGroup-DbLMVU2T.js";import"./group-BB8kWo1e.js";import"./VSlideGroupItem-Dyy2fxwu.js";import"./FSToggleSet-DBDHPobp.js";import"./FSWrapGroup-DBa4qSd2.js";import"./FSBaseField-CR5JCyEZ.js";import"./FSTextField-CyO0HPs8.js";import"./VTextField-1IaMFE0y.js";import"./VField-umRrF5jY.js";import"./index-D-xfs-_K.js";import"./FSCheckbox-DD0P6lia.js";import"./VCheckboxBtn-CgsYi_hl.js";import"./FSFadeOut-C3ICZZWc.js";import"./FSLoader-BpePMl0Q.js";import"./elevation--aePn05g.js";import"./FSRadio-yuyi4_hj.js";import"./VSelect-BmOAxEBd.js";import"./VList-DkBFUun_.js";import"./border-Dyg7DZSZ.js";import"./variant-BDAFCXz4.js";import"./VImg-d5paW-Z_.js";import"./VDivider-BIVBcdtM.js";import"./VMenu-CNL8KkVA.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-SWeH43aZ.js";import"./FSDialogSubmit-D4ebJF9W.js";import"./FSDialog-DrJiPguq.js";import"./FSCalendarTwin-9LB9xydc.js";import"./useDateFormat-BvjdjJ-Q.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-5kd7Kwj-.js";import"./VBtn-DsOa8P18.js";import"./position-DrIlzl13.js";import"./FSClock-1kVyOqVx.js";import"./FSSlider-B4aL9Dp3.js";import"./VSlider-C8hjXzy9.js";import"./VSliderTrack-qpvUA_bX.js";import"./FSNumberField-CgNR1xiz.js";import"./FSForm-BJsscwr4.js";import"./rules-4V9-SyZH.js";import"./time-DGc2y0A7.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";import"./dashboards-ttSPVkRQ.js";const ir={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
      <FSDateSelectPresetConfiguration
        v-model:useDatePreset="args.useDatePreset"
        v-model:datePresetCode="args.datePresetCode"
        v-model:startDate="args.startDate"
        v-model:endDate="args.endDate"
        v-bind="args"
      />
    `})},t={...d,args:{settings:n,useDatePreset:!1,datePresetCode:"",startDate:"now - 1d",endDate:"now"}},r={...d,args:{settings:n,useDatePreset:!0,datePresetCode:"last-week",startDate:"now - 1d",endDate:"now"}},pr=["CustomDate","UsePreset"];var e,m,i;t.parameters={...t.parameters,docs:{...(e=t.parameters)==null?void 0:e.docs,source:{originalSource:`{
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
}`,...(a=(s=r.parameters)==null?void 0:s.docs)==null?void 0:a.source}}};export{t as CustomDate,r as UsePreset,pr as __namedExportsOrder,ir as default};
