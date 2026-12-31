import{a as g,b as u}from"./properties-BMq2UD_t.js";import D from"./FSSwitch-CSrOmay4.js";import{F as l}from"./FSTermField-EGRPU62h.js";import{F as P}from"./FSSelectDashboardDatePreset-JWIJ9UcW.js";import{F as o}from"./FSDateSelectPresetConfiguration-oHsuPRlp.js";import{s as n}from"./settings.mock-BW1s9pg9.js";import"./iframe-Bla3ysyI.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-CIFcnJ1k.js";import"./useSlots-Dc3WPIvm.js";import"./useTextFonts-DFqoQwgg.js";import"./useBreakpoints-C-_RovfE.js";import"./FSCol-DWOHqMvw.js";import"./css-9ijL1Z7D.js";import"./FSRow-BpQ6HypM.js";import"./useColors-CvWdWTD-.js";import"./useRules-B2xozqXz.js";import"./attrs-MHE5gvkP.js";import"./index-C7u_LPZA.js";import"./VDefaultsProvider-DThSxL_X.js";import"./VInput-ykbSfnxz.js";import"./VIcon-QyYTs4DH.js";import"./color-C8tM1JjY.js";import"./size-SHR7cyV3.js";import"./transition-B_sWmcWN.js";import"./density-Bkl6-puU.js";import"./VSelectionControl-CSYycDU3.js";import"./index-BXs9pQTN.js";import"./VLabel-BX9n1WbK.js";import"./loader-DUj1pZwm.js";import"./VProgressLinear-Bn717WnV.js";import"./intersectionObserver-jrYND8Ec.js";import"./anchor-HyqRjU46.js";import"./rounded-BXn8TchD.js";import"./VProgressCircular-BO2luBtg.js";import"./FSSelectField-B73vbmPd.js";import"./FSDialogMenu-Cbr__OGp.js";import"./FSCard-DXDTY8wP.js";import"./FSRouterLink-BV1bG_Nk.js";import"./VDialog-CRwFBna5.js";import"./VOverlay-BVLGwn0y.js";import"./easing-DY7PVvcf.js";import"./lazy-DLaO-BZs.js";import"./router-BMmDtuRO.js";import"./scopeId-BmINJOpA.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-BZ_eh2pD.js";import"./FSSlideGroup-DW4hLikk.js";import"./FSButtonNextIcon-CTLQhOZ7.js";import"./FSButton-CcbGG3Av.js";import"./FSText-BSwaf2eJ.js";import"./FSIcon-BDu9pm0c.js";import"./VSlideGroup-BDtNOgzf.js";import"./group-hH3s0td-.js";import"./VSlideGroupItem-BguhmIME.js";import"./FSToggleSet-jfL3jV7b.js";import"./FSWrapGroup-yol8n6RG.js";import"./FSBaseField-BSCN0f2M.js";import"./FSTextField-CeUTI5zm.js";import"./VTextField-s58IlufD.js";import"./VField-DFFziswe.js";import"./index-Dm-oDpf6.js";import"./FSCheckbox-DYwLJhHe.js";import"./VCheckboxBtn-Fu39OrFZ.js";import"./FSFadeOut-DWMDF0ln.js";import"./FSLoader-t2nLANo3.js";import"./elevation-DpnZQtOp.js";import"./FSRadio-IMR9TUCU.js";import"./VSelect-Dip69I1T.js";import"./VList-BfRKI9Mh.js";import"./border-DiVpHxB4.js";import"./variant-BMW8ohfq.js";import"./VImg-DDoV2nby.js";import"./VMenu-CORnpgvo.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-B-4_5UIq.js";import"./FSDialogSubmit-C74yNTzi.js";import"./FSDialog--zeUIcyl.js";import"./FSForm-Dsapw03D.js";import"./FSCalendarTwin-mP23dAAh.js";import"./useDateFormat-BB9jwz8y.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-D0wUuWDV.js";import"./VBtn-COAJujYS.js";import"./position-w9NNAjFt.js";import"./FSClock-Cz1uRF75.js";import"./FSSlider-Jjk5CjHC.js";import"./VSlider-CPH2yeuC.js";import"./VSliderTrack-B68CNPOv.js";import"./useConfirmEdit-BDBtnAQo.js";import"./FSNumberField-ByI9ntl5.js";import"./props-CkbQL5BV.js";import"./useCompositeValue-DRZ9kvrK.js";import"./rules-DE9lCbYA.js";import"./time-d2cpy5P0.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const ar={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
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
