import{F as c}from"./FSTile-Bmfkm0uS.js";import{F as a}from"./FSModelTileUI-BNd0UkQN.js";import{aa as f,Q as V,af as b,ag as i,m as y,al as F,am as s}from"./iframe-BZxavCRf.js";import{F as g}from"./FSLoadTile-EyFH_9f1.js";import{a as S}from"./useModels-oWUJwrW4.js";import{a as T,b as I}from"./properties-Qw-O9fbT.js";import"./FSCard--bR-FrhF.js";import"./FSRow-CY84yEQi.js";import"./css-E5CjE1ac.js";import"./useBreakpoints-Tne4Lq1B.js";import"./FSRouterLink-CI7iuyml.js";import"./useColors-BLLxtA7t.js";import"./VProgressCircular-DTs9W1xD.js";import"./color-C9_cIWFp.js";import"./intersectionObserver-CbNC3_ba.js";import"./size-NRX1d6RP.js";import"./FSCheckbox-D2V0bl9_.js";import"./FSIcon-BcAJg67h.js";import"./VIcon-BI2tm2Vi.js";import"./FSSpan-BCBhT3KO.js";import"./useSlots-DsjYBm-Z.js";import"./FSCol-CUsSAbns.js";import"./useRules-CFsXxy-b.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-BqF07Qjm.js";import"./VSelectionControl-BflILHjd.js";import"./density-D5kwS2sX.js";import"./index-BcEGx48X.js";import"./VLabel-QUihaUxW.js";import"./VInput-JVfkYZK0.js";import"./index-CiE2Z3PH.js";import"./transition-xNGgt7aB.js";import"./FSSimpleTileUI-CbEZOJ8a.js";import"./FSIconCard-Dfoj1Lmn.js";import"./FSImage-TjU0hctg.js";import"./FSImageUI-C3jRlVh-.js";import"./FSLoader-CMqd1ENa.js";import"./elevation-M7cRaBQE.js";import"./VImg-CaiQLn-k.js";import"./rounded-DOIC99Ya.js";import"./index-BBa1aQ21.js";import"./useImages-l9TsweMD.js";import"./composableFactory-Ck5ARvwu.js";import"./base-CmdGny12.js";import"./useAppAuthToken-uhkXMxPA.js";import"./preload-helper-Dp1pzeXC.js";import"./modelInfos-C734A82I.js";import"./base-BLNX-LDE.js";const M=f({name:"FSModelTile",components:{FSModelTileUI:a,FSLoadTile:g},props:{modelId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:o,getting:l,entity:p}=S();return V(()=>e.modelId,()=>{o(e.modelId)},{immediate:!0}),{props:e,getting:l,entity:p}}});function $(e,o,l,p,C,k){return e.getting?(s(),i(g,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=m=>e.$emit("update:modelValue",m))},null,8,["selectable","modelValue"])):e.entity?(s(),i(a,y({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=m=>e.$emit("update:modelValue",m))},e.$attrs),null,16,["imageId","label","code","selectable","modelValue"])):F("",!0)}const r=b(M,[["render",$]]),Te={title:"Core/Components/Tiles/Model",component:r,tags:["autodocs"],argTypes:{...I([a,c],r),...T(r),modelId:{control:"select",options:["1","2"]}}},t={render:e=>({components:{FSModelTile:r},setup(){return{args:e}},template:`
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
