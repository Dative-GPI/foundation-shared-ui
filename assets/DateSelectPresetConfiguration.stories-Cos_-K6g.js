import{a as g,b as u}from"./properties-BMq2UD_t.js";import D from"./FSSwitch-m5LkJge-.js";import{F as l}from"./FSTermField-myEWBKmc.js";import{F as P}from"./FSSelectDashboardDatePreset-_XFD7MXU.js";import{F as o}from"./FSDateSelectPresetConfiguration-DIEVSFaI.js";import{s as n}from"./settings.mock-DoFI0ecQ.js";import"./iframe-CZvzSczF.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-DFQUkiZb.js";import"./useBreakpoints-BcnbFaOV.js";import"./useSlots-BZcqdxTB.js";import"./FSCol-CLCV9I-L.js";import"./css-Cv83MFiy.js";import"./FSRow-BiHuUjTd.js";import"./useColors-DzcpmsPr.js";import"./useRules-BpTpQiaU.js";import"./attrs-MHE5gvkP.js";import"./index-mr02Il3N.js";import"./VDefaultsProvider-CL09IEWS.js";import"./VInput-BmH2EQHT.js";import"./VIcon-5EbARBDh.js";import"./color-GuHiTvfA.js";import"./size-C6G_bHus.js";import"./transition-DUqF5qpf.js";import"./density-EQCME-3w.js";import"./VSelectionControl-BzhLmjmj.js";import"./index-BCbvzlH2.js";import"./VLabel-C5WE9YmI.js";import"./loader-hjFOKNTU.js";import"./VProgressLinear-LS8nH6tp.js";import"./intersectionObserver-DO2P_26e.js";import"./anchor-Bk8QdqYZ.js";import"./rounded-DFOzOPj2.js";import"./VProgressCircular-D893EAKF.js";import"./FSSelectField-CmvKSsRO.js";import"./FSDialogMenu-CViPUcNY.js";import"./FSCard-DnwUEORs.js";import"./FSRouterLink-BnqjnATq.js";import"./VDialog-BcslSSwD.js";import"./VOverlay-BX4pko_g.js";import"./easing-DY7PVvcf.js";import"./lazy-sZCbLjvk.js";import"./router-Ds44hXap.js";import"./scopeId-DpJUrhj3.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CWOoxflm.js";import"./FSSlideGroup-u5aTOqLa.js";import"./FSButtonNextIcon-Cw96oM8x.js";import"./FSButton-gCJcwfeu.js";import"./FSText-B-7ceX49.js";import"./FSIcon-ohhqx6-S.js";import"./VSlideGroup-BYECd1WJ.js";import"./group-DlhtRY7A.js";import"./VSlideGroupItem-D0WTiW--.js";import"./FSToggleSet-C6yTfCE-.js";import"./FSWrapGroup-C5aR7yHC.js";import"./FSBaseField-DIOmbNTi.js";import"./FSTextField-C2_GoINw.js";import"./VTextField-DurapDlO.js";import"./VField-B4539H_r.js";import"./index-Bfo5ZDnN.js";import"./FSCheckbox-5t9XETxu.js";import"./VCheckboxBtn-AKq8aaIf.js";import"./FSFadeOut-C99ml-C2.js";import"./FSLoader-D0ChSUP8.js";import"./elevation-BYBJa_Vl.js";import"./FSRadio-tdQrG-9Q.js";import"./VSelect-Bg8fPIUz.js";import"./VList-CMDr74ac.js";import"./border-D4EBdGBo.js";import"./variant-BeoxDPGN.js";import"./VImg-COb_6i_p.js";import"./VMenu-CbGVBOPp.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-DyaexYFw.js";import"./FSDialogSubmit-U8bIORBc.js";import"./FSDialog-Bs5-n8Ko.js";import"./FSForm-racP5wYC.js";import"./FSCalendarTwin-ClsYeHnM.js";import"./vuetify-CTP8_15k.js";import"./useDateFormat-CZAhWFb-.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-CuKYWMOA.js";import"./VBtn-COiJTq1E.js";import"./position-NDj-2Iol.js";import"./FSClock-DE23pvt7.js";import"./FSSlider-COFVwz0D.js";import"./VSlider-Ct8NRMmo.js";import"./VSliderTrack-DVwS7NRX.js";import"./useConfirmEdit-6VODUuPw.js";import"./FSNumberField-B59MpxU_.js";import"./props-CkbQL5BV.js";import"./useCompositeValue-Dv4tsg6r.js";import"./rules-BZNhntE-.js";import"./time-C6OQuwkN.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const ar={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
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
}`,...(a=(s=r.parameters)==null?void 0:s.docs)==null?void 0:a.source}}};export{t as CustomDate,r as UsePreset,nr as __namedExportsOrder,ar as default};
