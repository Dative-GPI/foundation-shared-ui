import"./iframe-B-aTjdgU.js";import{F as s}from"./FSEntityField-DkgqgW8a.js";import{a as L}from"./properties-Qw-O9fbT.js";import{E as e}from"./applications-WAjZkOx7.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-CA_gLnG8.js";import"./css-B_AZAk4r.js";import"./useBreakpoints-BUlwDCMl.js";import"./FSCol-CbFaK-Y1.js";import"./FSBaseField-DTaVVJzy.js";import"./FSSpan-C0hD_rtU.js";import"./useSlots-BVnWFlln.js";import"./useColors-CjhsT2PJ.js";import"./FSSelectField-CzEWFysK.js";import"./FSDialogMenu-CeBFX0Jj.js";import"./FSCard-BZg6SCzt.js";import"./FSRouterLink-qMGg9vPi.js";import"./VProgressCircular-BVXw5LOz.js";import"./color-CmU1hPGL.js";import"./intersectionObserver-DeAXVn_K.js";import"./size-DBAVtyfh.js";import"./VDialog-Dd0kOxsW.js";import"./VOverlay-m43Qd8Ie.js";import"./easing-DY7PVvcf.js";import"./anchor-CUFzslut.js";import"./lazy-Ba4sW-ox.js";import"./router-4VCx4_Ap.js";import"./scopeId-yDI1GnDA.js";import"./transition-6b1RHmDX.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CgoHC2GQ.js";import"./VDefaultsProvider-D5yqZOZX.js";import"./FSSlideGroup-B6XnrSPm.js";import"./FSButtonNextIcon-DwBXZQ2f.js";import"./FSButton-CnMC0QuD.js";import"./FSText-C9yQxUsL.js";import"./FSIcon-kYxhQpBa.js";import"./VIcon-pB5lRje4.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-D1WRucuF.js";import"./index-DFnmWODV.js";import"./group-DXpaBL_F.js";import"./VSlideGroupItem-dV8Bq6GF.js";import"./FSToggleSet-B68Ec1jE.js";import"./FSWrapGroup-D8Gba--1.js";import"./VInput-D4_Ml9uG.js";import"./density-CdvoM63E.js";import"./FSTextField-CFF1H_s6.js";import"./useRules-JJhMymbD.js";import"./VTextField-C-txpP_I.js";import"./VField-Bf5xefs5.js";import"./VLabel-B-9cqiXH.js";import"./loader-Da8VCqo0.js";import"./VProgressLinear-DhKv4yer.js";import"./rounded-Da_MCWre.js";import"./index-X_8bFy3h.js";import"./FSCheckbox-DFocgNdJ.js";import"./VCheckboxBtn-DpcavDsw.js";import"./VSelectionControl-DDcQOR_-.js";import"./index-CE-Aj58t.js";import"./FSFadeOut-DnPgUn2-.js";import"./FSLoader-DZ-LUQqf.js";import"./elevation-CvGBrAyr.js";import"./FSRadio-IcRjWxeR.js";import"./VSelect-B-5DYDBN.js";import"./VList-BmS6QnvY.js";import"./border-DxaGyx2f.js";import"./variant-BIa0M5zm.js";import"./VImg-PXy5QiD8.js";import"./VDivider-DuSw4jFg.js";import"./VMenu-Dvtg1ILC.js";import"./FSColor-DFSmAlPn.js";import"./FSDialogSelectEntities-Dg8fqkpu.js";import"./FSDialogSubmit-D9-8ppWR.js";import"./FSDialog-Bw5cr8YC.js";const Qe={title:"Core/Components/EntityField",component:s,tags:["autodocs"],argTypes:{...L(s)}},t={args:{label:"Entity selection",modelValue:[],entityType:e.Device,allowedEntityTypes:[e.Device,e.Location,e.Group,e.Model]},render:V=>({components:{FSEntityField:s},setup(){return{args:V}},template:`
      <FSEntityField
        v-bind="args" 
        v-model="args.modelValue" 
        v-model:entityType="args.entityType"
      />`})},o={...t,args:{label:"Entity selection",modelValue:[],entityType:e.Device,allowedEntityTypes:[e.Device,e.Location,e.Group,e.Model]}},i={...t,args:{label:"Entity selection",modelValue:[],entityType:e.Device,allowedEntityTypes:[]}},r={...t,args:{label:"Entity selection with single select",modelValue:["1"],entityType:e.Device,allowedEntityTypes:[e.Device,e.Location,e.Group,e.Model],singleSelect:!0}},p={...t,args:{label:"Entity selection",modelValue:["1","2","3","4","5"],entityType:e.Device,allowedEntityTypes:[e.Device,e.Location,e.Group,e.Model]}},n={...t,args:{label:"Entity selection",modelValue:["1","2","3","4","5","6","7","8","9","10"],entityType:e.Device,showEntities:!1,allowedEntityTypes:[e.Device,e.Location,e.Group,e.Model]}},Re=["Empty","AllTypes","One","Five","TenNoList"];var a,m,y;o.parameters={...o.parameters,docs:{...(a=o.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(b=(S=n.parameters)==null?void 0:S.docs)==null?void 0:b.source}}};export{i as AllTypes,o as Empty,p as Five,r as One,n as TenNoList,Re as __namedExportsOrder,Qe as default};
