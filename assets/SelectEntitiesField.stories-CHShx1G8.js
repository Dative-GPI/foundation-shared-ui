import{a as I,b as v}from"./properties-Qw-O9fbT.js";import{F}from"./FSEntityField-C71h7qsd.js";import{F as o}from"./FSSelectEntitiesField-CefG2_2z.js";import{E as p}from"./applications-WAjZkOx7.js";import"./iframe-gJb_tfno.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-INmIKFdh.js";import"./css-SmRiKhXQ.js";import"./useBreakpoints-DqD-EefS.js";import"./FSCol-CRfJNEao.js";import"./FSBaseField-BlPpywY8.js";import"./FSSpan-aX1ONj3t.js";import"./useSlots-CBOFDV7Z.js";import"./useColors-Vs2IEe9j.js";import"./FSSelectField-DNfRbvv8.js";import"./FSDialogMenu-DFPBTODd.js";import"./FSCard-BptRxQKu.js";import"./FSRouterLink-CFF_QY12.js";import"./VProgressCircular-Cb6PuPBj.js";import"./color-BISg-wJ0.js";import"./intersectionObserver-84nt5_EF.js";import"./size-DClJ0Y2o.js";import"./VDialog-t7DSUz_g.js";import"./VOverlay-DUC-m3jl.js";import"./easing-DY7PVvcf.js";import"./anchor-CHd9m5zH.js";import"./lazy-D0lTZLJY.js";import"./router-Dmv4gmX-.js";import"./scopeId-UCw_jipm.js";import"./transition-Cn4y-kzG.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CKExEw-m.js";import"./VDefaultsProvider-Cc9yRZlY.js";import"./FSSlideGroup-CRdCUwSj.js";import"./FSButtonNextIcon-kUhkKSYP.js";import"./FSButton-DnvorPLM.js";import"./FSText-BnJiFy9S.js";import"./FSIcon-B3gFqD9v.js";import"./VIcon-C4B1HlwY.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-hB7nw8oN.js";import"./index-CDgzm9bu.js";import"./group-BiQ6MY7f.js";import"./VSlideGroupItem-u7UAX1Sr.js";import"./FSToggleSet-U4wfjBcB.js";import"./FSWrapGroup-BzSQum7h.js";import"./VInput-wAcnv9jX.js";import"./density-idTtANSd.js";import"./FSTextField-DHo1n3FT.js";import"./useRules-x0QjY4Q1.js";import"./VTextField-CE881Uh_.js";import"./VField-XEOCs5z3.js";import"./VLabel-Csx90f7h.js";import"./loader-BQgnoBI3.js";import"./VProgressLinear-BO9FluKC.js";import"./rounded-NYfqmRVi.js";import"./index-B3ZgTeAF.js";import"./FSCheckbox-DIpcimJN.js";import"./VCheckboxBtn-BO0NagNC.js";import"./VSelectionControl-Cny4pj_Z.js";import"./index-CDlFKbNm.js";import"./FSFadeOut-Ry7pW9yW.js";import"./FSLoader-DKJYbotu.js";import"./elevation-BemG7pDp.js";import"./FSRadio-CoWa8G-T.js";import"./VSelect-Bqz1altz.js";import"./VList-CRT9m3Bg.js";import"./border-CAV1mT-d.js";import"./variant-NANEeSka.js";import"./VImg-C135ON4i.js";import"./VMenu-C7fjdsCe.js";import"./FSColor-BxaL22Eg.js";import"./FSDialogSelectEntities-Sq5Ua0-P.js";import"./FSDialogSubmit-C8JHSmW-.js";import"./FSDialog-CpExzo92.js";const Nt={title:"Core/Components/Entities/SelectEntitiesField",component:o,tags:["autodocs"],argTypes:{...v([F],o),...I(o)}},s={render:b=>({components:{FSSelectEntitiesField:o},setup(){return{args:b}},template:`
      <FSSelectEntitiesField
        v-model:entityType="args.entityType"
        v-model:entitiesIds="args.entitiesIds"
        v-bind="args"
      />
    `})},t={...s,args:{label:"Entities settings",entityType:p.Device,entitiesIds:[]}},e={...s,args:{label:"Entities settings",entityType:p.Device,entitiesIds:["1","2","3"]}},i={...s,args:{label:"Single entity",entityType:p.Device,entitiesIds:["1"],singleEntity:!0}},r={...s,args:{label:"Entities settings",entityType:p.Group,entitiesIds:[]}},Pt=["Default","WithSelection","SingleEntity","Groups"];var n,m,a;t.parameters={...t.parameters,docs:{...(n=t.parameters)==null?void 0:n.docs,source:{originalSource:`{
  ...BaseStory,
  args: {
    label: 'Entities settings',
    entityType: EntityType.Device,
    entitiesIds: [],
  },
}`,...(a=(m=t.parameters)==null?void 0:m.docs)==null?void 0:a.source}}};var c,y,l;e.parameters={...e.parameters,docs:{...(c=e.parameters)==null?void 0:c.docs,source:{originalSource:`{
  ...BaseStory,
  args: {
    label: 'Entities settings',
    entityType: EntityType.Device,
    entitiesIds: ['1', '2', '3'],
  },
}`,...(l=(y=e.parameters)==null?void 0:y.docs)==null?void 0:l.source}}};var d,g,u;i.parameters={...i.parameters,docs:{...(d=i.parameters)==null?void 0:d.docs,source:{originalSource:`{
  ...BaseStory,
  args: {
    label: 'Single entity',
    entityType: EntityType.Device,
    entitiesIds: ['1'],
    singleEntity: true,
  },
}`,...(u=(g=i.parameters)==null?void 0:g.docs)==null?void 0:u.source}}};var E,S,T;r.parameters={...r.parameters,docs:{...(E=r.parameters)==null?void 0:E.docs,source:{originalSource:`{
  ...BaseStory,
  args: {
    label: 'Entities settings',
    entityType: EntityType.Group,
    entitiesIds: [],
  },
}`,...(T=(S=r.parameters)==null?void 0:S.docs)==null?void 0:T.source}}};export{t as Default,r as Groups,i as SingleEntity,e as WithSelection,Pt as __namedExportsOrder,Nt as default};
