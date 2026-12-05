import{a as g,b as u}from"./properties-Bh9z9y1n.js";import l from"./FSSwitch-BsFjvowM.js";import{F as E}from"./FSSelectEntitiesField-D9DcK4ds.js";import{F as P}from"./FSSelectDashboardEntityPreset-ZB00IvSZ.js";import{F as r}from"./FSEntitySelectPresetConfiguration-BXPUhWHP.js";import{s as a}from"./settings.mock-nCN7aN0f.js";import{E as y}from"./applications-WAjZkOx7.js";import"./iframe-ChWg1bO0.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-77fyAZvC.js";import"./useBreakpoints-CwUsbGmo.js";import"./useSlots-DBH3ABeW.js";import"./FSCol-COe1NFk4.js";import"./css-COcwi08l.js";import"./FSRow-BXp5ti0G.js";import"./useColors-is7B3m9j.js";import"./useRules-BMprzCjs.js";import"./attrs-MHE5gvkP.js";import"./index-rGAyaoUO.js";import"./VDefaultsProvider-C3GIxot4.js";import"./VInput-qaCOmFrR.js";import"./VIcon-DaRJxL6b.js";import"./color-D4e_dZpm.js";import"./size-CngttphG.js";import"./transition-DD5wxsg9.js";import"./density-OKRASUA3.js";import"./VSelectionControl-CYtfIvGR.js";import"./index-DhraZP1z.js";import"./VLabel-8FdqaVPU.js";import"./loader-CNKicBFC.js";import"./VProgressLinear-CRlmVHwK.js";import"./intersectionObserver-D-TFQjrw.js";import"./anchor-CQZdfAWC.js";import"./rounded-BtWJHexY.js";import"./VProgressCircular-Cr5R5rQ4.js";import"./FSEntityField-MAI-SVb0.js";import"./FSBaseField-DFU7FU2i.js";import"./FSSelectField-D7EabUPR.js";import"./FSDialogMenu-u85pzc75.js";import"./FSCard-B5u5-E6q.js";import"./FSRouterLink-CF3ryPgf.js";import"./VDialog-BIon7CHk.js";import"./VOverlay-BWkKAeCC.js";import"./easing-DY7PVvcf.js";import"./lazy-BBSqAJOU.js";import"./router-3JlcL8q3.js";import"./scopeId-Dxhno8kZ.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-BGdvd8qK.js";import"./FSSlideGroup-DuOnX67f.js";import"./FSButtonNextIcon-BDvP7Ief.js";import"./FSButton-BMjJkItZ.js";import"./FSText-jFLrOBk9.js";import"./FSIcon-Bp3sTx73.js";import"./VSlideGroup-DsiII2Cc.js";import"./group-DT13Ga8j.js";import"./VSlideGroupItem-CLbp-mEH.js";import"./FSToggleSet-CG2c8TXw.js";import"./FSWrapGroup-B_k_hfdr.js";import"./FSTextField-BGq8d6Ay.js";import"./VTextField-9HYFlmrp.js";import"./VField-CYL-nDWF.js";import"./index-DPanDaW9.js";import"./FSCheckbox-CIwd1V_q.js";import"./VCheckboxBtn-BvWYl0In.js";import"./FSFadeOut-DQpD8SKh.js";import"./FSLoader-g1qUD_xw.js";import"./elevation-DiSDk9It.js";import"./FSRadio-cYyte10Q.js";import"./VSelect-BCcQpbsa.js";import"./VList-D9kmvnW6.js";import"./border-aqeOBM0u.js";import"./variant-CLeNVKZN.js";import"./VImg-C0XMNFpw.js";import"./VMenu-Bxg0CHHZ.js";import"./FSColor-DvN_v3g9.js";import"./FSDialogSelectEntities-CY2byF_7.js";import"./FSDialogSubmit-CNit2nj9.js";import"./FSDialog-xPqc-wfe.js";import"./FSAutocompleteField-BTb3iX0_.js";import"./FSSearchField-DC-5lJLz.js";import"./props-CkbQL5BV.js";import"./filter-B5kx70Yo.js";const Qt={title:"Core/Components/WidgetConfigurations/EntitySelectPresetConfiguration",component:r,tags:["autodocs"],argTypes:{...u([l,P,E],r),...g(r)}},c={render:d=>({components:{FSEntitySelectPresetConfiguration:r},setup(){return{args:d}},template:`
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
