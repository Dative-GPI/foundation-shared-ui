import{a as g,b as u}from"./properties-BMq2UD_t.js";import D from"./FSSwitch-KQBFs2Kq.js";import{F as l}from"./FSTermField-9cRyv0Sh.js";import{F as P}from"./FSSelectDashboardDatePreset-oYFnmX6v.js";import{F as o}from"./FSDateSelectPresetConfiguration-Xhb131rl.js";import{s as n}from"./settings.mock-Bv0JGs4U.js";import"./iframe-B2tmmtrZ.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-TFmrMckI.js";import"./useBreakpoints-BgKkZEs2.js";import"./useSlots-DjUAJY28.js";import"./FSCol-BZAyVGY5.js";import"./css-CxUcJr3i.js";import"./FSRow-D6vQm9fv.js";import"./useColors-CjOonG2V.js";import"./useRules-0auqTLxy.js";import"./attrs-MHE5gvkP.js";import"./index-D3lThSxs.js";import"./VDefaultsProvider-BhzperQm.js";import"./VInput-BF5cV1lj.js";import"./VIcon-CL07pHB2.js";import"./color-e2DXD-Yc.js";import"./size-IRir-LdZ.js";import"./transition-DaW3Ir8g.js";import"./density-B3qsT9f1.js";import"./VSelectionControl-DGtVOC7r.js";import"./index-D_wKekIb.js";import"./VLabel-Bp3pqAvw.js";import"./loader-SqxN3W3c.js";import"./VProgressLinear-D3TGtgUr.js";import"./intersectionObserver-BrlPWFk0.js";import"./anchor-Bog-mXrk.js";import"./rounded-B7yX6N47.js";import"./VProgressCircular-B96aqRDH.js";import"./FSSelectField-BRFjzhKp.js";import"./FSDialogMenu-gPUH6344.js";import"./FSCard-DYwToATe.js";import"./FSRouterLink-DeouOJ8A.js";import"./VDialog-gSNJpmi2.js";import"./VOverlay-DYOTNFiG.js";import"./easing-DY7PVvcf.js";import"./lazy-D97vqFh2.js";import"./router-C8Wtp_U4.js";import"./scopeId-DYV3gx-_.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CKqoqeWT.js";import"./FSSlideGroup-BTJPcOjB.js";import"./FSButtonNextIcon-CDmmtWzf.js";import"./FSButton-D42lPUoY.js";import"./FSText-CKBDuNBO.js";import"./FSIcon-NesiT0Qb.js";import"./VSlideGroup-CNkDJRUT.js";import"./group-B7j21ldN.js";import"./VSlideGroupItem-C9jrYm6-.js";import"./FSToggleSet-1LyIk_HQ.js";import"./FSWrapGroup-C2X7-Gdq.js";import"./FSBaseField-53jy7ulj.js";import"./FSTextField-BBgF_lrl.js";import"./VTextField-B3aleaPU.js";import"./VField-DbBXeuEM.js";import"./index-C2k4QwqR.js";import"./FSCheckbox-x2EOW7iB.js";import"./VCheckboxBtn-BjqlMOF8.js";import"./FSFadeOut-Di6Qmclo.js";import"./FSLoader-BXQ5aJwA.js";import"./elevation-DWJKMoZ7.js";import"./FSRadio-BxDu2qIZ.js";import"./VSelect-BXOOyg_h.js";import"./VList-DYNuLI4W.js";import"./border-PimBN43Z.js";import"./variant-CO6FEdyG.js";import"./VImg-Dvfij_oL.js";import"./VMenu-CpaOwXbK.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-C6Gcyf9o.js";import"./FSDialogSubmit-C3quFZ-h.js";import"./FSDialog-CGB6Zdn_.js";import"./FSForm-_JvstgH0.js";import"./FSCalendarTwin-DaqnKTAs.js";import"./vuetify-CTP8_15k.js";import"./useDateFormat-W9rAV4fv.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-Bw80mJvO.js";import"./VBtn-DvtzVRRj.js";import"./position-BagPsdaV.js";import"./FSClock-B8wU33Yp.js";import"./FSSlider-DQxS0JTq.js";import"./VSlider-DaNhbrWk.js";import"./VSliderTrack-COXmsPgi.js";import"./useConfirmEdit-B6zmtCuP.js";import"./FSNumberField-gWGopmbm.js";import"./props-CkbQL5BV.js";import"./useCompositeValue-sS0BCTll.js";import"./rules-QrlfmQ6Q.js";import"./time-DnJEEYYW.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const ar={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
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
