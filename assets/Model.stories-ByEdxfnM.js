import{F as c}from"./FSTile-BzOntmsi.js";import{F as a}from"./FSModelTileUI-fCXiDf2O.js";import{aa as f,Q as V,af as b,ag as i,m as y,al as F,am as s}from"./iframe-D66aMssq.js";import{F as g}from"./FSLoadTile-SFv4msuA.js";import{a as S}from"./useModels-Dxuob8gz.js";import{a as T,b as I}from"./properties-Qw-O9fbT.js";import"./FSCard-BSSNnuQR.js";import"./FSRow-lMkV5MGu.js";import"./css-CSYD2b8o.js";import"./useBreakpoints-DA4C5BU1.js";import"./FSRouterLink-CHcsiFxb.js";import"./useColors-CBh8UXXb.js";import"./VProgressCircular-BtIpFCUL.js";import"./color-BGBH_ofn.js";import"./intersectionObserver-DmWHhma8.js";import"./size-CHb9InAl.js";import"./FSCheckbox-BsdjMYht.js";import"./FSIcon-BOKikhNu.js";import"./VIcon-cu7EpKkS.js";import"./FSSpan-5ne5ewzW.js";import"./useSlots-DYTPHP8z.js";import"./FSCol-ZQsvlvlu.js";import"./useRules-DNolPdez.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-cE2PFBrL.js";import"./VSelectionControl-Bzy7EdIS.js";import"./density-Dpw5K7Y6.js";import"./index-gRDotd2t.js";import"./VLabel-9o3cZGzS.js";import"./VInput-D9j8lXs_.js";import"./index-BWRjBuYh.js";import"./transition-lGG7H3s-.js";import"./FSSimpleTileUI-gAZC8gII.js";import"./FSIconCard-Bg1eO_kw.js";import"./FSImage-C5PhVSXO.js";import"./FSImageUI-CNTvPstp.js";import"./FSLoader-Di3FCchD.js";import"./elevation-CVupcpGk.js";import"./VImg-DuMd95wV.js";import"./rounded-C1bO1qni.js";import"./index-B3D3jRU_.js";import"./useImages-y8HMu_Lh.js";import"./composableFactory-nP2UYz4D.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BnI7kKOi.js";import"./preload-helper-Dp1pzeXC.js";import"./modelInfos-C734A82I.js";import"./base-C4XLBcWF.js";const M=f({name:"FSModelTile",components:{FSModelTileUI:a,FSLoadTile:g},props:{modelId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:o,getting:l,entity:p}=S();return V(()=>e.modelId,()=>{o(e.modelId)},{immediate:!0}),{props:e,getting:l,entity:p}}});function $(e,o,l,p,C,k){return e.getting?(s(),i(g,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=m=>e.$emit("update:modelValue",m))},null,8,["selectable","modelValue"])):e.entity?(s(),i(a,y({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=m=>e.$emit("update:modelValue",m))},e.$attrs),null,16,["imageId","label","code","selectable","modelValue"])):F("",!0)}const r=b(M,[["render",$]]),Te={title:"Core/Components/Tiles/Model",component:r,tags:["autodocs"],argTypes:{...I([a,c],r),...T(r),modelId:{control:"select",options:["1","2"]}}},t={render:e=>({components:{FSModelTile:r},setup(){return{args:e}},template:`
      <FSModelTile
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelId:"1"}},Ie=["Default"];var d,n,u;t.parameters={...t.parameters,docs:{...(d=t.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
}`,...(u=(n=t.parameters)==null?void 0:n.docs)==null?void 0:u.source}}};export{t as Default,Ie as __namedExportsOrder,Te as default};
