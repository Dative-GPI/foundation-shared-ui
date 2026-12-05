import{a as g,b as u}from"./properties-Qw-O9fbT.js";import D from"./FSSwitch-tm_kxAcM.js";import{F as l}from"./FSTermField-JwjrJHGL.js";import{F as P}from"./FSSelectDashboardDatePreset-DDGTEjIN.js";import{F as o}from"./FSDateSelectPresetConfiguration-G5QKozEV.js";import{s as n}from"./settings.mock-Ba3AksgM.js";import"./iframe-BLABslcA.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-C-67PSUF.js";import"./useBreakpoints-DEKJD3yG.js";import"./useSlots-o1z9LVjW.js";import"./FSCol-DiPaTAkA.js";import"./css-BShYoEb2.js";import"./FSRow-BXWANU1p.js";import"./useColors-B_RR8NxV.js";import"./useRules-u74hfuQ2.js";import"./attrs-MHE5gvkP.js";import"./index-bkX_RLxa.js";import"./VDefaultsProvider-CFkVDe4h.js";import"./VInput-L9ZyA0n9.js";import"./VIcon-GTk-gYnb.js";import"./color-B0QKD4bL.js";import"./size-NJfOwu-k.js";import"./transition-CNQ9Vglj.js";import"./density-C8-U44e3.js";import"./VSelectionControl-CvhkjUWg.js";import"./index-ImEa95Qn.js";import"./VLabel-LUv6YQrx.js";import"./loader-2NQ5w6tM.js";import"./VProgressLinear-DbY5UScF.js";import"./intersectionObserver-BeJaePnW.js";import"./anchor-BJnWncwy.js";import"./rounded-COCIalTU.js";import"./VProgressCircular-CxhHH9LR.js";import"./FSSelectField-Uv0nZNTo.js";import"./FSDialogMenu-BfATSDMR.js";import"./FSCard-CHBr1EHn.js";import"./FSRouterLink-BNi9GFNO.js";import"./VDialog-CJ1Z_uhJ.js";import"./VOverlay-C9CczUmX.js";import"./easing-DY7PVvcf.js";import"./lazy-CyIZ6XPL.js";import"./router-jS55-256.js";import"./scopeId-IvSaPffR.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-xNw52-a2.js";import"./FSSlideGroup-BG_ScbV-.js";import"./FSButtonNextIcon-BOOOOT1p.js";import"./FSButton-lJqBl8o6.js";import"./FSText-D647Is6L.js";import"./FSIcon-DohsfEt7.js";import"./VSlideGroup-CvefnJKy.js";import"./group-CUNb5ZcD.js";import"./VSlideGroupItem-C6ci6kMA.js";import"./FSToggleSet-bIgrgM2V.js";import"./FSWrapGroup-BvDeMeo5.js";import"./FSBaseField-SWgEGULj.js";import"./FSTextField-Cm5COgPR.js";import"./VTextField-BGkPUZXz.js";import"./VField-CM1lz4sd.js";import"./index-CBT8kLnQ.js";import"./FSCheckbox-Cq08HnBr.js";import"./VCheckboxBtn-H3vzT63d.js";import"./FSFadeOut-B7T5XVc4.js";import"./FSLoader-BTkQBooF.js";import"./elevation-B8Ao1zoo.js";import"./FSRadio-B7J0k5hz.js";import"./VSelect-N1VbybhH.js";import"./VList-Bj1kea6z.js";import"./border-MkgD_E7k.js";import"./variant-Ckpdt4t8.js";import"./VImg-Gu8ZvylG.js";import"./VMenu-CkaaqDbL.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-C-OhSaPd.js";import"./FSDialogSubmit-DwLquZbx.js";import"./FSDialog-Cw_rGJtE.js";import"./FSCalendarTwin-DwTUHHvu.js";import"./useDateFormat-CAANBnkx.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-D5TQRrNi.js";import"./VBtn-DfOsgOOv.js";import"./position-CmTDaCMH.js";import"./FSClock-Cuov7SB1.js";import"./FSSlider-CSq5B5r0.js";import"./VSlider-DnADgccz.js";import"./VSliderTrack-BQd4hpvd.js";import"./FSNumberField-Bt9wRxPW.js";import"./FSForm-IG1ravSG.js";import"./rules-ogg82A3a.js";import"./time-D9OOIiZe.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const mr={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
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
