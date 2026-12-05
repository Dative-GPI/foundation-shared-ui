import{a as g,b as u}from"./properties-Qw-O9fbT.js";import D from"./FSSwitch-SxNssaIe.js";import{F as l}from"./FSTermField-B6UBmisK.js";import{F as P}from"./FSSelectDashboardDatePreset-Csv5ycb4.js";import{F as o}from"./FSDateSelectPresetConfiguration-CnxDpFgF.js";import{s as n}from"./settings.mock-QzL-zAnl.js";import"./iframe-KZFTAGMf.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-CIM7kD4T.js";import"./useBreakpoints-7nK3XIqQ.js";import"./useSlots-qGqrcwWi.js";import"./FSCol-CzZjqlUv.js";import"./css-CVvFac3y.js";import"./FSRow-DVcnl2k7.js";import"./useColors-C8eBSsqS.js";import"./useRules-Bp52OV5s.js";import"./attrs-MHE5gvkP.js";import"./index-CVbvLUfJ.js";import"./VDefaultsProvider-BXfKN_KU.js";import"./VInput-CTdXMZc1.js";import"./VIcon-Bwb25Jjs.js";import"./color-DmKNYxq8.js";import"./size-B6BMzTEx.js";import"./transition-C2AracA3.js";import"./density-DV2rsm8C.js";import"./VSelectionControl-DYsalvHI.js";import"./index-BPAdyE_c.js";import"./VLabel-CIXHvRK9.js";import"./loader-BCF-m7Dd.js";import"./VProgressLinear-Caa_JSHX.js";import"./intersectionObserver-syuOUpaR.js";import"./anchor-D_5xqt-F.js";import"./rounded-Cr2z7dM5.js";import"./VProgressCircular-29htHq2y.js";import"./FSSelectField-DL7QFBeE.js";import"./FSDialogMenu-C6u2qmbn.js";import"./FSCard-LqSVA9TF.js";import"./FSRouterLink--h6V-zAw.js";import"./VDialog-C1LRsFjC.js";import"./VOverlay-Dkr046e6.js";import"./easing-DY7PVvcf.js";import"./lazy-BM0yE3kK.js";import"./router-CKNo5HS_.js";import"./scopeId-DdUs0EoG.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DFxnxWDO.js";import"./FSSlideGroup-DAIxHd9P.js";import"./FSButtonNextIcon-CjL6B8DF.js";import"./FSButton-CMhSTukt.js";import"./FSText-Ca9jLGbY.js";import"./FSIcon-BLA9u7Nx.js";import"./VSlideGroup-CrRcS0dW.js";import"./group-BkbS6jLU.js";import"./VSlideGroupItem-BCjw-BMt.js";import"./FSToggleSet-Cq4djG_w.js";import"./FSWrapGroup-WpMiwScQ.js";import"./FSBaseField-De38zAqj.js";import"./FSTextField-CU3c0uHo.js";import"./VTextField-CI-TxZ6q.js";import"./VField-D4AzXiEy.js";import"./index-D7lp_nxB.js";import"./FSCheckbox-DDyIluf4.js";import"./VCheckboxBtn-BGSriAHp.js";import"./FSFadeOut-BD6t33PG.js";import"./FSLoader-DhPVywrd.js";import"./elevation-CnLPtxZh.js";import"./FSRadio-BKNXvH9G.js";import"./VSelect-Be5VttC5.js";import"./VList-DkWYCSoE.js";import"./border-C461qkgJ.js";import"./variant-DTSXvY1x.js";import"./VImg-4Iou7Fyq.js";import"./VMenu-DuByQwcd.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-DFzVUXKc.js";import"./FSDialogSubmit-BR-bXuIe.js";import"./FSDialog-1WwFoNBh.js";import"./FSCalendarTwin-B83JkkxQ.js";import"./useDateFormat-DpVUezpR.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-DbPHWFw0.js";import"./VBtn-CMeOZm7O.js";import"./position-PoBjAqkV.js";import"./FSClock-DG8M2KWJ.js";import"./FSSlider-ROWY2lJC.js";import"./VSlider-FTgANlfd.js";import"./VSliderTrack-DcJaKZku.js";import"./FSNumberField-Dh6rz1Vt.js";import"./FSForm-iKxP-Vdc.js";import"./rules-BFd1xjbu.js";import"./time-y2KYP3z8.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const mr={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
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
