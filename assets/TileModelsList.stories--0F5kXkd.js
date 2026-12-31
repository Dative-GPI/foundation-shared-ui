import{a as g,b as V}from"./properties-BMq2UD_t.js";import{F as m}from"./FSTileList-DDT74w6J.js";import{ah as b,K as F,am as L,an as T,ap as M,m as S,at as h,b as y}from"./iframe-Bg2LHfbk.js";import{F as n}from"./FSModelTileUI-BOjry63S.js";import{L as $}from"./lists-Dmp0D7yf.js";import{u as v}from"./useModels-BQyO6mL-.js";import"./FSCol-B-fQlsqm.js";import"./css-FmQSOGkq.js";import"./useBreakpoints-BxP3qh29.js";import"./FSLoader-BsUUol5X.js";import"./useColors-D9zcCcLj.js";import"./color-DBZ401Qc.js";import"./elevation-xB319f6L.js";import"./FSFadeOut-D4dDLL3V.js";import"./FSSlideGroup-mYGFmBNc.js";import"./FSButtonNextIcon-DHWZaopS.js";import"./FSButton-IOjgFtgv.js";import"./FSRouterLink-K3jD-Apa.js";import"./FSText-BrIEZV9y.js";import"./useSlots-BY5ciB7c.js";import"./useTextFonts-s_LcCzLB.js";import"./FSSpan-CHn65PXH.js";import"./FSIcon-DgVXcX6T.js";import"./VIcon-Cyg6lLFJ.js";import"./size-BcjBLUuf.js";import"./FSCard-BnBuM8J3.js";import"./FSRow-BXcZH9Yg.js";import"./VProgressCircular-CX-ksFPS.js";import"./intersectionObserver-CfzksODW.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-BVFpSSpR.js";import"./index-BL6Fe43C.js";import"./group-CsIgG3wi.js";import"./VSlideGroupItem-Cyd3XMu6.js";import"./FSSearchField-CizmVuxP.js";import"./FSTextField-BzW_7zut.js";import"./FSBaseField-Dmhu1o2Y.js";import"./useRules-CuMqfMco.js";import"./VInput-Aamkoi3v.js";import"./transition-C5t6RN5C.js";import"./density-DbeSM5FU.js";import"./VTextField-DG1HdYMr.js";import"./VField-BRM9DguZ.js";import"./VLabel-Bf3QwykE.js";import"./loader-DlUsJnP1.js";import"./VProgressLinear-C0UuMv6j.js";import"./anchor-DE1dbtGr.js";import"./rounded-uxzZ7CDI.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-CdMpZFiy.js";import"./forwardRefs-C-GTDzx5.js";import"./index-CeMmhNdC.js";import"./props-CkbQL5BV.js";import"./FSSimpleTileUI-C69xKIId.js";import"./FSIconCard-D5YwFRKK.js";import"./FSImage-9zukxFkU.js";import"./FSImageUI-PZV8llbU.js";import"./VImg-B8O2Rfkt.js";import"./useImages-BocUr17x.js";import"./composableFactory-CO8lbYrC.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BMTakxF3.js";import"./FSTile-ho6pHa8E.js";import"./FSCheckbox-CuBZTVlv.js";import"./VCheckboxBtn-Dr6xaTJw.js";import"./VSelectionControl-D-0TZaGQ.js";import"./index-CDQf8tef.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./preload-helper-Dp1pzeXC.js";import"./modelInfos-C734A82I.js";import"./base-C5IwzoqL.js";const C=b({name:"FSTileModelsList",components:{FSTileList:m,FSModelTileUI:n},props:{modelFilters:{type:Object,required:!1,default:()=>({})},modelValue:{type:Array,required:!1,default:()=>[]},selectable:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{entities:t,getMany:p,fetching:l}=v();return F(()=>e.modelFilters,()=>{p(e.modelFilters)},{immediate:!0}),{props:e,models:t,fetching:l,ListDirections:$}}});function w(e,t,p,l,u,D){return h(),T(m,S({items:e.models,loading:e.fetching,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=o=>e.$emit("update:modelValue",o))},e.$attrs),{"item.tile":M(({item:o,toggleSelect:c,direction:f})=>[y(n,{imageId:o.imageId,label:o.label,code:o.code,width:f===e.ListDirections.Column?"fill":void 0,selectable:e.props.selectable,modelValue:(e.props.modelValue??[]).includes(o.id),"onUpdate:modelValue":I=>c(o)},null,8,["imageId","label","code","width","selectable","modelValue","onUpdate:modelValue"])]),_:1},16,["items","loading","selectable","modelValue"])}const i=L(C,[["render",w]]),Xe={title:"Core/Components/Lists/Tile Lists/TileModelsList",component:i,tags:["autodocs"],argTypes:{...V([m],i),...g(i)}},r={args:{modelValue:[],modelFilters:{}},render:e=>({components:{FSTileModelsList:i},setup(){return{args:e}},template:`
      <FSTileModelsList
      v-model:modelValue="args.modelValue"
        v-bind="args"
      />
    `})},Ye=["Default"];var s,a,d;r.parameters={...r.parameters,docs:{...(s=r.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(d=(a=r.parameters)==null?void 0:a.docs)==null?void 0:d.source}}};export{r as Default,Ye as __namedExportsOrder,Xe as default};
