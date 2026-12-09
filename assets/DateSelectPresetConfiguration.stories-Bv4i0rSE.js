import{a as g,b as u}from"./properties-BMq2UD_t.js";import D from"./FSSwitch-CjShljc7.js";import{F as l}from"./FSTermField-5j8vsfSB.js";import{F as P}from"./FSSelectDashboardDatePreset-C-B3v9Ky.js";import{F as o}from"./FSDateSelectPresetConfiguration-BCmdpOUQ.js";import{s as n}from"./settings.mock-Cu67drs5.js";import"./iframe-CpDIKE2Z.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-BxheYAw6.js";import"./useBreakpoints-DKl2tYbW.js";import"./useSlots-DX8zQT0g.js";import"./FSCol-DM-J39u1.js";import"./css-jWT5Crki.js";import"./FSRow-D5S1YHua.js";import"./useColors-XCLOboem.js";import"./useRules-Br0PdBxG.js";import"./attrs-MHE5gvkP.js";import"./index-DKawZ-AP.js";import"./VDefaultsProvider-LtlPQT8h.js";import"./VInput-DIv0MFvC.js";import"./VIcon-CmS8jMLd.js";import"./color-BSsA12K0.js";import"./size-Ch-ygs-7.js";import"./transition-BWXIfkkm.js";import"./density-mEOx1O6m.js";import"./VSelectionControl-Dwtbqw4d.js";import"./index-wFYRIKRa.js";import"./VLabel-BwzR5_FK.js";import"./loader-Cmx0CaYu.js";import"./VProgressLinear-EAA7Zgcm.js";import"./intersectionObserver-CXRPiDim.js";import"./anchor-uh2kJOsq.js";import"./rounded-Bk_lWwAF.js";import"./VProgressCircular-C-2cwn3Q.js";import"./FSSelectField-D99HLFPL.js";import"./FSDialogMenu-TnD9Fu3j.js";import"./FSCard-Ds5lcq4K.js";import"./FSRouterLink-Dks8Xst3.js";import"./VDialog-DVDVuzKx.js";import"./VOverlay-BbSDkhdW.js";import"./easing-DY7PVvcf.js";import"./lazy-C2Ebb5Qb.js";import"./router-CtJoThph.js";import"./scopeId-DyA9QDIL.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-asC3KTIY.js";import"./FSSlideGroup-DT9QXq1I.js";import"./FSButtonNextIcon-nC_vWJfl.js";import"./FSButton-BBG0Vx0J.js";import"./FSText-BYQC3Ic2.js";import"./FSIcon-Cv5b5_mw.js";import"./VSlideGroup-B0ZZC1ea.js";import"./group-Yu_s0qwh.js";import"./VSlideGroupItem-gfRf4CJu.js";import"./FSToggleSet-CyGP23wJ.js";import"./FSWrapGroup-BfNYhfLG.js";import"./FSBaseField-BBLEgP6r.js";import"./FSTextField-DEzcnsux.js";import"./VTextField-CsS79HoX.js";import"./VField-DSzqDrD-.js";import"./index-D8nFqSiv.js";import"./FSCheckbox-EH6KnLE1.js";import"./VCheckboxBtn-C_Lj4QGL.js";import"./FSFadeOut-dwHSO3Y1.js";import"./FSLoader-aHYATYPz.js";import"./elevation-DDQ2H167.js";import"./FSRadio-CYJjJZsj.js";import"./VSelect-XmCefNUN.js";import"./VList-BNtbePWE.js";import"./border-D4RMkb9B.js";import"./variant-D6nKxsqG.js";import"./VImg-B9p2f7Ku.js";import"./VMenu-D8AKSLLQ.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-Ctf5NCr1.js";import"./FSDialogSubmit-B1SrKju0.js";import"./FSDialog-YPhpFPtI.js";import"./FSForm-DhFDlpqu.js";import"./FSCalendarTwin-DKDj7_ym.js";import"./useDateFormat-C-Ftd-ri.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-BOMpSR4i.js";import"./VBtn-JuXVAZbc.js";import"./position-CgdnwzZn.js";import"./FSClock-62yoflEJ.js";import"./FSSlider-DnPT_5ht.js";import"./vuetify-CTP8_15k.js";import"./VSlider-Co5LQ3AW.js";import"./VSliderTrack-Bi5FYMqf.js";import"./useConfirmEdit-BeYya3at.js";import"./FSNumberField-Bi2uutYf.js";import"./props-CkbQL5BV.js";import"./useCompositeValue-DNifIEFh.js";import"./rules-DiUzuVtm.js";import"./time-DahxmbZ8.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const ar={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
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
