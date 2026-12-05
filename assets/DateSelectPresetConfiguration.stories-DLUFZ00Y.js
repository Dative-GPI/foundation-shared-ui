import{a as g,b as u}from"./properties-Qw-O9fbT.js";import D from"./FSSwitch-CcHxDLps.js";import{F as l}from"./FSTermField-CjP0NnKZ.js";import{F as P}from"./FSSelectDashboardDatePreset-Dgju5JSv.js";import{F as o}from"./FSDateSelectPresetConfiguration-D4EsIwAV.js";import{s as n}from"./settings.mock-ELr8Z0Mp.js";import"./iframe-BZxavCRf.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-BCBhT3KO.js";import"./useBreakpoints-Tne4Lq1B.js";import"./useSlots-DsjYBm-Z.js";import"./FSCol-CUsSAbns.js";import"./css-E5CjE1ac.js";import"./FSRow-CY84yEQi.js";import"./useColors-BLLxtA7t.js";import"./useRules-CFsXxy-b.js";import"./attrs-MHE5gvkP.js";import"./index-CiE2Z3PH.js";import"./VDefaultsProvider-p0CLmfWl.js";import"./VInput-JVfkYZK0.js";import"./VIcon-BI2tm2Vi.js";import"./color-C9_cIWFp.js";import"./size-NRX1d6RP.js";import"./transition-xNGgt7aB.js";import"./density-D5kwS2sX.js";import"./VSelectionControl-BflILHjd.js";import"./index-BcEGx48X.js";import"./VLabel-QUihaUxW.js";import"./loader-BU0nveR8.js";import"./VProgressLinear-CIv1xKnS.js";import"./intersectionObserver-CbNC3_ba.js";import"./anchor-DdgIBpXv.js";import"./rounded-DOIC99Ya.js";import"./VProgressCircular-DTs9W1xD.js";import"./FSSelectField-6yl7WzLm.js";import"./FSDialogMenu-C2XmKTzX.js";import"./FSCard--bR-FrhF.js";import"./FSRouterLink-CI7iuyml.js";import"./VDialog-DocYzSXN.js";import"./VOverlay-CSi2ILXg.js";import"./easing-DY7PVvcf.js";import"./lazy-ZE2MeIL8.js";import"./router-CHQ2X4T-.js";import"./scopeId-Dc0iMhT3.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DwrF_5fr.js";import"./FSSlideGroup-o7j4Tdow.js";import"./FSButtonNextIcon-Cof5fOtm.js";import"./FSButton-DNCgQfvQ.js";import"./FSText-BAeVnxsh.js";import"./FSIcon-BcAJg67h.js";import"./VSlideGroup-YBkeJ-PR.js";import"./group-CKOpnvAN.js";import"./VSlideGroupItem-BMLU8lN8.js";import"./FSToggleSet-BlXt0Eik.js";import"./FSWrapGroup-dZNNEWqR.js";import"./FSBaseField-B5nHxDqw.js";import"./FSTextField-B51kAfcL.js";import"./VTextField-ft1gneHh.js";import"./VField-Wz_zi0mc.js";import"./index-BBa1aQ21.js";import"./FSCheckbox-D2V0bl9_.js";import"./VCheckboxBtn-BqF07Qjm.js";import"./FSFadeOut-CbXTwfjp.js";import"./FSLoader-CMqd1ENa.js";import"./elevation-M7cRaBQE.js";import"./FSRadio-TcRgkeZY.js";import"./VSelect-Bv4pQjRI.js";import"./VList-D6YVGQ1J.js";import"./border-Cp85zVvy.js";import"./variant-CmLOZOkn.js";import"./VImg-CaiQLn-k.js";import"./VMenu-CDh8AnSm.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-hApeqfJX.js";import"./FSDialogSubmit-6muyqH36.js";import"./FSDialog-cF2QGMuc.js";import"./FSCalendarTwin-BAL6NUIk.js";import"./useDateFormat-DM76L96c.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-CzhItKUR.js";import"./VBtn-oByymuGr.js";import"./position-Cl-R8QNS.js";import"./FSClock-Ds85dAxd.js";import"./FSSlider-DobJ_Gcl.js";import"./VSlider-DoPwrGrY.js";import"./VSliderTrack--vpjl3jf.js";import"./FSNumberField-nnvTD0qP.js";import"./FSForm-BzmfdjkY.js";import"./rules-Blg9OPl_.js";import"./time-lfDLY22d.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const mr={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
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
