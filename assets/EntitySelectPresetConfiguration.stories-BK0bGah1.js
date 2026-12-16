import{a as g,b as u}from"./properties-BMq2UD_t.js";import l from"./FSSwitch-863gCmh-.js";import{F as E}from"./FSSelectEntitiesField-DRYH37K8.js";import{F as P}from"./FSSelectDashboardEntityPreset-BqkGPtN-.js";import{F as r}from"./FSEntitySelectPresetConfiguration-Tpld7y1l.js";import{s as a}from"./settings.mock-CUfDSNLB.js";import{E as y}from"./applications-WAjZkOx7.js";import"./iframe-DroBzPkr.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-Cw5dnHah.js";import"./useBreakpoints-CJdN3H02.js";import"./useSlots-DgjIzSMg.js";import"./FSCol-Dz7iMIFH.js";import"./css-CJa-9T-X.js";import"./FSRow-BGc1z4Ma.js";import"./useColors-C-alLrGn.js";import"./useRules-CIlIEWKU.js";import"./attrs-MHE5gvkP.js";import"./index-DAqgCEPG.js";import"./VDefaultsProvider-DWL1EUTH.js";import"./VInput-B2Dw3prb.js";import"./VIcon-D5wfO4vS.js";import"./color-Do4nOKER.js";import"./size-CkgZIkpb.js";import"./transition-D8RmgN6H.js";import"./density-BKysrYra.js";import"./VSelectionControl-BcS10KKh.js";import"./index-Dx5SifRc.js";import"./VLabel-D81aA4U9.js";import"./loader-BoBzRyGh.js";import"./VProgressLinear-B5W0bmV_.js";import"./intersectionObserver-Db-64NSk.js";import"./anchor-DH_rRwF3.js";import"./rounded-OxW_wOKs.js";import"./VProgressCircular-BJkWZ1-h.js";import"./FSEntityField-CAPfYPyy.js";import"./FSBaseField-Bz4dzW7-.js";import"./FSSelectField-uFl3dNsj.js";import"./FSDialogMenu-BOVVIsX2.js";import"./FSCard-CQrRD5Y9.js";import"./FSRouterLink-BxnzvJHV.js";import"./VDialog-DVRp50wG.js";import"./VOverlay-BZF6cYsY.js";import"./easing-DY7PVvcf.js";import"./lazy-D99iZadC.js";import"./router-RYvRcL8K.js";import"./scopeId-CaFK2p0s.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-D--AuTLU.js";import"./FSSlideGroup-Bl8dM1Kr.js";import"./FSButtonNextIcon-CZziZLcm.js";import"./FSButton-Dl3kH6aE.js";import"./FSText-vgHZ-RwU.js";import"./FSIcon-BgZN47n8.js";import"./VSlideGroup-CLDo7b2Y.js";import"./group-BQOGo2Sd.js";import"./VSlideGroupItem-CC381JtD.js";import"./FSToggleSet-DhtjJ14D.js";import"./FSWrapGroup-BA8hN6qn.js";import"./FSTextField-BTeXLLlw.js";import"./VTextField-C6VbxGBC.js";import"./VField-COtVctcA.js";import"./index-D_n6BQb4.js";import"./FSCheckbox-CM3LNM8q.js";import"./VCheckboxBtn-BAEZ-wst.js";import"./FSFadeOut-DVFrzpvh.js";import"./FSLoader-DTQnvU58.js";import"./elevation-137tbTUW.js";import"./FSRadio-CfiJxwa3.js";import"./VSelect-B6sB5OZB.js";import"./VList-ChzKVL4j.js";import"./border-DCdEYbwJ.js";import"./variant-CUfRobz_.js";import"./VImg-CHM_4w1w.js";import"./VMenu-D7iBYDRT.js";import"./FSColor-i5gABhlH.js";import"./FSDialogSelectEntities-CG6068mn.js";import"./FSDialogSubmit-DXH3_J6_.js";import"./FSDialog-S0Kumf0D.js";import"./FSAutocompleteField-Bzim3_Qy.js";import"./FSSearchField-B4l8pwvt.js";import"./props-CkbQL5BV.js";import"./filter-CdvWW0FL.js";const Qt={title:"Core/Components/WidgetConfigurations/EntitySelectPresetConfiguration",component:r,tags:["autodocs"],argTypes:{...u([l,P,E],r),...g(r)}},c={render:d=>({components:{FSEntitySelectPresetConfiguration:r},setup(){return{args:d}},template:`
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
