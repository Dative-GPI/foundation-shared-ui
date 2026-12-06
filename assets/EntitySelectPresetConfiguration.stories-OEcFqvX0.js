import{a as g,b as u}from"./properties-Bh9z9y1n.js";import l from"./FSSwitch-CuOIr8vg.js";import{F as E}from"./FSSelectEntitiesField-BkrcVwc4.js";import{F as P}from"./FSSelectDashboardEntityPreset-BlKEqToo.js";import{F as r}from"./FSEntitySelectPresetConfiguration-LgG7nH0D.js";import{s as a}from"./settings.mock-BbAAf2U9.js";import{E as y}from"./applications-WAjZkOx7.js";import"./iframe-CkC45jAy.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-DWR0FWec.js";import"./useBreakpoints-CkGckYhj.js";import"./useSlots-CKYINoUb.js";import"./FSCol-DTldi-Hq.js";import"./css-CzU187de.js";import"./FSRow-CfxGF3lD.js";import"./useColors-BPnqWDtq.js";import"./useRules-BXgbV_Io.js";import"./attrs-MHE5gvkP.js";import"./index-BP3LWmJf.js";import"./VDefaultsProvider-BMQtpPZn.js";import"./VInput-CJPu8h-W.js";import"./VIcon-CdtM-kKo.js";import"./color-CeUo9Cvb.js";import"./size-Dpp-Nah2.js";import"./transition-BAHyRWKk.js";import"./density-D_Y6eBsA.js";import"./VSelectionControl-BhqIkav0.js";import"./index-B_wRhrLL.js";import"./VLabel-BxoJ80u_.js";import"./loader-Cwv3c3T7.js";import"./VProgressLinear-Bf389hLX.js";import"./intersectionObserver-B0Nx4cg7.js";import"./anchor-tFamw4V2.js";import"./rounded-C57XKifA.js";import"./VProgressCircular-By3910Lh.js";import"./FSEntityField-BfnEsfwl.js";import"./FSBaseField-CoM_WPvN.js";import"./FSSelectField-BJFJOvxT.js";import"./FSDialogMenu-B8Rx70PO.js";import"./FSCard-DPrAgtxq.js";import"./FSRouterLink-DdMVO48O.js";import"./VDialog-WjMW5I7w.js";import"./VOverlay-BUBVTt7-.js";import"./easing-DY7PVvcf.js";import"./lazy-B7DjjUrR.js";import"./router-CQxsOXnD.js";import"./scopeId-3nkrrvQP.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C-2l8wz5.js";import"./FSSlideGroup-C7vwuNjw.js";import"./FSButtonNextIcon-BT3hKNRR.js";import"./FSButton-2cbrHP3b.js";import"./FSText-DmbNpsZA.js";import"./FSIcon-B99MOAiC.js";import"./VSlideGroup-bvzmESIM.js";import"./group-Ccn3b0dJ.js";import"./VSlideGroupItem-CpTUKd2a.js";import"./FSToggleSet-6B5bup07.js";import"./FSWrapGroup-Ccx_h4Fg.js";import"./FSTextField-Bu1jQwms.js";import"./VTextField-BBwFQ8Gz.js";import"./VField-Ba_y-uGj.js";import"./index-eEZOnZF6.js";import"./FSCheckbox-C6AEqwzG.js";import"./VCheckboxBtn-CtxEOnNx.js";import"./FSFadeOut-GmNMJsYw.js";import"./FSLoader-B1eMTG5o.js";import"./elevation-Bxu9WcxU.js";import"./FSRadio-CKKcTzzK.js";import"./VSelect-B0XHBCym.js";import"./VList-CyfPbjDy.js";import"./border-SOpmvUX3.js";import"./variant-Bdbixva5.js";import"./VImg-B0nrH3ec.js";import"./VMenu-DOjS2EKI.js";import"./FSColor-C9yQn3WY.js";import"./FSDialogSelectEntities-BbK20-of.js";import"./FSDialogSubmit-BkNzm9DT.js";import"./FSDialog-PgV8sxpo.js";import"./FSAutocompleteField-yPx4jhPX.js";import"./FSSearchField-C0ZPRHFr.js";import"./props-CkbQL5BV.js";import"./filter-FKtfzr6C.js";const Qt={title:"Core/Components/WidgetConfigurations/EntitySelectPresetConfiguration",component:r,tags:["autodocs"],argTypes:{...u([l,P,E],r),...g(r)}},c={render:d=>({components:{FSEntitySelectPresetConfiguration:r},setup(){return{args:d}},template:`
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
