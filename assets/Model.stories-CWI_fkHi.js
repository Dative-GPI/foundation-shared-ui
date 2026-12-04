import{F}from"./FSTile-D8xU-9xf.js";import{F as c}from"./FSModelTileUI-msDPNXXr.js";import{af as S,Q as T,ag as V,ah as p,m as b,am as y,an as i,ao as n}from"./iframe-BA4YvDXV.js";import{F as I}from"./FSLoadTile-DA8twASC.js";import{a as M}from"./useModels-D9J0IMGl.js";import{a as $,b as C}from"./properties-Qw-O9fbT.js";import"./FSCard-6ZmDQv0w.js";import"./FSRow-CXpG3h5N.js";import"./css-Dv8y04Ht.js";import"./useBreakpoints-uE1swXB9.js";import"./FSRouterLink-CSHEO-RV.js";import"./useColors-Qw2_e5NM.js";import"./VProgressCircular-BHSwQN8w.js";import"./color-CtvvVvxy.js";import"./intersectionObserver-DXqyntog.js";import"./size-ChtvE9TN.js";import"./FSCheckbox-CUbUlTBh.js";import"./FSIcon-BAj-WuY7.js";import"./VIcon-DI4mIUoj.js";import"./FSSpan-C8ID-C0D.js";import"./useSlots-DGj2SLml.js";import"./FSCol-BkhUY45U.js";import"./useRules-KhHjjM_C.js";import"./VCheckboxBtn-DRKJDTeN.js";import"./VSelectionControl-BZmTmmtK.js";import"./density-DK8SSnBf.js";import"./index-BDQp_OpT.js";import"./VLabel-zolNNKkz.js";import"./VInput-AALbDZC4.js";import"./index-TAvX5UWw.js";import"./transition-9__N8JpF.js";import"./FSSimpleTileUI-BhxVltiI.js";import"./FSIconCard-DZDghA4P.js";import"./FSImage-CvnxvP9S.js";import"./FSImageUI-DCLfBXnO.js";import"./FSLoader-CXsyNz-A.js";import"./elevation-BazApoNK.js";import"./VImg-BcS9Qjd9.js";import"./rounded-D1GhDbXm.js";import"./index-Cef_DBAF.js";import"./useImages-CFcpUKja.js";import"./composableFactory-cLXb6STv.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BnZISbPR.js";import"./preload-helper-Dp1pzeXC.js";import"./modelInfos-C734A82I.js";import"./base-3kTyIQyU.js";const v=S({name:"FSModelTile",components:{FSModelTileUI:c,FSLoadTile:I},props:{modelId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:o,getting:l,entity:a}=M();return T(()=>e.modelId,()=>{o(e.modelId)},{immediate:!0}),{props:e,getting:l,entity:a}}});function U(e,o,l,a,k,B){const g=i("FSLoadTile"),f=i("FSModelTileUI");return e.getting?(n(),p(g,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=m=>e.$emit("update:modelValue",m))},null,8,["selectable","modelValue"])):e.entity?(n(),p(f,b({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=m=>e.$emit("update:modelValue",m))},e.$attrs),null,16,["imageId","label","code","selectable","modelValue"])):y("",!0)}const r=V(v,[["render",U]]),Me={title:"Core/Components/Tiles/Model",component:r,tags:["autodocs"],argTypes:{...C([c,F],r),...$(r),modelId:{control:"select",options:["1","2"]}}},t={render:e=>({components:{FSModelTile:r},setup(){return{args:e}},template:`
      <FSModelTile
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelId:"1"}},$e=["Default"];var s,d,u;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSModelTile },
    setup() {
      return { args };
    },
    template: \`
      <FSModelTile
        v-model="args.modelValue"
        v-bind="args"
      />
    \`,
  }),
  args: {
    modelId: '1',
  },
}`,...(u=(d=t.parameters)==null?void 0:d.docs)==null?void 0:u.source}}};export{t as Default,$e as __namedExportsOrder,Me as default};
