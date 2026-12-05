import{a as g,b as u}from"./properties-Qw-O9fbT.js";import D from"./FSSwitch-DAJCFmu9.js";import{F as l}from"./FSTermField-B3t2A1GV.js";import{F as P}from"./FSSelectDashboardDatePreset-BufZJPmF.js";import{F as o}from"./FSDateSelectPresetConfiguration-DNcpe7L5.js";import{s as n}from"./settings.mock-COji49FK.js";import"./iframe-gJb_tfno.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-aX1ONj3t.js";import"./useBreakpoints-DqD-EefS.js";import"./useSlots-CBOFDV7Z.js";import"./FSCol-CRfJNEao.js";import"./css-SmRiKhXQ.js";import"./FSRow-INmIKFdh.js";import"./useColors-Vs2IEe9j.js";import"./useRules-x0QjY4Q1.js";import"./attrs-MHE5gvkP.js";import"./index-CDgzm9bu.js";import"./VDefaultsProvider-Cc9yRZlY.js";import"./VInput-wAcnv9jX.js";import"./VIcon-C4B1HlwY.js";import"./color-BISg-wJ0.js";import"./size-DClJ0Y2o.js";import"./transition-Cn4y-kzG.js";import"./density-idTtANSd.js";import"./VSelectionControl-Cny4pj_Z.js";import"./index-CDlFKbNm.js";import"./VLabel-Csx90f7h.js";import"./loader-BQgnoBI3.js";import"./VProgressLinear-BO9FluKC.js";import"./intersectionObserver-84nt5_EF.js";import"./anchor-CHd9m5zH.js";import"./rounded-NYfqmRVi.js";import"./VProgressCircular-Cb6PuPBj.js";import"./FSSelectField-DNfRbvv8.js";import"./FSDialogMenu-DFPBTODd.js";import"./FSCard-BptRxQKu.js";import"./FSRouterLink-CFF_QY12.js";import"./VDialog-t7DSUz_g.js";import"./VOverlay-DUC-m3jl.js";import"./easing-DY7PVvcf.js";import"./lazy-D0lTZLJY.js";import"./router-Dmv4gmX-.js";import"./scopeId-UCw_jipm.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CKExEw-m.js";import"./FSSlideGroup-CRdCUwSj.js";import"./FSButtonNextIcon-kUhkKSYP.js";import"./FSButton-DnvorPLM.js";import"./FSText-BnJiFy9S.js";import"./FSIcon-B3gFqD9v.js";import"./VSlideGroup-hB7nw8oN.js";import"./group-BiQ6MY7f.js";import"./VSlideGroupItem-u7UAX1Sr.js";import"./FSToggleSet-U4wfjBcB.js";import"./FSWrapGroup-BzSQum7h.js";import"./FSBaseField-BlPpywY8.js";import"./FSTextField-DHo1n3FT.js";import"./VTextField-CE881Uh_.js";import"./VField-XEOCs5z3.js";import"./index-B3ZgTeAF.js";import"./FSCheckbox-DIpcimJN.js";import"./VCheckboxBtn-BO0NagNC.js";import"./FSFadeOut-Ry7pW9yW.js";import"./FSLoader-DKJYbotu.js";import"./elevation-BemG7pDp.js";import"./FSRadio-CoWa8G-T.js";import"./VSelect-Bqz1altz.js";import"./VList-CRT9m3Bg.js";import"./border-CAV1mT-d.js";import"./variant-NANEeSka.js";import"./VImg-C135ON4i.js";import"./VMenu-C7fjdsCe.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-r6xmMFUs.js";import"./FSDialogSubmit-C8JHSmW-.js";import"./FSDialog-CpExzo92.js";import"./FSCalendarTwin-Dn8KBKUE.js";import"./useDateFormat-DMw78emP.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-PQzDeAnt.js";import"./VBtn-CKpCxvMr.js";import"./position-DE4W2-UM.js";import"./FSClock-L8yWUSW5.js";import"./FSSlider-BjWrR4fV.js";import"./VSlider-BwWHsipd.js";import"./VSliderTrack-3_NmzaOq.js";import"./FSNumberField-t0p1WPbP.js";import"./FSForm-rMXD_xsn.js";import"./rules-pKW9TL59.js";import"./time-CeG25Mfe.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const mr={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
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
