import{F as g}from"./FSTile-CGY74YKy.js";import{F as a}from"./FSModelTileUI-UD7Q8Wge.js";import{ah as f,K as V,am as b,an as i,m as y,as as F,at as s}from"./iframe-QyqT_2C4.js";import{F as c}from"./FSLoadTile-D13WRj5A.js";import{a as S}from"./useModels-DGQwu6TU.js";import{a as T,b as I}from"./properties-BMq2UD_t.js";import"./FSCard-DScNKM0y.js";import"./FSRow-xJ-qW8-Z.js";import"./css-1aRicoCy.js";import"./useBreakpoints-DNvbRGDk.js";import"./FSRouterLink-5sxPwtsQ.js";import"./useColors-ZRmFGePm.js";import"./VProgressCircular-BqwXfPEn.js";import"./color-D9QnzjdJ.js";import"./intersectionObserver-1kdTzm0k.js";import"./size-DIT7cU7l.js";import"./FSCheckbox-C4Hglay9.js";import"./FSIcon-DWFB6_mQ.js";import"./VIcon-BxpqLi_P.js";import"./FSSpan-xQAFXdYG.js";import"./useSlots-DXyfLvAW.js";import"./useTextFonts-BI8h0ufG.js";import"./FSCol-DMOCFiX8.js";import"./useRules-DQKIhHe6.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-CHR46XIO.js";import"./VSelectionControl-Bz32RH_k.js";import"./density-Dcin4X7K.js";import"./index-BTb9hcEt.js";import"./VLabel-ByE3ndDs.js";import"./VInput-CcJGcy18.js";import"./index-BJpyORQ1.js";import"./transition-CjAUwc8X.js";import"./FSSimpleTileUI-CEDIbTKh.js";import"./FSIconCard-DZIgHLAP.js";import"./FSImage-h31fZ2ZV.js";import"./FSImageUI-DsRk8HYl.js";import"./FSLoader-DsjCr_XA.js";import"./elevation-BoErLJ_a.js";import"./VImg-fqzqBs6j.js";import"./rounded-DV--YyXZ.js";import"./index-7uazTp-I.js";import"./useImages-BuJqI5a_.js";import"./composableFactory-C8FDmN3y.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BNfzEUgq.js";import"./preload-helper-Dp1pzeXC.js";import"./modelDetails-DjLhYWYo.js";import"./modelInfos-C734A82I.js";import"./base-Cy2IbiE0.js";const M=f({name:"FSModelTile",components:{FSModelTileUI:a,FSLoadTile:c},props:{modelId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:o,getting:l,entity:p}=S();return V(()=>e.modelId,()=>{o(e.modelId)},{immediate:!0}),{props:e,getting:l,entity:p}}});function $(e,o,l,p,C,k){return e.getting?(s(),i(c,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=m=>e.$emit("update:modelValue",m))},null,8,["selectable","modelValue"])):e.entity?(s(),i(a,y({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=m=>e.$emit("update:modelValue",m))},e.$attrs),null,16,["imageId","label","code","selectable","modelValue"])):F("",!0)}const r=b(M,[["render",$]]),Me={title:"Core/Components/Tiles/Model",component:r,tags:["autodocs"],argTypes:{...I([a,g],r),...T(r),modelId:{control:"select",options:["1","2"]}}},t={render:e=>({components:{FSModelTile:r},setup(){return{args:e}},template:`
      <FSModelTile
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelId:"1"}},$e=["Default"];var n,d,u;t.parameters={...t.parameters,docs:{...(n=t.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
    modelId: "1",
  },
}`,...(u=(d=t.parameters)==null?void 0:d.docs)==null?void 0:u.source}}};export{t as Default,$e as __namedExportsOrder,Me as default};
