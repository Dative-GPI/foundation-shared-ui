import{F as c}from"./FSTile-CGg4UyhI.js";import{F as a}from"./FSModelTileUI-DyXbHvgw.js";import{ag as f,R as V,ah as b,ai as i,m as y,an as F,ao as s}from"./iframe-DbScePhi.js";import{F as g}from"./FSLoadTile-SRaXRxfW.js";import{a as S}from"./useModels-C-Y4NXpJ.js";import{a as T,b as I}from"./properties-Bh9z9y1n.js";import"./FSCard-BBWKVJLI.js";import"./FSRow-KxCttluq.js";import"./css-DFC7C-8P.js";import"./useBreakpoints-CRuIxWVI.js";import"./FSRouterLink-TpoWe-yy.js";import"./useColors-DZetX1di.js";import"./VProgressCircular-CAc1zZbz.js";import"./color-C3mQ4Jzq.js";import"./intersectionObserver-ze4CBjuC.js";import"./size-Dkp-BpgF.js";import"./FSCheckbox-BSVS-zvf.js";import"./FSIcon-wxqPtTHy.js";import"./VIcon-De6Wyq1X.js";import"./FSSpan-BessVZtE.js";import"./useSlots-B0rU1NU8.js";import"./FSCol-CKZq2EvR.js";import"./useRules-Cw6e8bKE.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-CN8MxMVC.js";import"./VSelectionControl-C1HjXDoT.js";import"./density-DMBPOIZc.js";import"./index-loGY-G00.js";import"./VLabel-DrK9rMMS.js";import"./VInput-DVgxgI8E.js";import"./index-BdAzZl9u.js";import"./transition-DsZ9EWaT.js";import"./FSSimpleTileUI-DPpn1dN8.js";import"./FSIconCard-z79-mVHI.js";import"./FSImage-DAO3kzso.js";import"./FSImageUI-DiCEZ5-F.js";import"./FSLoader-CwWJAzCZ.js";import"./elevation-BrfciMWJ.js";import"./VImg-DyQAr-SV.js";import"./rounded-lfFEd5Ga.js";import"./index-BZ2Mj75K.js";import"./useImages-QOcaEGA-.js";import"./composableFactory-P9GjfhWc.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BZFx7vc7.js";import"./preload-helper-Dp1pzeXC.js";import"./modelInfos-C734A82I.js";import"./base-Bhl0EBuN.js";const M=f({name:"FSModelTile",components:{FSModelTileUI:a,FSLoadTile:g},props:{modelId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:o,getting:l,entity:p}=S();return V(()=>e.modelId,()=>{o(e.modelId)},{immediate:!0}),{props:e,getting:l,entity:p}}});function $(e,o,l,p,C,k){return e.getting?(s(),i(g,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=m=>e.$emit("update:modelValue",m))},null,8,["selectable","modelValue"])):e.entity?(s(),i(a,y({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=m=>e.$emit("update:modelValue",m))},e.$attrs),null,16,["imageId","label","code","selectable","modelValue"])):F("",!0)}const r=b(M,[["render",$]]),Te={title:"Core/Components/Tiles/Model",component:r,tags:["autodocs"],argTypes:{...I([a,c],r),...T(r),modelId:{control:"select",options:["1","2"]}}},t={render:e=>({components:{FSModelTile:r},setup(){return{args:e}},template:`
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
