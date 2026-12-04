import{a as g,b as u}from"./properties-Qw-O9fbT.js";import D from"./FSSwitch-Di_CdLdX.js";import{F as l}from"./FSTermField-DIcBWO8X.js";import{F as P}from"./FSSelectDashboardDatePreset-UwyHiXVh.js";import{F as o}from"./FSDateSelectPresetConfiguration-DSR8DSI0.js";import{s as n}from"./settings.mock-mDe9s3Rf.js";import"./iframe-o7GgpNdu.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-Cp8O4g9-.js";import"./useBreakpoints-6tUIJjJR.js";import"./useSlots-CjW_5Cz9.js";import"./FSCol-CBBt1YBe.js";import"./css-A97KoUEy.js";import"./FSRow-DM2IM-Hj.js";import"./useColors-BNi1wxOe.js";import"./useRules-CGVwkWbl.js";import"./attrs-MHE5gvkP.js";import"./index-gJ20pEED.js";import"./VDefaultsProvider-5t0ixeJt.js";import"./VInput-A5Fv9amJ.js";import"./VIcon-D02Iicnb.js";import"./color-DDM4Y9pa.js";import"./size-DhAKDz45.js";import"./transition-D10ufFqv.js";import"./density-CZHwXjVL.js";import"./VSelectionControl-DO2DSXVc.js";import"./index-2ij-qyu-.js";import"./VLabel-DAzXnBvd.js";import"./loader-BSh9PpMF.js";import"./VProgressLinear-DEDWrNei.js";import"./intersectionObserver-DX81dqJW.js";import"./anchor-CyDNMOHR.js";import"./rounded-Cvb6P2KU.js";import"./VProgressCircular-CtxYPqn-.js";import"./FSSelectField-B3gvBWP1.js";import"./FSDialogMenu-u4kPDm1W.js";import"./FSCard-Ddd0yIaT.js";import"./FSRouterLink-BG_A7DIL.js";import"./VDialog-BixeFGuK.js";import"./VOverlay-DI2MrZW_.js";import"./easing-DY7PVvcf.js";import"./lazy-CcKdUnD5.js";import"./router-DcfpD76d.js";import"./scopeId-Dii2pI2k.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-BPKwZFaQ.js";import"./FSSlideGroup-BvUPanh2.js";import"./FSButtonNextIcon-Cbh3apXY.js";import"./FSButton-CLru_L5p.js";import"./FSText-D0dKs_t9.js";import"./FSIcon-isME0-an.js";import"./VSlideGroup-DzDDalKl.js";import"./group-vCi1fCL6.js";import"./VSlideGroupItem-Cazg-bbS.js";import"./FSToggleSet-CIrxWXhC.js";import"./FSWrapGroup-CCpx1n5B.js";import"./FSBaseField-CStME5XA.js";import"./FSTextField-D3vmmlPh.js";import"./VTextField-t15LRDsE.js";import"./VField-DONdCVzH.js";import"./index-XlQsFLJ6.js";import"./FSCheckbox-BwrE-0eJ.js";import"./VCheckboxBtn-BtLHiER_.js";import"./FSFadeOut-Dc3RHuYd.js";import"./FSLoader-DdvCd2sP.js";import"./elevation-B_fVqdLU.js";import"./FSRadio-D9AFPEDd.js";import"./VSelect-A4swySij.js";import"./VList-qWXOEiH5.js";import"./border-3XQmQahu.js";import"./variant-CODucLhw.js";import"./VImg-C3IHoHl8.js";import"./VDivider-AS6PsRxR.js";import"./VMenu-Dl9OL8OS.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-CxM_VLBN.js";import"./FSDialogSubmit-CQ1mESUy.js";import"./FSDialog-DuCDPz6M.js";import"./FSCalendarTwin-CeYy9Uq8.js";import"./useDateFormat-DfJ51bRg.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-Cn--7Gtr.js";import"./VBtn-BBHEeRNm.js";import"./position-CssFoGFK.js";import"./FSClock-CsVFh9xU.js";import"./FSSlider-DjN_bYOC.js";import"./VSlider-DQpkWyr6.js";import"./VSliderTrack-LWSSv53l.js";import"./FSNumberField-BifrBbFQ.js";import"./FSForm-_84wpvSB.js";import"./rules-CWYLd42n.js";import"./time-DTVqMH9T.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const ir={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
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
