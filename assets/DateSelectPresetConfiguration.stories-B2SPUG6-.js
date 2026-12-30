import{a as g,b as u}from"./properties-BMq2UD_t.js";import D from"./FSSwitch-DFaszSlE.js";import{F as l}from"./FSTermField-lkfdHurT.js";import{F as P}from"./FSSelectDashboardDatePreset-BH2Me190.js";import{F as o}from"./FSDateSelectPresetConfiguration-DrxwLaSx.js";import{s as n}from"./settings.mock-CFcoYBG5.js";import"./iframe-CkBeCRg1.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-DBfiF-xO.js";import"./useSlots-BabiXxuS.js";import"./useTextFonts-JIGyrvfD.js";import"./useBreakpoints-BTX2vj2k.js";import"./FSCol-DuxGvjN4.js";import"./css-BsKJOKfv.js";import"./FSRow-pvQOH7xM.js";import"./useColors-DXDGzb1e.js";import"./useRules-C3IZK6GJ.js";import"./attrs-MHE5gvkP.js";import"./index-CDns08Hh.js";import"./VDefaultsProvider-D2oHsLKy.js";import"./VInput-CStiaVpG.js";import"./VIcon-Ctu31ROp.js";import"./color-Ct6aOhJY.js";import"./size-DKGPRplY.js";import"./transition-DIJeF4Y_.js";import"./density-CmXovJGs.js";import"./VSelectionControl-kxhMmzbM.js";import"./index-CnZgQ0jw.js";import"./VLabel-fAt9ms3k.js";import"./loader-1QOPZvdT.js";import"./VProgressLinear-BjSd6vXX.js";import"./intersectionObserver-CbgPjvW6.js";import"./anchor-CeiV1w57.js";import"./rounded-5pa_Yr3u.js";import"./VProgressCircular-BU66BvjH.js";import"./FSSelectField-gJMEDkBT.js";import"./FSDialogMenu-3J56CBo6.js";import"./FSCard-B4zJhfCb.js";import"./FSRouterLink-CsvEWju6.js";import"./VDialog-CRXiEEZ-.js";import"./VOverlay-Ci3oKc1-.js";import"./easing-DY7PVvcf.js";import"./lazy-DaoKV79x.js";import"./router-CdDLp_WU.js";import"./scopeId-VOBto022.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-UweVePck.js";import"./FSSlideGroup-ZEHB6RxZ.js";import"./FSButtonNextIcon-CD-qBhCR.js";import"./FSButton-DibsBrvU.js";import"./FSText-CyKReT4f.js";import"./FSIcon-rdcTBtW6.js";import"./VSlideGroup-CY3ob_ic.js";import"./group-Butnmyzx.js";import"./VSlideGroupItem-XRvBNSfM.js";import"./FSToggleSet-DQrYcJUh.js";import"./FSWrapGroup-C6MTPZwp.js";import"./FSBaseField-CP8PArWt.js";import"./FSTextField-Bvg3PDbf.js";import"./VTextField-BOgpQZ-8.js";import"./VField-DkbOvk14.js";import"./index-Dc-Krd6_.js";import"./FSCheckbox-C3rMB51p.js";import"./VCheckboxBtn-C-uPAjlR.js";import"./FSFadeOut-DCHLZkbs.js";import"./FSLoader-KN3S_Lf-.js";import"./elevation-CKTqC80q.js";import"./FSRadio-B-4Kg8fs.js";import"./VSelect-Dr2SkROj.js";import"./VList-CahlOJM2.js";import"./border-BXlwZ-YJ.js";import"./variant-DgP50nPh.js";import"./VImg-iqPmkQz6.js";import"./VMenu-CGYtmB1Y.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-D7HC-kUH.js";import"./FSDialogSubmit-DTAM2Kon.js";import"./FSDialog-B5F077Ri.js";import"./FSForm-DRM4MLZP.js";import"./FSCalendarTwin-DezFFSy8.js";import"./useDateFormat-Bcmp5pMr.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-DxnYieIY.js";import"./VBtn-D9El6D-2.js";import"./position-CA_7mKIn.js";import"./FSClock-Dx0gC5eO.js";import"./FSSlider-EDKifcNB.js";import"./VSlider-82z9d6_2.js";import"./VSliderTrack-D3UcNlBI.js";import"./useConfirmEdit-D0WSLmQQ.js";import"./FSNumberField-CnGApnt3.js";import"./props-CkbQL5BV.js";import"./useCompositeValue-D_T11gPv.js";import"./rules-kSexWawe.js";import"./time-UwKkIkY8.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const ar={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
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
