import{F as g}from"./FSTile-DRzkZcdO.js";import{F as a}from"./FSModelTileUI-Mba-kQN2.js";import{ac as f,R as V,ah as b,ai as i,m as y,an as F,ao as s}from"./iframe-CZvzSczF.js";import{F as c}from"./FSLoadTile-DcJ6anVc.js";import{a as S}from"./useModels-CKvPH5xx.js";import{a as T,b as I}from"./properties-BMq2UD_t.js";import"./FSCard-DnwUEORs.js";import"./FSRow-BiHuUjTd.js";import"./css-Cv83MFiy.js";import"./useBreakpoints-BcnbFaOV.js";import"./FSRouterLink-BnqjnATq.js";import"./useColors-DzcpmsPr.js";import"./VProgressCircular-D893EAKF.js";import"./color-GuHiTvfA.js";import"./intersectionObserver-DO2P_26e.js";import"./size-C6G_bHus.js";import"./FSCheckbox-5t9XETxu.js";import"./FSIcon-ohhqx6-S.js";import"./VIcon-5EbARBDh.js";import"./FSSpan-DFQUkiZb.js";import"./useSlots-BZcqdxTB.js";import"./FSCol-CLCV9I-L.js";import"./useRules-BpTpQiaU.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-AKq8aaIf.js";import"./VSelectionControl-BzhLmjmj.js";import"./density-EQCME-3w.js";import"./index-BCbvzlH2.js";import"./VLabel-C5WE9YmI.js";import"./VInput-BmH2EQHT.js";import"./index-mr02Il3N.js";import"./transition-DUqF5qpf.js";import"./FSSimpleTileUI-Cl8_08Q7.js";import"./FSIconCard-DWuC5eFf.js";import"./FSImage-BQ3dRTwa.js";import"./FSImageUI-CiJJfBQH.js";import"./FSLoader-D0ChSUP8.js";import"./elevation-BYBJa_Vl.js";import"./VImg-COb_6i_p.js";import"./rounded-DFOzOPj2.js";import"./index-Bfo5ZDnN.js";import"./useImages-C5lMg_Hh.js";import"./composableFactory-OjQdHFCp.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DFbyp-Af.js";import"./preload-helper-Dp1pzeXC.js";import"./modelInfos-C734A82I.js";import"./base-6GWDfMcs.js";const M=f({name:"FSModelTile",components:{FSModelTileUI:a,FSLoadTile:c},props:{modelId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:o,getting:l,entity:p}=S();return V(()=>e.modelId,()=>{o(e.modelId)},{immediate:!0}),{props:e,getting:l,entity:p}}});function $(e,o,l,p,C,k){return e.getting?(s(),i(c,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=m=>e.$emit("update:modelValue",m))},null,8,["selectable","modelValue"])):e.entity?(s(),i(a,y({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=m=>e.$emit("update:modelValue",m))},e.$attrs),null,16,["imageId","label","code","selectable","modelValue"])):F("",!0)}const r=b(M,[["render",$]]),Te={title:"Core/Components/Tiles/Model",component:r,tags:["autodocs"],argTypes:{...I([a,g],r),...T(r),modelId:{control:"select",options:["1","2"]}}},t={render:e=>({components:{FSModelTile:r},setup(){return{args:e}},template:`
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
