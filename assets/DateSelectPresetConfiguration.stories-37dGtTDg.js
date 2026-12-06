import{a as g,b as u}from"./properties-Bh9z9y1n.js";import D from"./FSSwitch-CSfzCe55.js";import{F as l}from"./FSTermField-CtqppMGd.js";import{F as P}from"./FSSelectDashboardDatePreset-Bi_-og0o.js";import{F as o}from"./FSDateSelectPresetConfiguration-CX3y72G_.js";import{s as n}from"./settings.mock-P-3vk2CX.js";import"./iframe-Bao-OUmR.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-CTB0u2bP.js";import"./useBreakpoints-DDDHtjoh.js";import"./useSlots-CUugBx_z.js";import"./FSCol-SbtrZ6o0.js";import"./css-DKar_vS8.js";import"./FSRow-CuOoJEzT.js";import"./useColors-Cp5QIfjM.js";import"./useRules-Bb6RMKS4.js";import"./attrs-MHE5gvkP.js";import"./index-DQ9etba8.js";import"./VDefaultsProvider-DmdTxOs3.js";import"./VInput-Cw97jCaM.js";import"./VIcon-Cn-eaUuZ.js";import"./color-DI0vkQ8V.js";import"./size-C7C4LaU-.js";import"./transition-Fuy7__FD.js";import"./density-CN0LT2zM.js";import"./VSelectionControl-In0ShSlr.js";import"./index-Cpy24sHI.js";import"./VLabel-zSl7MVbt.js";import"./loader-DR1JE9xS.js";import"./VProgressLinear-DbgvSCGy.js";import"./intersectionObserver-DGaMNDBi.js";import"./anchor-BrmyqoI7.js";import"./rounded-Cd5QwxpS.js";import"./VProgressCircular-Chfbgu5C.js";import"./FSSelectField-ByJAks0D.js";import"./FSDialogMenu-BIBlUUJt.js";import"./FSCard-EzdnbMrk.js";import"./FSRouterLink-Dv5nvmjp.js";import"./VDialog-jBjntKK6.js";import"./VOverlay-EP7_lMHl.js";import"./easing-DY7PVvcf.js";import"./lazy-Dk1T64JE.js";import"./router-CvR4Pr1D.js";import"./scopeId-Cretrb9o.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-jYHnbbcQ.js";import"./FSSlideGroup-DcWNaZkM.js";import"./FSButtonNextIcon-CUpRrQIt.js";import"./FSButton-3JpaznIr.js";import"./FSText-CukNoJWl.js";import"./FSIcon-DqizC1PF.js";import"./VSlideGroup-2i2Y0TrG.js";import"./group-DkLTWEKd.js";import"./VSlideGroupItem-DshMSwMe.js";import"./FSToggleSet-ChqoEKo4.js";import"./FSWrapGroup-hHTYSIZN.js";import"./FSBaseField-BbSOz2li.js";import"./FSTextField-BZNWBAs9.js";import"./VTextField-C4ZyHKKV.js";import"./VField-DzAPgObk.js";import"./index-BZl4WbYa.js";import"./FSCheckbox-YC3wt3U4.js";import"./VCheckboxBtn-CyhrJNa4.js";import"./FSFadeOut-D7EOxyM8.js";import"./FSLoader-OcbnccS_.js";import"./elevation-Dkr9eXxt.js";import"./FSRadio-aqFTgMzL.js";import"./VSelect-BTAfT0ys.js";import"./VList-C3i2hOlZ.js";import"./border-DA_O84aK.js";import"./variant-B5ExPrKg.js";import"./VImg-CQioRkJR.js";import"./VMenu-DVhGAwnD.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-B3Jz1997.js";import"./FSDialogSubmit-Dz9q0deS.js";import"./FSDialog-Dfk9eg7w.js";import"./FSForm-BGzxQ_sG.js";import"./FSCalendarTwin-uBmAB_62.js";import"./useDateFormat-B5LFD7Tl.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-B2dEFebK.js";import"./VBtn-CtVQTpLJ.js";import"./position-Bgxxz9fE.js";import"./FSClock-DdpN_YYn.js";import"./FSSlider-DxfvYDk6.js";import"./VSlider-9C4qjOSh.js";import"./VSliderTrack-Cq05DWGf.js";import"./useConfirmEdit-CztL0tCi.js";import"./FSNumberField-CychDMfR.js";import"./props-CkbQL5BV.js";import"./useCompositeValue-CI07F9vJ.js";import"./rules-DjD-gGyG.js";import"./time-ZpC19C2_.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const sr={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
      <FSDateSelectPresetConfiguration
        v-model:useDatePreset="args.useDatePreset"
        v-model:datePresetCode="args.datePresetCode"
        v-model:startDate="args.startDate"
        v-model:endDate="args.endDate"
        v-bind="args"
      />
    `})},t={...d,args:{settings:n,useDatePreset:!1,datePresetCode:"",startDate:"now - 1d",endDate:"now"}},r={...d,args:{settings:n,useDatePreset:!0,datePresetCode:"last-week",startDate:"now - 1d",endDate:"now"}},ar=["CustomDate","UsePreset"];var e,m,i;t.parameters={...t.parameters,docs:{...(e=t.parameters)==null?void 0:e.docs,source:{originalSource:`{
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
}`,...(a=(s=r.parameters)==null?void 0:s.docs)==null?void 0:a.source}}};export{t as CustomDate,r as UsePreset,ar as __namedExportsOrder,sr as default};
