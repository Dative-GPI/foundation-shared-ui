import{a as g,b as u}from"./properties-BMq2UD_t.js";import l from"./FSSwitch-Drv-KcDq.js";import{F as E}from"./FSSelectEntitiesField-mM14FSUo.js";import{F as P}from"./FSSelectDashboardEntityPreset-6zntTM3K.js";import{F as r}from"./FSEntitySelectPresetConfiguration-CsRMVau4.js";import{s as a}from"./settings.mock-CkW5C_wQ.js";import{E as y}from"./applications-WAjZkOx7.js";import"./iframe-BZsqeLBb.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-DTzyEGSz.js";import"./useSlots-DHV7VP0K.js";import"./useTextFonts-BkQTNUH_.js";import"./useBreakpoints-Bqv-NghI.js";import"./FSCol-8MuK0pJp.js";import"./css-BAeeQ7f6.js";import"./FSRow-vPS4VLa_.js";import"./useColors-DeJ_VLVt.js";import"./useRules-plm0XYDq.js";import"./attrs-MHE5gvkP.js";import"./index-CcIoK1Hz.js";import"./VDefaultsProvider-D4zO_1do.js";import"./VInput-BjY9aN0e.js";import"./VIcon-Ca1xMDHy.js";import"./color-BCnpn5Lp.js";import"./size-CEsXzqhL.js";import"./transition-C0CBrYGi.js";import"./density-C-i1mD14.js";import"./VSelectionControl-Dch71dLt.js";import"./index-vtpbm-lE.js";import"./VLabel-C_FSsjRk.js";import"./loader-CKAm4r3_.js";import"./VProgressLinear-CxtYgJI1.js";import"./intersectionObserver-jHE1q2RO.js";import"./location-BN9TxDKT.js";import"./anchor-Pf-q7_ka.js";import"./rounded-CFzkBKl-.js";import"./VProgressCircular-D8NyXSEG.js";import"./FSEntityField-yJifWEGQ.js";import"./FSBaseField-DwKxgV5T.js";import"./FSSelectField-CrDQ5Epx.js";import"./FSDialogMenu-_9trcx1E.js";import"./FSCard-CncrDUIk.js";import"./FSRouterLink-CMJTjIuI.js";import"./VDialog-CGUDAFSk.js";import"./VOverlay-BLFFqAKd.js";import"./easing-DY7PVvcf.js";import"./lazy-D8nbuEIK.js";import"./router-B8xzW6ez.js";import"./scopeId-i-ue5r_r.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-7uW1tzuc.js";import"./FSSlideGroup-CfcnLteQ.js";import"./FSButtonNextIcon-DTh2JNMQ.js";import"./FSButton-2XzYpCLq.js";import"./FSText-DdvOEDfn.js";import"./FSIcon-DWZ01_in.js";import"./VSlideGroup-3QKz2dsJ.js";import"./group-Demk1ZbX.js";import"./VSlideGroupItem-B71HIYuE.js";import"./FSToggleSet-K__3RLqY.js";import"./FSWrapGroup-N-tzfFVs.js";import"./FSTextField-Bt2jfAa6.js";import"./VTextField-EE_lZaEZ.js";import"./VField-CPRkHaRD.js";import"./index-CZwCX5d2.js";import"./FSCheckbox-DMLQo9QW.js";import"./VCheckboxBtn-deBcOVCS.js";import"./FSFadeOut-B8tReZZ5.js";import"./FSLoader-BpOhitlN.js";import"./elevation-Bw2bGvmO.js";import"./FSRadio-B7lLCQMS.js";import"./VSelect-gyWdEDZn.js";import"./VList-CxKEJCWT.js";import"./border-BlNtXuF2.js";import"./variant-C0drAuqY.js";import"./VImg-BIJCW5vd.js";import"./VMenu-BwHkPzxJ.js";import"./FSColor-Cuf1usdS.js";import"./FSDialogSelectEntities-BuSNoDBn.js";import"./FSDialogSubmit-BF2dTSED.js";import"./FSDialog-BDGLKYtN.js";import"./FSAutocompleteField-BjB65kqN.js";import"./FSSearchField-YGR9fB_t.js";import"./props-CkbQL5BV.js";import"./filter-Br4YL1b9.js";const Vt={title:"Core/Components/WidgetConfigurations/EntitySelectPresetConfiguration",component:r,tags:["autodocs"],argTypes:{...u([l,P,E],r),...g(r)}},c={render:d=>({components:{FSEntitySelectPresetConfiguration:r},setup(){return{args:d}},template:`
      <FSEntitySelectPresetConfiguration
        v-model:useEntityPreset="args.useEntityPreset"
        v-model:entityPresetCode="args.entityPresetCode"
        v-model:entityType="args.entityType"
        v-model:entitiesIds="args.entitiesIds"
        v-bind="args"
      />
    `})},t={...c,args:{settings:a,useEntityPreset:!1,entityPresetCode:"",entityType:y.Device,entitiesIds:[]}},e={...c,args:{settings:a,useEntityPreset:!0,entityPresetCode:"locations",entityType:y.Device,entitiesIds:[]}},Xt=["CustomEntities","UsePreset"];var i,o,s;t.parameters={...t.parameters,docs:{...(i=t.parameters)==null?void 0:i.docs,source:{originalSource:`{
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
}`,...(n=(p=e.parameters)==null?void 0:p.docs)==null?void 0:n.source}}};export{t as CustomEntities,e as UsePreset,Xt as __namedExportsOrder,Vt as default};
