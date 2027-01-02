import{a as g,b as u}from"./properties-BMq2UD_t.js";import D from"./FSSwitch-CIfuJno2.js";import{F as l}from"./FSTermField-KAwIQOz2.js";import{F as P}from"./FSSelectDashboardDatePreset-Dzw0JqOQ.js";import{F as o}from"./FSDateSelectPresetConfiguration-B0zdbxqA.js";import{s as n}from"./settings.mock-DP3Il-p2.js";import"./iframe-DMYeYGUI.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-x0yq0j6-.js";import"./useSlots-B3T6hWKP.js";import"./useTextFonts-Ct4rkgZa.js";import"./useBreakpoints-BF_J-0dC.js";import"./FSCol-BAoOJJGY.js";import"./css-BLbJ5VdS.js";import"./FSRow-C_o03QhH.js";import"./useColors-DPZe6YlA.js";import"./useRules-C1gKk26w.js";import"./attrs-MHE5gvkP.js";import"./index-CpWU_abl.js";import"./VDefaultsProvider-Cyb3hRku.js";import"./VInput-DZksS4DW.js";import"./VIcon-BdErpwYE.js";import"./color-pvObJoDH.js";import"./size-CWiToH8d.js";import"./transition-DgG61vSp.js";import"./density-bXHmPrqM.js";import"./VSelectionControl-JffH0eCp.js";import"./index-BSYlTBKE.js";import"./VLabel-A79vZljK.js";import"./loader-S--ZLSFc.js";import"./VProgressLinear-DNccTdjZ.js";import"./intersectionObserver-CPraYNp9.js";import"./anchor-BY-X7c2p.js";import"./rounded-BH-_3Qwa.js";import"./VProgressCircular-tUgnyFMv.js";import"./FSSelectField-BVcvOcSk.js";import"./FSDialogMenu-CEwevAbt.js";import"./FSCard-BT4pBvj7.js";import"./FSRouterLink-BAtKjC-j.js";import"./VDialog-DGvQS_6q.js";import"./VOverlay-BU23YekE.js";import"./easing-DY7PVvcf.js";import"./lazy-BMi9WkTF.js";import"./router-DbTamx6a.js";import"./scopeId-DKvIwVra.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-BwFOtVkb.js";import"./FSSlideGroup-DQMZPUqQ.js";import"./FSButtonNextIcon-DK23asq4.js";import"./FSButton-ByS4w4re.js";import"./FSText-DtkbyUf5.js";import"./FSIcon-BOJAtHr8.js";import"./VSlideGroup-trmmPi5N.js";import"./group-wHAUaqiu.js";import"./VSlideGroupItem-GjbaJINH.js";import"./FSToggleSet-C0Aunw5S.js";import"./FSWrapGroup-DaM_tMpK.js";import"./FSBaseField-B_yJFUU3.js";import"./FSTextField-BtIgteeK.js";import"./VTextField-CDFGwWVn.js";import"./VField-JoPUEgRG.js";import"./index-ChzSqQ1s.js";import"./FSCheckbox-YALrUOol.js";import"./VCheckboxBtn-yqYqXgdS.js";import"./FSFadeOut-jxmk5c1m.js";import"./FSLoader-CQtu96Rq.js";import"./elevation-yPmQR0yC.js";import"./FSRadio--Zbjwd4D.js";import"./VSelect-D1_2wJq0.js";import"./VList-FIqIgGLx.js";import"./border-BD0_9vYZ.js";import"./variant-B6DrS7vZ.js";import"./VImg-DJXOUpAT.js";import"./VMenu-DfmMXha7.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-DsU6s4VO.js";import"./FSDialogSubmit-B0vmZR-d.js";import"./FSDialog-BQj-A4NX.js";import"./FSForm-BtHZTrGa.js";import"./FSCalendarTwin-M-3_FPVJ.js";import"./useDateFormat-Co9FU49c.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-abnOcVIS.js";import"./VBtn-CrDp_ciy.js";import"./position-DfA27yTV.js";import"./FSClock-CKuIs4r5.js";import"./FSSlider-QFz1fMXj.js";import"./VSlider-BfI8PZxw.js";import"./VSliderTrack-CypMNOIj.js";import"./useConfirmEdit-BL0KTe--.js";import"./FSNumberField-Diw_qVkF.js";import"./props-CkbQL5BV.js";import"./useCompositeValue-yre2O-YH.js";import"./rules-BL1-4wYM.js";import"./time-fh2McBJh.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const ar={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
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
