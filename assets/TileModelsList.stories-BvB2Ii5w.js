import{a as g,b as V}from"./properties-BMq2UD_t.js";import{F as m}from"./FSTileList-BLlgREpc.js";import{af as b,R as F,ak as L,al as T,an as M,m as S,ar as h,b as y}from"./iframe-DroBzPkr.js";import{F as n}from"./FSModelTileUI-DqSwYRtm.js";import{L as $}from"./lists-Dmp0D7yf.js";import{u as v}from"./useModels-B2VORKH8.js";import"./FSCol-Dz7iMIFH.js";import"./css-CJa-9T-X.js";import"./useBreakpoints-CJdN3H02.js";import"./FSLoader-DTQnvU58.js";import"./useColors-C-alLrGn.js";import"./color-Do4nOKER.js";import"./elevation-137tbTUW.js";import"./FSFadeOut-DVFrzpvh.js";import"./FSSlideGroup-Bl8dM1Kr.js";import"./FSButtonNextIcon-CZziZLcm.js";import"./FSButton-Dl3kH6aE.js";import"./FSRouterLink-BxnzvJHV.js";import"./FSText-vgHZ-RwU.js";import"./useSlots-DgjIzSMg.js";import"./FSSpan-Cw5dnHah.js";import"./FSIcon-BgZN47n8.js";import"./VIcon-D5wfO4vS.js";import"./size-CkgZIkpb.js";import"./FSCard-CQrRD5Y9.js";import"./FSRow-BGc1z4Ma.js";import"./VProgressCircular-BJkWZ1-h.js";import"./intersectionObserver-Db-64NSk.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-CLDo7b2Y.js";import"./index-DAqgCEPG.js";import"./group-BQOGo2Sd.js";import"./VSlideGroupItem-CC381JtD.js";import"./FSSearchField-B4l8pwvt.js";import"./FSTextField-BTeXLLlw.js";import"./FSBaseField-Bz4dzW7-.js";import"./useRules-CIlIEWKU.js";import"./VInput-B2Dw3prb.js";import"./transition-D8RmgN6H.js";import"./density-BKysrYra.js";import"./VTextField-C6VbxGBC.js";import"./VField-COtVctcA.js";import"./VLabel-D81aA4U9.js";import"./loader-BoBzRyGh.js";import"./VProgressLinear-B5W0bmV_.js";import"./anchor-DH_rRwF3.js";import"./rounded-OxW_wOKs.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DWL1EUTH.js";import"./forwardRefs-C-GTDzx5.js";import"./index-D_n6BQb4.js";import"./props-CkbQL5BV.js";import"./FSSimpleTileUI-9lQdzibl.js";import"./FSIconCard-Bb-Zwvfu.js";import"./FSImage-BZ-QDXer.js";import"./FSImageUI-PrTaIGdM.js";import"./VImg-CHM_4w1w.js";import"./useImages-C50KCFfS.js";import"./composableFactory-DJsn40CW.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BXWxVTjz.js";import"./FSTile-Cfe71WLh.js";import"./FSCheckbox-CM3LNM8q.js";import"./VCheckboxBtn-BAEZ-wst.js";import"./VSelectionControl-BcS10KKh.js";import"./index-Dx5SifRc.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./preload-helper-Dp1pzeXC.js";import"./modelInfos-C734A82I.js";import"./base-DhF1c7fH.js";const C=b({name:"FSTileModelsList",components:{FSTileList:m,FSModelTileUI:n},props:{modelFilters:{type:Object,required:!1,default:()=>({})},modelValue:{type:Array,required:!1,default:()=>[]},selectable:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{entities:t,getMany:l,fetching:p}=v();return F(()=>e.modelFilters,()=>{l(e.modelFilters)},{immediate:!0}),{props:e,models:t,fetching:p,ListDirections:$}}});function w(e,t,l,p,u,D){return h(),T(m,S({items:e.models,loading:e.fetching,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=o=>e.$emit("update:modelValue",o))},e.$attrs),{"item.tile":M(({item:o,toggleSelect:c,direction:f})=>[y(n,{imageId:o.imageId,label:o.label,code:o.code,width:f===e.ListDirections.Column?"fill":void 0,selectable:e.props.selectable,modelValue:(e.props.modelValue??[]).includes(o.id),"onUpdate:modelValue":I=>c(o)},null,8,["imageId","label","code","width","selectable","modelValue","onUpdate:modelValue"])]),_:1},16,["items","loading","selectable","modelValue"])}const i=L(C,[["render",w]]),We={title:"Core/Components/Lists/Tile Lists/TileModelsList",component:i,tags:["autodocs"],argTypes:{...V([m],i),...g(i)}},r={args:{modelValue:[],modelFilters:{}},render:e=>({components:{FSTileModelsList:i},setup(){return{args:e}},template:`
      <FSTileModelsList
      v-model:modelValue="args.modelValue"
        v-bind="args"
      />
    `})},Xe=["Default"];var s,a,d;r.parameters={...r.parameters,docs:{...(s=r.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(d=(a=r.parameters)==null?void 0:a.docs)==null?void 0:d.source}}};export{r as Default,Xe as __namedExportsOrder,We as default};
