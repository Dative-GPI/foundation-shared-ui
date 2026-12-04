import{a as g,b as u}from"./properties-Qw-O9fbT.js";import D from"./FSSwitch-DJpkFyJH.js";import{F as l}from"./FSTermField-bPfiY3AW.js";import{F as P}from"./FSSelectDashboardDatePreset-Cfw_bkFf.js";import{F as o}from"./FSDateSelectPresetConfiguration-DABF4EKE.js";import{s as n}from"./settings.mock-DTcbrVXq.js";import"./iframe-DXtIDDGi.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-Bp9Bjgpc.js";import"./useBreakpoints-NU2m1vFX.js";import"./useSlots-DAYNJ7Da.js";import"./FSCol-Xbj7V-5e.js";import"./css-J5INed-7.js";import"./FSRow-BXvpFw5b.js";import"./useColors-DbidNPa-.js";import"./useRules-A47m6nC8.js";import"./index-KqrmgjWc.js";import"./VDefaultsProvider-DH5p6Q02.js";import"./VInput-B-gvObcH.js";import"./VIcon-CWz0YBAd.js";import"./color-CiZNKEHW.js";import"./size-BYy0uziP.js";import"./transition-9tt8Ko_E.js";import"./density-DjRrwrpK.js";import"./VSelectionControl-ByepaX_0.js";import"./index-Dphu82nd.js";import"./VLabel-rvESlPiW.js";import"./loader-B4YLcC0o.js";import"./VProgressLinear-gGu_iJU0.js";import"./intersectionObserver-DE_1t0jw.js";import"./anchor-DI7QqZxQ.js";import"./rounded-CS5t-qw8.js";import"./VProgressCircular-C78jtxRu.js";import"./FSSelectField-CznRtfGL.js";import"./FSDialogMenu-DKbIWEV3.js";import"./FSCard-C4Y7iaLs.js";import"./FSRouterLink-CJmS8FXl.js";import"./VDialog-ICFWMGEV.js";import"./VOverlay-DX98QLj3.js";import"./easing-DY7PVvcf.js";import"./lazy-B4swKXLK.js";import"./router-CtsEK4aj.js";import"./scopeId-DehnU50u.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DtvWpDVb.js";import"./FSSlideGroup-BPOte5xP.js";import"./FSButtonNextIcon-BF_SISD9.js";import"./FSButton-k88LjDrh.js";import"./FSText-CvrXZ9l8.js";import"./FSIcon-DgFNltrl.js";import"./VSlideGroup-D9-qW5T3.js";import"./group-CNg0JH4X.js";import"./VSlideGroupItem-CsKMfk6q.js";import"./FSToggleSet-Caj-GfYO.js";import"./FSWrapGroup-BeRpXehG.js";import"./FSBaseField-CicpQd_5.js";import"./FSTextField-ucnxP3l7.js";import"./VTextField-Dn2cPFL2.js";import"./VField-D0HKL7t8.js";import"./index-Cb9y5HRs.js";import"./FSCheckbox-B9B1ZIkD.js";import"./VCheckboxBtn-C0FTrVqY.js";import"./FSFadeOut-Ch8GedMV.js";import"./FSLoader-BTXtLmr3.js";import"./elevation-BvyDh-WW.js";import"./FSRadio-BIuu5fZv.js";import"./VSelect-DM1zgbBq.js";import"./VList-BngKTfiz.js";import"./border-BfjkqN4K.js";import"./variant-CHfqLUYb.js";import"./VImg-D62Dk3q8.js";import"./VDivider-2ctvbiWL.js";import"./VMenu-CSooX7s1.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-Cm9kH3wA.js";import"./FSDialogSubmit-BbcpWwja.js";import"./FSDialog-DFRzElhV.js";import"./FSCalendarTwin-BxOrYJUS.js";import"./useDateFormat-TEzOQ1Eo.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-CP7j-DJe.js";import"./VBtn-DLe-xWoa.js";import"./position-sG3bcYow.js";import"./FSClock-CzZDO8Up.js";import"./FSSlider-Cc7ObNkN.js";import"./VSlider-BaNdcp4F.js";import"./VSliderTrack-BsNuFHJ1.js";import"./FSNumberField-D9hAfpaA.js";import"./FSForm-8dKsJ5yc.js";import"./rules-CxxbxMpd.js";import"./time-0W_jLT-5.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";import"./dashboards-ttSPVkRQ.js";const ir={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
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
