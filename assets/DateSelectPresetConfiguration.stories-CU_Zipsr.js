import{a as g,b as u}from"./properties-Qw-O9fbT.js";import D from"./FSSwitch-B3May0Ik.js";import{F as l}from"./FSTermField-Bq8KkGdJ.js";import{F as P}from"./FSSelectDashboardDatePreset-CtamnIUo.js";import{F as o}from"./FSDateSelectPresetConfiguration-We_wm90g.js";import{s as n}from"./settings.mock-Bhr2C2uZ.js";import"./iframe-B8YepOro.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-CziVWfZl.js";import"./useBreakpoints-XKpBvjrG.js";import"./useSlots-CRV3_pPB.js";import"./FSCol-BvyOe-yP.js";import"./css-BnW3eQ5r.js";import"./FSRow-CiLrY2wG.js";import"./useColors-B6TlYfGH.js";import"./useRules-BufYHsl4.js";import"./attrs-MHE5gvkP.js";import"./index-D66PGx9_.js";import"./VDefaultsProvider-DLTru_BU.js";import"./VInput-CI6pL4Fs.js";import"./VIcon-D-RiFyjn.js";import"./color-CUj4VDfd.js";import"./size-CamllrmH.js";import"./transition-ConSulZV.js";import"./density--4t82qc_.js";import"./VSelectionControl-NXY81Iaz.js";import"./index-DMotR1rk.js";import"./VLabel-DfuMeJEv.js";import"./loader-QrjOrM-r.js";import"./VProgressLinear-B90HPMf_.js";import"./intersectionObserver-A8LIiICj.js";import"./anchor-Cbs8B6hd.js";import"./rounded-CmagqhO7.js";import"./VProgressCircular-DlpKDaJe.js";import"./FSSelectField-CVMpxGxo.js";import"./FSDialogMenu-C_Elt5xH.js";import"./FSCard-CLFG7mfo.js";import"./FSRouterLink-DGi3i_jk.js";import"./VDialog-R83M-T6D.js";import"./VOverlay-BBqEdeCf.js";import"./easing-DY7PVvcf.js";import"./lazy-mnF_dDUX.js";import"./router-DSFsmOgy.js";import"./scopeId-DgEbyaWM.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-BTiTQNJF.js";import"./FSSlideGroup-BKLEguuS.js";import"./FSButtonNextIcon-Cz1TexF9.js";import"./FSButton-n08zyHoS.js";import"./FSText-Cn0lP3yO.js";import"./FSIcon-DKZEoRu2.js";import"./VSlideGroup-BvOfKodl.js";import"./group-CxM5OJRx.js";import"./VSlideGroupItem-CCTkl_Ut.js";import"./FSToggleSet-D9oHNVz-.js";import"./FSWrapGroup-C9vVX5iy.js";import"./FSBaseField-C6KCvYAE.js";import"./FSTextField-BUn0FN5x.js";import"./VTextField-DF05eOPi.js";import"./VField-0WP9AGOJ.js";import"./index-8DiCeQLw.js";import"./FSCheckbox-BcPMfl2P.js";import"./VCheckboxBtn-y5RZWRNz.js";import"./FSFadeOut-DL-LxH1P.js";import"./FSLoader-XUGGupGj.js";import"./elevation-BvmG6Eal.js";import"./FSRadio-DJ65oDhX.js";import"./VSelect-CCRgCEhb.js";import"./VList-mskF_hoM.js";import"./border-EFjuCKA6.js";import"./variant-B2xcEujI.js";import"./VImg-BaDURwT1.js";import"./VMenu-CGScAQoy.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-CTShPTl1.js";import"./FSDialogSubmit-B8RWdxuq.js";import"./FSDialog-BFISUG8i.js";import"./FSCalendarTwin-BBmw-sl9.js";import"./useDateFormat-Bi66CRu_.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-WHq76ozO.js";import"./VBtn-D4-zC13p.js";import"./position-CmwinQ3l.js";import"./FSClock-4TwWfECB.js";import"./FSSlider-BQ5tlhlx.js";import"./VSlider-dsDDzhmF.js";import"./VSliderTrack-CWnJ4xky.js";import"./FSNumberField-XdZDe8GM.js";import"./FSForm-BZk2nJuw.js";import"./rules-DwLTMpdw.js";import"./time-C4NBdiXF.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const mr={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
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
