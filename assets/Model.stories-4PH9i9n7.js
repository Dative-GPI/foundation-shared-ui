import{F as c}from"./FSTile-CbY0Bf07.js";import{F as a}from"./FSModelTileUI-MNvUAKoM.js";import{aa as f,Q as V,af as b,ag as i,m as y,al as F,am as s}from"./iframe-De564Lvy.js";import{F as g}from"./FSLoadTile-CecFYIrr.js";import{a as S}from"./useModels-DN-PGgJ0.js";import{a as T,b as I}from"./properties-Qw-O9fbT.js";import"./FSCard-Czht5O4F.js";import"./FSRow-Bc1yQcyV.js";import"./css-B2gyzWSq.js";import"./useBreakpoints-B_yvx5Ag.js";import"./FSRouterLink-DPG4bpex.js";import"./useColors-BWhAc6hj.js";import"./VProgressCircular-BLQwFda8.js";import"./color-Dew67lZ5.js";import"./intersectionObserver-CGOawXOz.js";import"./size-DwV3e8PF.js";import"./FSCheckbox-CMJTx6IY.js";import"./FSIcon-jJ3SMmGH.js";import"./VIcon-CSI-R79Y.js";import"./FSSpan-NdrW4Ufv.js";import"./useSlots-BcFBxyLv.js";import"./FSCol-DWYCFRJ_.js";import"./useRules-Djw0cvfd.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-C7Noa2vL.js";import"./VSelectionControl-7yZRjnbi.js";import"./density-Bl9AYoQi.js";import"./index-CvTcGn1x.js";import"./VLabel-sK8Ev69S.js";import"./VInput-DewRWV_j.js";import"./index-VQR60qMC.js";import"./transition-CF66bC4x.js";import"./FSSimpleTileUI-DNvhKcqg.js";import"./FSIconCard-CopZY7Mc.js";import"./FSImage-BRxSeNm2.js";import"./FSImageUI-Dgmh9Lc-.js";import"./FSLoader-oAg19riV.js";import"./elevation-CXA75yB2.js";import"./VImg-CaNpXLnj.js";import"./rounded-CAyt5aWE.js";import"./index-3iFR3_JY.js";import"./useImages-et-JNlfO.js";import"./composableFactory-CgvDcGkH.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BSqErqwQ.js";import"./preload-helper-Dp1pzeXC.js";import"./modelInfos-C734A82I.js";import"./base-Cba2z5b0.js";const M=f({name:"FSModelTile",components:{FSModelTileUI:a,FSLoadTile:g},props:{modelId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:o,getting:l,entity:p}=S();return V(()=>e.modelId,()=>{o(e.modelId)},{immediate:!0}),{props:e,getting:l,entity:p}}});function $(e,o,l,p,C,k){return e.getting?(s(),i(g,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=m=>e.$emit("update:modelValue",m))},null,8,["selectable","modelValue"])):e.entity?(s(),i(a,y({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=m=>e.$emit("update:modelValue",m))},e.$attrs),null,16,["imageId","label","code","selectable","modelValue"])):F("",!0)}const r=b(M,[["render",$]]),Te={title:"Core/Components/Tiles/Model",component:r,tags:["autodocs"],argTypes:{...I([a,c],r),...T(r),modelId:{control:"select",options:["1","2"]}}},t={render:e=>({components:{FSModelTile:r},setup(){return{args:e}},template:`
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
