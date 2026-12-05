import"./iframe-D66aMssq.js";import{F as s}from"./FSEntityField-CZQ4N1lo.js";import{a as L}from"./properties-Qw-O9fbT.js";import{E as e}from"./applications-WAjZkOx7.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-lMkV5MGu.js";import"./css-CSYD2b8o.js";import"./useBreakpoints-DA4C5BU1.js";import"./FSCol-ZQsvlvlu.js";import"./FSBaseField-Db74vm8i.js";import"./FSSpan-5ne5ewzW.js";import"./useSlots-DYTPHP8z.js";import"./useColors-CBh8UXXb.js";import"./FSSelectField-DKOSt-X5.js";import"./FSDialogMenu-wyKu3pGt.js";import"./FSCard-BSSNnuQR.js";import"./FSRouterLink-CHcsiFxb.js";import"./VProgressCircular-BtIpFCUL.js";import"./color-BGBH_ofn.js";import"./intersectionObserver-DmWHhma8.js";import"./size-CHb9InAl.js";import"./VDialog-CPsG7Or1.js";import"./VOverlay-Bw8unFmu.js";import"./easing-DY7PVvcf.js";import"./anchor-3Q5UAXgw.js";import"./lazy-2IhTRjKR.js";import"./router-DJaftVBW.js";import"./scopeId-a60ZMqCU.js";import"./transition-lGG7H3s-.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-U439HbJa.js";import"./VDefaultsProvider-D0ZmUwM9.js";import"./FSSlideGroup-D8iXgnty.js";import"./FSButtonNextIcon-T5oJhxWT.js";import"./FSButton-BqXFFlkY.js";import"./FSText-DuJMK2v2.js";import"./FSIcon-BOKikhNu.js";import"./VIcon-cu7EpKkS.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-ndNF53wm.js";import"./index-BWRjBuYh.js";import"./group-D2vfIZci.js";import"./VSlideGroupItem-BRPaS6gS.js";import"./FSToggleSet-DskR3zHf.js";import"./FSWrapGroup-OvIYOfsF.js";import"./VInput-D9j8lXs_.js";import"./density-Dpw5K7Y6.js";import"./FSTextField-DKepci-n.js";import"./useRules-DNolPdez.js";import"./VTextField-DkYL3zpV.js";import"./VField-CZfr1xHe.js";import"./VLabel-9o3cZGzS.js";import"./loader-4QB1KYlc.js";import"./VProgressLinear-CKyyX948.js";import"./rounded-C1bO1qni.js";import"./index-B3D3jRU_.js";import"./FSCheckbox-BsdjMYht.js";import"./VCheckboxBtn-cE2PFBrL.js";import"./VSelectionControl-Bzy7EdIS.js";import"./index-gRDotd2t.js";import"./FSFadeOut-B6zgWQx0.js";import"./FSLoader-Di3FCchD.js";import"./elevation-CVupcpGk.js";import"./FSRadio-DO6ikW5S.js";import"./VSelect-0U-VgNcN.js";import"./VList-3rbLDfRW.js";import"./border-Ua3jKm5W.js";import"./variant-DzbJDwLD.js";import"./VImg-DuMd95wV.js";import"./VMenu-C3rRjNHs.js";import"./FSColor-YZC5ntNZ.js";import"./FSDialogSelectEntities-I2uEVRwJ.js";import"./FSDialogSubmit-Deiak0pp.js";import"./FSDialog-5UFMsj-Q.js";const Pe={title:"Core/Components/EntityField",component:s,tags:["autodocs"],argTypes:{...L(s)}},t={args:{label:"Entity selection",modelValue:[],entityType:e.Device,allowedEntityTypes:[e.Device,e.Location,e.Group,e.Model]},render:V=>({components:{FSEntityField:s},setup(){return{args:V}},template:`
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
