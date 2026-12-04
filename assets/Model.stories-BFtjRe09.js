import{F}from"./FSTile-CVnAWut0.js";import{F as c}from"./FSModelTileUI-CjAE4sFW.js";import{af as S,Q as T,ag as V,ah as p,m as b,am as y,an as i,ao as n}from"./iframe-Mi2eNX2m.js";import{F as I}from"./FSLoadTile-CelMzX1v.js";import{a as M}from"./useModels-C38T5nYb.js";import{a as $,b as C}from"./properties-Qw-O9fbT.js";import"./FSCard-Bi3yHnRH.js";import"./FSRow-DwHOXwQy.js";import"./css-CPtEQI-m.js";import"./useBreakpoints-C_woxSra.js";import"./FSRouterLink-rgKTqnzA.js";import"./useColors-ID7wYEyi.js";import"./VProgressCircular-BxvNHW1P.js";import"./color-D0eHgHfR.js";import"./intersectionObserver-CjPH3Pov.js";import"./size-Me_OVGVz.js";import"./FSCheckbox-DJYKeBtY.js";import"./FSIcon-y6WkFsx5.js";import"./VIcon-CALWg0qU.js";import"./FSSpan-BB0fkNzc.js";import"./useSlots-SJVUhN_d.js";import"./FSCol-BOD_w1bJ.js";import"./useRules-C18I3UL8.js";import"./VCheckboxBtn-BghAVlKL.js";import"./VSelectionControl-BpvRzSPh.js";import"./density-DwCNQOys.js";import"./index-Ds3Rk0Uz.js";import"./VLabel-USvNaPl3.js";import"./VInput-FfklJrH8.js";import"./index-DzpMdIL-.js";import"./transition-Bz-WQG0V.js";import"./FSSimpleTileUI-DqoI4nFa.js";import"./FSIconCard-wnOITo50.js";import"./FSImage-CbzcFN-0.js";import"./FSImageUI-Qppxf8Be.js";import"./FSLoader-Bh-xRumn.js";import"./elevation-DkMsEqSF.js";import"./VImg-B6n46JUy.js";import"./rounded-SLYbuqW-.js";import"./index-KutvwFBR.js";import"./useImages-Dg9_lXRg.js";import"./composableFactory-BBkt5JTg.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DCeUWmCy.js";import"./preload-helper-Dp1pzeXC.js";import"./modelInfos-C734A82I.js";import"./base-BYKcgPof.js";const v=S({name:"FSModelTile",components:{FSModelTileUI:c,FSLoadTile:I},props:{modelId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:o,getting:l,entity:a}=M();return T(()=>e.modelId,()=>{o(e.modelId)},{immediate:!0}),{getting:l,entity:a}}});function U(e,o,l,a,k,B){const g=i("FSLoadTile"),f=i("FSModelTileUI");return e.getting?(n(),p(g,{key:0,selectable:e.$props.selectable,modelValue:e.modelValue,"onUpdate:modelValue":o[0]||(o[0]=m=>e.$emit("update:modelValue",m))},null,8,["selectable","modelValue"])):e.entity?(n(),p(f,b({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,selectable:e.$props.selectable,modelValue:e.modelValue,"onUpdate:modelValue":o[1]||(o[1]=m=>e.$emit("update:modelValue",m))},e.$attrs),null,16,["imageId","label","code","selectable","modelValue"])):y("",!0)}const r=V(v,[["render",U]]),Me={title:"Core/Components/Tiles/Model",component:r,tags:["autodocs"],argTypes:{...C([c,F],r),...$(r),modelId:{control:"select",options:["1","2"]}}},t={render:e=>({components:{FSModelTile:r},setup(){return{args:e}},template:`
      <FSModelTile
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelId:"1"}},$e=["Default"];var s,d,u;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(u=(d=t.parameters)==null?void 0:d.docs)==null?void 0:u.source}}};export{t as Default,$e as __namedExportsOrder,Me as default};
