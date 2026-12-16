import{a as g,b as u}from"./properties-BMq2UD_t.js";import D from"./FSSwitch-863gCmh-.js";import{F as l}from"./FSTermField-7zsc9yxq.js";import{F as P}from"./FSSelectDashboardDatePreset-CeCbx95K.js";import{F as o}from"./FSDateSelectPresetConfiguration-BqtTq3us.js";import{s as n}from"./settings.mock-CUfDSNLB.js";import"./iframe-DroBzPkr.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-Cw5dnHah.js";import"./useBreakpoints-CJdN3H02.js";import"./useSlots-DgjIzSMg.js";import"./FSCol-Dz7iMIFH.js";import"./css-CJa-9T-X.js";import"./FSRow-BGc1z4Ma.js";import"./useColors-C-alLrGn.js";import"./useRules-CIlIEWKU.js";import"./attrs-MHE5gvkP.js";import"./index-DAqgCEPG.js";import"./VDefaultsProvider-DWL1EUTH.js";import"./VInput-B2Dw3prb.js";import"./VIcon-D5wfO4vS.js";import"./color-Do4nOKER.js";import"./size-CkgZIkpb.js";import"./transition-D8RmgN6H.js";import"./density-BKysrYra.js";import"./VSelectionControl-BcS10KKh.js";import"./index-Dx5SifRc.js";import"./VLabel-D81aA4U9.js";import"./loader-BoBzRyGh.js";import"./VProgressLinear-B5W0bmV_.js";import"./intersectionObserver-Db-64NSk.js";import"./anchor-DH_rRwF3.js";import"./rounded-OxW_wOKs.js";import"./VProgressCircular-BJkWZ1-h.js";import"./FSSelectField-uFl3dNsj.js";import"./FSDialogMenu-BOVVIsX2.js";import"./FSCard-CQrRD5Y9.js";import"./FSRouterLink-BxnzvJHV.js";import"./VDialog-DVRp50wG.js";import"./VOverlay-BZF6cYsY.js";import"./easing-DY7PVvcf.js";import"./lazy-D99iZadC.js";import"./router-RYvRcL8K.js";import"./scopeId-CaFK2p0s.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-D--AuTLU.js";import"./FSSlideGroup-Bl8dM1Kr.js";import"./FSButtonNextIcon-CZziZLcm.js";import"./FSButton-Dl3kH6aE.js";import"./FSText-vgHZ-RwU.js";import"./FSIcon-BgZN47n8.js";import"./VSlideGroup-CLDo7b2Y.js";import"./group-BQOGo2Sd.js";import"./VSlideGroupItem-CC381JtD.js";import"./FSToggleSet-DhtjJ14D.js";import"./FSWrapGroup-BA8hN6qn.js";import"./FSBaseField-Bz4dzW7-.js";import"./FSTextField-BTeXLLlw.js";import"./VTextField-C6VbxGBC.js";import"./VField-COtVctcA.js";import"./index-D_n6BQb4.js";import"./FSCheckbox-CM3LNM8q.js";import"./VCheckboxBtn-BAEZ-wst.js";import"./FSFadeOut-DVFrzpvh.js";import"./FSLoader-DTQnvU58.js";import"./elevation-137tbTUW.js";import"./FSRadio-CfiJxwa3.js";import"./VSelect-B6sB5OZB.js";import"./VList-ChzKVL4j.js";import"./border-DCdEYbwJ.js";import"./variant-CUfRobz_.js";import"./VImg-CHM_4w1w.js";import"./VMenu-D7iBYDRT.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-C9SB4bVE.js";import"./FSDialogSubmit-DXH3_J6_.js";import"./FSDialog-S0Kumf0D.js";import"./FSForm-BpDdaU9P.js";import"./FSCalendarTwin-CX3HhFtL.js";import"./vuetify-CTP8_15k.js";import"./useDateFormat-Czydfr7V.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-D47gl0FF.js";import"./VBtn-Btl1U1AR.js";import"./position-C8ZZ-NH1.js";import"./FSClock-vCDKz_dA.js";import"./FSSlider-DnTdlWly.js";import"./VSlider-DeA-havs.js";import"./VSliderTrack-CuHfuNA2.js";import"./useConfirmEdit-BXdze9oP.js";import"./FSNumberField-DevxuADU.js";import"./props-CkbQL5BV.js";import"./useCompositeValue-R2r2cMzk.js";import"./rules-Dqf5-uXf.js";import"./time-Aaf67y1H.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const ar={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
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
