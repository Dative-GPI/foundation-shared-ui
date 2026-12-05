import{F as c}from"./FSTile-DN9MnEsN.js";import{F as a}from"./FSModelTileUI-CGcOOFct.js";import{ag as f,Q as V,ah as b,ai as i,m as y,an as F,ao as s}from"./iframe-oAv8dEFM.js";import{F as g}from"./FSLoadTile-BGYbLn_1.js";import{a as S}from"./useModels-DrHJkPWG.js";import{a as T,b as I}from"./properties-Bh9z9y1n.js";import"./FSCard-T9mqilgC.js";import"./FSRow-CRUcO92-.js";import"./css-igWhbTIH.js";import"./useBreakpoints-6lQKgfvh.js";import"./FSRouterLink-CI9owGAj.js";import"./useColors-eGSZYKOI.js";import"./VProgressCircular-DNtaXojr.js";import"./color-LjPVRfow.js";import"./intersectionObserver-BX5KGs6d.js";import"./size-U9D4Kv4N.js";import"./FSCheckbox-BsnONK3X.js";import"./FSIcon-BK3rZzTK.js";import"./VIcon-BJBJIl9v.js";import"./FSSpan-CYzsXPBG.js";import"./useSlots-ouNS1fsA.js";import"./FSCol-Fo5HCwXK.js";import"./useRules-E1O2eHb7.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-CJM6VFZN.js";import"./VSelectionControl-cVZ6NuNv.js";import"./density-DpSC4mCc.js";import"./index-DsnIUS7s.js";import"./VLabel-DExzdbov.js";import"./VInput-CsYHE2C6.js";import"./index-CAsRS_M4.js";import"./transition-COAzpLhB.js";import"./FSSimpleTileUI-BHcq4dGD.js";import"./FSIconCard-DJHtJCK0.js";import"./FSImage-CuH29N-T.js";import"./FSImageUI-0YnwpsQx.js";import"./FSLoader-B8gu8hjI.js";import"./elevation-BULy9RU2.js";import"./VImg-C-KWeV-r.js";import"./rounded-BiragKcv.js";import"./index-BOvjl7Xe.js";import"./useImages-JIkmuVwF.js";import"./composableFactory-Db6-qJ2Z.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CjrUKUQo.js";import"./preload-helper-Dp1pzeXC.js";import"./modelInfos-C734A82I.js";import"./base-NAFu9BGf.js";const M=f({name:"FSModelTile",components:{FSModelTileUI:a,FSLoadTile:g},props:{modelId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:o,getting:l,entity:p}=S();return V(()=>e.modelId,()=>{o(e.modelId)},{immediate:!0}),{props:e,getting:l,entity:p}}});function $(e,o,l,p,C,k){return e.getting?(s(),i(g,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=m=>e.$emit("update:modelValue",m))},null,8,["selectable","modelValue"])):e.entity?(s(),i(a,y({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=m=>e.$emit("update:modelValue",m))},e.$attrs),null,16,["imageId","label","code","selectable","modelValue"])):F("",!0)}const r=b(M,[["render",$]]),Te={title:"Core/Components/Tiles/Model",component:r,tags:["autodocs"],argTypes:{...I([a,c],r),...T(r),modelId:{control:"select",options:["1","2"]}}},t={render:e=>({components:{FSModelTile:r},setup(){return{args:e}},template:`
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
