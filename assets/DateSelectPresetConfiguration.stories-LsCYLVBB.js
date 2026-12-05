import{a as g,b as u}from"./properties-Bh9z9y1n.js";import D from"./FSSwitch-mAluMqPT.js";import{F as l}from"./FSTermField--t5iGqAe.js";import{F as P}from"./FSSelectDashboardDatePreset-Cf0zXg7u.js";import{F as o}from"./FSDateSelectPresetConfiguration-0Xy-OJfd.js";import{s as n}from"./settings.mock-zvPxx_1a.js";import"./iframe-BjKqRKjf.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-CptWd6s3.js";import"./useBreakpoints-DAjHR5jx.js";import"./useSlots-_VsQYTYt.js";import"./FSCol-CCdNWctZ.js";import"./css-CxSVYPaV.js";import"./FSRow-db5Savue.js";import"./useColors-8Q79w0Aq.js";import"./useRules-DJ48aKeo.js";import"./attrs-MHE5gvkP.js";import"./index-DLxzKD-b.js";import"./VDefaultsProvider-p-48zu_S.js";import"./VInput-CHGPHqv7.js";import"./VIcon-BFBF-o8D.js";import"./color-DQV-D7Li.js";import"./size-Dz1OuoDj.js";import"./transition-DYJ_HvHG.js";import"./density-DFlYXXFG.js";import"./VSelectionControl-CGZPy1gn.js";import"./index-7YoCBqbs.js";import"./VLabel-CFp-shOv.js";import"./loader-CbmABDgj.js";import"./VProgressLinear-BhuvWe8g.js";import"./intersectionObserver-CnXGshdi.js";import"./anchor-yCZ_Od4W.js";import"./rounded-ClhruRe4.js";import"./VProgressCircular-BM9FaBBs.js";import"./FSSelectField-FLZbni0Y.js";import"./FSDialogMenu-0RgV_d43.js";import"./FSCard-QsgI82m7.js";import"./FSRouterLink-DR1lI0mp.js";import"./VDialog-BLv1Vj66.js";import"./VOverlay-hGfTeV9J.js";import"./easing-DY7PVvcf.js";import"./lazy-nedrOgTl.js";import"./router-r_MgOrPY.js";import"./scopeId-Dw-daf99.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C2nmxwe8.js";import"./FSSlideGroup-CYz0MAee.js";import"./FSButtonNextIcon-CT3FvmZ0.js";import"./FSButton-C7hepGYw.js";import"./FSText-59EQn7HA.js";import"./FSIcon-DiTzNv1a.js";import"./VSlideGroup-gFlpt_9Z.js";import"./group-B6tWHnpc.js";import"./VSlideGroupItem-CzNvuByq.js";import"./FSToggleSet-OnPsv24d.js";import"./FSWrapGroup-ygtgCwxo.js";import"./FSBaseField-DhCOOgo7.js";import"./FSTextField-pnRmGB5F.js";import"./VTextField-Brq70SAH.js";import"./VField-Cj8DvyzI.js";import"./index-Dx9YzAaq.js";import"./FSCheckbox-Dpwr0o8F.js";import"./VCheckboxBtn-DMPd840T.js";import"./FSFadeOut-rsE1CZRl.js";import"./FSLoader-DTUki_Gf.js";import"./elevation-hXkfG4lr.js";import"./FSRadio-aKFkhZan.js";import"./VSelect-5dwQB3qd.js";import"./VList-BbIEK9ZW.js";import"./border-DpMXtjfv.js";import"./variant-KYUdknnb.js";import"./VImg-C0lXfi3g.js";import"./VMenu-DdrBH4Pw.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-ChdScjgr.js";import"./FSDialogSubmit-BiOBXk9O.js";import"./FSDialog-CILIKuF_.js";import"./FSCalendarTwin-UP-qlgRg.js";import"./useDateFormat-k403Fmas.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-CaHGK8Xi.js";import"./VBtn-BbH5Jp1C.js";import"./position-BGJ0qUhx.js";import"./FSClock-CyUm5QJp.js";import"./FSSlider-Bqnaun93.js";import"./VSlider-D-owhK2m.js";import"./VSliderTrack-DppscXrT.js";import"./FSNumberField-C_8MF1PI.js";import"./props-CkbQL5BV.js";import"./useCompositeValue-BG_rJNUC.js";import"./FSForm-DdjKxDAd.js";import"./rules-CAloxzh3.js";import"./time-BsLgJyQW.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const pr={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
      <FSDateSelectPresetConfiguration
        v-model:useDatePreset="args.useDatePreset"
        v-model:datePresetCode="args.datePresetCode"
        v-model:startDate="args.startDate"
        v-model:endDate="args.endDate"
        v-bind="args"
      />
    `})},t={...d,args:{settings:n,useDatePreset:!1,datePresetCode:"",startDate:"now - 1d",endDate:"now"}},r={...d,args:{settings:n,useDatePreset:!0,datePresetCode:"last-week",startDate:"now - 1d",endDate:"now"}},sr=["CustomDate","UsePreset"];var e,m,i;t.parameters={...t.parameters,docs:{...(e=t.parameters)==null?void 0:e.docs,source:{originalSource:`{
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
}`,...(a=(s=r.parameters)==null?void 0:s.docs)==null?void 0:a.source}}};export{t as CustomDate,r as UsePreset,sr as __namedExportsOrder,pr as default};
