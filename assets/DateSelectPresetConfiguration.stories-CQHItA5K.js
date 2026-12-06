import{a as g,b as u}from"./properties-Bh9z9y1n.js";import D from"./FSSwitch-DnOY0-JL.js";import{F as l}from"./FSTermField-CNoTXiv0.js";import{F as P}from"./FSSelectDashboardDatePreset-CqjKfqI8.js";import{F as o}from"./FSDateSelectPresetConfiguration-CKUmNxJX.js";import{s as n}from"./settings.mock-C72Z-uUv.js";import"./iframe-DoguCnDT.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-BeejNnHE.js";import"./useBreakpoints-COo5Tgpo.js";import"./useSlots-ByY0l9lo.js";import"./FSCol-DuOouvE0.js";import"./css-BaKaIkvX.js";import"./FSRow-Co8OG1sE.js";import"./useColors-Nn-Ebeul.js";import"./useRules-Cke-WDiv.js";import"./attrs-MHE5gvkP.js";import"./index-cQ2iVleI.js";import"./VDefaultsProvider-XV_67NoA.js";import"./VInput-BGMwlsgs.js";import"./VIcon-CPT8_Anq.js";import"./color-lOOmyu8T.js";import"./size-DSbP_aIf.js";import"./transition-C0LXpayv.js";import"./density-N5OpSi91.js";import"./VSelectionControl-DG2DOV-V.js";import"./index-D-C7L1PN.js";import"./VLabel-C71MA_Rx.js";import"./loader-D72vtMCP.js";import"./VProgressLinear-C4NRV5g4.js";import"./intersectionObserver-Cakl-7bM.js";import"./anchor-BME67w2n.js";import"./rounded-C3YCgItP.js";import"./VProgressCircular-DCqkCBcB.js";import"./FSSelectField-CwycV9At.js";import"./FSDialogMenu-HG6FeJXi.js";import"./FSCard-rCJyisEe.js";import"./FSRouterLink-T9G6uijv.js";import"./VDialog-DKZ8P4vX.js";import"./VOverlay-r0xMgYf7.js";import"./easing-DY7PVvcf.js";import"./lazy-BC_l1Rht.js";import"./router-sl8v3z6p.js";import"./scopeId-CfjlAM0l.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CrJtEv6t.js";import"./FSSlideGroup-CC8SFHpE.js";import"./FSButtonNextIcon-D5U02zDi.js";import"./FSButton-mHowgoy2.js";import"./FSText-D9OKyW96.js";import"./FSIcon-nyFs8vn8.js";import"./VSlideGroup-BUaxQa5H.js";import"./group-Cc6IgI2Q.js";import"./VSlideGroupItem-BECq_IMH.js";import"./FSToggleSet-DCPFJaNK.js";import"./FSWrapGroup-DkcWTcv6.js";import"./FSBaseField-DlE3ee2P.js";import"./FSTextField-C2LmLqAW.js";import"./VTextField-BZzRQgNb.js";import"./VField-D9hNDIgc.js";import"./index-Bhxp-mXz.js";import"./FSCheckbox-CWcqkxt7.js";import"./VCheckboxBtn-Boll8EI0.js";import"./FSFadeOut-BRnH96d_.js";import"./FSLoader-DSiZwkit.js";import"./elevation-BrHeLl5T.js";import"./FSRadio-CA96BLFK.js";import"./VSelect-BmmLgxQz.js";import"./VList-3M_3x_l7.js";import"./border-HU3yxSm8.js";import"./variant-B0t8jK5k.js";import"./VImg-CPW-KmJl.js";import"./VMenu-WYNra0jb.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-B8R1SmOH.js";import"./FSDialogSubmit-BMqSr_MC.js";import"./FSDialog-BzWR6LAh.js";import"./FSForm-D-H2Afhc.js";import"./FSCalendarTwin-mDhL9j0v.js";import"./useDateFormat-Cu96p5Fm.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-CMVexImO.js";import"./VBtn-D1GhN73Z.js";import"./position-DcuT7Kyo.js";import"./FSClock-CzEqTIWb.js";import"./FSSlider-CYEamhKS.js";import"./VSlider-CXiW8hcW.js";import"./VSliderTrack-CzkonnXJ.js";import"./useConfirmEdit-BteI7qYv.js";import"./FSNumberField-BWhiaUER.js";import"./props-CkbQL5BV.js";import"./useCompositeValue-Bytc-HC4.js";import"./rules-DaWHh3kr.js";import"./time-Cv9ATQdx.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const sr={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
      <FSDateSelectPresetConfiguration
        v-model:useDatePreset="args.useDatePreset"
        v-model:datePresetCode="args.datePresetCode"
        v-model:startDate="args.startDate"
        v-model:endDate="args.endDate"
        v-bind="args"
      />
    `})},t={...d,args:{settings:n,useDatePreset:!1,datePresetCode:"",startDate:"now - 1d",endDate:"now"}},r={...d,args:{settings:n,useDatePreset:!0,datePresetCode:"last-week",startDate:"now - 1d",endDate:"now"}},ar=["CustomDate","UsePreset"];var e,m,i;t.parameters={...t.parameters,docs:{...(e=t.parameters)==null?void 0:e.docs,source:{originalSource:`{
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
}`,...(a=(s=r.parameters)==null?void 0:s.docs)==null?void 0:a.source}}};export{t as CustomDate,r as UsePreset,ar as __namedExportsOrder,sr as default};
