import{a as g,b as u}from"./properties-Qw-O9fbT.js";import D from"./FSSwitch-DPWOJlcU.js";import{F as l}from"./FSTermField-D5eYeXtK.js";import{F as P}from"./FSSelectDashboardDatePreset-CEhVkwYY.js";import{F as o}from"./FSDateSelectPresetConfiguration-DwwkY1lI.js";import{s as n}from"./settings.mock-DEKWQ9jc.js";import"./iframe-Cj2ttLEu.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-DOE4Ga_2.js";import"./useBreakpoints-AKP3XcxB.js";import"./useSlots-BCLRn2H4.js";import"./FSCol-DHHZv121.js";import"./css-DsfpuPmX.js";import"./FSRow-BSlmTsCq.js";import"./useColors-nOdo2XZ2.js";import"./useRules-BLoUbczm.js";import"./attrs-MHE5gvkP.js";import"./index-CrqLqI5l.js";import"./VDefaultsProvider-tu-Vxr-2.js";import"./VInput-BkF0QTdO.js";import"./VIcon-CWaX5SSm.js";import"./color-Bv9JFTUI.js";import"./size-Bbp2depq.js";import"./transition-CN7hegjx.js";import"./density-Dm6Mlz-a.js";import"./VSelectionControl-ZxFsSXB6.js";import"./index-BUVokY3D.js";import"./VLabel-Cf7YjJ7N.js";import"./loader-Cbg3Y0Vf.js";import"./VProgressLinear-RvPbLduh.js";import"./intersectionObserver-Dj6ccKpx.js";import"./anchor-CQvTtae8.js";import"./rounded-v9l-in7i.js";import"./VProgressCircular-Dhcfg2kl.js";import"./FSSelectField-QJuFjnOF.js";import"./FSDialogMenu-BDoQNSQE.js";import"./FSCard-CxEDYwGB.js";import"./FSRouterLink-BFYwQFcw.js";import"./VDialog-CqBMPX7-.js";import"./VOverlay-z2HSrnNE.js";import"./easing-DY7PVvcf.js";import"./lazy-CGIAKWhl.js";import"./router-BZm7qkai.js";import"./scopeId-CG86n1Mt.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-dTKbjZ-1.js";import"./FSSlideGroup-D5elD6ZD.js";import"./FSButtonNextIcon-DHVwtzjq.js";import"./FSButton-rojmkbRL.js";import"./FSText-CsyEJBoc.js";import"./FSIcon-BBsQHmYN.js";import"./VSlideGroup-DJN6PIG2.js";import"./group-BBzqqZdw.js";import"./VSlideGroupItem-CAnppEGw.js";import"./FSToggleSet-BTK0xCRg.js";import"./FSWrapGroup-B6uuRrjx.js";import"./FSBaseField-Dr0Q4XzG.js";import"./FSTextField-Dg_5M2MH.js";import"./VTextField-1tIGNa-i.js";import"./VField-CsCQsDzP.js";import"./index-BbGajGbl.js";import"./FSCheckbox-k4OsyMXy.js";import"./VCheckboxBtn-DdyRYrFv.js";import"./FSFadeOut-A_NF1uyt.js";import"./FSLoader-B_kONFug.js";import"./elevation-DFd_OhsK.js";import"./FSRadio-BUPEtPTQ.js";import"./VSelect-BkwuCpOB.js";import"./VList-anxP2ZfH.js";import"./border-Bc8JJ6yi.js";import"./variant-CycCFDKT.js";import"./VImg-CY5Q6A1W.js";import"./VDivider-dVqls8K9.js";import"./VMenu-CVjtczrw.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-BzeYWyUd.js";import"./FSDialogSubmit-Dm6pSc4x.js";import"./FSDialog-D9MumRox.js";import"./FSCalendarTwin-BnEu0TuV.js";import"./useDateFormat-DM8lWumx.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-nt8weUDM.js";import"./VBtn-D8YmihV8.js";import"./position-BcLJ4qTf.js";import"./FSClock-C_JxVxxg.js";import"./FSSlider-C2I__ohs.js";import"./VSlider-BI_nMDyN.js";import"./VSliderTrack-DuQd69Nh.js";import"./FSNumberField-4abkYlNP.js";import"./FSForm-BG7dAxZI.js";import"./rules-Cdk9DLJR.js";import"./time-CvkhM9MF.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const ir={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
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
