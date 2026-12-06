import{F as c}from"./FSTile-BZN4_F4Z.js";import{F as a}from"./FSModelTileUI-BbW9qCmk.js";import{ag as f,R as V,ah as b,ai as i,m as y,an as F,ao as s}from"./iframe-CkC45jAy.js";import{F as g}from"./FSLoadTile-t93qC-N0.js";import{a as S}from"./useModels-DZhLKLec.js";import{a as T,b as I}from"./properties-Bh9z9y1n.js";import"./FSCard-DPrAgtxq.js";import"./FSRow-CfxGF3lD.js";import"./css-CzU187de.js";import"./useBreakpoints-CkGckYhj.js";import"./FSRouterLink-DdMVO48O.js";import"./useColors-BPnqWDtq.js";import"./VProgressCircular-By3910Lh.js";import"./color-CeUo9Cvb.js";import"./intersectionObserver-B0Nx4cg7.js";import"./size-Dpp-Nah2.js";import"./FSCheckbox-C6AEqwzG.js";import"./FSIcon-B99MOAiC.js";import"./VIcon-CdtM-kKo.js";import"./FSSpan-DWR0FWec.js";import"./useSlots-CKYINoUb.js";import"./FSCol-DTldi-Hq.js";import"./useRules-BXgbV_Io.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-CtxEOnNx.js";import"./VSelectionControl-BhqIkav0.js";import"./density-D_Y6eBsA.js";import"./index-B_wRhrLL.js";import"./VLabel-BxoJ80u_.js";import"./VInput-CJPu8h-W.js";import"./index-BP3LWmJf.js";import"./transition-BAHyRWKk.js";import"./FSSimpleTileUI-nistjFfv.js";import"./FSIconCard-DbwGMtaM.js";import"./FSImage-CywfENen.js";import"./FSImageUI-DMwk3lKm.js";import"./FSLoader-B1eMTG5o.js";import"./elevation-Bxu9WcxU.js";import"./VImg-B0nrH3ec.js";import"./rounded-C57XKifA.js";import"./index-eEZOnZF6.js";import"./useImages-SNANDCXo.js";import"./composableFactory-BTru4etf.js";import"./base-CmdGny12.js";import"./useAppAuthToken-AioeS6a9.js";import"./preload-helper-Dp1pzeXC.js";import"./modelInfos-C734A82I.js";import"./base-CmNQKn1t.js";const M=f({name:"FSModelTile",components:{FSModelTileUI:a,FSLoadTile:g},props:{modelId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:o,getting:l,entity:p}=S();return V(()=>e.modelId,()=>{o(e.modelId)},{immediate:!0}),{props:e,getting:l,entity:p}}});function $(e,o,l,p,C,k){return e.getting?(s(),i(g,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=m=>e.$emit("update:modelValue",m))},null,8,["selectable","modelValue"])):e.entity?(s(),i(a,y({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=m=>e.$emit("update:modelValue",m))},e.$attrs),null,16,["imageId","label","code","selectable","modelValue"])):F("",!0)}const r=b(M,[["render",$]]),Te={title:"Core/Components/Tiles/Model",component:r,tags:["autodocs"],argTypes:{...I([a,c],r),...T(r),modelId:{control:"select",options:["1","2"]}}},t={render:e=>({components:{FSModelTile:r},setup(){return{args:e}},template:`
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
