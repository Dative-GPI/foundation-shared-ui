import{a as g,b as u}from"./properties-BMq2UD_t.js";import D from"./FSSwitch-T7Ob046K.js";import{F as l}from"./FSTermField-cmCrYMv2.js";import{F as P}from"./FSSelectDashboardDatePreset-CqtJoKCi.js";import{F as o}from"./FSDateSelectPresetConfiguration-CaaIzgTm.js";import{s as n}from"./settings.mock-tWCiUZqJ.js";import"./iframe-DYrOfB0-.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-De6pWvYa.js";import"./useBreakpoints-By5wChpW.js";import"./useSlots-rzjKwVv1.js";import"./FSCol-DmvFj65y.js";import"./css-DgSz3KQb.js";import"./FSRow-CngEgrH8.js";import"./useColors-Da6DB1f5.js";import"./useRules-CeVomHsU.js";import"./attrs-MHE5gvkP.js";import"./index-BZmU3gUN.js";import"./VDefaultsProvider-B55PBrFR.js";import"./VInput-B-4dh-n6.js";import"./VIcon-By5JXaO3.js";import"./color-CDLOe4ns.js";import"./size-CwVR4NAN.js";import"./transition-BBC3DTGV.js";import"./density-B5-Jnt1p.js";import"./VSelectionControl-BQTPg_B6.js";import"./index-Qb3EliSM.js";import"./VLabel-Dz5LA2CW.js";import"./loader-C-9sQSV1.js";import"./VProgressLinear-ClKDgd-T.js";import"./intersectionObserver-DA1T39dV.js";import"./anchor-CohdFJn6.js";import"./rounded-CH54MlZ8.js";import"./VProgressCircular-B-ztZj6o.js";import"./FSSelectField-CSgDJUnP.js";import"./FSDialogMenu-Bk76Bq4s.js";import"./FSCard-2vAhYZlM.js";import"./FSRouterLink-UhHVjO7M.js";import"./VDialog-pX8sYBrv.js";import"./VOverlay-3qQCghCn.js";import"./easing-DY7PVvcf.js";import"./lazy-B1THSnbk.js";import"./router-J_LcR9uA.js";import"./scopeId-CYpU7zqZ.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-BR_t5EYr.js";import"./FSSlideGroup-DmwH1h3C.js";import"./FSButtonNextIcon-Dc0ssEQN.js";import"./FSButton-DTKiSQgP.js";import"./FSText-MVCHgY9z.js";import"./FSIcon-DBU9YXSn.js";import"./VSlideGroup-CKm7I6_N.js";import"./group-Cjp5G90B.js";import"./VSlideGroupItem-7n3N_k3E.js";import"./FSToggleSet-00Jtmav4.js";import"./FSWrapGroup-BZZ-PWLQ.js";import"./FSBaseField-DMMkpiF2.js";import"./FSTextField-Dw2lc1iA.js";import"./VTextField-BIkipThq.js";import"./VField-DTR-bNrv.js";import"./index-BAgk6rcu.js";import"./FSCheckbox-DepDDl28.js";import"./VCheckboxBtn-DD8VNNo3.js";import"./FSFadeOut-B8XsoSHY.js";import"./FSLoader-FzBjhKub.js";import"./elevation-DyyD9Et5.js";import"./FSRadio-6psmSuXA.js";import"./VSelect-BROpFTIM.js";import"./VList-B3TUcUEW.js";import"./border-BdGu89EY.js";import"./variant-DJNjMTiY.js";import"./VImg-DWjBSeFs.js";import"./VMenu-BZwURk7r.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-BAhzsb4w.js";import"./FSDialogSubmit-U9fm2Tox.js";import"./FSDialog-Cq1WS-3l.js";import"./FSForm-6KltboVP.js";import"./FSCalendarTwin-SXreSu6L.js";import"./vuetify-CTP8_15k.js";import"./useDateFormat-XUJC3DPm.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-CSkVt3mt.js";import"./VBtn-DRvZMiqM.js";import"./position-sziRq5Dg.js";import"./FSClock-KCNQv1LI.js";import"./FSSlider-qVnD50vr.js";import"./VSlider-Br8ak14G.js";import"./VSliderTrack-D7T8NcF1.js";import"./useConfirmEdit-Du_iWniA.js";import"./FSNumberField-BeOLz4Bq.js";import"./props-CkbQL5BV.js";import"./useCompositeValue-BtvQJ-Nw.js";import"./rules-CAjrJp_G.js";import"./time-CKvAB1hw.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const ar={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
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
