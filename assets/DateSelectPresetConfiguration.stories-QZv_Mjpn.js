import{a as g,b as u}from"./properties-BMq2UD_t.js";import D from"./FSSwitch-55m-xQrg.js";import{F as l}from"./FSTermField-BAi-dXh_.js";import{F as P}from"./FSSelectDashboardDatePreset-Btt1tb8H.js";import{F as o}from"./FSDateSelectPresetConfiguration-Cn_bH7ZU.js";import{s as n}from"./settings.mock-qKs_ZJhv.js";import"./iframe-t61Uw_wq.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-USu0kJ9F.js";import"./useSlots-BDyDb83v.js";import"./useTextFonts-DIJATcgw.js";import"./useBreakpoints-DEqbQhD1.js";import"./FSCol-Cd028VgW.js";import"./css-BSHvCbFd.js";import"./FSRow-COLt22nu.js";import"./useColors-CDZmJYrK.js";import"./useRules-DlGsDjNf.js";import"./attrs-MHE5gvkP.js";import"./index-DlWtMRhC.js";import"./VDefaultsProvider-ByhRhdAi.js";import"./VInput-DKV57nUl.js";import"./VIcon-DVtzRvqD.js";import"./color-DRizlGtg.js";import"./size-lrvAa6yI.js";import"./transition-BL3NSQLF.js";import"./density-CJGqlnF4.js";import"./VSelectionControl-D1W_uZvc.js";import"./index-KQFaR_ET.js";import"./VLabel-i9L2j_qj.js";import"./loader-3Y0HeGI9.js";import"./VProgressLinear-6tes4scm.js";import"./intersectionObserver-Bn79pqEF.js";import"./anchor-CTQBcaU-.js";import"./rounded-XVC80URW.js";import"./VProgressCircular-BXss7C5q.js";import"./FSSelectField-mxlFfx5S.js";import"./FSDialogMenu-DPrPbqCI.js";import"./FSCard-XBZ6n8AG.js";import"./FSRouterLink-DfAU4slr.js";import"./VDialog-CdXtXzxm.js";import"./VOverlay-D2rmqGIU.js";import"./easing-DY7PVvcf.js";import"./lazy-D6dWcwXf.js";import"./router-BjiUc8M1.js";import"./scopeId-DqZI3lHs.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-Cy5oGBWX.js";import"./FSSlideGroup-CkLQ8SWJ.js";import"./FSButtonNextIcon-D6KIHzEd.js";import"./FSButton-CuKpbHj0.js";import"./FSText-nVm17Fai.js";import"./FSIcon-CIeoubGq.js";import"./VSlideGroup-rQ0DyBH6.js";import"./group-BwPnzogi.js";import"./VSlideGroupItem-OlFGuZuL.js";import"./FSToggleSet-CnzMR7h4.js";import"./FSWrapGroup-6_kgpUWQ.js";import"./FSBaseField-DASBNasu.js";import"./FSTextField-Chtw2UzX.js";import"./VTextField-Bw1vqHYz.js";import"./VField-BfbaBJ6V.js";import"./index-r4WpFvsW.js";import"./FSCheckbox-MPdFe-gI.js";import"./VCheckboxBtn-4I_1B30u.js";import"./FSFadeOut-BdgjL3bs.js";import"./FSLoader-CASZ-SRY.js";import"./elevation-COjrnQjq.js";import"./FSRadio-CVplYC6Z.js";import"./VSelect-Bgff_SNk.js";import"./VList-BzD1KLdY.js";import"./border-DdhkMj8F.js";import"./variant-CG48M_xs.js";import"./VImg-Bc5hCEoO.js";import"./VMenu-B65fJ57W.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-CBcGLzx9.js";import"./FSDialogSubmit-rDCEsJpb.js";import"./FSDialog-CAPIwmsP.js";import"./FSForm-CG8beifa.js";import"./FSCalendarTwin-B5_Vqper.js";import"./useDateFormat-gZuJcQ7F.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-CxJDSBPs.js";import"./VBtn-x_HabsqW.js";import"./position-BDEi7PiC.js";import"./FSClock-C3-n0IhZ.js";import"./FSSlider-BlgNHx4Z.js";import"./VSlider-BV43k5G3.js";import"./VSliderTrack-t9FyPqX_.js";import"./useConfirmEdit-C4pmD471.js";import"./FSNumberField-D0gNHWBg.js";import"./props-CkbQL5BV.js";import"./useCompositeValue-B2PsxiaQ.js";import"./rules-BdbSMQKd.js";import"./time-v0RIL9d2.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const ar={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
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
