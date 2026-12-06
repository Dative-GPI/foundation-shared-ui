import{a as g,b as u}from"./properties-Bh9z9y1n.js";import l from"./FSSwitch-DnOY0-JL.js";import{F as E}from"./FSSelectEntitiesField-wkeS1dXt.js";import{F as P}from"./FSSelectDashboardEntityPreset-CaZ4Vknc.js";import{F as r}from"./FSEntitySelectPresetConfiguration-BXZc8Bvz.js";import{s as a}from"./settings.mock-C72Z-uUv.js";import{E as y}from"./applications-WAjZkOx7.js";import"./iframe-DoguCnDT.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-BeejNnHE.js";import"./useBreakpoints-COo5Tgpo.js";import"./useSlots-ByY0l9lo.js";import"./FSCol-DuOouvE0.js";import"./css-BaKaIkvX.js";import"./FSRow-Co8OG1sE.js";import"./useColors-Nn-Ebeul.js";import"./useRules-Cke-WDiv.js";import"./attrs-MHE5gvkP.js";import"./index-cQ2iVleI.js";import"./VDefaultsProvider-XV_67NoA.js";import"./VInput-BGMwlsgs.js";import"./VIcon-CPT8_Anq.js";import"./color-lOOmyu8T.js";import"./size-DSbP_aIf.js";import"./transition-C0LXpayv.js";import"./density-N5OpSi91.js";import"./VSelectionControl-DG2DOV-V.js";import"./index-D-C7L1PN.js";import"./VLabel-C71MA_Rx.js";import"./loader-D72vtMCP.js";import"./VProgressLinear-C4NRV5g4.js";import"./intersectionObserver-Cakl-7bM.js";import"./anchor-BME67w2n.js";import"./rounded-C3YCgItP.js";import"./VProgressCircular-DCqkCBcB.js";import"./FSEntityField-DkKJPvOw.js";import"./FSBaseField-DlE3ee2P.js";import"./FSSelectField-CwycV9At.js";import"./FSDialogMenu-HG6FeJXi.js";import"./FSCard-rCJyisEe.js";import"./FSRouterLink-T9G6uijv.js";import"./VDialog-DKZ8P4vX.js";import"./VOverlay-r0xMgYf7.js";import"./easing-DY7PVvcf.js";import"./lazy-BC_l1Rht.js";import"./router-sl8v3z6p.js";import"./scopeId-CfjlAM0l.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CrJtEv6t.js";import"./FSSlideGroup-CC8SFHpE.js";import"./FSButtonNextIcon-D5U02zDi.js";import"./FSButton-mHowgoy2.js";import"./FSText-D9OKyW96.js";import"./FSIcon-nyFs8vn8.js";import"./VSlideGroup-BUaxQa5H.js";import"./group-Cc6IgI2Q.js";import"./VSlideGroupItem-BECq_IMH.js";import"./FSToggleSet-DCPFJaNK.js";import"./FSWrapGroup-DkcWTcv6.js";import"./FSTextField-C2LmLqAW.js";import"./VTextField-BZzRQgNb.js";import"./VField-D9hNDIgc.js";import"./index-Bhxp-mXz.js";import"./FSCheckbox-CWcqkxt7.js";import"./VCheckboxBtn-Boll8EI0.js";import"./FSFadeOut-BRnH96d_.js";import"./FSLoader-DSiZwkit.js";import"./elevation-BrHeLl5T.js";import"./FSRadio-CA96BLFK.js";import"./VSelect-BmmLgxQz.js";import"./VList-3M_3x_l7.js";import"./border-HU3yxSm8.js";import"./variant-B0t8jK5k.js";import"./VImg-CPW-KmJl.js";import"./VMenu-WYNra0jb.js";import"./FSColor-DBFqyHSX.js";import"./FSDialogSelectEntities-A0PA4mD_.js";import"./FSDialogSubmit-BMqSr_MC.js";import"./FSDialog-BzWR6LAh.js";import"./FSAutocompleteField-CVowmfbO.js";import"./FSSearchField-B4XKb2q0.js";import"./props-CkbQL5BV.js";import"./filter-W0e9506g.js";const Qt={title:"Core/Components/WidgetConfigurations/EntitySelectPresetConfiguration",component:r,tags:["autodocs"],argTypes:{...u([l,P,E],r),...g(r)}},c={render:d=>({components:{FSEntitySelectPresetConfiguration:r},setup(){return{args:d}},template:`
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
