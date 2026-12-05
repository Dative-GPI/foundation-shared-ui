import{F as g}from"./FSTile-CMFUa2S1.js";import{F as a}from"./FSModelTileUI-g0EC6cdg.js";import{ac as f,Q as V,ah as b,ai as i,m as y,an as F,ao as s}from"./iframe-gJb_tfno.js";import{F as c}from"./FSLoadTile-B2hy_oJM.js";import{a as S}from"./useModels-CVqeFbIN.js";import{a as T,b as I}from"./properties-Qw-O9fbT.js";import"./FSCard-BptRxQKu.js";import"./FSRow-INmIKFdh.js";import"./css-SmRiKhXQ.js";import"./useBreakpoints-DqD-EefS.js";import"./FSRouterLink-CFF_QY12.js";import"./useColors-Vs2IEe9j.js";import"./VProgressCircular-Cb6PuPBj.js";import"./color-BISg-wJ0.js";import"./intersectionObserver-84nt5_EF.js";import"./size-DClJ0Y2o.js";import"./FSCheckbox-DIpcimJN.js";import"./FSIcon-B3gFqD9v.js";import"./VIcon-C4B1HlwY.js";import"./FSSpan-aX1ONj3t.js";import"./useSlots-CBOFDV7Z.js";import"./FSCol-CRfJNEao.js";import"./useRules-x0QjY4Q1.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-BO0NagNC.js";import"./VSelectionControl-Cny4pj_Z.js";import"./density-idTtANSd.js";import"./index-CDlFKbNm.js";import"./VLabel-Csx90f7h.js";import"./VInput-wAcnv9jX.js";import"./index-CDgzm9bu.js";import"./transition-Cn4y-kzG.js";import"./FSSimpleTileUI-DyrFMwvX.js";import"./FSIconCard-BXTP3DdZ.js";import"./FSImage-CQlDy3z7.js";import"./FSImageUI-B_tgWAxU.js";import"./FSLoader-DKJYbotu.js";import"./elevation-BemG7pDp.js";import"./VImg-C135ON4i.js";import"./rounded-NYfqmRVi.js";import"./index-B3ZgTeAF.js";import"./useImages-z_EXNm9S.js";import"./composableFactory-DEM1qMGh.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BJSo7W7H.js";import"./preload-helper-Dp1pzeXC.js";import"./modelInfos-C734A82I.js";import"./base-0_LGUNaf.js";const M=f({name:"FSModelTile",components:{FSModelTileUI:a,FSLoadTile:c},props:{modelId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:o,getting:l,entity:p}=S();return V(()=>e.modelId,()=>{o(e.modelId)},{immediate:!0}),{props:e,getting:l,entity:p}}});function $(e,o,l,p,C,k){return e.getting?(s(),i(c,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=m=>e.$emit("update:modelValue",m))},null,8,["selectable","modelValue"])):e.entity?(s(),i(a,y({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=m=>e.$emit("update:modelValue",m))},e.$attrs),null,16,["imageId","label","code","selectable","modelValue"])):F("",!0)}const r=b(M,[["render",$]]),Te={title:"Core/Components/Tiles/Model",component:r,tags:["autodocs"],argTypes:{...I([a,g],r),...T(r),modelId:{control:"select",options:["1","2"]}}},t={render:e=>({components:{FSModelTile:r},setup(){return{args:e}},template:`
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
