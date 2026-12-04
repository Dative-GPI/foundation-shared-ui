import{a as g,b as u}from"./properties-Qw-O9fbT.js";import D from"./FSSwitch-BSQlHX0d.js";import{F as l}from"./FSTermField-oBbYhVSi.js";import{F as P}from"./FSSelectDashboardDatePreset-BwyutwMj.js";import{F as o}from"./FSDateSelectPresetConfiguration-nd1dfvDE.js";import{s as n}from"./settings.mock-DCJGnF5d.js";import"./iframe-BaLUPea1.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-BXGPCEyL.js";import"./useBreakpoints-mHBqkfQZ.js";import"./useSlots-PshumQhB.js";import"./FSCol-dFQJg_tX.js";import"./css-C8MPQhzd.js";import"./FSRow-DEtD5hfe.js";import"./useColors-DQuKylj3.js";import"./useRules-CcH8zU3k.js";import"./attrs-MHE5gvkP.js";import"./index-Bvdor4wQ.js";import"./VDefaultsProvider-hogOzKZg.js";import"./VInput-DT7spkfJ.js";import"./VIcon-Cf7iXit6.js";import"./color-Dswuju6C.js";import"./size-xPJcOEsw.js";import"./transition-BGx4dyRK.js";import"./density-BO_3Fu6Z.js";import"./VSelectionControl-DVbBdQYJ.js";import"./index-DQw4OJGR.js";import"./VLabel-BPHFbvxB.js";import"./loader-CS1ocUGi.js";import"./VProgressLinear-0pMsV59u.js";import"./intersectionObserver-Ccqvfd_E.js";import"./anchor-B2pFNVeY.js";import"./rounded-BmqS52hG.js";import"./VProgressCircular-D_dJsYjM.js";import"./FSSelectField-CfTWLSJ_.js";import"./FSDialogMenu-D0CMFxGE.js";import"./FSCard-DghSOp7A.js";import"./FSRouterLink-5eAAfS-F.js";import"./VDialog-DJ-nbMSG.js";import"./VOverlay-DrH2TwTu.js";import"./easing-DY7PVvcf.js";import"./lazy-B9IDCka2.js";import"./router-CpU6c2kN.js";import"./scopeId-BOjS5wsO.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-yHqngvFA.js";import"./FSSlideGroup-Hp1I-UdC.js";import"./FSButtonNextIcon-C76xqR1E.js";import"./FSButton-4CHE5SBg.js";import"./FSText-D9E-gXV9.js";import"./FSIcon-DaXlGfLM.js";import"./VSlideGroup-BvBP9dxP.js";import"./group-DY1Hs-_W.js";import"./VSlideGroupItem-BP2USI_k.js";import"./FSToggleSet-DPE67ExO.js";import"./FSWrapGroup-JYrtVcLu.js";import"./FSBaseField-B3auIiMI.js";import"./FSTextField-IaYCJNe9.js";import"./VTextField-BVtiWYy0.js";import"./VField-DOXuyL5n.js";import"./index-5jHbMU5G.js";import"./FSCheckbox-xRO4DLnd.js";import"./VCheckboxBtn-WI-wAUQo.js";import"./FSFadeOut-CmsJ6mTA.js";import"./FSLoader-BCE0Ug7E.js";import"./elevation-C_ATaTfY.js";import"./FSRadio-j6SnXYAZ.js";import"./VSelect-BP5XsrlR.js";import"./VList-4MCYppF9.js";import"./border-C5_7ChDw.js";import"./variant-DrXXqKVK.js";import"./VImg-CDlrZXeL.js";import"./VDivider-Dhg9JtTj.js";import"./VMenu-sZm-xXtX.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-hpdz38QI.js";import"./FSDialogSubmit-BtWQVQnB.js";import"./FSDialog-ryBx4XMO.js";import"./FSCalendarTwin-B2hcn37R.js";import"./useDateFormat-flvU9vn1.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-CL7okqWB.js";import"./VBtn-BlajxceP.js";import"./position-ucbMbeRD.js";import"./FSClock-Cmol--cn.js";import"./FSSlider-DKpq6Bs_.js";import"./VSlider-A7Vsm9VJ.js";import"./VSliderTrack-BFS8aKcd.js";import"./FSNumberField-tdVzWjEa.js";import"./FSForm-DG8pz-TT.js";import"./rules-BjjDx6b4.js";import"./time-mwo0bXzl.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const ir={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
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
