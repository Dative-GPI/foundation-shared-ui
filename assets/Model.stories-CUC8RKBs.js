import{F as c}from"./FSTile-vRHlVrvi.js";import{F as a}from"./FSModelTileUI-HNISS3vL.js";import{ag as f,R as V,ah as b,ai as i,m as y,an as F,ao as s}from"./iframe-BuabV4aR.js";import{F as g}from"./FSLoadTile-DCBEeiYS.js";import{a as S}from"./useModels-BkNx7NI-.js";import{a as T,b as I}from"./properties-BMq2UD_t.js";import"./FSCard-3HVhtEPx.js";import"./FSRow-YYPS-wX9.js";import"./css-Ct5Cx4CD.js";import"./useBreakpoints-CHtCcuGl.js";import"./FSRouterLink-DpY-GFvn.js";import"./useColors-Bp5teqI9.js";import"./VProgressCircular-CEAjdkQu.js";import"./color-B3ryLaME.js";import"./intersectionObserver-BGzEi87u.js";import"./size-CgWW4P6j.js";import"./FSCheckbox-DYrBPLe7.js";import"./FSIcon-L7xyclwD.js";import"./VIcon-CYeE684j.js";import"./FSSpan-P1VVDxmF.js";import"./useSlots-CXGi5-BT.js";import"./FSCol-6ZnQ5Nna.js";import"./useRules-FU8jjCOW.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-Djif_M78.js";import"./VSelectionControl-B7jD6uXJ.js";import"./density-CJI9eDgw.js";import"./index-CIX_40UB.js";import"./VLabel-DfLRbPfk.js";import"./VInput-ClyGyYdF.js";import"./index-C-StIGJx.js";import"./transition-zQ425ypI.js";import"./FSSimpleTileUI-BKx5odvO.js";import"./FSIconCard-BjetUAaT.js";import"./FSImage-C1iyWyP8.js";import"./FSImageUI-DEyxKC_q.js";import"./FSLoader-BORkIKyP.js";import"./elevation-liCdYPpd.js";import"./VImg-DWFuitYq.js";import"./rounded-CqJzQq8w.js";import"./index-LqNL-8N0.js";import"./useImages-B_xN8QwN.js";import"./composableFactory-CfbOSGvi.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CqtsMFxQ.js";import"./preload-helper-Dp1pzeXC.js";import"./modelInfos-C734A82I.js";import"./base-Casr_G12.js";const M=f({name:"FSModelTile",components:{FSModelTileUI:a,FSLoadTile:g},props:{modelId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:o,getting:l,entity:p}=S();return V(()=>e.modelId,()=>{o(e.modelId)},{immediate:!0}),{props:e,getting:l,entity:p}}});function $(e,o,l,p,C,k){return e.getting?(s(),i(g,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=m=>e.$emit("update:modelValue",m))},null,8,["selectable","modelValue"])):e.entity?(s(),i(a,y({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=m=>e.$emit("update:modelValue",m))},e.$attrs),null,16,["imageId","label","code","selectable","modelValue"])):F("",!0)}const r=b(M,[["render",$]]),Te={title:"Core/Components/Tiles/Model",component:r,tags:["autodocs"],argTypes:{...I([a,c],r),...T(r),modelId:{control:"select",options:["1","2"]}}},t={render:e=>({components:{FSModelTile:r},setup(){return{args:e}},template:`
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
