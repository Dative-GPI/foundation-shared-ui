import{a as g,b as u}from"./properties-Qw-O9fbT.js";import D from"./FSSwitch-CWzDogRG.js";import{F as l}from"./FSTermField-CzXi1sWD.js";import{F as P}from"./FSSelectDashboardDatePreset-D6lRj4od.js";import{F as o}from"./FSDateSelectPresetConfiguration-DgR1ZGXS.js";import{s as n}from"./settings.mock-C3ztYxp5.js";import"./iframe-BWkz3moe.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-DNuaPEmR.js";import"./useBreakpoints-B_E0ZNeP.js";import"./useSlots-fY0k5LI2.js";import"./FSCol-DNgwMTem.js";import"./css-DthV2IIm.js";import"./FSRow-BVT90Aq6.js";import"./useColors-BZLP6eyM.js";import"./useRules-CQH34zgf.js";import"./attrs-MHE5gvkP.js";import"./index-CxnwP1z-.js";import"./VDefaultsProvider-DQoZsRbw.js";import"./VInput-CQOh_CcD.js";import"./VIcon-ni9uYMG4.js";import"./color-DNw7zZea.js";import"./size-MudPYcKk.js";import"./transition-Du38m7OC.js";import"./density-D00MT1Gd.js";import"./VSelectionControl-DqnJhW3A.js";import"./index-ChQ5F09q.js";import"./VLabel-DM1p1dGO.js";import"./loader-9F1vTXhP.js";import"./VProgressLinear-D9aOv36K.js";import"./intersectionObserver-C_gYZRgl.js";import"./anchor-BGOO4Sn4.js";import"./rounded-E0l9Ck73.js";import"./VProgressCircular-7Xm89zxN.js";import"./FSSelectField-CE2XjqVU.js";import"./FSDialogMenu-CzsSacQ0.js";import"./FSCard-x9TF_mlB.js";import"./FSRouterLink-BKlGeId2.js";import"./VDialog-CMLC_GJ_.js";import"./VOverlay-DBawod3d.js";import"./easing-DY7PVvcf.js";import"./lazy-CqqP5H-f.js";import"./router-0W64Gj1q.js";import"./scopeId-CJKzNKrK.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-S0c_ghjs.js";import"./FSSlideGroup-CYmEhgtF.js";import"./FSButtonNextIcon-BkGGa_q5.js";import"./FSButton-BWu-75nM.js";import"./FSText-C8cGhKZA.js";import"./FSIcon-DylxsUMw.js";import"./VSlideGroup-CdRwRqKp.js";import"./group-D8bX04xK.js";import"./VSlideGroupItem-jxIzabHs.js";import"./FSToggleSet-CdJ2fcpd.js";import"./FSWrapGroup-CY9gkC0Z.js";import"./FSBaseField-N7mV4Iut.js";import"./FSTextField-Bu7t3PY8.js";import"./VTextField-DuQim-hk.js";import"./VField-QqBXE1kS.js";import"./index-Bd-Te2RF.js";import"./FSCheckbox-K534x01d.js";import"./VCheckboxBtn-CKT2KWPV.js";import"./FSFadeOut-wvefsOxF.js";import"./FSLoader-Cj_cPNHi.js";import"./elevation-BXbr4dMt.js";import"./FSRadio-Bd9gLhbM.js";import"./VSelect-DBurz_rO.js";import"./VList-Bqf-FEKk.js";import"./border-5am16LL9.js";import"./variant-_rBHkymP.js";import"./VImg-l5EkgzGt.js";import"./VMenu-BrOJIzrE.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-CjTURaMh.js";import"./FSDialogSubmit-DOgewYGC.js";import"./FSDialog-zD9xVelr.js";import"./FSCalendarTwin-BBntTF3u.js";import"./useDateFormat-8_gO0fd2.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-BU08thlD.js";import"./VBtn-BrCbN3FO.js";import"./position-CbZ1pH02.js";import"./FSClock-bUs66tfx.js";import"./FSSlider-RILBICj_.js";import"./VSlider-C2tr8Qw_.js";import"./VSliderTrack-C2Uk_DD7.js";import"./FSNumberField-CURWtZJL.js";import"./FSForm-CDdtGDyN.js";import"./rules-ChfIfp38.js";import"./time-CJGUn6gZ.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const mr={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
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
