import{F as s}from"./FSEntityField-CAPfYPyy.js";import{a as L}from"./properties-BMq2UD_t.js";import{E as e}from"./applications-WAjZkOx7.js";import"./iframe-DroBzPkr.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-BGc1z4Ma.js";import"./css-CJa-9T-X.js";import"./useBreakpoints-CJdN3H02.js";import"./FSCol-Dz7iMIFH.js";import"./FSBaseField-Bz4dzW7-.js";import"./FSSpan-Cw5dnHah.js";import"./useSlots-DgjIzSMg.js";import"./useRules-CIlIEWKU.js";import"./useColors-C-alLrGn.js";import"./VInput-B2Dw3prb.js";import"./VIcon-D5wfO4vS.js";import"./color-Do4nOKER.js";import"./size-CkgZIkpb.js";import"./index-DAqgCEPG.js";import"./transition-D8RmgN6H.js";import"./density-BKysrYra.js";import"./FSSelectField-uFl3dNsj.js";import"./FSDialogMenu-BOVVIsX2.js";import"./FSCard-CQrRD5Y9.js";import"./FSRouterLink-BxnzvJHV.js";import"./VProgressCircular-BJkWZ1-h.js";import"./intersectionObserver-Db-64NSk.js";import"./VDialog-DVRp50wG.js";import"./VOverlay-BZF6cYsY.js";import"./easing-DY7PVvcf.js";import"./anchor-DH_rRwF3.js";import"./lazy-D99iZadC.js";import"./router-RYvRcL8K.js";import"./scopeId-CaFK2p0s.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-D--AuTLU.js";import"./VDefaultsProvider-DWL1EUTH.js";import"./FSSlideGroup-Bl8dM1Kr.js";import"./FSButtonNextIcon-CZziZLcm.js";import"./FSButton-Dl3kH6aE.js";import"./FSText-vgHZ-RwU.js";import"./FSIcon-BgZN47n8.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-CLDo7b2Y.js";import"./group-BQOGo2Sd.js";import"./VSlideGroupItem-CC381JtD.js";import"./FSToggleSet-DhtjJ14D.js";import"./FSWrapGroup-BA8hN6qn.js";import"./FSTextField-BTeXLLlw.js";import"./VTextField-C6VbxGBC.js";import"./VField-COtVctcA.js";import"./VLabel-D81aA4U9.js";import"./loader-BoBzRyGh.js";import"./VProgressLinear-B5W0bmV_.js";import"./rounded-OxW_wOKs.js";import"./index-D_n6BQb4.js";import"./FSCheckbox-CM3LNM8q.js";import"./VCheckboxBtn-BAEZ-wst.js";import"./VSelectionControl-BcS10KKh.js";import"./index-Dx5SifRc.js";import"./FSFadeOut-DVFrzpvh.js";import"./FSLoader-DTQnvU58.js";import"./elevation-137tbTUW.js";import"./FSRadio-CfiJxwa3.js";import"./VSelect-B6sB5OZB.js";import"./VList-ChzKVL4j.js";import"./border-DCdEYbwJ.js";import"./variant-CUfRobz_.js";import"./VImg-CHM_4w1w.js";import"./VMenu-D7iBYDRT.js";import"./FSColor-i5gABhlH.js";import"./FSDialogSelectEntities-CG6068mn.js";import"./FSDialogSubmit-DXH3_J6_.js";import"./FSDialog-S0Kumf0D.js";const Pe={title:"Core/Components/EntityField",component:s,tags:["autodocs"],argTypes:{...L(s)}},t={args:{label:"Entity selection",modelValue:[],entityType:e.Device,allowedEntityTypes:[e.Device,e.Location,e.Group,e.Model]},render:V=>({components:{FSEntityField:s},setup(){return{args:V}},template:`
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
