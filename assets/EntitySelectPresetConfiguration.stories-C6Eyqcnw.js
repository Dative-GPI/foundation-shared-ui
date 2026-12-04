import{a as g,b as u}from"./properties-Qw-O9fbT.js";import l from"./FSSwitch-BSQlHX0d.js";import{F as E}from"./FSSelectEntitiesField-DaNbZeS0.js";import{F as P}from"./FSSelectDashboardEntityPreset-CqjQ-GA1.js";import{F as r}from"./FSEntitySelectPresetConfiguration-NbtZIo_f.js";import{s as a}from"./settings.mock-DCJGnF5d.js";import{E as y}from"./applications-WAjZkOx7.js";import"./iframe-BaLUPea1.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-BXGPCEyL.js";import"./useBreakpoints-mHBqkfQZ.js";import"./useSlots-PshumQhB.js";import"./FSCol-dFQJg_tX.js";import"./css-C8MPQhzd.js";import"./FSRow-DEtD5hfe.js";import"./useColors-DQuKylj3.js";import"./useRules-CcH8zU3k.js";import"./attrs-MHE5gvkP.js";import"./index-Bvdor4wQ.js";import"./VDefaultsProvider-hogOzKZg.js";import"./VInput-DT7spkfJ.js";import"./VIcon-Cf7iXit6.js";import"./color-Dswuju6C.js";import"./size-xPJcOEsw.js";import"./transition-BGx4dyRK.js";import"./density-BO_3Fu6Z.js";import"./VSelectionControl-DVbBdQYJ.js";import"./index-DQw4OJGR.js";import"./VLabel-BPHFbvxB.js";import"./loader-CS1ocUGi.js";import"./VProgressLinear-0pMsV59u.js";import"./intersectionObserver-Ccqvfd_E.js";import"./anchor-B2pFNVeY.js";import"./rounded-BmqS52hG.js";import"./VProgressCircular-D_dJsYjM.js";import"./FSEntityField-DV8AstxI.js";import"./FSBaseField-B3auIiMI.js";import"./FSSelectField-CfTWLSJ_.js";import"./FSDialogMenu-D0CMFxGE.js";import"./FSCard-DghSOp7A.js";import"./FSRouterLink-5eAAfS-F.js";import"./VDialog-DJ-nbMSG.js";import"./VOverlay-DrH2TwTu.js";import"./easing-DY7PVvcf.js";import"./lazy-B9IDCka2.js";import"./router-CpU6c2kN.js";import"./scopeId-BOjS5wsO.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-yHqngvFA.js";import"./FSSlideGroup-Hp1I-UdC.js";import"./FSButtonNextIcon-C76xqR1E.js";import"./FSButton-4CHE5SBg.js";import"./FSText-D9E-gXV9.js";import"./FSIcon-DaXlGfLM.js";import"./VSlideGroup-BvBP9dxP.js";import"./group-DY1Hs-_W.js";import"./VSlideGroupItem-BP2USI_k.js";import"./FSToggleSet-DPE67ExO.js";import"./FSWrapGroup-JYrtVcLu.js";import"./FSTextField-IaYCJNe9.js";import"./VTextField-BVtiWYy0.js";import"./VField-DOXuyL5n.js";import"./index-5jHbMU5G.js";import"./FSCheckbox-xRO4DLnd.js";import"./VCheckboxBtn-WI-wAUQo.js";import"./FSFadeOut-CmsJ6mTA.js";import"./FSLoader-BCE0Ug7E.js";import"./elevation-C_ATaTfY.js";import"./FSRadio-j6SnXYAZ.js";import"./VSelect-BP5XsrlR.js";import"./VList-4MCYppF9.js";import"./border-C5_7ChDw.js";import"./variant-DrXXqKVK.js";import"./VImg-CDlrZXeL.js";import"./VDivider-Dhg9JtTj.js";import"./VMenu-sZm-xXtX.js";import"./FSColor-Cb7VzZ3T.js";import"./FSDialogSelectEntities-Dt-eQRO_.js";import"./FSDialogSubmit-BtWQVQnB.js";import"./FSDialog-ryBx4XMO.js";import"./FSAutocompleteField-BRktaRfS.js";import"./FSSearchField-tpedk0Tb.js";import"./filter-DK5O-fj_.js";const Qt={title:"Core/Components/WidgetConfigurations/EntitySelectPresetConfiguration",component:r,tags:["autodocs"],argTypes:{...u([l,P,E],r),...g(r)}},c={render:d=>({components:{FSEntitySelectPresetConfiguration:r},setup(){return{args:d}},template:`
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
