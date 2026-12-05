import{a as g,b as u}from"./properties-Qw-O9fbT.js";import l from"./FSSwitch-BVM_caOe.js";import{F as E}from"./FSSelectEntitiesField-KOEVLmsI.js";import{F as P}from"./FSSelectDashboardEntityPreset-BHEUBFck.js";import{F as r}from"./FSEntitySelectPresetConfiguration-DPwbaaOC.js";import{s as a}from"./settings.mock-BqhSrPmW.js";import{E as y}from"./applications-WAjZkOx7.js";import"./iframe-DRYd8-rE.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-Dih4vwh9.js";import"./useBreakpoints-BMjyCyED.js";import"./useSlots-C-JOfHb7.js";import"./FSCol-DyMOPWAa.js";import"./css-DLqjJy08.js";import"./FSRow-C30c82we.js";import"./useColors-DLwV41R9.js";import"./useRules-DrjSgQ7q.js";import"./attrs-MHE5gvkP.js";import"./index-ClOxyLka.js";import"./VDefaultsProvider-DcXUL0P7.js";import"./VInput-BfctrBtS.js";import"./VIcon-FY4CLpxi.js";import"./color-CwN6KGm-.js";import"./size-CUGKKYUk.js";import"./transition-BDc_bc7I.js";import"./density--IXOrkWl.js";import"./VSelectionControl-BcwJhtUB.js";import"./index-DqUDtr7i.js";import"./VLabel-DHBCZRLN.js";import"./loader-cFGsCbZ9.js";import"./VProgressLinear-BGK88qyr.js";import"./intersectionObserver-tlzbhX34.js";import"./anchor-DcLjiaPz.js";import"./rounded-D4gONot-.js";import"./VProgressCircular-CzDIcpQs.js";import"./FSEntityField-BnpGe28m.js";import"./FSBaseField-4PjvRxbN.js";import"./FSSelectField-Bt95Gh1P.js";import"./FSDialogMenu-MEi41mfd.js";import"./FSCard-schC8JFg.js";import"./FSRouterLink-uYsjdOmH.js";import"./VDialog-VtSNGK8W.js";import"./VOverlay-BO--9FM4.js";import"./easing-DY7PVvcf.js";import"./lazy-KHo24J4Z.js";import"./router-B2aUiXPD.js";import"./scopeId-DCjQ1-6a.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C8yDg7OQ.js";import"./FSSlideGroup-B-HH0sn2.js";import"./FSButtonNextIcon-BPi617PT.js";import"./FSButton-DI7BRigq.js";import"./FSText-2XczAiWf.js";import"./FSIcon-CKa2dZht.js";import"./VSlideGroup-udGy0Er5.js";import"./group-ChuQJhr4.js";import"./VSlideGroupItem-B8YlDCtU.js";import"./FSToggleSet-DjAGuuxY.js";import"./FSWrapGroup-BlfIOkTh.js";import"./FSTextField-X-ox9_qP.js";import"./VTextField-CgLU4UZq.js";import"./VField-BP07NVnM.js";import"./index-DVw7Hg4U.js";import"./FSCheckbox-6VPDEYJ1.js";import"./VCheckboxBtn-C7jA5Svl.js";import"./FSFadeOut-BZKVEkd3.js";import"./FSLoader-X4jPupJm.js";import"./elevation-qSDz8bRc.js";import"./FSRadio-CF0W97tV.js";import"./VSelect-Qf_gdd1z.js";import"./VList-3jtpHTpd.js";import"./border-C3aagDxB.js";import"./variant-ytOc7xQC.js";import"./VImg-CEcwWO9q.js";import"./VMenu-DX0_TvOK.js";import"./FSColor-TSgFx-IF.js";import"./FSDialogSelectEntities-DbdfcpOB.js";import"./FSDialogSubmit-BpcrMcgn.js";import"./FSDialog-Caoo1s5k.js";import"./FSAutocompleteField-KJ6G4C43.js";import"./FSSearchField-DK3xaeV0.js";import"./filter-Do-AjGua.js";const Nt={title:"Core/Components/WidgetConfigurations/EntitySelectPresetConfiguration",component:r,tags:["autodocs"],argTypes:{...u([l,P,E],r),...g(r)}},c={render:d=>({components:{FSEntitySelectPresetConfiguration:r},setup(){return{args:d}},template:`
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
