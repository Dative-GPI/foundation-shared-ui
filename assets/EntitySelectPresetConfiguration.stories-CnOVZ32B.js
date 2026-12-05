import{a as g,b as u}from"./properties-Qw-O9fbT.js";import l from"./FSSwitch-B3May0Ik.js";import{F as E}from"./FSSelectEntitiesField-DUJbHZSW.js";import{F as P}from"./FSSelectDashboardEntityPreset-Bf69EPmS.js";import{F as r}from"./FSEntitySelectPresetConfiguration-DIgKvmPS.js";import{s as a}from"./settings.mock-Bhr2C2uZ.js";import{E as y}from"./applications-WAjZkOx7.js";import"./iframe-B8YepOro.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-CziVWfZl.js";import"./useBreakpoints-XKpBvjrG.js";import"./useSlots-CRV3_pPB.js";import"./FSCol-BvyOe-yP.js";import"./css-BnW3eQ5r.js";import"./FSRow-CiLrY2wG.js";import"./useColors-B6TlYfGH.js";import"./useRules-BufYHsl4.js";import"./attrs-MHE5gvkP.js";import"./index-D66PGx9_.js";import"./VDefaultsProvider-DLTru_BU.js";import"./VInput-CI6pL4Fs.js";import"./VIcon-D-RiFyjn.js";import"./color-CUj4VDfd.js";import"./size-CamllrmH.js";import"./transition-ConSulZV.js";import"./density--4t82qc_.js";import"./VSelectionControl-NXY81Iaz.js";import"./index-DMotR1rk.js";import"./VLabel-DfuMeJEv.js";import"./loader-QrjOrM-r.js";import"./VProgressLinear-B90HPMf_.js";import"./intersectionObserver-A8LIiICj.js";import"./anchor-Cbs8B6hd.js";import"./rounded-CmagqhO7.js";import"./VProgressCircular-DlpKDaJe.js";import"./FSEntityField-CgsEmdLO.js";import"./FSBaseField-C6KCvYAE.js";import"./FSSelectField-CVMpxGxo.js";import"./FSDialogMenu-C_Elt5xH.js";import"./FSCard-CLFG7mfo.js";import"./FSRouterLink-DGi3i_jk.js";import"./VDialog-R83M-T6D.js";import"./VOverlay-BBqEdeCf.js";import"./easing-DY7PVvcf.js";import"./lazy-mnF_dDUX.js";import"./router-DSFsmOgy.js";import"./scopeId-DgEbyaWM.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-BTiTQNJF.js";import"./FSSlideGroup-BKLEguuS.js";import"./FSButtonNextIcon-Cz1TexF9.js";import"./FSButton-n08zyHoS.js";import"./FSText-Cn0lP3yO.js";import"./FSIcon-DKZEoRu2.js";import"./VSlideGroup-BvOfKodl.js";import"./group-CxM5OJRx.js";import"./VSlideGroupItem-CCTkl_Ut.js";import"./FSToggleSet-D9oHNVz-.js";import"./FSWrapGroup-C9vVX5iy.js";import"./FSTextField-BUn0FN5x.js";import"./VTextField-DF05eOPi.js";import"./VField-0WP9AGOJ.js";import"./index-8DiCeQLw.js";import"./FSCheckbox-BcPMfl2P.js";import"./VCheckboxBtn-y5RZWRNz.js";import"./FSFadeOut-DL-LxH1P.js";import"./FSLoader-XUGGupGj.js";import"./elevation-BvmG6Eal.js";import"./FSRadio-DJ65oDhX.js";import"./VSelect-CCRgCEhb.js";import"./VList-mskF_hoM.js";import"./border-EFjuCKA6.js";import"./variant-B2xcEujI.js";import"./VImg-BaDURwT1.js";import"./VMenu-CGScAQoy.js";import"./FSColor-CdKRXo9v.js";import"./FSDialogSelectEntities-NkqU1LLz.js";import"./FSDialogSubmit-B8RWdxuq.js";import"./FSDialog-BFISUG8i.js";import"./FSAutocompleteField-zq_SeJgZ.js";import"./FSSearchField-CjFxRVwK.js";import"./filter-BP0cMEqf.js";const Nt={title:"Core/Components/WidgetConfigurations/EntitySelectPresetConfiguration",component:r,tags:["autodocs"],argTypes:{...u([l,P,E],r),...g(r)}},c={render:d=>({components:{FSEntitySelectPresetConfiguration:r},setup(){return{args:d}},template:`
      <FSEntitySelectPresetConfiguration
        v-model:useEntityPreset="args.useEntityPreset"
        v-model:entityPresetCode="args.entityPresetCode"
        v-model:entityType="args.entityType"
        v-model:entitiesIds="args.entitiesIds"
        v-bind="args"
      />
    `})},t={...c,args:{settings:a,useEntityPreset:!1,entityPresetCode:"",entityType:y.Device,entitiesIds:[]}},e={...c,args:{settings:a,useEntityPreset:!0,entityPresetCode:"locations",entityType:y.Device,entitiesIds:[]}},Qt=["CustomEntities","UsePreset"];var i,o,s;t.parameters={...t.parameters,docs:{...(i=t.parameters)==null?void 0:i.docs,source:{originalSource:`{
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
}`,...(n=(p=e.parameters)==null?void 0:p.docs)==null?void 0:n.source}}};export{t as CustomEntities,e as UsePreset,Qt as __namedExportsOrder,Nt as default};
