import"./iframe-De564Lvy.js";import{F as s}from"./FSEntityField-DGu0LjUe.js";import{a as L}from"./properties-Qw-O9fbT.js";import{E as e}from"./applications-WAjZkOx7.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-Bc1yQcyV.js";import"./css-B2gyzWSq.js";import"./useBreakpoints-B_yvx5Ag.js";import"./FSCol-DWYCFRJ_.js";import"./FSBaseField-pEuhmNA0.js";import"./FSSpan-NdrW4Ufv.js";import"./useSlots-BcFBxyLv.js";import"./useColors-BWhAc6hj.js";import"./FSSelectField-Br99Vkbg.js";import"./FSDialogMenu-CxiZ8j07.js";import"./FSCard-Czht5O4F.js";import"./FSRouterLink-DPG4bpex.js";import"./VProgressCircular-BLQwFda8.js";import"./color-Dew67lZ5.js";import"./intersectionObserver-CGOawXOz.js";import"./size-DwV3e8PF.js";import"./VDialog-DiK9qHcN.js";import"./VOverlay-CX2SSTzI.js";import"./easing-DY7PVvcf.js";import"./anchor-CCs4m8hj.js";import"./lazy-BzoR2zsH.js";import"./router-h-H0GcNS.js";import"./scopeId-DinhqSzg.js";import"./transition-CF66bC4x.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CxNM7quQ.js";import"./VDefaultsProvider-CykbZMRH.js";import"./FSSlideGroup-vr5ut--Z.js";import"./FSButtonNextIcon-BDtBU_0g.js";import"./FSButton-g4jUB-bX.js";import"./FSText-CNxgkCgG.js";import"./FSIcon-jJ3SMmGH.js";import"./VIcon-CSI-R79Y.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-C7jIwNI5.js";import"./index-VQR60qMC.js";import"./group-ChN9oS04.js";import"./VSlideGroupItem-BS6uoQCK.js";import"./FSToggleSet-u0ax1n2o.js";import"./FSWrapGroup-BIfx22VH.js";import"./VInput-DewRWV_j.js";import"./density-Bl9AYoQi.js";import"./FSTextField-BcWANB9A.js";import"./useRules-Djw0cvfd.js";import"./VTextField-CV0iuRnu.js";import"./VField-DX4H6ylp.js";import"./VLabel-sK8Ev69S.js";import"./loader-BzuVwr0b.js";import"./VProgressLinear-Z731IhGj.js";import"./rounded-CAyt5aWE.js";import"./index-3iFR3_JY.js";import"./FSCheckbox-CMJTx6IY.js";import"./VCheckboxBtn-C7Noa2vL.js";import"./VSelectionControl-7yZRjnbi.js";import"./index-CvTcGn1x.js";import"./FSFadeOut-BYwklNOo.js";import"./FSLoader-oAg19riV.js";import"./elevation-CXA75yB2.js";import"./FSRadio-BOhByRU8.js";import"./VSelect-DSUyZTLI.js";import"./VList-Cct5S5Eq.js";import"./border-xqhRW8E0.js";import"./variant-dau4E0HH.js";import"./VImg-CaNpXLnj.js";import"./VMenu-DO-Omwql.js";import"./FSColor-CG6peuZH.js";import"./FSDialogSelectEntities-B1EkrJh_.js";import"./FSDialogSubmit-Dmuz0-C8.js";import"./FSDialog-T2BjSFTg.js";const Pe={title:"Core/Components/EntityField",component:s,tags:["autodocs"],argTypes:{...L(s)}},t={args:{label:"Entity selection",modelValue:[],entityType:e.Device,allowedEntityTypes:[e.Device,e.Location,e.Group,e.Model]},render:V=>({components:{FSEntityField:s},setup(){return{args:V}},template:`
      <FSEntityField
        v-bind="args" 
        v-model="args.modelValue" 
        v-model:entityType="args.entityType"
      />`})},o={...t,args:{label:"Entity selection",modelValue:[],entityType:e.Device,allowedEntityTypes:[e.Device,e.Location,e.Group,e.Model]}},i={...t,args:{label:"Entity selection",modelValue:[],entityType:e.Device,allowedEntityTypes:[]}},r={...t,args:{label:"Entity selection with single select",modelValue:["1"],entityType:e.Device,allowedEntityTypes:[e.Device,e.Location,e.Group,e.Model],singleSelect:!0}},p={...t,args:{label:"Entity selection",modelValue:["1","2","3","4","5"],entityType:e.Device,allowedEntityTypes:[e.Device,e.Location,e.Group,e.Model]}},n={...t,args:{label:"Entity selection",modelValue:["1","2","3","4","5","6","7","8","9","10"],entityType:e.Device,showEntities:!1,allowedEntityTypes:[e.Device,e.Location,e.Group,e.Model]}},Qe=["Empty","AllTypes","One","Five","TenNoList"];var a,m,y;o.parameters={...o.parameters,docs:{...(a=o.parameters)==null?void 0:a.docs,source:{originalSource:`{
  ...BaseStory,
  args: {
    label: "Entity selection",
    modelValue: [] as string[],
    entityType: EntityType.Device,
    allowedEntityTypes: [EntityType.Device, EntityType.Location, EntityType.Group, EntityType.Model],
  },
}`,...(y=(m=o.parameters)==null?void 0:m.docs)==null?void 0:y.source}}};var l,c,d;i.parameters={...i.parameters,docs:{...(l=i.parameters)==null?void 0:l.docs,source:{originalSource:`{
  ...BaseStory,
  args: {
    label: "Entity selection",
    modelValue: [] as string[],
    entityType: EntityType.Device,
    allowedEntityTypes: [],
  },
}`,...(d=(c=i.parameters)==null?void 0:c.docs)==null?void 0:d.source}}};var E,T,u;r.parameters={...r.parameters,docs:{...(E=r.parameters)==null?void 0:E.docs,source:{originalSource:`{
  ...BaseStory,
  args: {
    label: "Entity selection with single select",
    modelValue: ["1"],
    entityType: EntityType.Device,
    allowedEntityTypes: [EntityType.Device, EntityType.Location, EntityType.Group, EntityType.Model],
    singleSelect: true
  },
}`,...(u=(T=r.parameters)==null?void 0:T.docs)==null?void 0:u.source}}};var g,v,D;p.parameters={...p.parameters,docs:{...(g=p.parameters)==null?void 0:g.docs,source:{originalSource:`{
  ...BaseStory,
  args: {
    label: "Entity selection",
    modelValue: ["1", "2", "3", "4", "5"],
    entityType: EntityType.Device,
    allowedEntityTypes: [EntityType.Device, EntityType.Location, EntityType.Group, EntityType.Model],
  },
}`,...(D=(v=p.parameters)==null?void 0:v.docs)==null?void 0:D.source}}};var w,S,b;n.parameters={...n.parameters,docs:{...(w=n.parameters)==null?void 0:w.docs,source:{originalSource:`{
  ...BaseStory,
  args: {
    label: "Entity selection",
    modelValue: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"],
    entityType: EntityType.Device,
    showEntities: false,
    allowedEntityTypes: [EntityType.Device, EntityType.Location, EntityType.Group, EntityType.Model],
  },
}`,...(b=(S=n.parameters)==null?void 0:S.docs)==null?void 0:b.source}}};export{i as AllTypes,o as Empty,p as Five,r as One,n as TenNoList,Qe as __namedExportsOrder,Pe as default};
