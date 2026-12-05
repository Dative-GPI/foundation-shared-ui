import{a as g,b as u}from"./properties-Qw-O9fbT.js";import D from"./FSSwitch-D-Z2D-4M.js";import{F as l}from"./FSTermField-BJWHW9Dn.js";import{F as P}from"./FSSelectDashboardDatePreset-CpUvq_7i.js";import{F as o}from"./FSDateSelectPresetConfiguration-CBZRMOJS.js";import{s as n}from"./settings.mock-Cuq2aL-U.js";import"./iframe-De564Lvy.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-NdrW4Ufv.js";import"./useBreakpoints-B_yvx5Ag.js";import"./useSlots-BcFBxyLv.js";import"./FSCol-DWYCFRJ_.js";import"./css-B2gyzWSq.js";import"./FSRow-Bc1yQcyV.js";import"./useColors-BWhAc6hj.js";import"./useRules-Djw0cvfd.js";import"./attrs-MHE5gvkP.js";import"./index-VQR60qMC.js";import"./VDefaultsProvider-CykbZMRH.js";import"./VInput-DewRWV_j.js";import"./VIcon-CSI-R79Y.js";import"./color-Dew67lZ5.js";import"./size-DwV3e8PF.js";import"./transition-CF66bC4x.js";import"./density-Bl9AYoQi.js";import"./VSelectionControl-7yZRjnbi.js";import"./index-CvTcGn1x.js";import"./VLabel-sK8Ev69S.js";import"./loader-BzuVwr0b.js";import"./VProgressLinear-Z731IhGj.js";import"./intersectionObserver-CGOawXOz.js";import"./anchor-CCs4m8hj.js";import"./rounded-CAyt5aWE.js";import"./VProgressCircular-BLQwFda8.js";import"./FSSelectField-Br99Vkbg.js";import"./FSDialogMenu-CxiZ8j07.js";import"./FSCard-Czht5O4F.js";import"./FSRouterLink-DPG4bpex.js";import"./VDialog-DiK9qHcN.js";import"./VOverlay-CX2SSTzI.js";import"./easing-DY7PVvcf.js";import"./lazy-BzoR2zsH.js";import"./router-h-H0GcNS.js";import"./scopeId-DinhqSzg.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CxNM7quQ.js";import"./FSSlideGroup-vr5ut--Z.js";import"./FSButtonNextIcon-BDtBU_0g.js";import"./FSButton-g4jUB-bX.js";import"./FSText-CNxgkCgG.js";import"./FSIcon-jJ3SMmGH.js";import"./VSlideGroup-C7jIwNI5.js";import"./group-ChN9oS04.js";import"./VSlideGroupItem-BS6uoQCK.js";import"./FSToggleSet-u0ax1n2o.js";import"./FSWrapGroup-BIfx22VH.js";import"./FSBaseField-pEuhmNA0.js";import"./FSTextField-BcWANB9A.js";import"./VTextField-CV0iuRnu.js";import"./VField-DX4H6ylp.js";import"./index-3iFR3_JY.js";import"./FSCheckbox-CMJTx6IY.js";import"./VCheckboxBtn-C7Noa2vL.js";import"./FSFadeOut-BYwklNOo.js";import"./FSLoader-oAg19riV.js";import"./elevation-CXA75yB2.js";import"./FSRadio-BOhByRU8.js";import"./VSelect-DSUyZTLI.js";import"./VList-Cct5S5Eq.js";import"./border-xqhRW8E0.js";import"./variant-dau4E0HH.js";import"./VImg-CaNpXLnj.js";import"./VMenu-DO-Omwql.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-5Ahh2_9H.js";import"./FSDialogSubmit-Dmuz0-C8.js";import"./FSDialog-T2BjSFTg.js";import"./FSCalendarTwin-DtrjIYLq.js";import"./useDateFormat-GUk6l3a7.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-BmTY_rwV.js";import"./VBtn-CHsOhFQP.js";import"./position-CtsBhOvI.js";import"./FSClock-bvNLM3vS.js";import"./FSSlider-BvsRa2jd.js";import"./VSlider-DWlnbi6B.js";import"./VSliderTrack-CtHrDDul.js";import"./FSNumberField-Bk8iYnDs.js";import"./FSForm-K1dv3G_U.js";import"./rules-DgFuT5C1.js";import"./time-D8lxsBDK.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const mr={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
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
