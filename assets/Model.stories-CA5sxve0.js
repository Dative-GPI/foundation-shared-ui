import{F}from"./FSTile-jSQqY7e2.js";import{F as c}from"./FSModelTileUI-CzT1bE3-.js";import{ad as S,Q as T,ae as V,af as p,m as b,ak as y,al as i,am as n}from"./iframe-DXtIDDGi.js";import{F as I}from"./FSLoadTile-COoIIOGV.js";import{a as M}from"./useModels-BBSH7QHH.js";import{a as $,b as C}from"./properties-Qw-O9fbT.js";import"./FSCard-C4Y7iaLs.js";import"./FSRow-BXvpFw5b.js";import"./css-J5INed-7.js";import"./useBreakpoints-NU2m1vFX.js";import"./FSRouterLink-CJmS8FXl.js";import"./useColors-DbidNPa-.js";import"./VProgressCircular-C78jtxRu.js";import"./color-CiZNKEHW.js";import"./intersectionObserver-DE_1t0jw.js";import"./size-BYy0uziP.js";import"./FSCheckbox-B9B1ZIkD.js";import"./FSIcon-DgFNltrl.js";import"./VIcon-CWz0YBAd.js";import"./FSSpan-Bp9Bjgpc.js";import"./useSlots-DAYNJ7Da.js";import"./FSCol-Xbj7V-5e.js";import"./useRules-A47m6nC8.js";import"./VCheckboxBtn-C0FTrVqY.js";import"./VSelectionControl-ByepaX_0.js";import"./density-DjRrwrpK.js";import"./index-Dphu82nd.js";import"./VLabel-rvESlPiW.js";import"./VInput-B-gvObcH.js";import"./index-KqrmgjWc.js";import"./transition-9tt8Ko_E.js";import"./FSSimpleTileUI-CKNwu7x6.js";import"./FSIconCard-DLsngm4R.js";import"./FSImage-CAkssBKK.js";import"./FSImageUI-C_gZhTtO.js";import"./FSLoader-BTXtLmr3.js";import"./elevation-BvyDh-WW.js";import"./VImg-D62Dk3q8.js";import"./rounded-CS5t-qw8.js";import"./index-Cb9y5HRs.js";import"./useImages-NPpbNHzx.js";import"./composableFactory-BFCuaLUG.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BVY363Lb.js";import"./preload-helper-Dp1pzeXC.js";import"./modelInfos-C734A82I.js";import"./base-DN2r4D2v.js";const k=S({name:"FSModelTile",components:{FSModelTileUI:c,FSLoadTile:I},props:{modelId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:o,getting:l,entity:a}=M();return T(()=>e.modelId,()=>{o(e.modelId)},{immediate:!0}),{getting:l,entity:a}}});function v(e,o,l,a,U,B){const g=i("FSLoadTile"),f=i("FSModelTileUI");return e.getting?(n(),p(g,{key:0,selectable:e.$props.selectable,modelValue:e.modelValue,"onUpdate:modelValue":o[0]||(o[0]=m=>e.$emit("update:modelValue",m))},null,8,["selectable","modelValue"])):e.entity?(n(),p(f,b({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,selectable:e.$props.selectable,modelValue:e.modelValue,"onUpdate:modelValue":o[1]||(o[1]=m=>e.$emit("update:modelValue",m))},e.$attrs),null,16,["imageId","label","code","selectable","modelValue"])):y("",!0)}const r=V(k,[["render",v]]),Me={title:"Core/Components/Tiles/Model",component:r,tags:["autodocs"],argTypes:{...C([c,F],r),...$(r),modelId:{control:"select",options:["1","2"]}}},t={render:e=>({components:{FSModelTile:r},setup(){return{args:e}},template:`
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
