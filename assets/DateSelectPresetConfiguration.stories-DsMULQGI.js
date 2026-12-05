import{a as g,b as u}from"./properties-Qw-O9fbT.js";import D from"./FSSwitch-pqYz_So7.js";import{F as l}from"./FSTermField-COsAhbcW.js";import{F as P}from"./FSSelectDashboardDatePreset-CFvHRDgT.js";import{F as o}from"./FSDateSelectPresetConfiguration-vUqwroD-.js";import{s as n}from"./settings.mock-D_WoznUU.js";import"./iframe-BEjr9Jrn.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-bth_NFrE.js";import"./useBreakpoints-B1Speyhg.js";import"./useSlots-CjlgMs9k.js";import"./FSCol-MXFGcN6y.js";import"./css-9XU4WNqn.js";import"./FSRow-CidnvX9G.js";import"./useColors-DF2cp--9.js";import"./useRules-ChP5bpfu.js";import"./attrs-MHE5gvkP.js";import"./index-DjJH9mRB.js";import"./VDefaultsProvider-CrejH4xE.js";import"./VInput-CUHRP9Kg.js";import"./VIcon-C5DkFJ4b.js";import"./color-DkzM4BZK.js";import"./size-BgQefr7L.js";import"./transition-D5tC_p1s.js";import"./density-B6Tx7dh6.js";import"./VSelectionControl-C1V2iIuP.js";import"./index-CUDh5PNa.js";import"./VLabel-zgAdmLbW.js";import"./loader-rJH24BLz.js";import"./VProgressLinear-AdVgEZq7.js";import"./intersectionObserver-ChXYUXMg.js";import"./anchor-C-uNoFhf.js";import"./rounded-kbkWuFJ2.js";import"./VProgressCircular-CjyVkpo2.js";import"./FSSelectField-woh5MoT-.js";import"./FSDialogMenu-ZRYAyBEz.js";import"./FSCard-BqR5Ikmn.js";import"./FSRouterLink-BHz7LGRE.js";import"./VDialog-Bdxnjaox.js";import"./VOverlay-Bt2V94JK.js";import"./easing-DY7PVvcf.js";import"./lazy-BJ59rguB.js";import"./router-PYtsBSFe.js";import"./scopeId-J_GceeaT.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DXSdA-11.js";import"./FSSlideGroup-CtrjymAw.js";import"./FSButtonNextIcon-BSkvsezw.js";import"./FSButton-Et_c61wd.js";import"./FSText-Dbmnhgod.js";import"./FSIcon-CsSYTmlT.js";import"./VSlideGroup-CnRGMFk-.js";import"./group-byemQkqw.js";import"./VSlideGroupItem-CVzPEJqN.js";import"./FSToggleSet-C-N-2YUJ.js";import"./FSWrapGroup-D0DIrwAo.js";import"./FSBaseField-D1HAAoFt.js";import"./FSTextField-DMUzqt8O.js";import"./VTextField-DfKRKLn0.js";import"./VField-gPc2gkku.js";import"./index-IKzGsZbb.js";import"./FSCheckbox-1S03vbaH.js";import"./VCheckboxBtn-k4W9JFIp.js";import"./FSFadeOut-CK84LcnF.js";import"./FSLoader-DWQaxJ45.js";import"./elevation-EwNqkIlJ.js";import"./FSRadio-CDVo0AKc.js";import"./VSelect-BsplnJyD.js";import"./VList-CUWKxkby.js";import"./border-C7iYXTwq.js";import"./variant-ttMihVZ3.js";import"./VImg-5iBLpJQd.js";import"./VMenu-DZTQPc5k.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-DP9Mzm8d.js";import"./FSDialogSubmit-Bd9ovCoc.js";import"./FSDialog-DBKOmhh6.js";import"./FSCalendarTwin-BlZqQS7N.js";import"./useDateFormat-D6-mRkx2.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-CsahugRB.js";import"./VBtn-B4aY8RWN.js";import"./position-iviV8G1n.js";import"./FSClock-CqCc2-1q.js";import"./FSSlider-DTmIl35_.js";import"./VSlider-CrI1-GCv.js";import"./VSliderTrack-CEllQilM.js";import"./FSNumberField-CyRl3PR3.js";import"./FSForm-DAonW6Gl.js";import"./rules-OqosP3CD.js";import"./time-BmSfMfAG.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const mr={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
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
