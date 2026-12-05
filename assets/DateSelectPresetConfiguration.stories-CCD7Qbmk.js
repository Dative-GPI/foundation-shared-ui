import{a as g,b as u}from"./properties-Bh9z9y1n.js";import D from"./FSSwitch-Dy4CHwJa.js";import{F as l}from"./FSTermField-BdJSbiDR.js";import{F as P}from"./FSSelectDashboardDatePreset-MGYwOVK8.js";import{F as o}from"./FSDateSelectPresetConfiguration-2Bp2eO3I.js";import{s as n}from"./settings.mock-R12sM8LK.js";import"./iframe-CTGJ999y.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-DjgYHPTN.js";import"./useBreakpoints-D8HUYyiC.js";import"./useSlots-Ddz-sUtT.js";import"./FSCol-CyzNIZtc.js";import"./css-IlWIxs4w.js";import"./FSRow-CLxBRoty.js";import"./useColors-DMbWQhWE.js";import"./useRules-CErDn-1w.js";import"./attrs-MHE5gvkP.js";import"./index-BI76OI2z.js";import"./VDefaultsProvider-B0zUP4vD.js";import"./VInput-OrlgBXV-.js";import"./VIcon-sFfiDdBu.js";import"./color-CrtKpKh_.js";import"./size-EMVy5Yhj.js";import"./transition-tS_9Udhu.js";import"./density-DuAIjBIs.js";import"./VSelectionControl-DRGMBADs.js";import"./index-B-ZQox0K.js";import"./VLabel-mndI3ltD.js";import"./loader-C4YuPl3o.js";import"./VProgressLinear-Dsi52Kp0.js";import"./intersectionObserver-CRRJyIGA.js";import"./anchor-DfzNPNkh.js";import"./rounded-D3Z7T7lV.js";import"./VProgressCircular-CNqPFnao.js";import"./FSSelectField-Cy9BkzD9.js";import"./FSDialogMenu-CsDV6v7V.js";import"./FSCard-hSklYW75.js";import"./FSRouterLink-BCp2XJD5.js";import"./VDialog-jcMHEpwC.js";import"./VOverlay-CfVoqppg.js";import"./easing-DY7PVvcf.js";import"./lazy-DBWlOFNv.js";import"./router-DeCoamTe.js";import"./scopeId-DpCZgRWV.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DKwObtlr.js";import"./FSSlideGroup-GnR-cfFw.js";import"./FSButtonNextIcon-CKnNIaea.js";import"./FSButton-D-Lpw9Qj.js";import"./FSText-DyHD-Cuu.js";import"./FSIcon-DBs46x4g.js";import"./VSlideGroup-Co-hwGYY.js";import"./group-Dw12Lgju.js";import"./VSlideGroupItem-CjDatIFR.js";import"./FSToggleSet-CFmthXWd.js";import"./FSWrapGroup-D-tBdWYZ.js";import"./FSBaseField-BiDNsAMQ.js";import"./FSTextField-seKhnypE.js";import"./VTextField-sq3WGqSj.js";import"./VField-L6T5yIEm.js";import"./index-C1DMMsgz.js";import"./FSCheckbox-C_wQJrZ5.js";import"./VCheckboxBtn-D2N3aDfz.js";import"./FSFadeOut-DyhT_Iqj.js";import"./FSLoader-ByKUGuPb.js";import"./elevation-CHOzWQ59.js";import"./FSRadio-BY_rwNXz.js";import"./VSelect-QwCruI6O.js";import"./VList-D8MowK1t.js";import"./border-CrIG6yb7.js";import"./variant-DVY32myd.js";import"./VImg-BhO_DhkL.js";import"./VMenu-DNPCrgL-.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-zHdhV0hV.js";import"./FSDialogSubmit-BocSl-88.js";import"./FSDialog-DbvnPVLM.js";import"./FSCalendarTwin-7MD0Ih15.js";import"./useDateFormat-BI5kR4Zi.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-CuxQpCNU.js";import"./VBtn-BfXk30cC.js";import"./position-Bb-wFA7S.js";import"./FSClock-7LDR2cPJ.js";import"./FSSlider-CRET31HA.js";import"./VSlider-DQ1q0pVr.js";import"./VSliderTrack-C89g-OYW.js";import"./FSNumberField-BUy21iI5.js";import"./props-CkbQL5BV.js";import"./FSForm-CNMCdMcU.js";import"./rules-C9HHJbyX.js";import"./time-BrMuWCC_.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const ir={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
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
