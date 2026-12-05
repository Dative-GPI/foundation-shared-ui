import{a as g,b as u}from"./properties-Qw-O9fbT.js";import l from"./FSSwitch-DPWOJlcU.js";import{F as E}from"./FSSelectEntitiesField-BBonj5yd.js";import{F as P}from"./FSSelectDashboardEntityPreset-D5FqBAaM.js";import{F as r}from"./FSEntitySelectPresetConfiguration-DisLFkFk.js";import{s as a}from"./settings.mock-DEKWQ9jc.js";import{E as y}from"./applications-WAjZkOx7.js";import"./iframe-Cj2ttLEu.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-DOE4Ga_2.js";import"./useBreakpoints-AKP3XcxB.js";import"./useSlots-BCLRn2H4.js";import"./FSCol-DHHZv121.js";import"./css-DsfpuPmX.js";import"./FSRow-BSlmTsCq.js";import"./useColors-nOdo2XZ2.js";import"./useRules-BLoUbczm.js";import"./attrs-MHE5gvkP.js";import"./index-CrqLqI5l.js";import"./VDefaultsProvider-tu-Vxr-2.js";import"./VInput-BkF0QTdO.js";import"./VIcon-CWaX5SSm.js";import"./color-Bv9JFTUI.js";import"./size-Bbp2depq.js";import"./transition-CN7hegjx.js";import"./density-Dm6Mlz-a.js";import"./VSelectionControl-ZxFsSXB6.js";import"./index-BUVokY3D.js";import"./VLabel-Cf7YjJ7N.js";import"./loader-Cbg3Y0Vf.js";import"./VProgressLinear-RvPbLduh.js";import"./intersectionObserver-Dj6ccKpx.js";import"./anchor-CQvTtae8.js";import"./rounded-v9l-in7i.js";import"./VProgressCircular-Dhcfg2kl.js";import"./FSEntityField-DL-zKgC-.js";import"./FSBaseField-Dr0Q4XzG.js";import"./FSSelectField-QJuFjnOF.js";import"./FSDialogMenu-BDoQNSQE.js";import"./FSCard-CxEDYwGB.js";import"./FSRouterLink-BFYwQFcw.js";import"./VDialog-CqBMPX7-.js";import"./VOverlay-z2HSrnNE.js";import"./easing-DY7PVvcf.js";import"./lazy-CGIAKWhl.js";import"./router-BZm7qkai.js";import"./scopeId-CG86n1Mt.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-dTKbjZ-1.js";import"./FSSlideGroup-D5elD6ZD.js";import"./FSButtonNextIcon-DHVwtzjq.js";import"./FSButton-rojmkbRL.js";import"./FSText-CsyEJBoc.js";import"./FSIcon-BBsQHmYN.js";import"./VSlideGroup-DJN6PIG2.js";import"./group-BBzqqZdw.js";import"./VSlideGroupItem-CAnppEGw.js";import"./FSToggleSet-BTK0xCRg.js";import"./FSWrapGroup-B6uuRrjx.js";import"./FSTextField-Dg_5M2MH.js";import"./VTextField-1tIGNa-i.js";import"./VField-CsCQsDzP.js";import"./index-BbGajGbl.js";import"./FSCheckbox-k4OsyMXy.js";import"./VCheckboxBtn-DdyRYrFv.js";import"./FSFadeOut-A_NF1uyt.js";import"./FSLoader-B_kONFug.js";import"./elevation-DFd_OhsK.js";import"./FSRadio-BUPEtPTQ.js";import"./VSelect-BkwuCpOB.js";import"./VList-anxP2ZfH.js";import"./border-Bc8JJ6yi.js";import"./variant-CycCFDKT.js";import"./VImg-CY5Q6A1W.js";import"./VDivider-dVqls8K9.js";import"./VMenu-CVjtczrw.js";import"./FSColor-Bc40D9zx.js";import"./FSDialogSelectEntities-BjUMcXy2.js";import"./FSDialogSubmit-Dm6pSc4x.js";import"./FSDialog-D9MumRox.js";import"./FSAutocompleteField-DzeyOuYL.js";import"./FSSearchField-kUVy8Hq2.js";import"./filter-D4WrW7qZ.js";const Qt={title:"Core/Components/WidgetConfigurations/EntitySelectPresetConfiguration",component:r,tags:["autodocs"],argTypes:{...u([l,P,E],r),...g(r)}},c={render:d=>({components:{FSEntitySelectPresetConfiguration:r},setup(){return{args:d}},template:`
      <FSEntitySelectPresetConfiguration
        v-model:useEntityPreset="args.useEntityPreset"
        v-model:entityPresetCode="args.entityPresetCode"
        v-model:entityType="args.entityType"
        v-model:entitiesIds="args.entitiesIds"
        v-bind="args"
      />
    `})},t={...c,args:{settings:a,useEntityPreset:!1,entityPresetCode:"",entityType:y.Device,entitiesIds:[]}},e={...c,args:{settings:a,useEntityPreset:!0,entityPresetCode:"locations",entityType:y.Device,entitiesIds:[]}},Rt=["CustomEntities","UsePreset"];var i,o,s;t.parameters={...t.parameters,docs:{...(i=t.parameters)==null?void 0:i.docs,source:{originalSource:`{
  ...BaseStory,
  args: {
    settings: settingsMock,
    useEntityPreset: false,
    entityPresetCode: '',
    entityType: EntityType.Device,
    entitiesIds: [],
  },
}`,...(s=(o=t.parameters)==null?void 0:o.docs)==null?void 0:s.source}}};var m,p,n;e.parameters={...e.parameters,docs:{...(m=e.parameters)==null?void 0:m.docs,source:{originalSource:`{
  ...BaseStory,
  args: {
    settings: settingsMock,
    useEntityPreset: true,
    entityPresetCode: 'locations',
    entityType: EntityType.Device,
    entitiesIds: [],
  },
}`,...(n=(p=e.parameters)==null?void 0:p.docs)==null?void 0:n.source}}};export{t as CustomEntities,e as UsePreset,Rt as __namedExportsOrder,Qt as default};
