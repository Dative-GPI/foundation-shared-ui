import{a as g,b as u}from"./properties-Qw-O9fbT.js";import l from"./FSSwitch-B516TrgF.js";import{F as E}from"./FSSelectEntitiesField-Btz9dQZB.js";import{F as P}from"./FSSelectDashboardEntityPreset-Crmkt-cY.js";import{F as r}from"./FSEntitySelectPresetConfiguration-D9F2cTbX.js";import{s as a}from"./settings.mock-lHjv47nJ.js";import{E as y}from"./applications-WAjZkOx7.js";import"./iframe-DlyuLlRf.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-DCcJhXII.js";import"./useBreakpoints-Bo7Vz9Lm.js";import"./useSlots-BcMWqHgk.js";import"./FSCol-CyS6Xbs4.js";import"./css-b9clbzqz.js";import"./FSRow-Bf0_rEGm.js";import"./useColors-DM2uc4hv.js";import"./useRules-YyaAnVFL.js";import"./attrs-MHE5gvkP.js";import"./index-USpEXbTj.js";import"./VDefaultsProvider-BDL2LWlN.js";import"./VInput-DalkDNMl.js";import"./VIcon-8GWb4HvZ.js";import"./color-Cc7hPuSA.js";import"./size-BRtepytB.js";import"./transition-DHy3m992.js";import"./density-CYCKSToe.js";import"./VSelectionControl-D97FYtT4.js";import"./index-udpLoWau.js";import"./VLabel-CHLyZ6U8.js";import"./loader-Dwzf3dWD.js";import"./VProgressLinear-BUuULMmj.js";import"./intersectionObserver-CUWXNr_f.js";import"./anchor-CrqI_jVN.js";import"./rounded-D8D6MXVY.js";import"./VProgressCircular-CiEv4GLy.js";import"./FSEntityField-DQNfO_C7.js";import"./FSBaseField-CWq941Es.js";import"./FSSelectField-CfAWYplE.js";import"./FSDialogMenu-H3p2wm6W.js";import"./FSCard-d-UG1ugV.js";import"./FSRouterLink-EjJeIo1b.js";import"./VDialog-xsXXkEup.js";import"./VOverlay-mbKp0k7I.js";import"./easing-DY7PVvcf.js";import"./lazy-BpOh6EEu.js";import"./router-DjysLGqs.js";import"./scopeId-BMP1zl6p.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-2REZvEKu.js";import"./FSSlideGroup-BaZCbQ2G.js";import"./FSButtonNextIcon-BLtSzuAa.js";import"./FSButton-BWw-DcjC.js";import"./FSText-BA6K_Ux5.js";import"./FSIcon-CkifHRCh.js";import"./VSlideGroup-DFlbS9hc.js";import"./group-qwIezQ_B.js";import"./VSlideGroupItem-ZprH5EMo.js";import"./FSToggleSet-CKw7xbTw.js";import"./FSWrapGroup-DnXTQpu8.js";import"./FSTextField-D0PPDsxX.js";import"./VTextField-BU_cznCm.js";import"./VField-55e6gLBR.js";import"./index-9C63Hyvt.js";import"./FSCheckbox-CBr7kngP.js";import"./VCheckboxBtn-CMBtrcwJ.js";import"./FSFadeOut-BcG5oJmV.js";import"./FSLoader-C-W6Bz2o.js";import"./elevation-JLz0Qlkt.js";import"./FSRadio-M98W3yTN.js";import"./VSelect-CemEdwwD.js";import"./VList-CvKz0kz8.js";import"./border-B-xsIC4j.js";import"./variant-grU4c8dR.js";import"./VImg-BZ0w_P65.js";import"./VDivider-D-C-M01s.js";import"./VMenu-BUYag6TQ.js";import"./FSColor-BAhJv2RB.js";import"./FSDialogSelectEntities-sW4NRnbx.js";import"./FSDialogSubmit-C-O6v8KM.js";import"./FSDialog-BzhM9D-K.js";import"./FSAutocompleteField-B5OvIJqW.js";import"./FSSearchField-LuJfotqm.js";import"./filter-B0AExuV_.js";const Qt={title:"Core/Components/WidgetConfigurations/EntitySelectPresetConfiguration",component:r,tags:["autodocs"],argTypes:{...u([l,P,E],r),...g(r)}},c={render:d=>({components:{FSEntitySelectPresetConfiguration:r},setup(){return{args:d}},template:`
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
