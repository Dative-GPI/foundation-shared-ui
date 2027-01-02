import{a as g,b as V}from"./properties-BMq2UD_t.js";import{F as m}from"./FSTileList-05i0z_fi.js";import{ah as b,K as F,am as L,an as T,ap as M,m as S,at as h,b as y}from"./iframe-DMYeYGUI.js";import{F as n}from"./FSModelTileUI-C-jl82nS.js";import{L as $}from"./lists-Dmp0D7yf.js";import{u as v}from"./useModels-CuHSWuSh.js";import"./FSCol-BAoOJJGY.js";import"./css-BLbJ5VdS.js";import"./useBreakpoints-BF_J-0dC.js";import"./FSLoader-CQtu96Rq.js";import"./useColors-DPZe6YlA.js";import"./color-pvObJoDH.js";import"./elevation-yPmQR0yC.js";import"./FSFadeOut-jxmk5c1m.js";import"./FSSlideGroup-DQMZPUqQ.js";import"./FSButtonNextIcon-DK23asq4.js";import"./FSButton-ByS4w4re.js";import"./FSRouterLink-BAtKjC-j.js";import"./FSText-DtkbyUf5.js";import"./useSlots-B3T6hWKP.js";import"./useTextFonts-Ct4rkgZa.js";import"./FSSpan-x0yq0j6-.js";import"./FSIcon-BOJAtHr8.js";import"./VIcon-BdErpwYE.js";import"./size-CWiToH8d.js";import"./FSCard-BT4pBvj7.js";import"./FSRow-C_o03QhH.js";import"./VProgressCircular-tUgnyFMv.js";import"./intersectionObserver-CPraYNp9.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-trmmPi5N.js";import"./index-CpWU_abl.js";import"./group-wHAUaqiu.js";import"./VSlideGroupItem-GjbaJINH.js";import"./FSSearchField-l5YQYjLe.js";import"./FSTextField-BtIgteeK.js";import"./FSBaseField-B_yJFUU3.js";import"./useRules-C1gKk26w.js";import"./VInput-DZksS4DW.js";import"./transition-DgG61vSp.js";import"./density-bXHmPrqM.js";import"./VTextField-CDFGwWVn.js";import"./VField-JoPUEgRG.js";import"./VLabel-A79vZljK.js";import"./loader-S--ZLSFc.js";import"./VProgressLinear-DNccTdjZ.js";import"./anchor-BY-X7c2p.js";import"./rounded-BH-_3Qwa.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-Cyb3hRku.js";import"./forwardRefs-C-GTDzx5.js";import"./index-ChzSqQ1s.js";import"./props-CkbQL5BV.js";import"./FSSimpleTileUI-Bo_ustQx.js";import"./FSIconCard-DdpP5Ymu.js";import"./FSImage-BCu6y7t7.js";import"./FSImageUI-D3VA2eFa.js";import"./VImg-DJXOUpAT.js";import"./useImages-B2OhKy2p.js";import"./composableFactory-B00h1xWb.js";import"./base-CmdGny12.js";import"./useAppAuthToken-D7DyZnWb.js";import"./FSTile-dp1rWbbs.js";import"./FSCheckbox-YALrUOol.js";import"./VCheckboxBtn-yqYqXgdS.js";import"./VSelectionControl-JffH0eCp.js";import"./index-BSYlTBKE.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./preload-helper-Dp1pzeXC.js";import"./modelDetails-DjLhYWYo.js";import"./modelInfos-C734A82I.js";import"./base-BOZbPj4p.js";const C=b({name:"FSTileModelsList",components:{FSTileList:m,FSModelTileUI:n},props:{modelFilters:{type:Object,required:!1,default:()=>({})},modelValue:{type:Array,required:!1,default:()=>[]},selectable:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{entities:t,getMany:p,fetching:l}=v();return F(()=>e.modelFilters,()=>{p(e.modelFilters)},{immediate:!0}),{props:e,models:t,fetching:l,ListDirections:$}}});function w(e,t,p,l,u,D){return h(),T(m,S({items:e.models,loading:e.fetching,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=o=>e.$emit("update:modelValue",o))},e.$attrs),{"item.tile":M(({item:o,toggleSelect:c,direction:f})=>[y(n,{imageId:o.imageId,label:o.label,code:o.code,width:f===e.ListDirections.Column?"fill":void 0,selectable:e.props.selectable,modelValue:(e.props.modelValue??[]).includes(o.id),"onUpdate:modelValue":I=>c(o)},null,8,["imageId","label","code","width","selectable","modelValue","onUpdate:modelValue"])]),_:1},16,["items","loading","selectable","modelValue"])}const i=L(C,[["render",w]]),Ye={title:"Core/Components/Lists/Tile Lists/TileModelsList",component:i,tags:["autodocs"],argTypes:{...V([m],i),...g(i)}},r={args:{modelValue:[],modelFilters:{}},render:e=>({components:{FSTileModelsList:i},setup(){return{args:e}},template:`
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
