import{a as g,b as u}from"./properties-Qw-O9fbT.js";import D from"./FSSwitch-BCoaaf-g.js";import{F as l}from"./FSTermField-CWA2fRIF.js";import{F as P}from"./FSSelectDashboardDatePreset-BQChBT2j.js";import{F as o}from"./FSDateSelectPresetConfiguration-1x7XD5ca.js";import{s as n}from"./settings.mock-BhZSRGJm.js";import"./iframe-ppFgzJ8E.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-625qdm_i.js";import"./useBreakpoints-B_r3QWd7.js";import"./useSlots-BTEAcmOX.js";import"./FSCol-DCWHRCug.js";import"./css-ByeDdacI.js";import"./FSRow-Bpg41V8x.js";import"./useColors-D7kjvMUA.js";import"./useRules-DEqXviGL.js";import"./attrs-MHE5gvkP.js";import"./index-Dn5VVAVP.js";import"./VDefaultsProvider-CXuLbqar.js";import"./VInput-DjaPfJEa.js";import"./VIcon-D_8kZPtG.js";import"./color-DqIjgtG9.js";import"./size-CHQVpzsu.js";import"./transition-D2-Y7a0H.js";import"./density-CUsFU21N.js";import"./VSelectionControl-BTYeWk_v.js";import"./index-B5RYUIZG.js";import"./VLabel-XtXR-qQO.js";import"./loader-CFs4RR7k.js";import"./VProgressLinear-BBGIhbOm.js";import"./intersectionObserver-jaWODp6l.js";import"./anchor-sqiP4xta.js";import"./rounded-CLFqG-lF.js";import"./VProgressCircular-Cf6KGA9m.js";import"./FSSelectField-B3S3iDDw.js";import"./FSDialogMenu-66Ykp1c-.js";import"./FSCard-Dl9topPq.js";import"./FSRouterLink-BtdQPii8.js";import"./VDialog-GFAC0mWb.js";import"./VOverlay-BhoTeQWk.js";import"./easing-DY7PVvcf.js";import"./lazy-pdCrHzM5.js";import"./router-Dz17XxTY.js";import"./scopeId-DY9F8mgM.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DWWGX-4Y.js";import"./FSSlideGroup-BuO7IA2l.js";import"./FSButtonNextIcon-Cg-brLbu.js";import"./FSButton-1w0FEPc7.js";import"./FSText-DkBOd410.js";import"./FSIcon-DepzVkr4.js";import"./VSlideGroup-EuKzLccE.js";import"./group-DPMxKbdl.js";import"./VSlideGroupItem-CBFj4-Ir.js";import"./FSToggleSet-l29Attvp.js";import"./FSWrapGroup-CPUKj4eU.js";import"./FSBaseField-p4otrOET.js";import"./FSTextField-Bf3Wpsgd.js";import"./VTextField-CUKzQZlX.js";import"./VField-Bvf6H-ad.js";import"./index-tCUyo4De.js";import"./FSCheckbox-CCBI43xJ.js";import"./VCheckboxBtn-DtyNkNJt.js";import"./FSFadeOut-C4fP6hv8.js";import"./FSLoader-iWozeFrY.js";import"./elevation-CCrZPlNS.js";import"./FSRadio-zYNY0KHy.js";import"./VSelect-BXeU9TWR.js";import"./VList-Cu69hH46.js";import"./border-BckHgNlX.js";import"./variant-Do_C3kP5.js";import"./VImg-BEsNtKHl.js";import"./VMenu-DQXN8VRn.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-_jogA-7O.js";import"./FSDialogSubmit-BWldfBe_.js";import"./FSDialog-BYey3KBQ.js";import"./FSCalendarTwin-Cs64Xjgo.js";import"./useDateFormat-7Iq2_L9Y.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-DKGXVElc.js";import"./VBtn-BumHsgx7.js";import"./position-D00iF9WQ.js";import"./FSClock-CilotWcu.js";import"./FSSlider-Bkw3d99c.js";import"./VSlider-wvCTzX4f.js";import"./VSliderTrack-BNcq4HMN.js";import"./FSNumberField-DO31EerK.js";import"./FSForm-BdGXbkx2.js";import"./rules-SheZ4Q8e.js";import"./time-Dv-JxTH3.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const mr={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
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
