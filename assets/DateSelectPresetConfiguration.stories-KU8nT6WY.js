import{a as g,b as u}from"./properties-Qw-O9fbT.js";import D from"./FSSwitch-D_bDIiwx.js";import{F as l}from"./FSTermField-DD8DYHLV.js";import{F as P}from"./FSSelectDashboardDatePreset-n-H4uuqM.js";import{F as o}from"./FSDateSelectPresetConfiguration-CtXVL7rW.js";import{s as n}from"./settings.mock-D25Nh9sF.js";import"./iframe-CqaQTXhi.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-Cigt6HQ5.js";import"./useBreakpoints-7I0ayDPc.js";import"./useSlots-j8gPBmhn.js";import"./FSCol-Cwu5D1SH.js";import"./css-CTi5GDz8.js";import"./FSRow-KyG-G4t4.js";import"./useColors-CW83VpO0.js";import"./useRules-GoBI7Ym2.js";import"./attrs-MHE5gvkP.js";import"./index-GbsXjlHU.js";import"./VDefaultsProvider-WTYbr8Xj.js";import"./VInput-CUxohOSp.js";import"./VIcon-DOwf5xO9.js";import"./color-uQlCN3pX.js";import"./size-DyCck3zO.js";import"./transition-cZksfqAw.js";import"./density-HjwagAH_.js";import"./VSelectionControl-BuX0H___.js";import"./index-CMGC8Mb5.js";import"./VLabel-B1MvBBM5.js";import"./loader-C-V43v27.js";import"./VProgressLinear-DHTzBir_.js";import"./intersectionObserver-BbWUxd57.js";import"./anchor-ubzqal2j.js";import"./rounded-DuTI7A7b.js";import"./VProgressCircular-Bj1JBNa6.js";import"./FSSelectField-DiZl7a02.js";import"./FSDialogMenu-B_4ssB9X.js";import"./FSCard-DJEuwrFk.js";import"./FSRouterLink-Bcec8x0Q.js";import"./VDialog-B-DsH36Q.js";import"./VOverlay-BQLULMKj.js";import"./easing-DY7PVvcf.js";import"./lazy-C8epJqyf.js";import"./router-D6I3ueXX.js";import"./scopeId-DjJhUbGJ.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-BSLxIYEQ.js";import"./FSSlideGroup-DFA1sMf8.js";import"./FSButtonNextIcon-DG0PNbIs.js";import"./FSButton-DCNW1ZiI.js";import"./FSText-D37cMHUP.js";import"./FSIcon-BsqnJI98.js";import"./VSlideGroup-BwcSqDQX.js";import"./group-CV58SCwO.js";import"./VSlideGroupItem-BrIPr7cD.js";import"./FSToggleSet-BXxMcn-N.js";import"./FSWrapGroup-BX7fND-5.js";import"./FSBaseField-DvrmTAzk.js";import"./FSTextField-CyLMPtJU.js";import"./VTextField-BY6wN4kB.js";import"./VField-2tInPkDC.js";import"./index-Cqbt-H4n.js";import"./FSCheckbox-rhLLa7bD.js";import"./VCheckboxBtn-CK1eLeOJ.js";import"./FSFadeOut-TuKQc4Tg.js";import"./FSLoader-Cn4ADndb.js";import"./elevation-DTU_jagA.js";import"./FSRadio-BO3CpRHs.js";import"./VSelect-Cms6cEl2.js";import"./VList-CtI1gibM.js";import"./border-BjmTW0h-.js";import"./variant-CpBki0WJ.js";import"./VImg-Cp6dxyK8.js";import"./VMenu-Rxocd_tY.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-BF0917rY.js";import"./FSDialogSubmit-ChmSfdn9.js";import"./FSDialog-CeJdRfPv.js";import"./FSCalendarTwin-Csy1NrnQ.js";import"./useDateFormat-0CzVyVRI.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-CggXOgu0.js";import"./VBtn-BqhmqllD.js";import"./position-Dbqmfta8.js";import"./FSClock-C4t3VyiT.js";import"./FSSlider-DmY2659U.js";import"./VSlider-WMU7BdY0.js";import"./VSliderTrack-Cf7tk9BX.js";import"./FSNumberField-CQYt4P6V.js";import"./FSForm-I_qlD_hL.js";import"./rules-Bkhy-hBJ.js";import"./time-o2J_jpBH.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const mr={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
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
