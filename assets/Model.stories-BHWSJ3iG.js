import{F as c}from"./FSTile-DGNr_2M8.js";import{F as a}from"./FSModelTileUI-D8RTc3QJ.js";import{aa as f,Q as V,af as b,ag as i,m as y,al as F,am as s}from"./iframe-B8YepOro.js";import{F as g}from"./FSLoadTile-DIbXqAAt.js";import{a as S}from"./useModels-LosA7FLg.js";import{a as T,b as I}from"./properties-Qw-O9fbT.js";import"./FSCard-CLFG7mfo.js";import"./FSRow-CiLrY2wG.js";import"./css-BnW3eQ5r.js";import"./useBreakpoints-XKpBvjrG.js";import"./FSRouterLink-DGi3i_jk.js";import"./useColors-B6TlYfGH.js";import"./VProgressCircular-DlpKDaJe.js";import"./color-CUj4VDfd.js";import"./intersectionObserver-A8LIiICj.js";import"./size-CamllrmH.js";import"./FSCheckbox-BcPMfl2P.js";import"./FSIcon-DKZEoRu2.js";import"./VIcon-D-RiFyjn.js";import"./FSSpan-CziVWfZl.js";import"./useSlots-CRV3_pPB.js";import"./FSCol-BvyOe-yP.js";import"./useRules-BufYHsl4.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-y5RZWRNz.js";import"./VSelectionControl-NXY81Iaz.js";import"./density--4t82qc_.js";import"./index-DMotR1rk.js";import"./VLabel-DfuMeJEv.js";import"./VInput-CI6pL4Fs.js";import"./index-D66PGx9_.js";import"./transition-ConSulZV.js";import"./FSSimpleTileUI-BUdRjKTS.js";import"./FSIconCard-_JlRvfPt.js";import"./FSImage-D4GxVPZV.js";import"./FSImageUI-DyWYtM1m.js";import"./FSLoader-XUGGupGj.js";import"./elevation-BvmG6Eal.js";import"./VImg-BaDURwT1.js";import"./rounded-CmagqhO7.js";import"./index-8DiCeQLw.js";import"./useImages-D6l6JiJW.js";import"./composableFactory-CXBO47zd.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BxE0vmaX.js";import"./preload-helper-Dp1pzeXC.js";import"./modelInfos-C734A82I.js";import"./base-BE1D56ih.js";const M=f({name:"FSModelTile",components:{FSModelTileUI:a,FSLoadTile:g},props:{modelId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:o,getting:l,entity:p}=S();return V(()=>e.modelId,()=>{o(e.modelId)},{immediate:!0}),{props:e,getting:l,entity:p}}});function $(e,o,l,p,C,k){return e.getting?(s(),i(g,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=m=>e.$emit("update:modelValue",m))},null,8,["selectable","modelValue"])):e.entity?(s(),i(a,y({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=m=>e.$emit("update:modelValue",m))},e.$attrs),null,16,["imageId","label","code","selectable","modelValue"])):F("",!0)}const r=b(M,[["render",$]]),Te={title:"Core/Components/Tiles/Model",component:r,tags:["autodocs"],argTypes:{...I([a,c],r),...T(r),modelId:{control:"select",options:["1","2"]}}},t={render:e=>({components:{FSModelTile:r},setup(){return{args:e}},template:`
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
