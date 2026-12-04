import{a as g,b as u}from"./properties-Qw-O9fbT.js";import D from"./FSSwitch-Bv8Jz4PE.js";import{F as l}from"./FSTermField-Dpbv2WET.js";import{F as P}from"./FSSelectDashboardDatePreset-BSPfjloK.js";import{F as o}from"./FSDateSelectPresetConfiguration-v2a2qDJz.js";import{s as n}from"./settings.mock-CaAp8Tj8.js";import"./iframe-Mi2eNX2m.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-BB0fkNzc.js";import"./useBreakpoints-C_woxSra.js";import"./useSlots-SJVUhN_d.js";import"./FSCol-BOD_w1bJ.js";import"./css-CPtEQI-m.js";import"./FSRow-DwHOXwQy.js";import"./useColors-ID7wYEyi.js";import"./useRules-C18I3UL8.js";import"./index-DzpMdIL-.js";import"./VDefaultsProvider-D61k8P8W.js";import"./VInput-FfklJrH8.js";import"./VIcon-CALWg0qU.js";import"./color-D0eHgHfR.js";import"./size-Me_OVGVz.js";import"./transition-Bz-WQG0V.js";import"./density-DwCNQOys.js";import"./VSelectionControl-BpvRzSPh.js";import"./index-Ds3Rk0Uz.js";import"./VLabel-USvNaPl3.js";import"./loader-hGVh0Fuq.js";import"./VProgressLinear-CG-KPv0d.js";import"./intersectionObserver-CjPH3Pov.js";import"./anchor-q-uUiDsq.js";import"./rounded-SLYbuqW-.js";import"./VProgressCircular-BxvNHW1P.js";import"./FSSelectField-I0zNTr4X.js";import"./FSDialogMenu-15kfPiBA.js";import"./FSCard-Bi3yHnRH.js";import"./FSRouterLink-rgKTqnzA.js";import"./VDialog-C6ZvKHkL.js";import"./VOverlay-IHTCszhz.js";import"./easing-DY7PVvcf.js";import"./lazy-CkC6JbMR.js";import"./router-BfjfGIyX.js";import"./scopeId-BBUTI6pF.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DVzKEBXs.js";import"./FSSlideGroup-CbOkHVP7.js";import"./FSButtonNextIcon-CECgl4fe.js";import"./FSButton-AWxWEMZe.js";import"./FSText-nAnQandJ.js";import"./FSIcon-y6WkFsx5.js";import"./VSlideGroup-Ojf8MK3G.js";import"./group-1Segt5IE.js";import"./VSlideGroupItem-De83fOls.js";import"./FSToggleSet-B153jJ9I.js";import"./FSWrapGroup-oKRmQDal.js";import"./FSBaseField-hVnOEn1q.js";import"./FSTextField-D4hvv6fX.js";import"./VTextField--2PEycw0.js";import"./VField-J2ehurFp.js";import"./index-KutvwFBR.js";import"./FSCheckbox-DJYKeBtY.js";import"./VCheckboxBtn-BghAVlKL.js";import"./FSFadeOut-BFFTSpvg.js";import"./FSLoader-Bh-xRumn.js";import"./elevation-DkMsEqSF.js";import"./FSRadio-HWrygArH.js";import"./VSelect-DGzIuHYC.js";import"./VList-DOtVLmS1.js";import"./border-DYxzXx1r.js";import"./variant-C74Ubfkk.js";import"./VImg-B6n46JUy.js";import"./VDivider-CIUYZiS9.js";import"./VMenu-BxHhIivw.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-Csb1dsY1.js";import"./FSDialogSubmit-kY0ayqfw.js";import"./FSDialog-CPo28q0K.js";import"./FSCalendarTwin-YmNL1nCV.js";import"./useDateFormat-0wJUjE-G.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-CTLkmuqU.js";import"./VBtn-Y9b4XKRs.js";import"./position-DXF1JlLo.js";import"./FSClock-kBKXXsAm.js";import"./FSSlider-Dy4etdRv.js";import"./VSlider-DdISUctl.js";import"./VSliderTrack-DQgCm5k9.js";import"./FSNumberField-BJVho2aT.js";import"./FSForm-CD6mJN76.js";import"./rules-BEFElvYU.js";import"./time-D-l-SdYT.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const mr={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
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
