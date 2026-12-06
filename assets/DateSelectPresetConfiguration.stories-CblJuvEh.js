import{a as g,b as u}from"./properties-Bh9z9y1n.js";import D from"./FSSwitch-BkdHEcU5.js";import{F as l}from"./FSTermField-BZCtNidf.js";import{F as P}from"./FSSelectDashboardDatePreset-DKkbuUHR.js";import{F as o}from"./FSDateSelectPresetConfiguration-YHOZq-Ue.js";import{s as n}from"./settings.mock-BkI9l5o0.js";import"./iframe-BH4-ANPI.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-BL9yI-eD.js";import"./useBreakpoints-C_4cc6EY.js";import"./useSlots-DXLDqfrS.js";import"./FSCol-DN5hATBE.js";import"./css-veo0I_SR.js";import"./FSRow-CYsqV3ei.js";import"./useColors-b9iW5NUu.js";import"./useRules-BvF8CjO6.js";import"./attrs-MHE5gvkP.js";import"./index-B-Qutnfi.js";import"./VDefaultsProvider-DbarXfNY.js";import"./VInput-CPA_bpAY.js";import"./VIcon-0QF0XkUq.js";import"./color-CVWm3h_d.js";import"./size-BHwM4Oob.js";import"./transition-DVqul4Lb.js";import"./density-ByJsg2Df.js";import"./VSelectionControl-CeGilEh2.js";import"./index-DWfEsNbz.js";import"./VLabel-B2MRPALN.js";import"./loader-DjrS8I41.js";import"./VProgressLinear-BCLY0ADM.js";import"./intersectionObserver-DaRZEz1_.js";import"./anchor-kKhaUkDv.js";import"./rounded-Bn7wwJ26.js";import"./VProgressCircular-C61OlY_a.js";import"./FSSelectField-BPaeNxI4.js";import"./FSDialogMenu-D8LmO9FI.js";import"./FSCard-BXDuTvED.js";import"./FSRouterLink-E2Jh4vVX.js";import"./VDialog-lDljvBb2.js";import"./VOverlay-CzAD_2-G.js";import"./easing-DY7PVvcf.js";import"./lazy-Bvwr_vlf.js";import"./router-DMfhxDrR.js";import"./scopeId-Bet7CSwW.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-7o-_ky7u.js";import"./FSSlideGroup-DVZUJeyr.js";import"./FSButtonNextIcon-DkBBy9zh.js";import"./FSButton-DJyeefwW.js";import"./FSText-D6D59gb_.js";import"./FSIcon-BychSWsL.js";import"./VSlideGroup-zbbZ3Arp.js";import"./group-BP4wtDAl.js";import"./VSlideGroupItem-CxYvpGOv.js";import"./FSToggleSet-C1LMcdKe.js";import"./FSWrapGroup-BZ0pGfKS.js";import"./FSBaseField-PjyyTPcu.js";import"./FSTextField-B_RoYreF.js";import"./VTextField-BKmxq8Su.js";import"./VField-CLgoD6OQ.js";import"./index-TzuLTxkm.js";import"./FSCheckbox--LTy2tYt.js";import"./VCheckboxBtn-D_5uOXkd.js";import"./FSFadeOut-D8HC-V5G.js";import"./FSLoader-DQw6XwiG.js";import"./elevation-D74fCQWm.js";import"./FSRadio-ChWnAhXi.js";import"./VSelect-Bye9LVDc.js";import"./VList-BfbOr7JR.js";import"./border-fdcCeNVY.js";import"./variant-CApI8qPr.js";import"./VImg-CLc_QuuD.js";import"./VMenu-C1-24HG7.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-Dx2P1z68.js";import"./FSDialogSubmit-C2R5IlRx.js";import"./FSDialog-DEISz9x2.js";import"./FSForm-CLrIEsy-.js";import"./FSCalendarTwin-C21IbxRY.js";import"./useDateFormat-Ci_TqFoB.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-CIz5KuFK.js";import"./VBtn-L89h7UfE.js";import"./position-BS7OmHWJ.js";import"./FSClock-CecP-2oz.js";import"./FSSlider-nWe-MLyH.js";import"./VSlider-D9fnMDGC.js";import"./VSliderTrack-DKHfKskR.js";import"./useConfirmEdit-DeJtSJka.js";import"./FSNumberField-CAKkOVY6.js";import"./props-CkbQL5BV.js";import"./useCompositeValue-2r0BggVM.js";import"./rules-Wd7Goj6_.js";import"./time-B4Jsa7x_.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const sr={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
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
