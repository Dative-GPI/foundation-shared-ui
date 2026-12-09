import{a as g,b as u}from"./properties-BMq2UD_t.js";import D from"./FSSwitch-zDEJlYmV.js";import{F as l}from"./FSTermField-D5hWh8BH.js";import{F as P}from"./FSSelectDashboardDatePreset-BQQ5oTE2.js";import{F as o}from"./FSDateSelectPresetConfiguration-Bmd7RIO3.js";import{s as n}from"./settings.mock-d7ca69SR.js";import"./iframe-BuabV4aR.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-P1VVDxmF.js";import"./useBreakpoints-CHtCcuGl.js";import"./useSlots-CXGi5-BT.js";import"./FSCol-6ZnQ5Nna.js";import"./css-Ct5Cx4CD.js";import"./FSRow-YYPS-wX9.js";import"./useColors-Bp5teqI9.js";import"./useRules-FU8jjCOW.js";import"./attrs-MHE5gvkP.js";import"./index-C-StIGJx.js";import"./VDefaultsProvider-DuDdkhb4.js";import"./VInput-ClyGyYdF.js";import"./VIcon-CYeE684j.js";import"./color-B3ryLaME.js";import"./size-CgWW4P6j.js";import"./transition-zQ425ypI.js";import"./density-CJI9eDgw.js";import"./VSelectionControl-B7jD6uXJ.js";import"./index-CIX_40UB.js";import"./VLabel-DfLRbPfk.js";import"./loader-eTP3Sk_s.js";import"./VProgressLinear-dWLqZRoJ.js";import"./intersectionObserver-BGzEi87u.js";import"./anchor-0sdB4fbN.js";import"./rounded-CqJzQq8w.js";import"./VProgressCircular-CEAjdkQu.js";import"./FSSelectField-Dn_pO1OS.js";import"./FSDialogMenu-PAMMYnD4.js";import"./FSCard-3HVhtEPx.js";import"./FSRouterLink-DpY-GFvn.js";import"./VDialog-CNap3xvB.js";import"./VOverlay-SLH7PaqT.js";import"./easing-DY7PVvcf.js";import"./lazy-hh_SHvjk.js";import"./router-DpLTZfLb.js";import"./scopeId-BkKOIfh5.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-D3cSt0On.js";import"./FSSlideGroup-SnMnfEel.js";import"./FSButtonNextIcon-YKzAWwHP.js";import"./FSButton-D5PQo3XK.js";import"./FSText-DyAHu9ZO.js";import"./FSIcon-L7xyclwD.js";import"./VSlideGroup-CuFLQqvZ.js";import"./group-BZuwE2X-.js";import"./VSlideGroupItem-FCjQIsfv.js";import"./FSToggleSet-C-n3wDOM.js";import"./FSWrapGroup-DSPKyUYq.js";import"./FSBaseField-DyliRPQz.js";import"./FSTextField-BJ2yJvo3.js";import"./VTextField-C0T9Y9yl.js";import"./VField-Cv8QMa1C.js";import"./index-LqNL-8N0.js";import"./FSCheckbox-DYrBPLe7.js";import"./VCheckboxBtn-Djif_M78.js";import"./FSFadeOut-iCdwo-OR.js";import"./FSLoader-BORkIKyP.js";import"./elevation-liCdYPpd.js";import"./FSRadio-DPQqtpKB.js";import"./VSelect-BLGN-ryE.js";import"./VList-B6xhISWx.js";import"./border-PFnq0NGN.js";import"./variant-lvU1d9u-.js";import"./VImg-DWFuitYq.js";import"./VMenu-CuY68KrB.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-DZLvLjUY.js";import"./FSDialogSubmit-cc4I0WvT.js";import"./FSDialog-Dtsn__8k.js";import"./FSForm-DUN2R7v5.js";import"./FSCalendarTwin-CJOm5Zd2.js";import"./useDateFormat-KcDNiMBZ.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-BDi8-lMy.js";import"./VBtn-DTIzzUqs.js";import"./position-CdSEfbkM.js";import"./FSClock-BoqsWMJ_.js";import"./FSSlider-BVFNO6fy.js";import"./vuetify-CTP8_15k.js";import"./VSlider-BSmj3UJq.js";import"./VSliderTrack-Cd-ZaVwO.js";import"./useConfirmEdit-mz8X1E6u.js";import"./FSNumberField-Dq-22kkC.js";import"./props-CkbQL5BV.js";import"./useCompositeValue-BxvQhn90.js";import"./rules-C90SjLyS.js";import"./time-CbnU4PcX.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const ar={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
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
}`,...(a=(s=r.parameters)==null?void 0:s.docs)==null?void 0:a.source}}};export{t as CustomDate,r as UsePreset,nr as __namedExportsOrder,ar as default};
