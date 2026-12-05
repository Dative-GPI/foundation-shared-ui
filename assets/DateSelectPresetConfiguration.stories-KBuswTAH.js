import{a as g,b as u}from"./properties-Qw-O9fbT.js";import D from"./FSSwitch-DqV1bcpT.js";import{F as l}from"./FSTermField-NQBYR96L.js";import{F as P}from"./FSSelectDashboardDatePreset-Cq9KOLOg.js";import{F as o}from"./FSDateSelectPresetConfiguration-BzU7Z3E8.js";import{s as n}from"./settings.mock-Cib10lTh.js";import"./iframe-ExwPJFd7.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-DbrC5Ip0.js";import"./useBreakpoints-Doc62VyH.js";import"./useSlots-fL82tTrx.js";import"./FSCol-OvhJ4lbn.js";import"./css-B2WhetwD.js";import"./FSRow-BDUIMMGj.js";import"./useColors-Chewymdx.js";import"./useRules-C2TFlXxS.js";import"./attrs-MHE5gvkP.js";import"./index-2AM6l_Cl.js";import"./VDefaultsProvider-FPpERqd3.js";import"./VInput-BlUYXqLm.js";import"./VIcon-CxQ2aFm1.js";import"./color-BTrFAm3n.js";import"./size-Cb5ANOj1.js";import"./transition-1lzuOnyA.js";import"./density-U1A_NptW.js";import"./VSelectionControl-Gln509u9.js";import"./index-BV6ewYxl.js";import"./VLabel-WTQkzZ0o.js";import"./loader-CO1PgCbT.js";import"./VProgressLinear-23O4EKdj.js";import"./intersectionObserver-CkC2d8G6.js";import"./anchor-BoHI9Jfw.js";import"./rounded-DnMIT-T1.js";import"./VProgressCircular-B7p8wHzs.js";import"./FSSelectField-DZvqv2JA.js";import"./FSDialogMenu-CnwfhcFI.js";import"./FSCard-Bl0ku44n.js";import"./FSRouterLink-BeiiLHHl.js";import"./VDialog-DIhpYXl_.js";import"./VOverlay--zt9pzRu.js";import"./easing-DY7PVvcf.js";import"./lazy-D17r2uDX.js";import"./router-DJoTXiF7.js";import"./scopeId-w18mlMsq.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DrmTGRWT.js";import"./FSSlideGroup-Be1ARMtc.js";import"./FSButtonNextIcon-DwYXRehP.js";import"./FSButton-CrfX37jn.js";import"./FSText-XDVhCmI3.js";import"./FSIcon-DO5Y-l8O.js";import"./VSlideGroup-BY65HxHy.js";import"./group-CFhWssG4.js";import"./VSlideGroupItem-Dv08ob8y.js";import"./FSToggleSet-BQ4rKeVN.js";import"./FSWrapGroup-CD7tLTIw.js";import"./FSBaseField-CVvc-bdr.js";import"./FSTextField-YHYXlvvx.js";import"./VTextField-C0CUnwWL.js";import"./VField-DYM9v5Ru.js";import"./index-BbazAI_w.js";import"./FSCheckbox-49XB8l2y.js";import"./VCheckboxBtn-0ZFH43IT.js";import"./FSFadeOut-9gCNiGmc.js";import"./FSLoader-2kEgpA0f.js";import"./elevation-Cr9IrqMl.js";import"./FSRadio-DN_vwAWj.js";import"./VSelect-CDCnz6jz.js";import"./VList-aC76crJG.js";import"./border-D3tAwtOc.js";import"./variant-DqoLRABs.js";import"./VImg-BIfO0Exd.js";import"./VMenu-DpG4wFM-.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-Sq_Od88S.js";import"./FSDialogSubmit-ZCNgVJjP.js";import"./FSDialog-BJRpr8az.js";import"./FSCalendarTwin-CitzHMx1.js";import"./useDateFormat-D4EsCDs-.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-_LZmbZPJ.js";import"./VBtn-CGFAd0SI.js";import"./position-DYGBLLUi.js";import"./FSClock-DvLkZJhU.js";import"./FSSlider-BVcQ6dF_.js";import"./VSlider-CF8iIYbo.js";import"./VSliderTrack-BbyJjCz5.js";import"./FSNumberField-UKTROSa1.js";import"./FSForm-Dpwya1p2.js";import"./rules-BlgYJ94M.js";import"./time-DF7WFymb.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const mr={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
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
