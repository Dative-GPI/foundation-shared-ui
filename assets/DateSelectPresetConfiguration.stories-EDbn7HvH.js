import{a as g,b as u}from"./properties-Qw-O9fbT.js";import D from"./FSSwitch-IZwtZACd.js";import{F as l}from"./FSTermField-D1hm7rHb.js";import{F as P}from"./FSSelectDashboardDatePreset-BidvMdnd.js";import{F as o}from"./FSDateSelectPresetConfiguration-C7KNSh88.js";import{s as n}from"./settings.mock-C_5e6Y0v.js";import"./iframe-D66aMssq.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-5ne5ewzW.js";import"./useBreakpoints-DA4C5BU1.js";import"./useSlots-DYTPHP8z.js";import"./FSCol-ZQsvlvlu.js";import"./css-CSYD2b8o.js";import"./FSRow-lMkV5MGu.js";import"./useColors-CBh8UXXb.js";import"./useRules-DNolPdez.js";import"./attrs-MHE5gvkP.js";import"./index-BWRjBuYh.js";import"./VDefaultsProvider-D0ZmUwM9.js";import"./VInput-D9j8lXs_.js";import"./VIcon-cu7EpKkS.js";import"./color-BGBH_ofn.js";import"./size-CHb9InAl.js";import"./transition-lGG7H3s-.js";import"./density-Dpw5K7Y6.js";import"./VSelectionControl-Bzy7EdIS.js";import"./index-gRDotd2t.js";import"./VLabel-9o3cZGzS.js";import"./loader-4QB1KYlc.js";import"./VProgressLinear-CKyyX948.js";import"./intersectionObserver-DmWHhma8.js";import"./anchor-3Q5UAXgw.js";import"./rounded-C1bO1qni.js";import"./VProgressCircular-BtIpFCUL.js";import"./FSSelectField-DKOSt-X5.js";import"./FSDialogMenu-wyKu3pGt.js";import"./FSCard-BSSNnuQR.js";import"./FSRouterLink-CHcsiFxb.js";import"./VDialog-CPsG7Or1.js";import"./VOverlay-Bw8unFmu.js";import"./easing-DY7PVvcf.js";import"./lazy-2IhTRjKR.js";import"./router-DJaftVBW.js";import"./scopeId-a60ZMqCU.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-U439HbJa.js";import"./FSSlideGroup-D8iXgnty.js";import"./FSButtonNextIcon-T5oJhxWT.js";import"./FSButton-BqXFFlkY.js";import"./FSText-DuJMK2v2.js";import"./FSIcon-BOKikhNu.js";import"./VSlideGroup-ndNF53wm.js";import"./group-D2vfIZci.js";import"./VSlideGroupItem-BRPaS6gS.js";import"./FSToggleSet-DskR3zHf.js";import"./FSWrapGroup-OvIYOfsF.js";import"./FSBaseField-Db74vm8i.js";import"./FSTextField-DKepci-n.js";import"./VTextField-DkYL3zpV.js";import"./VField-CZfr1xHe.js";import"./index-B3D3jRU_.js";import"./FSCheckbox-BsdjMYht.js";import"./VCheckboxBtn-cE2PFBrL.js";import"./FSFadeOut-B6zgWQx0.js";import"./FSLoader-Di3FCchD.js";import"./elevation-CVupcpGk.js";import"./FSRadio-DO6ikW5S.js";import"./VSelect-0U-VgNcN.js";import"./VList-3rbLDfRW.js";import"./border-Ua3jKm5W.js";import"./variant-DzbJDwLD.js";import"./VImg-DuMd95wV.js";import"./VMenu-C3rRjNHs.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-vR_v_CYm.js";import"./FSDialogSubmit-Deiak0pp.js";import"./FSDialog-5UFMsj-Q.js";import"./FSCalendarTwin-C-6y46jP.js";import"./useDateFormat-BxK8G8Bb.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-BZaE0I9G.js";import"./VBtn-3Q0NeQa0.js";import"./position-B_1rv8N7.js";import"./FSClock-CJez_IuG.js";import"./FSSlider-1weCXal-.js";import"./VSlider-DNXPMTpz.js";import"./VSliderTrack-BDbK9I2t.js";import"./FSNumberField-CdwtXGIs.js";import"./FSForm-Bjtg0hzM.js";import"./rules-Csss6XH9.js";import"./time-BzVpobQm.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const mr={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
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
