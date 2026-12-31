import{F as g}from"./FSTile-CXNGKlY2.js";import{F as a}from"./FSModelTileUI-C2DEzWmy.js";import{ah as f,K as V,am as b,an as i,m as y,as as F,at as s}from"./iframe-t61Uw_wq.js";import{F as c}from"./FSLoadTile-BHjHpAxf.js";import{a as S}from"./useModels-DfzdSRYi.js";import{a as T,b as I}from"./properties-BMq2UD_t.js";import"./FSCard-XBZ6n8AG.js";import"./FSRow-COLt22nu.js";import"./css-BSHvCbFd.js";import"./useBreakpoints-DEqbQhD1.js";import"./FSRouterLink-DfAU4slr.js";import"./useColors-CDZmJYrK.js";import"./VProgressCircular-BXss7C5q.js";import"./color-DRizlGtg.js";import"./intersectionObserver-Bn79pqEF.js";import"./size-lrvAa6yI.js";import"./FSCheckbox-MPdFe-gI.js";import"./FSIcon-CIeoubGq.js";import"./VIcon-DVtzRvqD.js";import"./FSSpan-USu0kJ9F.js";import"./useSlots-BDyDb83v.js";import"./useTextFonts-DIJATcgw.js";import"./FSCol-Cd028VgW.js";import"./useRules-DlGsDjNf.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-4I_1B30u.js";import"./VSelectionControl-D1W_uZvc.js";import"./density-CJGqlnF4.js";import"./index-KQFaR_ET.js";import"./VLabel-i9L2j_qj.js";import"./VInput-DKV57nUl.js";import"./index-DlWtMRhC.js";import"./transition-BL3NSQLF.js";import"./FSSimpleTileUI-iB9YQnUZ.js";import"./FSIconCard-D5q2MJov.js";import"./FSImage-C8lmoOO8.js";import"./FSImageUI-CU1QrsmH.js";import"./FSLoader-CASZ-SRY.js";import"./elevation-COjrnQjq.js";import"./VImg-Bc5hCEoO.js";import"./rounded-XVC80URW.js";import"./index-r4WpFvsW.js";import"./useImages-93pTM8DN.js";import"./composableFactory-BtcDWE_P.js";import"./base-CmdGny12.js";import"./useAppAuthToken-Dw18k__y.js";import"./preload-helper-Dp1pzeXC.js";import"./modelDetails-DjLhYWYo.js";import"./modelInfos-C734A82I.js";import"./base-Bxw_7ynF.js";const M=f({name:"FSModelTile",components:{FSModelTileUI:a,FSLoadTile:c},props:{modelId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:o,getting:l,entity:p}=S();return V(()=>e.modelId,()=>{o(e.modelId)},{immediate:!0}),{props:e,getting:l,entity:p}}});function $(e,o,l,p,C,k){return e.getting?(s(),i(c,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=m=>e.$emit("update:modelValue",m))},null,8,["selectable","modelValue"])):e.entity?(s(),i(a,y({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=m=>e.$emit("update:modelValue",m))},e.$attrs),null,16,["imageId","label","code","selectable","modelValue"])):F("",!0)}const r=b(M,[["render",$]]),Me={title:"Core/Components/Tiles/Model",component:r,tags:["autodocs"],argTypes:{...I([a,g],r),...T(r),modelId:{control:"select",options:["1","2"]}}},t={render:e=>({components:{FSModelTile:r},setup(){return{args:e}},template:`
      <FSModelTile
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelId:"1"}},$e=["Default"];var n,d,u;t.parameters={...t.parameters,docs:{...(n=t.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(u=(d=t.parameters)==null?void 0:d.docs)==null?void 0:u.source}}};export{t as Default,$e as __namedExportsOrder,Me as default};
