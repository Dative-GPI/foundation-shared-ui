import{a as g,b as u}from"./properties-Qw-O9fbT.js";import l from"./FSSwitch-BCoaaf-g.js";import{F as E}from"./FSSelectEntitiesField-D6Ov90mu.js";import{F as P}from"./FSSelectDashboardEntityPreset-tV1Z3UYl.js";import{F as r}from"./FSEntitySelectPresetConfiguration-CWF1tNAq.js";import{s as a}from"./settings.mock-BhZSRGJm.js";import{E as y}from"./applications-WAjZkOx7.js";import"./iframe-ppFgzJ8E.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-625qdm_i.js";import"./useBreakpoints-B_r3QWd7.js";import"./useSlots-BTEAcmOX.js";import"./FSCol-DCWHRCug.js";import"./css-ByeDdacI.js";import"./FSRow-Bpg41V8x.js";import"./useColors-D7kjvMUA.js";import"./useRules-DEqXviGL.js";import"./attrs-MHE5gvkP.js";import"./index-Dn5VVAVP.js";import"./VDefaultsProvider-CXuLbqar.js";import"./VInput-DjaPfJEa.js";import"./VIcon-D_8kZPtG.js";import"./color-DqIjgtG9.js";import"./size-CHQVpzsu.js";import"./transition-D2-Y7a0H.js";import"./density-CUsFU21N.js";import"./VSelectionControl-BTYeWk_v.js";import"./index-B5RYUIZG.js";import"./VLabel-XtXR-qQO.js";import"./loader-CFs4RR7k.js";import"./VProgressLinear-BBGIhbOm.js";import"./intersectionObserver-jaWODp6l.js";import"./anchor-sqiP4xta.js";import"./rounded-CLFqG-lF.js";import"./VProgressCircular-Cf6KGA9m.js";import"./FSEntityField-BDT0s-Xv.js";import"./FSBaseField-p4otrOET.js";import"./FSSelectField-B3S3iDDw.js";import"./FSDialogMenu-66Ykp1c-.js";import"./FSCard-Dl9topPq.js";import"./FSRouterLink-BtdQPii8.js";import"./VDialog-GFAC0mWb.js";import"./VOverlay-BhoTeQWk.js";import"./easing-DY7PVvcf.js";import"./lazy-pdCrHzM5.js";import"./router-Dz17XxTY.js";import"./scopeId-DY9F8mgM.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DWWGX-4Y.js";import"./FSSlideGroup-BuO7IA2l.js";import"./FSButtonNextIcon-Cg-brLbu.js";import"./FSButton-1w0FEPc7.js";import"./FSText-DkBOd410.js";import"./FSIcon-DepzVkr4.js";import"./VSlideGroup-EuKzLccE.js";import"./group-DPMxKbdl.js";import"./VSlideGroupItem-CBFj4-Ir.js";import"./FSToggleSet-l29Attvp.js";import"./FSWrapGroup-CPUKj4eU.js";import"./FSTextField-Bf3Wpsgd.js";import"./VTextField-CUKzQZlX.js";import"./VField-Bvf6H-ad.js";import"./index-tCUyo4De.js";import"./FSCheckbox-CCBI43xJ.js";import"./VCheckboxBtn-DtyNkNJt.js";import"./FSFadeOut-C4fP6hv8.js";import"./FSLoader-iWozeFrY.js";import"./elevation-CCrZPlNS.js";import"./FSRadio-zYNY0KHy.js";import"./VSelect-BXeU9TWR.js";import"./VList-Cu69hH46.js";import"./border-BckHgNlX.js";import"./variant-Do_C3kP5.js";import"./VImg-BEsNtKHl.js";import"./VMenu-DQXN8VRn.js";import"./FSColor-vCckibyP.js";import"./FSDialogSelectEntities-Cjz0vWBb.js";import"./FSDialogSubmit-BWldfBe_.js";import"./FSDialog-BYey3KBQ.js";import"./FSAutocompleteField-D2IsFgCz.js";import"./FSSearchField-CI4wCwYZ.js";import"./filter-BQ05XyMo.js";const Nt={title:"Core/Components/WidgetConfigurations/EntitySelectPresetConfiguration",component:r,tags:["autodocs"],argTypes:{...u([l,P,E],r),...g(r)}},c={render:d=>({components:{FSEntitySelectPresetConfiguration:r},setup(){return{args:d}},template:`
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
