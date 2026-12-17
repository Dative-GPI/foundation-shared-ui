import{a as g,b as u}from"./properties-BMq2UD_t.js";import l from"./FSSwitch-KQBFs2Kq.js";import{F as E}from"./FSSelectEntitiesField-n_dVUOT4.js";import{F as P}from"./FSSelectDashboardEntityPreset-CbvtmWV0.js";import{F as r}from"./FSEntitySelectPresetConfiguration-B-mQVrLk.js";import{s as a}from"./settings.mock-Bv0JGs4U.js";import{E as y}from"./applications-WAjZkOx7.js";import"./iframe-B2tmmtrZ.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-TFmrMckI.js";import"./useBreakpoints-BgKkZEs2.js";import"./useSlots-DjUAJY28.js";import"./FSCol-BZAyVGY5.js";import"./css-CxUcJr3i.js";import"./FSRow-D6vQm9fv.js";import"./useColors-CjOonG2V.js";import"./useRules-0auqTLxy.js";import"./attrs-MHE5gvkP.js";import"./index-D3lThSxs.js";import"./VDefaultsProvider-BhzperQm.js";import"./VInput-BF5cV1lj.js";import"./VIcon-CL07pHB2.js";import"./color-e2DXD-Yc.js";import"./size-IRir-LdZ.js";import"./transition-DaW3Ir8g.js";import"./density-B3qsT9f1.js";import"./VSelectionControl-DGtVOC7r.js";import"./index-D_wKekIb.js";import"./VLabel-Bp3pqAvw.js";import"./loader-SqxN3W3c.js";import"./VProgressLinear-D3TGtgUr.js";import"./intersectionObserver-BrlPWFk0.js";import"./anchor-Bog-mXrk.js";import"./rounded-B7yX6N47.js";import"./VProgressCircular-B96aqRDH.js";import"./FSEntityField-DxrGQrLH.js";import"./FSBaseField-53jy7ulj.js";import"./FSSelectField-BRFjzhKp.js";import"./FSDialogMenu-gPUH6344.js";import"./FSCard-DYwToATe.js";import"./FSRouterLink-DeouOJ8A.js";import"./VDialog-gSNJpmi2.js";import"./VOverlay-DYOTNFiG.js";import"./easing-DY7PVvcf.js";import"./lazy-D97vqFh2.js";import"./router-C8Wtp_U4.js";import"./scopeId-DYV3gx-_.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CKqoqeWT.js";import"./FSSlideGroup-BTJPcOjB.js";import"./FSButtonNextIcon-CDmmtWzf.js";import"./FSButton-D42lPUoY.js";import"./FSText-CKBDuNBO.js";import"./FSIcon-NesiT0Qb.js";import"./VSlideGroup-CNkDJRUT.js";import"./group-B7j21ldN.js";import"./VSlideGroupItem-C9jrYm6-.js";import"./FSToggleSet-1LyIk_HQ.js";import"./FSWrapGroup-C2X7-Gdq.js";import"./FSTextField-BBgF_lrl.js";import"./VTextField-B3aleaPU.js";import"./VField-DbBXeuEM.js";import"./index-C2k4QwqR.js";import"./FSCheckbox-x2EOW7iB.js";import"./VCheckboxBtn-BjqlMOF8.js";import"./FSFadeOut-Di6Qmclo.js";import"./FSLoader-BXQ5aJwA.js";import"./elevation-DWJKMoZ7.js";import"./FSRadio-BxDu2qIZ.js";import"./VSelect-BXOOyg_h.js";import"./VList-DYNuLI4W.js";import"./border-PimBN43Z.js";import"./variant-CO6FEdyG.js";import"./VImg-Dvfij_oL.js";import"./VMenu-CpaOwXbK.js";import"./FSColor-CkVIJ4yh.js";import"./FSDialogSelectEntities-DNHIEP7q.js";import"./FSDialogSubmit-C3quFZ-h.js";import"./FSDialog-CGB6Zdn_.js";import"./FSAutocompleteField-DRPG3Oyy.js";import"./FSSearchField-RcUmrG4u.js";import"./props-CkbQL5BV.js";import"./filter-CKZauTYl.js";const Qt={title:"Core/Components/WidgetConfigurations/EntitySelectPresetConfiguration",component:r,tags:["autodocs"],argTypes:{...u([l,P,E],r),...g(r)}},c={render:d=>({components:{FSEntitySelectPresetConfiguration:r},setup(){return{args:d}},template:`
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
    entityPresetCode: "",
    entityType: EntityType.Device,
    entitiesIds: [],
  },
}`,...(s=(o=t.parameters)==null?void 0:o.docs)==null?void 0:s.source}}};var m,p,n;e.parameters={...e.parameters,docs:{...(m=e.parameters)==null?void 0:m.docs,source:{originalSource:`{
  ...BaseStory,
  args: {
    settings: settingsMock,
    useEntityPreset: true,
    entityPresetCode: "locations",
    entityType: EntityType.Device,
    entitiesIds: [],
  },
}`,...(n=(p=e.parameters)==null?void 0:p.docs)==null?void 0:n.source}}};export{t as CustomEntities,e as UsePreset,Rt as __namedExportsOrder,Qt as default};
