import{a as T,b as y}from"./properties-Qw-O9fbT.js";import{F as S}from"./FSGroupingTileUI-CqaHgjaF.js";import{F as G}from"./FSTile-D8xU-9xf.js";import{af as C,Q as I,ag as v,ah as l,m as $,am as U,an as m,ao as s}from"./iframe-BA4YvDXV.js";import{F as k}from"./FSLoadTile-DA8twASC.js";import{a as B}from"./useGroupings-DL2_tdpL.js";import"./FSEntityCountBadge-CVyog4tw.js";import"./FSColor-DiI2_LcP.js";import"./FSCard-6ZmDQv0w.js";import"./FSRow-CXpG3h5N.js";import"./css-Dv8y04Ht.js";import"./useBreakpoints-uE1swXB9.js";import"./FSRouterLink-CSHEO-RV.js";import"./useColors-Qw2_e5NM.js";import"./VProgressCircular-BHSwQN8w.js";import"./color-CtvvVvxy.js";import"./intersectionObserver-DXqyntog.js";import"./size-ChtvE9TN.js";import"./FSSpan-C8ID-C0D.js";import"./useSlots-DGj2SLml.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-BhxVltiI.js";import"./FSIconCard-DZDghA4P.js";import"./FSIcon-BAj-WuY7.js";import"./VIcon-DI4mIUoj.js";import"./FSImage-CvnxvP9S.js";import"./FSImageUI-DCLfBXnO.js";import"./FSLoader-CXsyNz-A.js";import"./elevation-BazApoNK.js";import"./VImg-BcS9Qjd9.js";import"./rounded-D1GhDbXm.js";import"./transition-9__N8JpF.js";import"./index-Cef_DBAF.js";import"./useImages-CFcpUKja.js";import"./composableFactory-cLXb6STv.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BnZISbPR.js";import"./FSCol-BkhUY45U.js";import"./FSCheckbox-CUbUlTBh.js";import"./useRules-KhHjjM_C.js";import"./VCheckboxBtn-DRKJDTeN.js";import"./VSelectionControl-BZmTmmtK.js";import"./density-DK8SSnBf.js";import"./index-BDQp_OpT.js";import"./VLabel-zolNNKkz.js";import"./VInput-AALbDZC4.js";import"./index-TAvX5UWw.js";import"./preload-helper-Dp1pzeXC.js";import"./base-3kTyIQyU.js";const q=C({name:"FSGroupingTile",components:{FSGroupingTileUI:S,FSLoadTile:k},props:{groupingId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],inheritAttrs:!1,setup(e){const{get:o,getting:i,entity:p}=B();return I(()=>e.groupingId,()=>{o(e.groupingId)},{immediate:!0}),{props:e,getting:i,entity:p}}});function L(e,o,i,p,A,D){const V=m("FSLoadTile"),F=m("FSGroupingTileUI");return e.getting?(s(),l(V,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=a=>e.$emit("update:modelValue",a))},null,8,["selectable","modelValue"])):e.entity?(s(),l(F,$({key:1,icon:e.entity.icon,iconColor:e.entity.color,label:e.entity.label,code:e.entity.code,subgroupingCount:e.entity.subgroupingCount,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=a=>e.$emit("update:modelValue",a))},e.$attrs),null,16,["icon","iconColor","label","code","subgroupingCount","selectable","modelValue"])):U("",!0)}const r=v(q,[["render",L]]),Be={title:"Core/Components/Tiles/Grouping",component:r,tags:["autodocs"],argTypes:{...y([S,G],r),...T(r)}},t={render:e=>({components:{FSGroupingTile:r},setup(){return{args:e}},template:`
      <FSGroupingTile
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:!1,groupingId:"1"}},n={render:e=>({components:{FSGroupingTile:r},setup(){return{args:e}},template:`
      <FSGroupingTile
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:!1,groupingId:"2",selectable:!0}},qe=["Default","Selectable"];var u,d,g;t.parameters={...t.parameters,docs:{...(u=t.parameters)==null?void 0:u.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSGroupingTile },
    setup() {
      return { args };
    },
    template: \`
      <FSGroupingTile
        v-model="args.modelValue"
        v-bind="args"
      />
    \`,
  }),
  args: {
    modelValue: false,
    groupingId: '1',
  },
}`,...(g=(d=t.parameters)==null?void 0:d.docs)==null?void 0:g.source}}};var c,f,b;n.parameters={...n.parameters,docs:{...(c=n.parameters)==null?void 0:c.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSGroupingTile },
    setup() {
      return { args };
    },
    template: \`
      <FSGroupingTile
        v-model="args.modelValue"
        v-bind="args"
      />
    \`,
  }),
  args: {
    modelValue: false,
    groupingId: '2',
    selectable: true,
  },
}`,...(b=(f=n.parameters)==null?void 0:f.docs)==null?void 0:b.source}}};export{t as Default,n as Selectable,qe as __namedExportsOrder,Be as default};
