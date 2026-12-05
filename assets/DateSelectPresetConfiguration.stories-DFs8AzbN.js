import{a as g,b as u}from"./properties-Qw-O9fbT.js";import D from"./FSSwitch-BVM_caOe.js";import{F as l}from"./FSTermField-CC82IhSt.js";import{F as P}from"./FSSelectDashboardDatePreset-CRog-rU6.js";import{F as o}from"./FSDateSelectPresetConfiguration-epMTGZqB.js";import{s as n}from"./settings.mock-BqhSrPmW.js";import"./iframe-DRYd8-rE.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-Dih4vwh9.js";import"./useBreakpoints-BMjyCyED.js";import"./useSlots-C-JOfHb7.js";import"./FSCol-DyMOPWAa.js";import"./css-DLqjJy08.js";import"./FSRow-C30c82we.js";import"./useColors-DLwV41R9.js";import"./useRules-DrjSgQ7q.js";import"./attrs-MHE5gvkP.js";import"./index-ClOxyLka.js";import"./VDefaultsProvider-DcXUL0P7.js";import"./VInput-BfctrBtS.js";import"./VIcon-FY4CLpxi.js";import"./color-CwN6KGm-.js";import"./size-CUGKKYUk.js";import"./transition-BDc_bc7I.js";import"./density--IXOrkWl.js";import"./VSelectionControl-BcwJhtUB.js";import"./index-DqUDtr7i.js";import"./VLabel-DHBCZRLN.js";import"./loader-cFGsCbZ9.js";import"./VProgressLinear-BGK88qyr.js";import"./intersectionObserver-tlzbhX34.js";import"./anchor-DcLjiaPz.js";import"./rounded-D4gONot-.js";import"./VProgressCircular-CzDIcpQs.js";import"./FSSelectField-Bt95Gh1P.js";import"./FSDialogMenu-MEi41mfd.js";import"./FSCard-schC8JFg.js";import"./FSRouterLink-uYsjdOmH.js";import"./VDialog-VtSNGK8W.js";import"./VOverlay-BO--9FM4.js";import"./easing-DY7PVvcf.js";import"./lazy-KHo24J4Z.js";import"./router-B2aUiXPD.js";import"./scopeId-DCjQ1-6a.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C8yDg7OQ.js";import"./FSSlideGroup-B-HH0sn2.js";import"./FSButtonNextIcon-BPi617PT.js";import"./FSButton-DI7BRigq.js";import"./FSText-2XczAiWf.js";import"./FSIcon-CKa2dZht.js";import"./VSlideGroup-udGy0Er5.js";import"./group-ChuQJhr4.js";import"./VSlideGroupItem-B8YlDCtU.js";import"./FSToggleSet-DjAGuuxY.js";import"./FSWrapGroup-BlfIOkTh.js";import"./FSBaseField-4PjvRxbN.js";import"./FSTextField-X-ox9_qP.js";import"./VTextField-CgLU4UZq.js";import"./VField-BP07NVnM.js";import"./index-DVw7Hg4U.js";import"./FSCheckbox-6VPDEYJ1.js";import"./VCheckboxBtn-C7jA5Svl.js";import"./FSFadeOut-BZKVEkd3.js";import"./FSLoader-X4jPupJm.js";import"./elevation-qSDz8bRc.js";import"./FSRadio-CF0W97tV.js";import"./VSelect-Qf_gdd1z.js";import"./VList-3jtpHTpd.js";import"./border-C3aagDxB.js";import"./variant-ytOc7xQC.js";import"./VImg-CEcwWO9q.js";import"./VMenu-DX0_TvOK.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-DxyAa5G5.js";import"./FSDialogSubmit-BpcrMcgn.js";import"./FSDialog-Caoo1s5k.js";import"./FSCalendarTwin-Bx2q8M_j.js";import"./useDateFormat-UgmVtRyB.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-BBXGU-ZG.js";import"./VBtn-DTJXET0X.js";import"./position-Dzay84tJ.js";import"./FSClock-DB5d0dKL.js";import"./FSSlider-C8aeGOk-.js";import"./VSlider-CG_B2C6J.js";import"./VSliderTrack-DqnEqxlZ.js";import"./FSNumberField-D_rWj9FC.js";import"./FSForm-D8xZ9aHv.js";import"./rules-CZCtsIPE.js";import"./time-BEtQLySx.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const mr={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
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
