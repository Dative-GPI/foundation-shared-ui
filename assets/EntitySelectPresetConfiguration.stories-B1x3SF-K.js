import{a as g,b as u}from"./properties-Qw-O9fbT.js";import l from"./FSSwitch-D-Z2D-4M.js";import{F as E}from"./FSSelectEntitiesField-D_FLBVA0.js";import{F as P}from"./FSSelectDashboardEntityPreset-jE5RXqpN.js";import{F as r}from"./FSEntitySelectPresetConfiguration-BDzGpINm.js";import{s as a}from"./settings.mock-Cuq2aL-U.js";import{E as y}from"./applications-WAjZkOx7.js";import"./iframe-De564Lvy.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-NdrW4Ufv.js";import"./useBreakpoints-B_yvx5Ag.js";import"./useSlots-BcFBxyLv.js";import"./FSCol-DWYCFRJ_.js";import"./css-B2gyzWSq.js";import"./FSRow-Bc1yQcyV.js";import"./useColors-BWhAc6hj.js";import"./useRules-Djw0cvfd.js";import"./attrs-MHE5gvkP.js";import"./index-VQR60qMC.js";import"./VDefaultsProvider-CykbZMRH.js";import"./VInput-DewRWV_j.js";import"./VIcon-CSI-R79Y.js";import"./color-Dew67lZ5.js";import"./size-DwV3e8PF.js";import"./transition-CF66bC4x.js";import"./density-Bl9AYoQi.js";import"./VSelectionControl-7yZRjnbi.js";import"./index-CvTcGn1x.js";import"./VLabel-sK8Ev69S.js";import"./loader-BzuVwr0b.js";import"./VProgressLinear-Z731IhGj.js";import"./intersectionObserver-CGOawXOz.js";import"./anchor-CCs4m8hj.js";import"./rounded-CAyt5aWE.js";import"./VProgressCircular-BLQwFda8.js";import"./FSEntityField-DGu0LjUe.js";import"./FSBaseField-pEuhmNA0.js";import"./FSSelectField-Br99Vkbg.js";import"./FSDialogMenu-CxiZ8j07.js";import"./FSCard-Czht5O4F.js";import"./FSRouterLink-DPG4bpex.js";import"./VDialog-DiK9qHcN.js";import"./VOverlay-CX2SSTzI.js";import"./easing-DY7PVvcf.js";import"./lazy-BzoR2zsH.js";import"./router-h-H0GcNS.js";import"./scopeId-DinhqSzg.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CxNM7quQ.js";import"./FSSlideGroup-vr5ut--Z.js";import"./FSButtonNextIcon-BDtBU_0g.js";import"./FSButton-g4jUB-bX.js";import"./FSText-CNxgkCgG.js";import"./FSIcon-jJ3SMmGH.js";import"./VSlideGroup-C7jIwNI5.js";import"./group-ChN9oS04.js";import"./VSlideGroupItem-BS6uoQCK.js";import"./FSToggleSet-u0ax1n2o.js";import"./FSWrapGroup-BIfx22VH.js";import"./FSTextField-BcWANB9A.js";import"./VTextField-CV0iuRnu.js";import"./VField-DX4H6ylp.js";import"./index-3iFR3_JY.js";import"./FSCheckbox-CMJTx6IY.js";import"./VCheckboxBtn-C7Noa2vL.js";import"./FSFadeOut-BYwklNOo.js";import"./FSLoader-oAg19riV.js";import"./elevation-CXA75yB2.js";import"./FSRadio-BOhByRU8.js";import"./VSelect-DSUyZTLI.js";import"./VList-Cct5S5Eq.js";import"./border-xqhRW8E0.js";import"./variant-dau4E0HH.js";import"./VImg-CaNpXLnj.js";import"./VMenu-DO-Omwql.js";import"./FSColor-CG6peuZH.js";import"./FSDialogSelectEntities-B1EkrJh_.js";import"./FSDialogSubmit-Dmuz0-C8.js";import"./FSDialog-T2BjSFTg.js";import"./FSAutocompleteField-DSyxotdA.js";import"./FSSearchField-BuStPIrZ.js";import"./filter-CZLykSyj.js";const Nt={title:"Core/Components/WidgetConfigurations/EntitySelectPresetConfiguration",component:r,tags:["autodocs"],argTypes:{...u([l,P,E],r),...g(r)}},c={render:d=>({components:{FSEntitySelectPresetConfiguration:r},setup(){return{args:d}},template:`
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
