import{F}from"./FSTile-CW1_cCT1.js";import{F as c}from"./FSModelTileUI-b23HY0V7.js";import{ad as S,Q as T,ae as V,af as p,m as b,ak as y,al as i,am as n}from"./iframe-DGrE3sco.js";import{F as I}from"./FSLoadTile-BqdUj1Fb.js";import{a as M}from"./useModels-DYPrD5Sc.js";import{a as $,b as C}from"./properties-Qw-O9fbT.js";import"./FSCard-BNvHxZT9.js";import"./FSRow-Ccnaq1UN.js";import"./css-Bz4_iJT-.js";import"./useBreakpoints-ShZ6aliv.js";import"./FSRouterLink-BA5iOh5w.js";import"./useColors-aktergZq.js";import"./VProgressCircular-DMX7k46v.js";import"./color-DsfGJZ6Z.js";import"./intersectionObserver-R5_4huu0.js";import"./size-DTposuRR.js";import"./FSCheckbox-CgqEEmTd.js";import"./FSIcon-CR-ALsl0.js";import"./VIcon-B6Rfdn3W.js";import"./FSSpan-C9ZQ8dZv.js";import"./useSlots-C5a0tuM-.js";import"./FSCol-B4lut_Yk.js";import"./useRules-C5gkZ8R5.js";import"./VCheckboxBtn-BYMn3TcE.js";import"./VSelectionControl-C6Fjdpdq.js";import"./density-DyGLdfAA.js";import"./index-BzPQW7Tv.js";import"./VLabel-DEzKMAP_.js";import"./VInput-CmJbNFlQ.js";import"./index-CWwdxThY.js";import"./transition-lEJicoeG.js";import"./FSSimpleTileUI-B0W7CHDR.js";import"./FSIconCard-Dr4XmsWV.js";import"./FSImage-BgUtvRc0.js";import"./FSImageUI-rzHXHdpm.js";import"./FSLoader-ofnKdx29.js";import"./elevation-B7lIuU2x.js";import"./VImg-DHf39lJ6.js";import"./rounded-D6dLEKrX.js";import"./index-CWr6aFMC.js";import"./useImages-NJ5T1qis.js";import"./composableFactory-B8Qo0fHg.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CTciF7P2.js";import"./preload-helper-Dp1pzeXC.js";import"./modelInfos-C734A82I.js";import"./base-C4ijpkyU.js";const k=S({name:"FSModelTile",components:{FSModelTileUI:c,FSLoadTile:I},props:{modelId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:o,getting:l,entity:a}=M();return T(()=>e.modelId,()=>{o(e.modelId)},{immediate:!0}),{getting:l,entity:a}}});function v(e,o,l,a,U,B){const g=i("FSLoadTile"),f=i("FSModelTileUI");return e.getting?(n(),p(g,{key:0,selectable:e.$props.selectable,modelValue:e.modelValue,"onUpdate:modelValue":o[0]||(o[0]=m=>e.$emit("update:modelValue",m))},null,8,["selectable","modelValue"])):e.entity?(n(),p(f,b({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,selectable:e.$props.selectable,modelValue:e.modelValue,"onUpdate:modelValue":o[1]||(o[1]=m=>e.$emit("update:modelValue",m))},e.$attrs),null,16,["imageId","label","code","selectable","modelValue"])):y("",!0)}const r=V(k,[["render",v]]),Me={title:"Core/Components/Tiles/Model",component:r,tags:["autodocs"],argTypes:{...C([c,F],r),...$(r),modelId:{control:"select",options:["1","2"]}}},t={render:e=>({components:{FSModelTile:r},setup(){return{args:e}},template:`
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
