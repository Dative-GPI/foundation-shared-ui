import{a as g,b as u}from"./properties-BMq2UD_t.js";import D from"./FSSwitch-DMdFf443.js";import{F as l}from"./FSTermField-Dh46zFaG.js";import{F as P}from"./FSSelectDashboardDatePreset-B-FKqZAh.js";import{F as o}from"./FSDateSelectPresetConfiguration-gI1DOdpS.js";import{s as n}from"./settings.mock-rtcnTkD3.js";import"./iframe-CBSP965r.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-YX63x6Ec.js";import"./useSlots-CoufHin3.js";import"./useTextFonts-C3Na6Fk5.js";import"./useBreakpoints-5qf3p28L.js";import"./FSCol-C6hAAl5_.js";import"./css-CZjRhrIJ.js";import"./FSRow-BKKDkAVt.js";import"./useColors-B9Ga33B2.js";import"./useRules-DHEvbS3S.js";import"./attrs-MHE5gvkP.js";import"./index-DMtYqd5e.js";import"./VDefaultsProvider-BJhUJ9cQ.js";import"./VInput-BVzWMLQy.js";import"./VIcon-DdkXg_v-.js";import"./color-D1yWOD9O.js";import"./size-BueL-okc.js";import"./transition-DHheypKH.js";import"./density-2fyjpbgA.js";import"./VSelectionControl-DPXMyEEO.js";import"./index-ALzfwDaQ.js";import"./VLabel-BOd7wQti.js";import"./loader-6RlyesZp.js";import"./VProgressLinear-CtWTcz5x.js";import"./intersectionObserver-C9Rszfpe.js";import"./anchor-CcvQLfZ_.js";import"./rounded-CvjzUscB.js";import"./VProgressCircular-PvWtt3gy.js";import"./FSSelectField-XJdEN-k1.js";import"./FSDialogMenu-hwPkcA2U.js";import"./FSCard-Du7tz7Zp.js";import"./FSRouterLink-BSvu3ADS.js";import"./VDialog-B7LUOe3Y.js";import"./VOverlay-HjrGNQ60.js";import"./easing-DY7PVvcf.js";import"./lazy-BJeLx-0v.js";import"./router-Bz2Ev0be.js";import"./scopeId-DtteNiQB.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-zJH15o0d.js";import"./FSSlideGroup-CfR2b6Zk.js";import"./FSButtonNextIcon-oIxmMABG.js";import"./FSButton-CYG9BlzJ.js";import"./FSText-al-eTlJz.js";import"./FSIcon-BX4CHYfq.js";import"./VSlideGroup-BHwcKWNJ.js";import"./group-CgvxjNTS.js";import"./VSlideGroupItem-BLzbx9_T.js";import"./FSToggleSet-LhM5myRm.js";import"./FSWrapGroup-DAG8KBSw.js";import"./FSBaseField-iElY2A4s.js";import"./FSTextField-bvyGMNxG.js";import"./VTextField-NL2NxOef.js";import"./VField-BmagWA9R.js";import"./index-CtBmc7AS.js";import"./FSCheckbox-Bzy5CU0a.js";import"./VCheckboxBtn-WYe6H9eF.js";import"./FSFadeOut-YGyWmHQL.js";import"./FSLoader-DZ4iOeM7.js";import"./elevation-DcLv3nwd.js";import"./FSRadio-BFgghQEm.js";import"./VSelect-wYGUmG8B.js";import"./VList-BAgZ15fx.js";import"./border-Dy1r9YLN.js";import"./variant-DDZTu_MN.js";import"./VImg-CfkcXqpR.js";import"./VMenu-bmi8pWVg.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-DY5G-Z1J.js";import"./FSDialogSubmit-C4TFCErR.js";import"./FSDialog-BymzCjYf.js";import"./FSForm-BOfTTpAW.js";import"./FSCalendarTwin-B27vgW2m.js";import"./useDateFormat-BlSuDAB4.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-jG-W2SwW.js";import"./VBtn-B1elGo8u.js";import"./position-DsqrBImv.js";import"./FSClock-DZ9c0yc8.js";import"./FSSlider-Y9mGNjmR.js";import"./VSlider-BoSyL1HE.js";import"./VSliderTrack-9GuV5qjD.js";import"./useConfirmEdit-CDptxxA3.js";import"./FSNumberField-DVUcXYdq.js";import"./props-CkbQL5BV.js";import"./useCompositeValue-Bja54LDy.js";import"./rules-COZPApQQ.js";import"./time-BeW6KA-g.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const ar={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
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
