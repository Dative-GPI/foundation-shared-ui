import{a as g,b as u}from"./properties-Bh9z9y1n.js";import D from"./FSSwitch-C1NweW0V.js";import{F as l}from"./FSTermField-CabOcMTx.js";import{F as P}from"./FSSelectDashboardDatePreset-C-RUctnZ.js";import{F as o}from"./FSDateSelectPresetConfiguration-78F9TMkC.js";import{s as n}from"./settings.mock-BRChd1Jb.js";import"./iframe-NOOuIVJP.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-D97HOzGb.js";import"./useBreakpoints-CfpCe0NK.js";import"./useSlots-CU67mdLL.js";import"./FSCol-DTvp4F8g.js";import"./css-D9NnPETD.js";import"./FSRow-CSBPuudd.js";import"./useColors-C6HoPENk.js";import"./useRules-D4-NOEXG.js";import"./attrs-MHE5gvkP.js";import"./index-BS_pflUw.js";import"./VDefaultsProvider-PZFtv_1K.js";import"./VInput-BxhlSq6N.js";import"./VIcon-C3YxqTUP.js";import"./color-DOKUdgvp.js";import"./size-Ct91e7g0.js";import"./transition-CbLADWSe.js";import"./density-Df1sjp5q.js";import"./VSelectionControl-Dg_MAgmr.js";import"./index-IJo9QhLB.js";import"./VLabel-DJLauuIs.js";import"./loader-kxGo9Cr1.js";import"./VProgressLinear-Ei_bQ49o.js";import"./intersectionObserver-B0YJ_XsX.js";import"./anchor-Bx57N36O.js";import"./rounded-qLpUP04I.js";import"./VProgressCircular-DqV_n_Pr.js";import"./FSSelectField-CHh760QF.js";import"./FSDialogMenu-DToSUKZ3.js";import"./FSCard-GHn5GFDo.js";import"./FSRouterLink-DTf7F-eB.js";import"./VDialog-t_d4cKGZ.js";import"./VOverlay-D-zfc0yy.js";import"./easing-DY7PVvcf.js";import"./lazy-gPqAm9q-.js";import"./router-rhnz5ukw.js";import"./scopeId-D4Vcdz7m.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DiV9jh_6.js";import"./FSSlideGroup-D94IRfZr.js";import"./FSButtonNextIcon-CmwpnP3Q.js";import"./FSButton-iHA6xtM_.js";import"./FSText-CCa8W54v.js";import"./FSIcon-DFcSGj-g.js";import"./VSlideGroup-DTDrPNIu.js";import"./group-0sj8x2E-.js";import"./VSlideGroupItem-EHK_xcwG.js";import"./FSToggleSet-DxK1Y2vA.js";import"./FSWrapGroup-3rklwckF.js";import"./FSBaseField-BkOwd1uu.js";import"./FSTextField-yxpzpg68.js";import"./VTextField-gHlW_0gV.js";import"./VField-CoKPyKCp.js";import"./index-Cf2gz_yp.js";import"./FSCheckbox-CYgt_ITW.js";import"./VCheckboxBtn-CXzYbwna.js";import"./FSFadeOut-DshEFHmU.js";import"./FSLoader-DzclIPYn.js";import"./elevation-BvLzn9hC.js";import"./FSRadio-B90MuacX.js";import"./VSelect-DYKgTZuz.js";import"./VList-DXMgK-VI.js";import"./border-Ku6wUD3-.js";import"./variant-DUzHwkW3.js";import"./VImg-cYISC_l7.js";import"./VMenu-BjaxdD8N.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-Q-CnI9Bo.js";import"./FSDialogSubmit-DFOizBrM.js";import"./FSDialog-KkDfE5Pr.js";import"./FSCalendarTwin-CZqGrwzh.js";import"./useDateFormat-Cxh7REK2.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-uFeZK1cg.js";import"./VBtn-DUlHoSEn.js";import"./position-2WiCTxP5.js";import"./FSClock-BNOqrjHk.js";import"./FSSlider-C1d169U-.js";import"./VSlider-D5lz-S7_.js";import"./VSliderTrack-BZqE7i6r.js";import"./FSNumberField-CeGDqtyh.js";import"./props-CkbQL5BV.js";import"./useCompositeValue-Jn4Stq-P.js";import"./FSForm-FfEMf2qN.js";import"./rules-jNCo9wFu.js";import"./time-C59E4ohd.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const pr={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
      <FSDateSelectPresetConfiguration
        v-model:useDatePreset="args.useDatePreset"
        v-model:datePresetCode="args.datePresetCode"
        v-model:startDate="args.startDate"
        v-model:endDate="args.endDate"
        v-bind="args"
      />
    `})},t={...d,args:{settings:n,useDatePreset:!1,datePresetCode:"",startDate:"now - 1d",endDate:"now"}},r={...d,args:{settings:n,useDatePreset:!0,datePresetCode:"last-week",startDate:"now - 1d",endDate:"now"}},sr=["CustomDate","UsePreset"];var e,m,i;t.parameters={...t.parameters,docs:{...(e=t.parameters)==null?void 0:e.docs,source:{originalSource:`{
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
}`,...(a=(s=r.parameters)==null?void 0:s.docs)==null?void 0:a.source}}};export{t as CustomDate,r as UsePreset,sr as __namedExportsOrder,pr as default};
