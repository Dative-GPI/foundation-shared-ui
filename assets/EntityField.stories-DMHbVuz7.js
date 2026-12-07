import"./iframe-Dq1Ehh4q.js";import{F as s}from"./FSEntityField-pk0X0JDf.js";import{a as L}from"./properties-BMq2UD_t.js";import{E as e}from"./applications-WAjZkOx7.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-DCXGlgzb.js";import"./css-B9V64UKu.js";import"./useBreakpoints-DSuMSXmM.js";import"./FSCol-DCvxQM3q.js";import"./FSBaseField-SQ7FYpq6.js";import"./FSSpan-Cl21WZfD.js";import"./useSlots-BgZlUOGR.js";import"./useRules-TualVcx4.js";import"./useColors-DxKxWZRM.js";import"./VInput-Df3DLbaP.js";import"./VIcon-aOXE7672.js";import"./color-C6JC4OL3.js";import"./size-Drv_KcCh.js";import"./index-Bnthc0We.js";import"./transition-CRPs7TJ0.js";import"./density-RscNfGJd.js";import"./FSSelectField-DmA2Z7jU.js";import"./FSDialogMenu-CSBj9yLI.js";import"./FSCard-Clo5ybFh.js";import"./FSRouterLink-D8AawwqJ.js";import"./VProgressCircular-inKIda1-.js";import"./intersectionObserver-BG2eFXjj.js";import"./VDialog-C1C1bFjM.js";import"./VOverlay-DRGfGomS.js";import"./easing-DY7PVvcf.js";import"./anchor-Blcq0h28.js";import"./lazy-CWGSIwL6.js";import"./router-C2bVSAjt.js";import"./scopeId-eRyiOSUB.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-__XE_iwA.js";import"./VDefaultsProvider-3hTfohez.js";import"./FSSlideGroup-DeDkKPC5.js";import"./FSButtonNextIcon-Db_BwwZw.js";import"./FSButton-D-jQhIIy.js";import"./FSText-LAMX95Ai.js";import"./FSIcon-BmVDCr68.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-Bwy46KNo.js";import"./group-D1avFdnx.js";import"./VSlideGroupItem-Ce1r3ksy.js";import"./FSToggleSet-DI8mY3z8.js";import"./FSWrapGroup-CNoApGBX.js";import"./FSTextField-BY01MaMW.js";import"./VTextField-BIybgdjo.js";import"./VField-B9oxpiEF.js";import"./VLabel-Fj21kCeb.js";import"./loader-BD12PpZ3.js";import"./VProgressLinear-ApTqAWDa.js";import"./rounded-BXJJwnBn.js";import"./index-DR_ZhA5S.js";import"./FSCheckbox-Cc0AQpPQ.js";import"./VCheckboxBtn-B9BQsQ8L.js";import"./VSelectionControl-CxLpy4f5.js";import"./index-ClEsxbkz.js";import"./FSFadeOut-BYrK3E-v.js";import"./FSLoader-C8EXawyW.js";import"./elevation-DRsS3IpH.js";import"./FSRadio-2HCPmXVZ.js";import"./VSelect-CR9gJ2Wc.js";import"./VList-rGPN1D6f.js";import"./border-DAHdZIq2.js";import"./variant-BMOsf8k7.js";import"./VImg-B1d_uma7.js";import"./VMenu-BqdMWdC_.js";import"./FSColor-B4axZ8xz.js";import"./FSDialogSelectEntities-BD6lX7BW.js";import"./FSDialogSubmit-BQguFI3b.js";import"./FSDialog-48eoMXP3.js";const Pe={title:"Core/Components/EntityField",component:s,tags:["autodocs"],argTypes:{...L(s)}},t={args:{label:"Entity selection",modelValue:[],entityType:e.Device,allowedEntityTypes:[e.Device,e.Location,e.Group,e.Model]},render:V=>({components:{FSEntityField:s},setup(){return{args:V}},template:`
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
