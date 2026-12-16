import{F as g}from"./FSTile-Cfe71WLh.js";import{F as a}from"./FSModelTileUI-DqSwYRtm.js";import{af as f,R as V,ak as b,al as i,m as y,aq as F,ar as s}from"./iframe-DroBzPkr.js";import{F as c}from"./FSLoadTile-qapVDddR.js";import{a as S}from"./useModels-B2VORKH8.js";import{a as T,b as I}from"./properties-BMq2UD_t.js";import"./FSCard-CQrRD5Y9.js";import"./FSRow-BGc1z4Ma.js";import"./css-CJa-9T-X.js";import"./useBreakpoints-CJdN3H02.js";import"./FSRouterLink-BxnzvJHV.js";import"./useColors-C-alLrGn.js";import"./VProgressCircular-BJkWZ1-h.js";import"./color-Do4nOKER.js";import"./intersectionObserver-Db-64NSk.js";import"./size-CkgZIkpb.js";import"./FSCheckbox-CM3LNM8q.js";import"./FSIcon-BgZN47n8.js";import"./VIcon-D5wfO4vS.js";import"./FSSpan-Cw5dnHah.js";import"./useSlots-DgjIzSMg.js";import"./FSCol-Dz7iMIFH.js";import"./useRules-CIlIEWKU.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-BAEZ-wst.js";import"./VSelectionControl-BcS10KKh.js";import"./density-BKysrYra.js";import"./index-Dx5SifRc.js";import"./VLabel-D81aA4U9.js";import"./VInput-B2Dw3prb.js";import"./index-DAqgCEPG.js";import"./transition-D8RmgN6H.js";import"./FSSimpleTileUI-9lQdzibl.js";import"./FSIconCard-Bb-Zwvfu.js";import"./FSImage-BZ-QDXer.js";import"./FSImageUI-PrTaIGdM.js";import"./FSLoader-DTQnvU58.js";import"./elevation-137tbTUW.js";import"./VImg-CHM_4w1w.js";import"./rounded-OxW_wOKs.js";import"./index-D_n6BQb4.js";import"./useImages-C50KCFfS.js";import"./composableFactory-DJsn40CW.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BXWxVTjz.js";import"./preload-helper-Dp1pzeXC.js";import"./modelInfos-C734A82I.js";import"./base-DhF1c7fH.js";const M=f({name:"FSModelTile",components:{FSModelTileUI:a,FSLoadTile:c},props:{modelId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:o,getting:l,entity:p}=S();return V(()=>e.modelId,()=>{o(e.modelId)},{immediate:!0}),{props:e,getting:l,entity:p}}});function $(e,o,l,p,k,C){return e.getting?(s(),i(c,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=m=>e.$emit("update:modelValue",m))},null,8,["selectable","modelValue"])):e.entity?(s(),i(a,y({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=m=>e.$emit("update:modelValue",m))},e.$attrs),null,16,["imageId","label","code","selectable","modelValue"])):F("",!0)}const r=b(M,[["render",$]]),Te={title:"Core/Components/Tiles/Model",component:r,tags:["autodocs"],argTypes:{...I([a,g],r),...T(r),modelId:{control:"select",options:["1","2"]}}},t={render:e=>({components:{FSModelTile:r},setup(){return{args:e}},template:`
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
    modelId: "1",
  },
}`,...(u=(n=t.parameters)==null?void 0:n.docs)==null?void 0:u.source}}};export{t as Default,Ie as __namedExportsOrder,Te as default};
