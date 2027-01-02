import{F as s}from"./FSEntityField-CGTHKMxf.js";import{a as L}from"./properties-BMq2UD_t.js";import{E as e}from"./iframe-DE0PSNpF.js";import"./FSRow-4-fufKzE.js";import"./css-Vx_gdQ6_.js";import"./useBreakpoints-C6_F8sBy.js";import"./FSCol-SFln5q6S.js";import"./FSBaseField-C0jsUpQy.js";import"./FSSpan-Dc3tA2yx.js";import"./useSlots-8z78zF_U.js";import"./useTextFonts-UiDDq2-4.js";import"./useRules-BZhNjTTp.js";import"./useColors-Fl1lmcuN.js";import"./VInput-BsWhr38M.js";import"./VIcon-BtfoQ3Lm.js";import"./color-CSCN9iko.js";import"./size-_Zvqg3hZ.js";import"./index-MUeCrDeF.js";import"./transition-CCN_XYGc.js";import"./density-D8tUBPLx.js";import"./FSSelectField-DUf-nPuu.js";import"./FSDialogMenu-u6fEl1Ug.js";import"./FSCard-DTGX-Qok.js";import"./FSRouterLink-peYKLZ9L.js";import"./VProgressCircular-CfHOzanm.js";import"./intersectionObserver-DXovxQU9.js";import"./VDialog-BPRIqT-e.js";import"./VOverlay-CcFeu1Q3.js";import"./easing-DY7PVvcf.js";import"./anchor-BSGtnJlr.js";import"./lazy-Bde-i1Y5.js";import"./router-DYlWxc7o.js";import"./scopeId-BYkTf7IS.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-PBeQc2dR.js";import"./VDefaultsProvider-CU2E4UAU.js";import"./FSSlideGroup-BJBIZ8Qy.js";import"./FSButtonNextIcon-RW3dzcGt.js";import"./FSButton-C8y4Fd45.js";import"./FSText-BHJjQfdE.js";import"./FSIcon-D691SAmY.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-steRAFu2.js";import"./group-MUhr319V.js";import"./VSlideGroupItem-CNNGemtt.js";import"./FSToggleSet-AH5_TPDK.js";import"./FSWrapGroup-Cz9PA8a1.js";import"./FSTextField-CCN-qLav.js";import"./VTextField-B2EGZlaI.js";import"./VField-B7J62Tqd.js";import"./VLabel-B2mtnjlP.js";import"./loader-aoK7dGbT.js";import"./VProgressLinear-Bu19yu2l.js";import"./location-BbSjO5nV.js";import"./rounded-DdyJDo-i.js";import"./index-BgljU0R7.js";import"./FSCheckbox-D7zG8xv_.js";import"./VCheckboxBtn-BIgCmpN8.js";import"./VSelectionControl-B7e4C8Ih.js";import"./index-DQCVmCfB.js";import"./FSFadeOut-DWZAwtgT.js";import"./FSLoader-oD3FVGdl.js";import"./elevation-DGIbz1Az.js";import"./FSRadio-B_PkJHwQ.js";import"./VSelect-uoFXS5JY.js";import"./VList-BzuzIay3.js";import"./border-p01P-H_n.js";import"./variant-8ww4ZRAC.js";import"./VImg-D_d_1EC7.js";import"./VMenu-BeNx_Y0H.js";import"./FSColor-C4Zz93R7.js";import"./FSDialogSelectEntities-CqhNFYTI.js";import"./FSDialogSubmit-CoGdx7q8.js";import"./FSDialog-f-gyeEv0.js";import"./preload-helper-Dp1pzeXC.js";const Qe={title:"Core/Components/EntityField",component:s,tags:["autodocs"],argTypes:{...L(s)}},t={args:{label:"Entity selection",modelValue:[],entityType:e.Device,allowedEntityTypes:[e.Device,e.Location,e.Group,e.Model]},render:V=>({components:{FSEntityField:s},setup(){return{args:V}},template:`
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
