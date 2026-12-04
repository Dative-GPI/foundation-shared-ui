import{a as g,b as u}from"./properties-Qw-O9fbT.js";import D from"./FSSwitch-D8Cai6i2.js";import{F as l}from"./FSTermField-DRa6TOsi.js";import{F as P}from"./FSSelectDashboardDatePreset-56HOkkjM.js";import{F as o}from"./FSDateSelectPresetConfiguration-BNsCuvnJ.js";import{s as n}from"./settings.mock-Bpz29JoL.js";import"./iframe-D8phHAxG.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-5deBeXaD.js";import"./useBreakpoints-8x5inhSQ.js";import"./useSlots-BbVg3zx4.js";import"./FSCol-BbYZQNrG.js";import"./css-6AmbDtvG.js";import"./FSRow-DNEYkt72.js";import"./useColors-DVdtQ7FF.js";import"./useRules-CfCmZpMj.js";import"./attrs-MHE5gvkP.js";import"./index-DjGoTPr7.js";import"./VDefaultsProvider-kvFsUXJ9.js";import"./VInput-CqaP9v1g.js";import"./VIcon-CVN2DWbN.js";import"./color-B7y0ijVh.js";import"./size-uXDBcgdp.js";import"./transition-zBH6gLA1.js";import"./density-D6dIbi6y.js";import"./VSelectionControl-BGj84Yk7.js";import"./index-Deb6ziTb.js";import"./VLabel-De0wznIc.js";import"./loader-BgFcNljJ.js";import"./VProgressLinear-r5tY0tfC.js";import"./intersectionObserver-BzXSzSP9.js";import"./anchor-CvqH9JUs.js";import"./rounded-ClCisKvx.js";import"./VProgressCircular-BFtFwPSB.js";import"./FSSelectField-BkyIQlbF.js";import"./FSDialogMenu-AqlJfOA0.js";import"./FSCard-D6zrEzCn.js";import"./FSRouterLink-BSVYE6Pe.js";import"./VDialog-BEySGH5j.js";import"./VOverlay-CVwyCHaz.js";import"./easing-DY7PVvcf.js";import"./lazy-RonyF57a.js";import"./router-xr1CfVad.js";import"./scopeId-B2G4rueF.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C7HzX9Vd.js";import"./FSSlideGroup-Y7fMeMGX.js";import"./FSButtonNextIcon-ChvM0kXs.js";import"./FSButton-DWPN6ylZ.js";import"./FSText-BQXKAHto.js";import"./FSIcon-CZJwt2jm.js";import"./VSlideGroup-DAUkZ3eS.js";import"./group-8JIuoJiM.js";import"./VSlideGroupItem-BOr0F1UM.js";import"./FSToggleSet-BGoO0lhL.js";import"./FSWrapGroup-BdxHCYIg.js";import"./FSBaseField-ChbcRiMv.js";import"./FSTextField-Nd_tPNVP.js";import"./VTextField-RtN5gHgu.js";import"./VField-BiQu1JKb.js";import"./index-C-jEX435.js";import"./FSCheckbox-B1rqAk5J.js";import"./VCheckboxBtn-S_5wUNet.js";import"./FSFadeOut-PafrrtYq.js";import"./FSLoader-lKGC1SNL.js";import"./elevation-HIVNgnQq.js";import"./FSRadio-BDQssvKd.js";import"./VSelect-BYpre1no.js";import"./VList-BYB-nkog.js";import"./border-DxkjDhO0.js";import"./variant-CfiBIABN.js";import"./VImg-D-mh1uH4.js";import"./VDivider-dyDhLdS0.js";import"./VMenu-D1pjVpoz.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-CZRHjGhV.js";import"./FSDialogSubmit-a_9iqp__.js";import"./FSDialog-gdO5dJSX.js";import"./FSCalendarTwin-_PMyp1F2.js";import"./useDateFormat-Cvbeu5Fd.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-DZpxu4kX.js";import"./VBtn-CgxPacH6.js";import"./position-BAtZm6P0.js";import"./FSClock-D7qWJxrM.js";import"./FSSlider-DqIsE9bn.js";import"./VSlider-DlDx4Jdm.js";import"./VSliderTrack-Ml7QE_-E.js";import"./FSNumberField-CUEIWXew.js";import"./FSForm-CBj6davl.js";import"./rules-DDyZ2jtU.js";import"./time-BhRSvVnG.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const ir={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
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
