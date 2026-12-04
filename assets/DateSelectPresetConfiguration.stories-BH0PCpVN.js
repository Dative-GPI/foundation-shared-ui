import{a as g,b as u}from"./properties-Qw-O9fbT.js";import D from"./FSSwitch-Dq2zEyhw.js";import{F as l}from"./FSTermField-BDGKExs_.js";import{F as P}from"./FSSelectDashboardDatePreset-CUSEGrMI.js";import{F as o}from"./FSDateSelectPresetConfiguration-HgyhqD7b.js";import{s as n}from"./settings.mock-DTcbrVXq.js";import"./iframe-BA_5j3Yx.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-B4FaiMu-.js";import"./useBreakpoints-D9vy3l3Y.js";import"./useSlots-198ZAz2t.js";import"./FSCol-DsQBcOF1.js";import"./css-BG3pk8St.js";import"./FSRow-DXg4tkDj.js";import"./useColors-DoMEMiiA.js";import"./useRules-ilGMijOd.js";import"./index-BKzF_qPE.js";import"./VDefaultsProvider-B9PItuzT.js";import"./VInput-PIBurckS.js";import"./VIcon-cOSes0AN.js";import"./color-D0naL10Y.js";import"./size-CIMC8sfB.js";import"./transition-D8CuXEPr.js";import"./density-CwoznOpw.js";import"./VSelectionControl-0IHuryyM.js";import"./index-CMzvHKHp.js";import"./VLabel-ClZrJ-dm.js";import"./loader-N-DgLuGw.js";import"./VProgressLinear-5SaN0y5Y.js";import"./intersectionObserver-BPbDnlb2.js";import"./anchor-BH1qGRT6.js";import"./rounded-FgSGa9rN.js";import"./VProgressCircular-C_aG1KR6.js";import"./FSSelectField-DrCtlwnq.js";import"./FSDialogMenu-BgQ2Rglg.js";import"./FSCard-lj7OQw6v.js";import"./FSRouterLink-BYy7ekAH.js";import"./VDialog-C4B9kc5o.js";import"./VOverlay-CRZbzWX5.js";import"./easing-DY7PVvcf.js";import"./lazy-ChmA0NFJ.js";import"./router-DZE3r695.js";import"./scopeId-DoDtofjg.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DRNlfdWm.js";import"./FSSlideGroup-COLyeAiC.js";import"./FSButtonNextIcon-CtpdBpVC.js";import"./FSButton-KNHNJCt6.js";import"./FSText-D7oq31NB.js";import"./FSIcon-VHWSg40z.js";import"./VSlideGroup-BLW3G-H1.js";import"./group-DfpjW3zB.js";import"./VSlideGroupItem-LwcG536P.js";import"./FSToggleSet-CrmvYCAB.js";import"./FSWrapGroup-VVMRxZQ6.js";import"./FSBaseField-BqsZ3yfA.js";import"./FSTextField-CfNRjohq.js";import"./VTextField-9mVyUoo_.js";import"./VField-D-JQiGZd.js";import"./index-B8NMjeEA.js";import"./FSCheckbox-f3s3G2KI.js";import"./VCheckboxBtn-CMcM03Ph.js";import"./FSFadeOut-D_aY6XOv.js";import"./FSLoader-B5BUhDEP.js";import"./elevation-ElXkXt10.js";import"./FSRadio-gHQ-ylu4.js";import"./VSelect-6cULGaKs.js";import"./VList-BtsohZTT.js";import"./border-ehC9FR05.js";import"./variant-D0RrrqNC.js";import"./VImg-NchEJ6yF.js";import"./VDivider-B8gh4fHe.js";import"./VMenu-uGQ08lLr.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-EK6lutlp.js";import"./FSDialogSubmit-DX7v-bQC.js";import"./FSDialog-DDis1LZv.js";import"./FSCalendarTwin-BOAFgm4B.js";import"./useDateFormat-CSG9dFK0.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-DXqXwWLA.js";import"./VBtn-D-LhJ3dz.js";import"./position-DEQ_0uLx.js";import"./FSClock-BWfeZ-3A.js";import"./FSSlider-TVZ6Ng-I.js";import"./VSlider-rdjvjGsf.js";import"./VSliderTrack-BW8mjQu6.js";import"./FSNumberField-DJOlcFaK.js";import"./FSForm-BW20bAAP.js";import"./rules-D0fAihRB.js";import"./time-Bx5qGCzd.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";import"./dashboards-ttSPVkRQ.js";const ir={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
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
