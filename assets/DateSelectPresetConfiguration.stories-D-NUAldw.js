import{a as g,b as u}from"./properties-BMq2UD_t.js";import D from"./FSSwitch-D-QoXrUk.js";import{F as l}from"./FSTermField-0JbPT6TZ.js";import{F as P}from"./FSSelectDashboardDatePreset-DzarbV1e.js";import{F as o}from"./FSDateSelectPresetConfiguration-Q0U_URVC.js";import{s as n}from"./settings.mock-c5Wn3DZY.js";import"./iframe-Dq1Ehh4q.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-Cl21WZfD.js";import"./useBreakpoints-DSuMSXmM.js";import"./useSlots-BgZlUOGR.js";import"./FSCol-DCvxQM3q.js";import"./css-B9V64UKu.js";import"./FSRow-DCXGlgzb.js";import"./useColors-DxKxWZRM.js";import"./useRules-TualVcx4.js";import"./attrs-MHE5gvkP.js";import"./index-Bnthc0We.js";import"./VDefaultsProvider-3hTfohez.js";import"./VInput-Df3DLbaP.js";import"./VIcon-aOXE7672.js";import"./color-C6JC4OL3.js";import"./size-Drv_KcCh.js";import"./transition-CRPs7TJ0.js";import"./density-RscNfGJd.js";import"./VSelectionControl-CxLpy4f5.js";import"./index-ClEsxbkz.js";import"./VLabel-Fj21kCeb.js";import"./loader-BD12PpZ3.js";import"./VProgressLinear-ApTqAWDa.js";import"./intersectionObserver-BG2eFXjj.js";import"./anchor-Blcq0h28.js";import"./rounded-BXJJwnBn.js";import"./VProgressCircular-inKIda1-.js";import"./FSSelectField-DmA2Z7jU.js";import"./FSDialogMenu-CSBj9yLI.js";import"./FSCard-Clo5ybFh.js";import"./FSRouterLink-D8AawwqJ.js";import"./VDialog-C1C1bFjM.js";import"./VOverlay-DRGfGomS.js";import"./easing-DY7PVvcf.js";import"./lazy-CWGSIwL6.js";import"./router-C2bVSAjt.js";import"./scopeId-eRyiOSUB.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-__XE_iwA.js";import"./FSSlideGroup-DeDkKPC5.js";import"./FSButtonNextIcon-Db_BwwZw.js";import"./FSButton-D-jQhIIy.js";import"./FSText-LAMX95Ai.js";import"./FSIcon-BmVDCr68.js";import"./VSlideGroup-Bwy46KNo.js";import"./group-D1avFdnx.js";import"./VSlideGroupItem-Ce1r3ksy.js";import"./FSToggleSet-DI8mY3z8.js";import"./FSWrapGroup-CNoApGBX.js";import"./FSBaseField-SQ7FYpq6.js";import"./FSTextField-BY01MaMW.js";import"./VTextField-BIybgdjo.js";import"./VField-B9oxpiEF.js";import"./index-DR_ZhA5S.js";import"./FSCheckbox-Cc0AQpPQ.js";import"./VCheckboxBtn-B9BQsQ8L.js";import"./FSFadeOut-BYrK3E-v.js";import"./FSLoader-C8EXawyW.js";import"./elevation-DRsS3IpH.js";import"./FSRadio-2HCPmXVZ.js";import"./VSelect-CR9gJ2Wc.js";import"./VList-rGPN1D6f.js";import"./border-DAHdZIq2.js";import"./variant-BMOsf8k7.js";import"./VImg-B1d_uma7.js";import"./VMenu-BqdMWdC_.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-DwJEl9sN.js";import"./FSDialogSubmit-BQguFI3b.js";import"./FSDialog-48eoMXP3.js";import"./FSForm-BtbkIiYM.js";import"./FSCalendarTwin-DTOtXg_H.js";import"./useDateFormat-DJYqxELY.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-BcuxNGDC.js";import"./VBtn-CreCWYX8.js";import"./position-D4ew7KAM.js";import"./FSClock-B85YkFd1.js";import"./FSSlider-Deqf5UaG.js";import"./vuetify-CTP8_15k.js";import"./VSlider-CiVqTAWM.js";import"./VSliderTrack-0-w48KTx.js";import"./useConfirmEdit-3mvW__rp.js";import"./FSNumberField-BNQ-L8Vp.js";import"./props-CkbQL5BV.js";import"./useCompositeValue-B0oUM5uh.js";import"./rules-Dvv51j3n.js";import"./time-CMS03Z1L.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const ar={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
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
