import{F as c}from"./FSTile-BbRakAhB.js";import{F as a}from"./FSModelTileUI-Cf4yGbDS.js";import{ag as f,K as V,al as b,am as i,m as y,ar as F,as as s}from"./iframe-B4pK-IKK.js";import{F as g}from"./FSLoadTile-B--fWg7w.js";import{a as S}from"./useModels-decbtorC.js";import{a as T,b as I}from"./properties-BMq2UD_t.js";import"./FSCard-Drjh_a42.js";import"./FSRow-DNH4slfy.js";import"./css-DJb9Hz50.js";import"./useBreakpoints-CU-rq_Bp.js";import"./FSRouterLink-MniU8QuP.js";import"./useColors-mqfpXsmO.js";import"./VProgressCircular-Zho1nol-.js";import"./color-CYSonI7u.js";import"./intersectionObserver-DzKo3Atn.js";import"./size-BlSHxfGZ.js";import"./FSCheckbox-CmqEcEG-.js";import"./FSIcon-fd8zgc1y.js";import"./VIcon-B_ynWHT8.js";import"./FSSpan-D__xtPXl.js";import"./useSlots-_vXim9Ks.js";import"./useTextFonts-yUQu_fel.js";import"./FSCol-BoTXoxNu.js";import"./useRules-7d5QhEFm.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-ShPWscRP.js";import"./VSelectionControl-CaqPOOoy.js";import"./density-BAC7rnVs.js";import"./index-DSoKD-cV.js";import"./VLabel-DmK8_2Sf.js";import"./VInput-ACMQU6yY.js";import"./index-nc_5LqLx.js";import"./transition-ioqhlhLR.js";import"./FSSimpleTileUI-CxD_ex43.js";import"./FSIconCard-DN7J_ZV-.js";import"./FSImage-Cc9Zp9GQ.js";import"./FSImageUI-DFYXbpAC.js";import"./FSLoader-BLGLkYtk.js";import"./elevation-CNhtlUtL.js";import"./VImg-DtLkQOZW.js";import"./rounded-yrQoEyeS.js";import"./index-Dgu8HksN.js";import"./useImages-hdLVlWpQ.js";import"./composableFactory-D4rEFOey.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BSTltWay.js";import"./preload-helper-Dp1pzeXC.js";import"./modelInfos-C734A82I.js";import"./base-DHAdHjFF.js";const M=f({name:"FSModelTile",components:{FSModelTileUI:a,FSLoadTile:g},props:{modelId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:o,getting:l,entity:p}=S();return V(()=>e.modelId,()=>{o(e.modelId)},{immediate:!0}),{props:e,getting:l,entity:p}}});function $(e,o,l,p,C,k){return e.getting?(s(),i(g,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=m=>e.$emit("update:modelValue",m))},null,8,["selectable","modelValue"])):e.entity?(s(),i(a,y({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=m=>e.$emit("update:modelValue",m))},e.$attrs),null,16,["imageId","label","code","selectable","modelValue"])):F("",!0)}const r=b(M,[["render",$]]),Ie={title:"Core/Components/Tiles/Model",component:r,tags:["autodocs"],argTypes:{...I([a,c],r),...T(r),modelId:{control:"select",options:["1","2"]}}},t={render:e=>({components:{FSModelTile:r},setup(){return{args:e}},template:`
      <FSModelTile
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelId:"1"}},Me=["Default"];var d,n,u;t.parameters={...t.parameters,docs:{...(d=t.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
}`,...(u=(n=t.parameters)==null?void 0:n.docs)==null?void 0:u.source}}};export{t as Default,Me as __namedExportsOrder,Ie as default};
