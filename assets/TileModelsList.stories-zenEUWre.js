import{a as g,b as V}from"./properties-Qw-O9fbT.js";import{F as m}from"./FSTileList-CPTUpOBH.js";import{aa as b,Q as F,af as L,ag as T,ai as M,m as S,am as h,b as y}from"./iframe-BLABslcA.js";import{F as n}from"./FSModelTileUI-BiJiVPa8.js";import{L as $}from"./lists-Dmp0D7yf.js";import{u as v}from"./useModels-Do6e6AVu.js";import"./FSCol-DiPaTAkA.js";import"./css-BShYoEb2.js";import"./useBreakpoints-DEKJD3yG.js";import"./FSLoader-BTkQBooF.js";import"./useColors-B_RR8NxV.js";import"./color-B0QKD4bL.js";import"./elevation-B8Ao1zoo.js";import"./FSFadeOut-B7T5XVc4.js";import"./FSSlideGroup-BG_ScbV-.js";import"./FSButtonNextIcon-BOOOOT1p.js";import"./FSButton-lJqBl8o6.js";import"./FSRouterLink-BNi9GFNO.js";import"./FSText-D647Is6L.js";import"./useSlots-o1z9LVjW.js";import"./FSSpan-C-67PSUF.js";import"./FSIcon-DohsfEt7.js";import"./VIcon-GTk-gYnb.js";import"./size-NJfOwu-k.js";import"./FSCard-CHBr1EHn.js";import"./FSRow-BXWANU1p.js";import"./VProgressCircular-CxhHH9LR.js";import"./intersectionObserver-BeJaePnW.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-CvefnJKy.js";import"./index-bkX_RLxa.js";import"./group-CUNb5ZcD.js";import"./VSlideGroupItem-C6ci6kMA.js";import"./FSSearchField-BQfvw5o0.js";import"./FSTextField-Cm5COgPR.js";import"./FSBaseField-SWgEGULj.js";import"./useRules-u74hfuQ2.js";import"./VTextField-BGkPUZXz.js";import"./VField-CM1lz4sd.js";import"./transition-CNQ9Vglj.js";import"./VLabel-LUv6YQrx.js";import"./VInput-L9ZyA0n9.js";import"./density-C8-U44e3.js";import"./loader-2NQ5w6tM.js";import"./VProgressLinear-DbY5UScF.js";import"./anchor-BJnWncwy.js";import"./rounded-COCIalTU.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-CFkVDe4h.js";import"./forwardRefs-C-GTDzx5.js";import"./index-CBT8kLnQ.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSimpleTileUI-DP5jFSUG.js";import"./FSIconCard-CCuN8vtZ.js";import"./FSImage-gGBGy6Oy.js";import"./FSImageUI-C4OUSJN6.js";import"./VImg-Gu8ZvylG.js";import"./useImages-DNnGH9DP.js";import"./composableFactory-CwtsEmWU.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BebDCnCr.js";import"./FSTile-CRjjG7r7.js";import"./FSCheckbox-Cq08HnBr.js";import"./VCheckboxBtn-H3vzT63d.js";import"./VSelectionControl-CvhkjUWg.js";import"./index-ImEa95Qn.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./modelInfos-C734A82I.js";import"./base-CPR7AnGy.js";const C=b({name:"FSTileModelsList",components:{FSTileList:m,FSModelTileUI:n},props:{modelFilters:{type:Object,required:!1,default:()=>({})},modelValue:{type:Array,required:!1,default:()=>[]},selectable:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{entities:t,getMany:l,fetching:p}=v();return F(()=>e.modelFilters,()=>{l(e.modelFilters)},{immediate:!0}),{props:e,models:t,fetching:p,ListDirections:$}}});function w(e,t,l,p,u,D){return h(),T(m,S({items:e.models,loading:e.fetching,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=o=>e.$emit("update:modelValue",o))},e.$attrs),{"item.tile":M(({item:o,toggleSelect:c,direction:f})=>[y(n,{imageId:o.imageId,label:o.label,code:o.code,width:f===e.ListDirections.Column?"fill":void 0,selectable:e.props.selectable,modelValue:(e.props.modelValue??[]).includes(o.id),"onUpdate:modelValue":I=>c(o)},null,8,["imageId","label","code","width","selectable","modelValue","onUpdate:modelValue"])]),_:1},16,["items","loading","selectable","modelValue"])}const i=L(C,[["render",w]]),Re={title:"Core/Components/Lists/Tile Lists/TileModelsList",component:i,tags:["autodocs"],argTypes:{...V([m],i),...g(i)}},r={args:{modelValue:[],modelFilters:{}},render:e=>({components:{FSTileModelsList:i},setup(){return{args:e}},template:`
      <FSTileModelsList
      v-model:modelValue="args.modelValue"
        v-bind="args"
      />
    `})},We=["Default"];var s,a,d;r.parameters={...r.parameters,docs:{...(s=r.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(d=(a=r.parameters)==null?void 0:a.docs)==null?void 0:d.source}}};export{r as Default,We as __namedExportsOrder,Re as default};
