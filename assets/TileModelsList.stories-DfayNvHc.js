import{a as g,b as V}from"./properties-BMq2UD_t.js";import{F as m}from"./FSTileList-Bbgr9u-h.js";import{ah as b,K as F,am as L,an as T,ap as M,m as S,at as h,b as y}from"./iframe-QyqT_2C4.js";import{F as n}from"./FSModelTileUI-UD7Q8Wge.js";import{L as $}from"./lists-Dmp0D7yf.js";import{u as v}from"./useModels-DGQwu6TU.js";import"./FSCol-DMOCFiX8.js";import"./css-1aRicoCy.js";import"./useBreakpoints-DNvbRGDk.js";import"./FSLoader-DsjCr_XA.js";import"./useColors-ZRmFGePm.js";import"./color-D9QnzjdJ.js";import"./elevation-BoErLJ_a.js";import"./FSFadeOut-DspUgE_n.js";import"./FSSlideGroup-CN6hvplC.js";import"./FSButtonNextIcon-Dq2GLU8_.js";import"./FSButton-YORmWKyJ.js";import"./FSRouterLink-5sxPwtsQ.js";import"./FSText-D3E8ajF9.js";import"./useSlots-DXyfLvAW.js";import"./useTextFonts-BI8h0ufG.js";import"./FSSpan-xQAFXdYG.js";import"./FSIcon-DWFB6_mQ.js";import"./VIcon-BxpqLi_P.js";import"./size-DIT7cU7l.js";import"./FSCard-DScNKM0y.js";import"./FSRow-xJ-qW8-Z.js";import"./VProgressCircular-BqwXfPEn.js";import"./intersectionObserver-1kdTzm0k.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-CLlwZa_P.js";import"./index-BJpyORQ1.js";import"./group-Cl8bIyWd.js";import"./VSlideGroupItem-BPC892Vd.js";import"./FSSearchField-BqdP2IoP.js";import"./FSTextField-BjafCj9E.js";import"./FSBaseField-CAiNz-mM.js";import"./useRules-DQKIhHe6.js";import"./VInput-CcJGcy18.js";import"./transition-CjAUwc8X.js";import"./density-Dcin4X7K.js";import"./VTextField--V5ci55K.js";import"./VField-D5hl694r.js";import"./VLabel-ByE3ndDs.js";import"./loader-BOFz_yvj.js";import"./VProgressLinear-D_a9G1P8.js";import"./anchor-Dyu46PMu.js";import"./rounded-DV--YyXZ.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-ChHn_CqX.js";import"./forwardRefs-C-GTDzx5.js";import"./index-7uazTp-I.js";import"./props-CkbQL5BV.js";import"./FSSimpleTileUI-CEDIbTKh.js";import"./FSIconCard-DZIgHLAP.js";import"./FSImage-h31fZ2ZV.js";import"./FSImageUI-DsRk8HYl.js";import"./VImg-fqzqBs6j.js";import"./useImages-BuJqI5a_.js";import"./composableFactory-C8FDmN3y.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BNfzEUgq.js";import"./FSTile-CGY74YKy.js";import"./FSCheckbox-C4Hglay9.js";import"./VCheckboxBtn-CHR46XIO.js";import"./VSelectionControl-Bz32RH_k.js";import"./index-BTb9hcEt.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./preload-helper-Dp1pzeXC.js";import"./modelDetails-DjLhYWYo.js";import"./modelInfos-C734A82I.js";import"./base-Cy2IbiE0.js";const C=b({name:"FSTileModelsList",components:{FSTileList:m,FSModelTileUI:n},props:{modelFilters:{type:Object,required:!1,default:()=>({})},modelValue:{type:Array,required:!1,default:()=>[]},selectable:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{entities:t,getMany:p,fetching:l}=v();return F(()=>e.modelFilters,()=>{p(e.modelFilters)},{immediate:!0}),{props:e,models:t,fetching:l,ListDirections:$}}});function w(e,t,p,l,u,D){return h(),T(m,S({items:e.models,loading:e.fetching,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=o=>e.$emit("update:modelValue",o))},e.$attrs),{"item.tile":M(({item:o,toggleSelect:c,direction:f})=>[y(n,{imageId:o.imageId,label:o.label,code:o.code,width:f===e.ListDirections.Column?"fill":void 0,selectable:e.props.selectable,modelValue:(e.props.modelValue??[]).includes(o.id),"onUpdate:modelValue":I=>c(o)},null,8,["imageId","label","code","width","selectable","modelValue","onUpdate:modelValue"])]),_:1},16,["items","loading","selectable","modelValue"])}const i=L(C,[["render",w]]),Ye={title:"Core/Components/Lists/Tile Lists/TileModelsList",component:i,tags:["autodocs"],argTypes:{...V([m],i),...g(i)}},r={args:{modelValue:[],modelFilters:{}},render:e=>({components:{FSTileModelsList:i},setup(){return{args:e}},template:`
      <FSTileModelsList
      v-model:modelValue="args.modelValue"
        v-bind="args"
      />
    `})},Ze=["Default"];var s,a,d;r.parameters={...r.parameters,docs:{...(s=r.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(d=(a=r.parameters)==null?void 0:a.docs)==null?void 0:d.source}}};export{r as Default,Ze as __namedExportsOrder,Ye as default};
