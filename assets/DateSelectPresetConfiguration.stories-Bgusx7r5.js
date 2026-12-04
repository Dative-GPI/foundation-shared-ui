import{a as g,b as u}from"./properties-Qw-O9fbT.js";import D from"./FSSwitch-BhOu_jYB.js";import{F as l}from"./FSTermField-2bZByxRP.js";import{F as P}from"./FSSelectDashboardDatePreset-xJMIc1tX.js";import{F as o}from"./FSDateSelectPresetConfiguration-xQ6R_hGx.js";import{s as n}from"./settings.mock-C_Bbmwxm.js";import"./iframe-C6XcUpek.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-CZVQP_Q4.js";import"./useBreakpoints-jluQhiiN.js";import"./useSlots-q4jxVzfx.js";import"./FSCol-D0cfG9wp.js";import"./css-DRrVMwlv.js";import"./FSRow-DTqjarAx.js";import"./useColors-B7w7mNm3.js";import"./useRules-BEprJMJf.js";import"./index-CQnHMG20.js";import"./VDefaultsProvider-CAo0xeaA.js";import"./VInput-C4uvAjLJ.js";import"./VIcon-CP--Ny1S.js";import"./color-tFOZ4N26.js";import"./size-7DzDip6s.js";import"./transition-CmB_j7Dq.js";import"./density-BkucZmPB.js";import"./VSelectionControl-CNGry0FB.js";import"./index-V1uoEC5M.js";import"./VLabel-oNnt0eYQ.js";import"./loader-Cwi_YUaF.js";import"./VProgressLinear-C5RAIKzb.js";import"./intersectionObserver-3urkT1sl.js";import"./anchor-DV1FndHI.js";import"./rounded-BWTlvFTj.js";import"./VProgressCircular-DwdRW7VI.js";import"./FSSelectField-CRAqsBuX.js";import"./FSDialogMenu-Du2tv76z.js";import"./FSCard-CKKbtyWX.js";import"./FSRouterLink-C1FAT5Cs.js";import"./VDialog-MrmjKX-Y.js";import"./VOverlay-BRkUYhCX.js";import"./easing-DY7PVvcf.js";import"./lazy-dbb2aW4f.js";import"./router-DDH90FhI.js";import"./scopeId-BvjwtmQS.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C4wsq7PL.js";import"./FSSlideGroup-B7spHzLT.js";import"./FSButtonNextIcon-CkRyPNOh.js";import"./FSButton-B20F41Dg.js";import"./FSText-ByvVNocT.js";import"./FSIcon-BJ6xlTRl.js";import"./VSlideGroup-CQDjKM_t.js";import"./group-BZ-gnG0e.js";import"./VSlideGroupItem-Bqwoo6bM.js";import"./FSToggleSet-uVJu7AKE.js";import"./FSWrapGroup-B-ZxpfwJ.js";import"./FSBaseField-BGcmCVNx.js";import"./FSTextField-CtG38UfA.js";import"./VTextField-C1F91dtj.js";import"./VField-BWDHCCAA.js";import"./index-CuNRufVb.js";import"./FSCheckbox-BmW6Tfkg.js";import"./VCheckboxBtn-lT74oWI5.js";import"./FSFadeOut-Dpe-S69L.js";import"./FSLoader-CDG58GE4.js";import"./elevation-DRkgCbs_.js";import"./FSRadio-fSTxarwk.js";import"./VSelect-WlgpYCHf.js";import"./VList-BwrI6rR0.js";import"./border-cN0-EFWs.js";import"./variant-D_kav9zF.js";import"./VImg-CSoXHrHq.js";import"./VDivider-Cnr9FD91.js";import"./VMenu-DkO-z7uz.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-DIaKL7rj.js";import"./FSDialogSubmit-tp7fHwPj.js";import"./FSDialog-BidQB0P1.js";import"./FSCalendarTwin-DDSfsrFy.js";import"./useDateFormat-BqL4_dR3.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-CIbxC2cs.js";import"./VBtn-DczEtC81.js";import"./position-BvKAk2lv.js";import"./FSClock-DX7d2hF5.js";import"./FSSlider-hBh1RDgf.js";import"./VSlider-BYfbrb5m.js";import"./VSliderTrack-BupNnJ5E.js";import"./FSNumberField-Bgj5QrKh.js";import"./FSForm-Cxle5Gb2.js";import"./rules-Duu8Wflh.js";import"./time-61J5qwcf.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const mr={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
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
