import{a as g,b as u}from"./properties-Bh9z9y1n.js";import D from"./FSSwitch-BH1F03Pc.js";import{F as l}from"./FSTermField-B4v8Ff7G.js";import{F as P}from"./FSSelectDashboardDatePreset-Dw-omvwa.js";import{F as o}from"./FSDateSelectPresetConfiguration-b9mLdGg8.js";import{s as n}from"./settings.mock-BH4Epyap.js";import"./iframe-oAv8dEFM.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-CYzsXPBG.js";import"./useBreakpoints-6lQKgfvh.js";import"./useSlots-ouNS1fsA.js";import"./FSCol-Fo5HCwXK.js";import"./css-igWhbTIH.js";import"./FSRow-CRUcO92-.js";import"./useColors-eGSZYKOI.js";import"./useRules-E1O2eHb7.js";import"./attrs-MHE5gvkP.js";import"./index-CAsRS_M4.js";import"./VDefaultsProvider-De9HNF_A.js";import"./VInput-CsYHE2C6.js";import"./VIcon-BJBJIl9v.js";import"./color-LjPVRfow.js";import"./size-U9D4Kv4N.js";import"./transition-COAzpLhB.js";import"./density-DpSC4mCc.js";import"./VSelectionControl-cVZ6NuNv.js";import"./index-DsnIUS7s.js";import"./VLabel-DExzdbov.js";import"./loader-DavPtIOn.js";import"./VProgressLinear-BBoN9hGh.js";import"./intersectionObserver-BX5KGs6d.js";import"./anchor-k5doXiBg.js";import"./rounded-BiragKcv.js";import"./VProgressCircular-DNtaXojr.js";import"./FSSelectField-CF0TUW8t.js";import"./FSDialogMenu-CP2Uy8pp.js";import"./FSCard-T9mqilgC.js";import"./FSRouterLink-CI9owGAj.js";import"./VDialog-9syCAXyb.js";import"./VOverlay-BZKjxyJd.js";import"./easing-DY7PVvcf.js";import"./lazy-VM6Nyvd9.js";import"./router-BGxYELLb.js";import"./scopeId-D9vUVxif.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-pIioGp8Z.js";import"./FSSlideGroup-CSUay-zV.js";import"./FSButtonNextIcon-BCN7yozg.js";import"./FSButton-DaV9d4P0.js";import"./FSText-t5kZgSLR.js";import"./FSIcon-BK3rZzTK.js";import"./VSlideGroup-Du0sy0sA.js";import"./group-BRDJEbRy.js";import"./VSlideGroupItem-C95Nq05n.js";import"./FSToggleSet-DpFwrKpP.js";import"./FSWrapGroup-B6mEe5Uv.js";import"./FSBaseField-BPmuipAs.js";import"./FSTextField-Dl6qw9d_.js";import"./VTextField-By975V-6.js";import"./VField-oQPCiUM9.js";import"./index-BOvjl7Xe.js";import"./FSCheckbox-BsnONK3X.js";import"./VCheckboxBtn-CJM6VFZN.js";import"./FSFadeOut-BXXfyasS.js";import"./FSLoader-B8gu8hjI.js";import"./elevation-BULy9RU2.js";import"./FSRadio-DdKMLyh7.js";import"./VSelect-CL9jcazU.js";import"./VList-B5Y98ti5.js";import"./border-Cyp14hOr.js";import"./variant-84WWR8Mc.js";import"./VImg-C-KWeV-r.js";import"./VMenu-Zz7coeTt.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-BePiiYuG.js";import"./FSDialogSubmit-CngfgfiR.js";import"./FSDialog-CnZF7QQ0.js";import"./FSCalendarTwin-qT8xh64-.js";import"./useDateFormat-ZPkpVwm_.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-C9BweYQL.js";import"./VBtn-BueX1EAf.js";import"./position-Du7vFPXD.js";import"./FSClock-Cn9Mw0Kf.js";import"./FSSlider-7Ti6rrjf.js";import"./VSlider-C3Mv_8b1.js";import"./VSliderTrack-CNHxlCa5.js";import"./FSNumberField-C1qzD7Px.js";import"./props-CkbQL5BV.js";import"./FSForm-7A2cEX_t.js";import"./rules-BNiP-M58.js";import"./time-DUUq_6gG.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const ir={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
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
