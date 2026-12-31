import{a as g,b as u}from"./properties-BMq2UD_t.js";import l from"./FSSwitch-CSrOmay4.js";import{F as E}from"./FSSelectEntitiesField-BaYR2p2E.js";import{F as P}from"./FSSelectDashboardEntityPreset-WANhgf6k.js";import{F as r}from"./FSEntitySelectPresetConfiguration-DWcHtADU.js";import{s as a}from"./settings.mock-BW1s9pg9.js";import{E as y}from"./applications-WAjZkOx7.js";import"./iframe-Bla3ysyI.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-CIFcnJ1k.js";import"./useSlots-Dc3WPIvm.js";import"./useTextFonts-DFqoQwgg.js";import"./useBreakpoints-C-_RovfE.js";import"./FSCol-DWOHqMvw.js";import"./css-9ijL1Z7D.js";import"./FSRow-BpQ6HypM.js";import"./useColors-CvWdWTD-.js";import"./useRules-B2xozqXz.js";import"./attrs-MHE5gvkP.js";import"./index-C7u_LPZA.js";import"./VDefaultsProvider-DThSxL_X.js";import"./VInput-ykbSfnxz.js";import"./VIcon-QyYTs4DH.js";import"./color-C8tM1JjY.js";import"./size-SHR7cyV3.js";import"./transition-B_sWmcWN.js";import"./density-Bkl6-puU.js";import"./VSelectionControl-CSYycDU3.js";import"./index-BXs9pQTN.js";import"./VLabel-BX9n1WbK.js";import"./loader-DUj1pZwm.js";import"./VProgressLinear-Bn717WnV.js";import"./intersectionObserver-jrYND8Ec.js";import"./anchor-HyqRjU46.js";import"./rounded-BXn8TchD.js";import"./VProgressCircular-BO2luBtg.js";import"./FSEntityField-Dlu644vO.js";import"./FSBaseField-BSCN0f2M.js";import"./FSSelectField-B73vbmPd.js";import"./FSDialogMenu-Cbr__OGp.js";import"./FSCard-DXDTY8wP.js";import"./FSRouterLink-BV1bG_Nk.js";import"./VDialog-CRwFBna5.js";import"./VOverlay-BVLGwn0y.js";import"./easing-DY7PVvcf.js";import"./lazy-DLaO-BZs.js";import"./router-BMmDtuRO.js";import"./scopeId-BmINJOpA.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-BZ_eh2pD.js";import"./FSSlideGroup-DW4hLikk.js";import"./FSButtonNextIcon-CTLQhOZ7.js";import"./FSButton-CcbGG3Av.js";import"./FSText-BSwaf2eJ.js";import"./FSIcon-BDu9pm0c.js";import"./VSlideGroup-BDtNOgzf.js";import"./group-hH3s0td-.js";import"./VSlideGroupItem-BguhmIME.js";import"./FSToggleSet-jfL3jV7b.js";import"./FSWrapGroup-yol8n6RG.js";import"./FSTextField-CeUTI5zm.js";import"./VTextField-s58IlufD.js";import"./VField-DFFziswe.js";import"./index-Dm-oDpf6.js";import"./FSCheckbox-DYwLJhHe.js";import"./VCheckboxBtn-Fu39OrFZ.js";import"./FSFadeOut-DWMDF0ln.js";import"./FSLoader-t2nLANo3.js";import"./elevation-DpnZQtOp.js";import"./FSRadio-IMR9TUCU.js";import"./VSelect-Dip69I1T.js";import"./VList-BfRKI9Mh.js";import"./border-DiVpHxB4.js";import"./variant-BMW8ohfq.js";import"./VImg-DDoV2nby.js";import"./VMenu-CORnpgvo.js";import"./FSColor-r2-wxP_h.js";import"./FSDialogSelectEntities-Bt-ktR-y.js";import"./FSDialogSubmit-C74yNTzi.js";import"./FSDialog--zeUIcyl.js";import"./FSAutocompleteField-CzKVfuih.js";import"./FSSearchField-DptnknMd.js";import"./props-CkbQL5BV.js";import"./filter-BkWlqLKv.js";const Rt={title:"Core/Components/WidgetConfigurations/EntitySelectPresetConfiguration",component:r,tags:["autodocs"],argTypes:{...u([l,P,E],r),...g(r)}},c={render:d=>({components:{FSEntitySelectPresetConfiguration:r},setup(){return{args:d}},template:`
      <FSEntitySelectPresetConfiguration
        v-model:useEntityPreset="args.useEntityPreset"
        v-model:entityPresetCode="args.entityPresetCode"
        v-model:entityType="args.entityType"
        v-model:entitiesIds="args.entitiesIds"
        v-bind="args"
      />
    `})},t={...c,args:{settings:a,useEntityPreset:!1,entityPresetCode:"",entityType:y.Device,entitiesIds:[]}},e={...c,args:{settings:a,useEntityPreset:!0,entityPresetCode:"locations",entityType:y.Device,entitiesIds:[]}},Vt=["CustomEntities","UsePreset"];var i,o,s;t.parameters={...t.parameters,docs:{...(i=t.parameters)==null?void 0:i.docs,source:{originalSource:`{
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
}`,...(n=(p=e.parameters)==null?void 0:p.docs)==null?void 0:n.source}}};export{t as CustomEntities,e as UsePreset,Vt as __namedExportsOrder,Rt as default};
