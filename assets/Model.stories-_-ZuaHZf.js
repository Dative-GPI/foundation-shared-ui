import{F as c}from"./FSTile-BJi2-CmR.js";import{F as a}from"./FSModelTileUI-Bqnq2VBh.js";import{ag as f,R as V,ah as b,ai as i,m as y,an as F,ao as s}from"./iframe-CKilQI4c.js";import{F as g}from"./FSLoadTile-B8zMYdMS.js";import{a as S}from"./useModels-Euk7IRy6.js";import{a as T,b as I}from"./properties-BMq2UD_t.js";import"./FSCard-CRAiuq5y.js";import"./FSRow-DCBHNBHG.js";import"./css-CACgQNej.js";import"./useBreakpoints-DTbx8TBI.js";import"./FSRouterLink-Cdem03Sr.js";import"./useColors-CFEi0U2U.js";import"./VProgressCircular-KSA_5I51.js";import"./color-BRfzNRlU.js";import"./intersectionObserver-BEEqzo2X.js";import"./size-DO0hS7yA.js";import"./FSCheckbox-DYsg6zRO.js";import"./FSIcon-BRKRp60x.js";import"./VIcon-D87a05-2.js";import"./FSSpan-Cua4FIjD.js";import"./useSlots-D1QMvMfv.js";import"./FSCol-CZSh5uzs.js";import"./useRules-D-fbIG61.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-BlkKqAR1.js";import"./VSelectionControl-Ba5n-nUf.js";import"./density-D8Fs-fK0.js";import"./index-C9d3CDR-.js";import"./VLabel-v9l0qirZ.js";import"./VInput-DvrF___V.js";import"./index-BRZHt_Jf.js";import"./transition-BdvIprwd.js";import"./FSSimpleTileUI-DRE_RSwe.js";import"./FSIconCard-BFUT9PLU.js";import"./FSImage-RVek8DBS.js";import"./FSImageUI-DnGkkkGK.js";import"./FSLoader-CmsDb6Yu.js";import"./elevation-C_WM1T65.js";import"./VImg-Bt9np9iF.js";import"./rounded-BtzQ90Ch.js";import"./index-gWD5sSY8.js";import"./useImages-CeKglbxY.js";import"./composableFactory-DcW84YF-.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BRw5j_yO.js";import"./preload-helper-Dp1pzeXC.js";import"./modelInfos-C734A82I.js";import"./base-DGf_d_0B.js";const M=f({name:"FSModelTile",components:{FSModelTileUI:a,FSLoadTile:g},props:{modelId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:o,getting:l,entity:p}=S();return V(()=>e.modelId,()=>{o(e.modelId)},{immediate:!0}),{props:e,getting:l,entity:p}}});function $(e,o,l,p,C,k){return e.getting?(s(),i(g,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=m=>e.$emit("update:modelValue",m))},null,8,["selectable","modelValue"])):e.entity?(s(),i(a,y({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=m=>e.$emit("update:modelValue",m))},e.$attrs),null,16,["imageId","label","code","selectable","modelValue"])):F("",!0)}const r=b(M,[["render",$]]),Te={title:"Core/Components/Tiles/Model",component:r,tags:["autodocs"],argTypes:{...I([a,c],r),...T(r),modelId:{control:"select",options:["1","2"]}}},t={render:e=>({components:{FSModelTile:r},setup(){return{args:e}},template:`
      <FSModelTile
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelId:"1"}},Ie=["Default"];var n,d,u;t.parameters={...t.parameters,docs:{...(n=t.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(u=(d=t.parameters)==null?void 0:d.docs)==null?void 0:u.source}}};export{t as Default,Ie as __namedExportsOrder,Te as default};
