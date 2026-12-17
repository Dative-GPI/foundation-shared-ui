import{a as g,b as u}from"./properties-BMq2UD_t.js";import D from"./FSSwitch-CSpSCQPd.js";import{F as l}from"./FSTermField-BNKq7PKn.js";import{F as P}from"./FSSelectDashboardDatePreset-Xs66qOtV.js";import{F as o}from"./FSDateSelectPresetConfiguration-CfJ-xFjc.js";import{s as n}from"./settings.mock-Ax3g4ajx.js";import"./iframe-CHdT1Dsh.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-DOgtGiXg.js";import"./useSlots-C9B7MCtF.js";import"./useTextFonts-CWMYelCo.js";import"./useBreakpoints-DPNULOQ8.js";import"./FSCol-TykoByYv.js";import"./css-D4F6Be9X.js";import"./FSRow-C4Mzg3R8.js";import"./useColors-DcO9tLdB.js";import"./useRules-BvobiXJL.js";import"./attrs-MHE5gvkP.js";import"./index-CBbud8R4.js";import"./VDefaultsProvider-Ddjv852W.js";import"./VInput-mSPIOScr.js";import"./VIcon-B6j4Vz2Z.js";import"./color-DRFkTEW5.js";import"./size-BDsGud4c.js";import"./transition-DigiY9AW.js";import"./density-nJawhpsL.js";import"./VSelectionControl-CShT1_dL.js";import"./index-YDQUipiA.js";import"./VLabel-Cv-ZJtce.js";import"./loader-DZ3h9BHh.js";import"./VProgressLinear-BeudnimG.js";import"./intersectionObserver-BeJ1z5HJ.js";import"./anchor-B4n-pRPM.js";import"./rounded-CgkkBhiK.js";import"./VProgressCircular-Dg1_B1gU.js";import"./FSSelectField-BOh6OSVh.js";import"./FSDialogMenu-BHCNP743.js";import"./FSCard-DR1Ecsgv.js";import"./FSRouterLink-5wM8jwoh.js";import"./VDialog-Dcwh8kk_.js";import"./VOverlay-vdqufRfq.js";import"./easing-DY7PVvcf.js";import"./lazy-DjLRdmY-.js";import"./router-BJ_66DnL.js";import"./scopeId-Bzd1ySwb.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CIn-DG6_.js";import"./FSSlideGroup-DdW0G3s5.js";import"./FSButtonNextIcon-C1m9zoxz.js";import"./FSButton-DE2717xg.js";import"./FSText-jkujOz3O.js";import"./FSIcon-CVpC2YIh.js";import"./VSlideGroup-DnKj0cO9.js";import"./group-BLl2H1a5.js";import"./VSlideGroupItem-ClF-3XfQ.js";import"./FSToggleSet-B1k-Lysj.js";import"./FSWrapGroup-DyMG4Rgn.js";import"./FSBaseField-BiUOwbOl.js";import"./FSTextField-BMT2L2o3.js";import"./VTextField-CjpJLxZ7.js";import"./VField-Dc79OTNM.js";import"./index-BK0plS3N.js";import"./FSCheckbox--TL5otHD.js";import"./VCheckboxBtn-mMMLpdfE.js";import"./FSFadeOut-CmTR45D5.js";import"./FSLoader-DV8SqFEO.js";import"./elevation-CjaLGctB.js";import"./FSRadio-EnvGNsmy.js";import"./VSelect-BpH0aFN0.js";import"./VList-D899alZ5.js";import"./border-dd7fQwHN.js";import"./variant-CusdPm6l.js";import"./VImg-yNZvnhdu.js";import"./VMenu-BjTgnYuc.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-C3vRsUvz.js";import"./FSDialogSubmit-yk6ySGMw.js";import"./FSDialog-DeIfO3QE.js";import"./FSForm-PocPT40Q.js";import"./FSCalendarTwin-BjsASLhE.js";import"./vuetify-CTP8_15k.js";import"./useDateFormat-CVEh4H_O.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-bGCPjpjx.js";import"./VBtn-fB5XO2VI.js";import"./position-C1zCGCsn.js";import"./FSClock-Bwd7-h5q.js";import"./FSSlider-DpckkH9e.js";import"./VSlider-DfYqgVn-.js";import"./VSliderTrack-DpFgfuhr.js";import"./useConfirmEdit-Bb4Fl9bM.js";import"./FSNumberField-C763Vk72.js";import"./props-CkbQL5BV.js";import"./useCompositeValue-lDDKX1GV.js";import"./rules-7FPFoI0X.js";import"./time-N-t_K49c.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const nr={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
      <FSDateSelectPresetConfiguration
        v-model:useDatePreset="args.useDatePreset"
        v-model:datePresetCode="args.datePresetCode"
        v-model:startDate="args.startDate"
        v-model:endDate="args.endDate"
        v-bind="args"
      />
    `})},t={...d,args:{settings:n,useDatePreset:!1,datePresetCode:"",startDate:"now - 1d",endDate:"now"}},r={...d,args:{settings:n,useDatePreset:!0,datePresetCode:"last-week",startDate:"now - 1d",endDate:"now"}},dr=["CustomDate","UsePreset"];var e,m,i;t.parameters={...t.parameters,docs:{...(e=t.parameters)==null?void 0:e.docs,source:{originalSource:`{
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
}`,...(a=(s=r.parameters)==null?void 0:s.docs)==null?void 0:a.source}}};export{t as CustomDate,r as UsePreset,dr as __namedExportsOrder,nr as default};
