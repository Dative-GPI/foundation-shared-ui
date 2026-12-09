import{F as c}from"./FSTile-B-vvMVH-.js";import{F as a}from"./FSModelTileUI-Dm1Fl8kT.js";import{ag as f,R as V,ah as b,ai as i,m as y,an as F,ao as s}from"./iframe-CpDIKE2Z.js";import{F as g}from"./FSLoadTile-B0hrYCgk.js";import{a as S}from"./useModels-iGnW0fTH.js";import{a as T,b as I}from"./properties-BMq2UD_t.js";import"./FSCard-Ds5lcq4K.js";import"./FSRow-D5S1YHua.js";import"./css-jWT5Crki.js";import"./useBreakpoints-DKl2tYbW.js";import"./FSRouterLink-Dks8Xst3.js";import"./useColors-XCLOboem.js";import"./VProgressCircular-C-2cwn3Q.js";import"./color-BSsA12K0.js";import"./intersectionObserver-CXRPiDim.js";import"./size-Ch-ygs-7.js";import"./FSCheckbox-EH6KnLE1.js";import"./FSIcon-Cv5b5_mw.js";import"./VIcon-CmS8jMLd.js";import"./FSSpan-BxheYAw6.js";import"./useSlots-DX8zQT0g.js";import"./FSCol-DM-J39u1.js";import"./useRules-Br0PdBxG.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-C_Lj4QGL.js";import"./VSelectionControl-Dwtbqw4d.js";import"./density-mEOx1O6m.js";import"./index-wFYRIKRa.js";import"./VLabel-BwzR5_FK.js";import"./VInput-DIv0MFvC.js";import"./index-DKawZ-AP.js";import"./transition-BWXIfkkm.js";import"./FSSimpleTileUI-DVRCa69d.js";import"./FSIconCard-BMszmdLv.js";import"./FSImage-C1_XnftG.js";import"./FSImageUI-C90yUoFo.js";import"./FSLoader-aHYATYPz.js";import"./elevation-DDQ2H167.js";import"./VImg-B9p2f7Ku.js";import"./rounded-Bk_lWwAF.js";import"./index-D8nFqSiv.js";import"./useImages-D551mR1G.js";import"./composableFactory-C6CCQpHC.js";import"./base-CmdGny12.js";import"./useAppAuthToken-Cvd0PZst.js";import"./preload-helper-Dp1pzeXC.js";import"./modelInfos-C734A82I.js";import"./base-B4Wi-r9c.js";const M=f({name:"FSModelTile",components:{FSModelTileUI:a,FSLoadTile:g},props:{modelId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:o,getting:l,entity:p}=S();return V(()=>e.modelId,()=>{o(e.modelId)},{immediate:!0}),{props:e,getting:l,entity:p}}});function $(e,o,l,p,C,k){return e.getting?(s(),i(g,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=m=>e.$emit("update:modelValue",m))},null,8,["selectable","modelValue"])):e.entity?(s(),i(a,y({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=m=>e.$emit("update:modelValue",m))},e.$attrs),null,16,["imageId","label","code","selectable","modelValue"])):F("",!0)}const r=b(M,[["render",$]]),Te={title:"Core/Components/Tiles/Model",component:r,tags:["autodocs"],argTypes:{...I([a,c],r),...T(r),modelId:{control:"select",options:["1","2"]}}},t={render:e=>({components:{FSModelTile:r},setup(){return{args:e}},template:`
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
