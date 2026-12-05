import{a as g,b as u}from"./properties-Qw-O9fbT.js";import l from"./FSSwitch-DAJCFmu9.js";import{F as E}from"./FSSelectEntitiesField-CefG2_2z.js";import{F as P}from"./FSSelectDashboardEntityPreset-BWsiiYYZ.js";import{F as r}from"./FSEntitySelectPresetConfiguration-C2qc2Cm7.js";import{s as a}from"./settings.mock-COji49FK.js";import{E as y}from"./applications-WAjZkOx7.js";import"./iframe-gJb_tfno.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-aX1ONj3t.js";import"./useBreakpoints-DqD-EefS.js";import"./useSlots-CBOFDV7Z.js";import"./FSCol-CRfJNEao.js";import"./css-SmRiKhXQ.js";import"./FSRow-INmIKFdh.js";import"./useColors-Vs2IEe9j.js";import"./useRules-x0QjY4Q1.js";import"./attrs-MHE5gvkP.js";import"./index-CDgzm9bu.js";import"./VDefaultsProvider-Cc9yRZlY.js";import"./VInput-wAcnv9jX.js";import"./VIcon-C4B1HlwY.js";import"./color-BISg-wJ0.js";import"./size-DClJ0Y2o.js";import"./transition-Cn4y-kzG.js";import"./density-idTtANSd.js";import"./VSelectionControl-Cny4pj_Z.js";import"./index-CDlFKbNm.js";import"./VLabel-Csx90f7h.js";import"./loader-BQgnoBI3.js";import"./VProgressLinear-BO9FluKC.js";import"./intersectionObserver-84nt5_EF.js";import"./anchor-CHd9m5zH.js";import"./rounded-NYfqmRVi.js";import"./VProgressCircular-Cb6PuPBj.js";import"./FSEntityField-C71h7qsd.js";import"./FSBaseField-BlPpywY8.js";import"./FSSelectField-DNfRbvv8.js";import"./FSDialogMenu-DFPBTODd.js";import"./FSCard-BptRxQKu.js";import"./FSRouterLink-CFF_QY12.js";import"./VDialog-t7DSUz_g.js";import"./VOverlay-DUC-m3jl.js";import"./easing-DY7PVvcf.js";import"./lazy-D0lTZLJY.js";import"./router-Dmv4gmX-.js";import"./scopeId-UCw_jipm.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CKExEw-m.js";import"./FSSlideGroup-CRdCUwSj.js";import"./FSButtonNextIcon-kUhkKSYP.js";import"./FSButton-DnvorPLM.js";import"./FSText-BnJiFy9S.js";import"./FSIcon-B3gFqD9v.js";import"./VSlideGroup-hB7nw8oN.js";import"./group-BiQ6MY7f.js";import"./VSlideGroupItem-u7UAX1Sr.js";import"./FSToggleSet-U4wfjBcB.js";import"./FSWrapGroup-BzSQum7h.js";import"./FSTextField-DHo1n3FT.js";import"./VTextField-CE881Uh_.js";import"./VField-XEOCs5z3.js";import"./index-B3ZgTeAF.js";import"./FSCheckbox-DIpcimJN.js";import"./VCheckboxBtn-BO0NagNC.js";import"./FSFadeOut-Ry7pW9yW.js";import"./FSLoader-DKJYbotu.js";import"./elevation-BemG7pDp.js";import"./FSRadio-CoWa8G-T.js";import"./VSelect-Bqz1altz.js";import"./VList-CRT9m3Bg.js";import"./border-CAV1mT-d.js";import"./variant-NANEeSka.js";import"./VImg-C135ON4i.js";import"./VMenu-C7fjdsCe.js";import"./FSColor-BxaL22Eg.js";import"./FSDialogSelectEntities-Sq5Ua0-P.js";import"./FSDialogSubmit-C8JHSmW-.js";import"./FSDialog-CpExzo92.js";import"./FSAutocompleteField-Datd-owI.js";import"./FSSearchField-MRB-Ynd4.js";import"./filter-DEUA9sgD.js";const Nt={title:"Core/Components/WidgetConfigurations/EntitySelectPresetConfiguration",component:r,tags:["autodocs"],argTypes:{...u([l,P,E],r),...g(r)}},c={render:d=>({components:{FSEntitySelectPresetConfiguration:r},setup(){return{args:d}},template:`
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
