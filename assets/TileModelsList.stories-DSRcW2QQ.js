import{a as F,b}from"./properties-Qw-O9fbT.js";import{F as d}from"./FSTileList-CXoprgHd.js";import{aa as T,Q as L,ag as S,ah as M,aj as h,m as v,an as s,ao as y,b as C}from"./iframe-BaLUPea1.js";import{F as $}from"./FSModelTileUI-B2-b5OUQ.js";import{L as I}from"./lists-Dmp0D7yf.js";import{u as U}from"./useModels-BHECcj_o.js";import"./FSCol-dFQJg_tX.js";import"./css-C8MPQhzd.js";import"./useBreakpoints-mHBqkfQZ.js";import"./FSLoader-BCE0Ug7E.js";import"./useColors-DQuKylj3.js";import"./color-Dswuju6C.js";import"./elevation-C_ATaTfY.js";import"./FSFadeOut-CmsJ6mTA.js";import"./FSSlideGroup-Hp1I-UdC.js";import"./FSButtonNextIcon-C76xqR1E.js";import"./FSButton-4CHE5SBg.js";import"./FSRouterLink-5eAAfS-F.js";import"./FSText-D9E-gXV9.js";import"./useSlots-PshumQhB.js";import"./FSSpan-BXGPCEyL.js";import"./FSIcon-DaXlGfLM.js";import"./VIcon-Cf7iXit6.js";import"./size-xPJcOEsw.js";import"./FSCard-DghSOp7A.js";import"./FSRow-DEtD5hfe.js";import"./VProgressCircular-D_dJsYjM.js";import"./intersectionObserver-Ccqvfd_E.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-BvBP9dxP.js";import"./index-Bvdor4wQ.js";import"./group-DY1Hs-_W.js";import"./VSlideGroupItem-BP2USI_k.js";import"./FSSearchField-tpedk0Tb.js";import"./FSTextField-IaYCJNe9.js";import"./FSBaseField-B3auIiMI.js";import"./useRules-CcH8zU3k.js";import"./VTextField-BVtiWYy0.js";import"./VField-DOXuyL5n.js";import"./transition-BGx4dyRK.js";import"./VLabel-BPHFbvxB.js";import"./VInput-DT7spkfJ.js";import"./density-BO_3Fu6Z.js";import"./loader-CS1ocUGi.js";import"./VProgressLinear-0pMsV59u.js";import"./anchor-B2pFNVeY.js";import"./rounded-BmqS52hG.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-hogOzKZg.js";import"./forwardRefs-C-GTDzx5.js";import"./index-5jHbMU5G.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSimpleTileUI-dW6RA9WO.js";import"./FSIconCard-CK3ObY3Q.js";import"./FSImage-BsYeGg4-.js";import"./FSImageUI-ve9H5vtU.js";import"./VImg-CDlrZXeL.js";import"./useImages-BAwD4oDa.js";import"./composableFactory-BGKFFg4n.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DaYE9mXo.js";import"./FSTile-s91BNRLz.js";import"./FSCheckbox-xRO4DLnd.js";import"./VCheckboxBtn-WI-wAUQo.js";import"./VSelectionControl-DVbBdQYJ.js";import"./index-DQw4OJGR.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./modelInfos-C734A82I.js";import"./base-D7_ACz97.js";const w=T({name:"FSTileModelsList",components:{FSTileList:d,FSModelTileUI:$},props:{modelFilters:{type:Object,required:!1,default:()=>({})},modelValue:{type:Array,required:!1,default:()=>[]},selectable:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{entities:t,getMany:m,fetching:l}=U();return L(()=>e.modelFilters,()=>{m(e.modelFilters)},{immediate:!0}),{props:e,models:t,fetching:l,ListDirections:I}}});function D(e,t,m,l,u,_){const c=s("FSModelTileUI"),f=s("FSTileList");return y(),M(f,v({items:e.models,loading:e.fetching,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=o=>e.$emit("update:modelValue",o))},e.$attrs),{"item.tile":h(({item:o,toggleSelect:g,direction:V})=>[C(c,{imageId:o.imageId,label:o.label,code:o.code,width:V===e.ListDirections.Column?"fill":void 0,selectable:e.props.selectable,modelValue:(e.props.modelValue??[]).includes(o.id),"onUpdate:modelValue":q=>g(o)},null,8,["imageId","label","code","width","selectable","modelValue","onUpdate:modelValue"])]),_:1},16,["items","loading","selectable","modelValue"])}const i=S(w,[["render",D]]),Xe={title:"Core/Components/Lists/Tile Lists/TileModelsList",component:i,tags:["autodocs"],argTypes:{...b([d],i),...F(i)}},r={args:{modelValue:[],modelFilters:{}},render:e=>({components:{FSTileModelsList:i},setup(){return{args:e}},template:`
      <FSTileModelsList
      v-model:modelValue="args.modelValue"
        v-bind="args"
      />
    `})},Ye=["Default"];var p,a,n;r.parameters={...r.parameters,docs:{...(p=r.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    modelValue: [],
    modelFilters: {}
  },
  render: (args) => ({
    components: { FSTileModelsList },
    setup() {
      return { args };
    },
    template: \`
      <FSTileModelsList
      v-model:modelValue="args.modelValue"
        v-bind="args"
      />
    \`,
  })
}`,...(n=(a=r.parameters)==null?void 0:a.docs)==null?void 0:n.source}}};export{r as Default,Ye as __namedExportsOrder,Xe as default};
