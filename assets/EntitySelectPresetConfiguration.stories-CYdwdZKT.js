import{a as g,b as u}from"./properties-Qw-O9fbT.js";import l from"./FSSwitch-Dq2zEyhw.js";import{F as E}from"./FSSelectEntitiesField-7_xeVta7.js";import{F as P}from"./FSSelectDashboardEntityPreset-Bh3EvCDq.js";import{F as r}from"./FSEntitySelectPresetConfiguration-DDSuJ8Zm.js";import{s as a}from"./settings.mock-DTcbrVXq.js";import{E as y}from"./applications-WAjZkOx7.js";import"./iframe-BA_5j3Yx.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-B4FaiMu-.js";import"./useBreakpoints-D9vy3l3Y.js";import"./useSlots-198ZAz2t.js";import"./FSCol-DsQBcOF1.js";import"./css-BG3pk8St.js";import"./FSRow-DXg4tkDj.js";import"./useColors-DoMEMiiA.js";import"./useRules-ilGMijOd.js";import"./index-BKzF_qPE.js";import"./VDefaultsProvider-B9PItuzT.js";import"./VInput-PIBurckS.js";import"./VIcon-cOSes0AN.js";import"./color-D0naL10Y.js";import"./size-CIMC8sfB.js";import"./transition-D8CuXEPr.js";import"./density-CwoznOpw.js";import"./VSelectionControl-0IHuryyM.js";import"./index-CMzvHKHp.js";import"./VLabel-ClZrJ-dm.js";import"./loader-N-DgLuGw.js";import"./VProgressLinear-5SaN0y5Y.js";import"./intersectionObserver-BPbDnlb2.js";import"./anchor-BH1qGRT6.js";import"./rounded-FgSGa9rN.js";import"./VProgressCircular-C_aG1KR6.js";import"./FSEntityField-XfnAtJsX.js";import"./FSBaseField-BqsZ3yfA.js";import"./FSSelectField-DrCtlwnq.js";import"./FSDialogMenu-BgQ2Rglg.js";import"./FSCard-lj7OQw6v.js";import"./FSRouterLink-BYy7ekAH.js";import"./VDialog-C4B9kc5o.js";import"./VOverlay-CRZbzWX5.js";import"./easing-DY7PVvcf.js";import"./lazy-ChmA0NFJ.js";import"./router-DZE3r695.js";import"./scopeId-DoDtofjg.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DRNlfdWm.js";import"./FSSlideGroup-COLyeAiC.js";import"./FSButtonNextIcon-CtpdBpVC.js";import"./FSButton-KNHNJCt6.js";import"./FSText-D7oq31NB.js";import"./FSIcon-VHWSg40z.js";import"./VSlideGroup-BLW3G-H1.js";import"./group-DfpjW3zB.js";import"./VSlideGroupItem-LwcG536P.js";import"./FSToggleSet-CrmvYCAB.js";import"./FSWrapGroup-VVMRxZQ6.js";import"./FSTextField-CfNRjohq.js";import"./VTextField-9mVyUoo_.js";import"./VField-D-JQiGZd.js";import"./index-B8NMjeEA.js";import"./FSCheckbox-f3s3G2KI.js";import"./VCheckboxBtn-CMcM03Ph.js";import"./FSFadeOut-D_aY6XOv.js";import"./FSLoader-B5BUhDEP.js";import"./elevation-ElXkXt10.js";import"./FSRadio-gHQ-ylu4.js";import"./VSelect-6cULGaKs.js";import"./VList-BtsohZTT.js";import"./border-ehC9FR05.js";import"./variant-D0RrrqNC.js";import"./VImg-NchEJ6yF.js";import"./VDivider-B8gh4fHe.js";import"./VMenu-uGQ08lLr.js";import"./FSColor-DO32_W6-.js";import"./FSDialogSelectEntities-Be03tb9u.js";import"./FSDialogSubmit-DX7v-bQC.js";import"./FSDialog-DDis1LZv.js";import"./FSAutocompleteField-DsvAthjB.js";import"./FSSearchField-Bth37n9l.js";import"./filter-DiBv2Dzq.js";import"./dashboards-ttSPVkRQ.js";const Qt={title:"Core/Components/WidgetConfigurations/EntitySelectPresetConfiguration",component:r,tags:["autodocs"],argTypes:{...u([l,P,E],r),...g(r)}},c={render:d=>({components:{FSEntitySelectPresetConfiguration:r},setup(){return{args:d}},template:`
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
