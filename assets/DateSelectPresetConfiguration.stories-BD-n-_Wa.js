import{a as g,b as u}from"./properties-Qw-O9fbT.js";import D from"./FSSwitch-CmjK79tE.js";import{F as l}from"./FSTermField-D5f1IvuD.js";import{F as P}from"./FSSelectDashboardDatePreset-BwojpIvs.js";import{F as o}from"./FSDateSelectPresetConfiguration-B09VVG2r.js";import{s as n}from"./settings.mock-DTcbrVXq.js";import"./iframe-DGrE3sco.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-C9ZQ8dZv.js";import"./useBreakpoints-ShZ6aliv.js";import"./useSlots-C5a0tuM-.js";import"./FSCol-B4lut_Yk.js";import"./css-Bz4_iJT-.js";import"./FSRow-Ccnaq1UN.js";import"./useColors-aktergZq.js";import"./useRules-C5gkZ8R5.js";import"./index-CWwdxThY.js";import"./VDefaultsProvider-DUeChZyb.js";import"./VInput-CmJbNFlQ.js";import"./VIcon-B6Rfdn3W.js";import"./color-DsfGJZ6Z.js";import"./size-DTposuRR.js";import"./transition-lEJicoeG.js";import"./density-DyGLdfAA.js";import"./VSelectionControl-C6Fjdpdq.js";import"./index-BzPQW7Tv.js";import"./VLabel-DEzKMAP_.js";import"./loader-C9-5g6D5.js";import"./VProgressLinear-C-aZ_95_.js";import"./intersectionObserver-R5_4huu0.js";import"./anchor-DhP_U-tY.js";import"./rounded-D6dLEKrX.js";import"./VProgressCircular-DMX7k46v.js";import"./FSSelectField-F6QFEtYi.js";import"./FSDialogMenu-DTBUaer_.js";import"./FSCard-BNvHxZT9.js";import"./FSRouterLink-BA5iOh5w.js";import"./VDialog-DtImvBTD.js";import"./VOverlay-Cnb4h0O1.js";import"./easing-DY7PVvcf.js";import"./lazy-DWM--laN.js";import"./router-_AjY-pdN.js";import"./scopeId-Daeg8USE.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DayDqd7v.js";import"./FSSlideGroup-4ok6jlZD.js";import"./FSButtonNextIcon-DNnEGI8p.js";import"./FSButton-CtM9feb2.js";import"./FSText-DPNvdYH1.js";import"./FSIcon-CR-ALsl0.js";import"./VSlideGroup-BCMsx4se.js";import"./group-nORMLEI4.js";import"./VSlideGroupItem-BvmhvPWw.js";import"./FSToggleSet-CmbH95c0.js";import"./FSWrapGroup-BxqswMh2.js";import"./FSBaseField-D_dO2cBO.js";import"./FSTextField-BMvfRZ8P.js";import"./VTextField-YwKa6Hf1.js";import"./VField-wPiBzKt3.js";import"./index-CWr6aFMC.js";import"./FSCheckbox-CgqEEmTd.js";import"./VCheckboxBtn-BYMn3TcE.js";import"./FSFadeOut-jZUJ09kn.js";import"./FSLoader-ofnKdx29.js";import"./elevation-B7lIuU2x.js";import"./FSRadio-Bt4hkpco.js";import"./VSelect-D0yZjIPx.js";import"./VList-vGoe1JmS.js";import"./border-blijoKr6.js";import"./variant-Bl43epWL.js";import"./VImg-DHf39lJ6.js";import"./VDivider-BeWeXihX.js";import"./VMenu-CxaS74po.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-EesZvXvy.js";import"./FSDialogSubmit-q3DmFIPs.js";import"./FSDialog-D_H5ZYs3.js";import"./FSCalendarTwin-JO53KVk3.js";import"./useDateFormat-CYd3a6J5.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-CIbt6mYz.js";import"./VBtn-BA26REih.js";import"./position-D11EMko2.js";import"./FSClock-bcY-h7Z9.js";import"./FSSlider-S7W-i-QA.js";import"./VSlider-DNyxm2Jb.js";import"./VSliderTrack-CH1WBGze.js";import"./FSNumberField-7BX5Fk22.js";import"./FSForm-Bb3Mul8W.js";import"./rules-CJh0hIj2.js";import"./time-CewNuAye.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";import"./dashboards-ttSPVkRQ.js";const ir={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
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
