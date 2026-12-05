import{a as g,b as u}from"./properties-Bh9z9y1n.js";import l from"./FSSwitch-BH1F03Pc.js";import{F as E}from"./FSSelectEntitiesField-DPkwJZB_.js";import{F as P}from"./FSSelectDashboardEntityPreset-BnW3-Oe2.js";import{F as r}from"./FSEntitySelectPresetConfiguration-BpJvizK8.js";import{s as a}from"./settings.mock-BH4Epyap.js";import{E as y}from"./applications-WAjZkOx7.js";import"./iframe-oAv8dEFM.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-CYzsXPBG.js";import"./useBreakpoints-6lQKgfvh.js";import"./useSlots-ouNS1fsA.js";import"./FSCol-Fo5HCwXK.js";import"./css-igWhbTIH.js";import"./FSRow-CRUcO92-.js";import"./useColors-eGSZYKOI.js";import"./useRules-E1O2eHb7.js";import"./attrs-MHE5gvkP.js";import"./index-CAsRS_M4.js";import"./VDefaultsProvider-De9HNF_A.js";import"./VInput-CsYHE2C6.js";import"./VIcon-BJBJIl9v.js";import"./color-LjPVRfow.js";import"./size-U9D4Kv4N.js";import"./transition-COAzpLhB.js";import"./density-DpSC4mCc.js";import"./VSelectionControl-cVZ6NuNv.js";import"./index-DsnIUS7s.js";import"./VLabel-DExzdbov.js";import"./loader-DavPtIOn.js";import"./VProgressLinear-BBoN9hGh.js";import"./intersectionObserver-BX5KGs6d.js";import"./anchor-k5doXiBg.js";import"./rounded-BiragKcv.js";import"./VProgressCircular-DNtaXojr.js";import"./FSEntityField-BaMnOXsG.js";import"./FSBaseField-BPmuipAs.js";import"./FSSelectField-CF0TUW8t.js";import"./FSDialogMenu-CP2Uy8pp.js";import"./FSCard-T9mqilgC.js";import"./FSRouterLink-CI9owGAj.js";import"./VDialog-9syCAXyb.js";import"./VOverlay-BZKjxyJd.js";import"./easing-DY7PVvcf.js";import"./lazy-VM6Nyvd9.js";import"./router-BGxYELLb.js";import"./scopeId-D9vUVxif.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-pIioGp8Z.js";import"./FSSlideGroup-CSUay-zV.js";import"./FSButtonNextIcon-BCN7yozg.js";import"./FSButton-DaV9d4P0.js";import"./FSText-t5kZgSLR.js";import"./FSIcon-BK3rZzTK.js";import"./VSlideGroup-Du0sy0sA.js";import"./group-BRDJEbRy.js";import"./VSlideGroupItem-C95Nq05n.js";import"./FSToggleSet-DpFwrKpP.js";import"./FSWrapGroup-B6mEe5Uv.js";import"./FSTextField-Dl6qw9d_.js";import"./VTextField-By975V-6.js";import"./VField-oQPCiUM9.js";import"./index-BOvjl7Xe.js";import"./FSCheckbox-BsnONK3X.js";import"./VCheckboxBtn-CJM6VFZN.js";import"./FSFadeOut-BXXfyasS.js";import"./FSLoader-B8gu8hjI.js";import"./elevation-BULy9RU2.js";import"./FSRadio-DdKMLyh7.js";import"./VSelect-CL9jcazU.js";import"./VList-B5Y98ti5.js";import"./border-Cyp14hOr.js";import"./variant-84WWR8Mc.js";import"./VImg-C-KWeV-r.js";import"./VMenu-Zz7coeTt.js";import"./FSColor-DxUHeHzJ.js";import"./FSDialogSelectEntities-BgCbcepb.js";import"./FSDialogSubmit-CngfgfiR.js";import"./FSDialog-CnZF7QQ0.js";import"./FSAutocompleteField-B1WecCfZ.js";import"./FSSearchField-DTVTWQN5.js";import"./props-CkbQL5BV.js";import"./filter-Bg__fOxl.js";const Qt={title:"Core/Components/WidgetConfigurations/EntitySelectPresetConfiguration",component:r,tags:["autodocs"],argTypes:{...u([l,P,E],r),...g(r)}},c={render:d=>({components:{FSEntitySelectPresetConfiguration:r},setup(){return{args:d}},template:`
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
