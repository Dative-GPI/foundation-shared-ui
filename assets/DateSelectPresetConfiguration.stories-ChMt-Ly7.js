import{a as g,b as u}from"./properties-Bh9z9y1n.js";import D from"./FSSwitch-BsFjvowM.js";import{F as l}from"./FSTermField-D6IahkBu.js";import{F as P}from"./FSSelectDashboardDatePreset-BLN4kZyx.js";import{F as o}from"./FSDateSelectPresetConfiguration-Bimu8YPf.js";import{s as n}from"./settings.mock-nCN7aN0f.js";import"./iframe-ChWg1bO0.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-77fyAZvC.js";import"./useBreakpoints-CwUsbGmo.js";import"./useSlots-DBH3ABeW.js";import"./FSCol-COe1NFk4.js";import"./css-COcwi08l.js";import"./FSRow-BXp5ti0G.js";import"./useColors-is7B3m9j.js";import"./useRules-BMprzCjs.js";import"./attrs-MHE5gvkP.js";import"./index-rGAyaoUO.js";import"./VDefaultsProvider-C3GIxot4.js";import"./VInput-qaCOmFrR.js";import"./VIcon-DaRJxL6b.js";import"./color-D4e_dZpm.js";import"./size-CngttphG.js";import"./transition-DD5wxsg9.js";import"./density-OKRASUA3.js";import"./VSelectionControl-CYtfIvGR.js";import"./index-DhraZP1z.js";import"./VLabel-8FdqaVPU.js";import"./loader-CNKicBFC.js";import"./VProgressLinear-CRlmVHwK.js";import"./intersectionObserver-D-TFQjrw.js";import"./anchor-CQZdfAWC.js";import"./rounded-BtWJHexY.js";import"./VProgressCircular-Cr5R5rQ4.js";import"./FSSelectField-D7EabUPR.js";import"./FSDialogMenu-u85pzc75.js";import"./FSCard-B5u5-E6q.js";import"./FSRouterLink-CF3ryPgf.js";import"./VDialog-BIon7CHk.js";import"./VOverlay-BWkKAeCC.js";import"./easing-DY7PVvcf.js";import"./lazy-BBSqAJOU.js";import"./router-3JlcL8q3.js";import"./scopeId-Dxhno8kZ.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-BGdvd8qK.js";import"./FSSlideGroup-DuOnX67f.js";import"./FSButtonNextIcon-BDvP7Ief.js";import"./FSButton-BMjJkItZ.js";import"./FSText-jFLrOBk9.js";import"./FSIcon-Bp3sTx73.js";import"./VSlideGroup-DsiII2Cc.js";import"./group-DT13Ga8j.js";import"./VSlideGroupItem-CLbp-mEH.js";import"./FSToggleSet-CG2c8TXw.js";import"./FSWrapGroup-B_k_hfdr.js";import"./FSBaseField-DFU7FU2i.js";import"./FSTextField-BGq8d6Ay.js";import"./VTextField-9HYFlmrp.js";import"./VField-CYL-nDWF.js";import"./index-DPanDaW9.js";import"./FSCheckbox-CIwd1V_q.js";import"./VCheckboxBtn-BvWYl0In.js";import"./FSFadeOut-DQpD8SKh.js";import"./FSLoader-g1qUD_xw.js";import"./elevation-DiSDk9It.js";import"./FSRadio-cYyte10Q.js";import"./VSelect-BCcQpbsa.js";import"./VList-D9kmvnW6.js";import"./border-aqeOBM0u.js";import"./variant-CLeNVKZN.js";import"./VImg-C0XMNFpw.js";import"./VMenu-Bxg0CHHZ.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-CqhyuJ-_.js";import"./FSDialogSubmit-CNit2nj9.js";import"./FSDialog-xPqc-wfe.js";import"./FSCalendarTwin-BleYX4Jt.js";import"./useDateFormat-iX-7WsXn.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-WDeSKFGS.js";import"./VBtn-D3vmwqrO.js";import"./position-BUB_-Yez.js";import"./FSClock-qz8qxA98.js";import"./FSSlider-ELN4DNnB.js";import"./VSlider-sAhdghil.js";import"./VSliderTrack-BAz4-UVh.js";import"./FSNumberField-DuJNiYGf.js";import"./props-CkbQL5BV.js";import"./FSForm-DmO5aen-.js";import"./rules-3TlnW5Z2.js";import"./time-DkL-iQgg.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const ir={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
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
