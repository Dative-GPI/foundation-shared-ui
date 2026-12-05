import{a as g,b as V}from"./properties-Qw-O9fbT.js";import{F as m}from"./FSTileList-ClMAlyRs.js";import{aa as b,Q as F,af as L,ag as T,ai as M,m as S,am as h,b as y}from"./iframe-DCShB-YT.js";import{F as n}from"./FSModelTileUI-CLJYUhiv.js";import{L as $}from"./lists-Dmp0D7yf.js";import{u as v}from"./useModels-r71aS0Mg.js";import"./FSCol-CW9w_jFJ.js";import"./css-B95V08Qz.js";import"./useBreakpoints-SI6kURv0.js";import"./FSLoader-DqBrYnTa.js";import"./useColors-DV2JO-RJ.js";import"./color-D-eh9wYE.js";import"./elevation-cW7DwKlx.js";import"./FSFadeOut-mPGfDtM9.js";import"./FSSlideGroup-CCCJcvGX.js";import"./FSButtonNextIcon-aqL0Zoso.js";import"./FSButton-CXvVxdTp.js";import"./FSRouterLink-BwOfIvKL.js";import"./FSText-BhZEvkyh.js";import"./useSlots-BCTY6I8h.js";import"./FSSpan-BmIWtC-4.js";import"./FSIcon-BMPa4YUc.js";import"./VIcon-DENSUaUO.js";import"./size-BeVhU3ol.js";import"./FSCard-BX1Lphlb.js";import"./FSRow-BRUz8C5e.js";import"./VProgressCircular-Cge7DoVz.js";import"./intersectionObserver-BEsCRQVN.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-BowKuZQZ.js";import"./index-BWWq-r2K.js";import"./group-D7Bet1N3.js";import"./VSlideGroupItem-DFcWIViM.js";import"./FSSearchField-CCRRQoO4.js";import"./FSTextField-3PvWni6A.js";import"./FSBaseField-BPTLlCSs.js";import"./useRules-Dxh9h8F9.js";import"./VTextField-CG-V1ahL.js";import"./VField-DSjFWGHl.js";import"./transition-zT-vWVdu.js";import"./VLabel-UyGS8-Mo.js";import"./VInput-wklDkECJ.js";import"./density-SMNsfjKz.js";import"./loader-BhzQ4rl6.js";import"./VProgressLinear-XX5CdX_K.js";import"./anchor-B8Qnrq2Q.js";import"./rounded-D7XKqZwP.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-CJEuOC_M.js";import"./forwardRefs-C-GTDzx5.js";import"./index-UiRQittj.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSimpleTileUI-f3B_RAr9.js";import"./FSIconCard-J98aUy16.js";import"./FSImage-DKqE3YO1.js";import"./FSImageUI-DE1Mp9-d.js";import"./VImg-n3OB9Ox1.js";import"./useImages-Dx0E8Del.js";import"./composableFactory-Xnzj5c_Y.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CQwMK_B1.js";import"./FSTile-CxS5eceN.js";import"./FSCheckbox-CZgBZNn_.js";import"./VCheckboxBtn-DRt2q_tW.js";import"./VSelectionControl-DcqPXNMY.js";import"./index-B_6q26Ko.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./modelInfos-C734A82I.js";import"./base-CE7vTLiH.js";const C=b({name:"FSTileModelsList",components:{FSTileList:m,FSModelTileUI:n},props:{modelFilters:{type:Object,required:!1,default:()=>({})},modelValue:{type:Array,required:!1,default:()=>[]},selectable:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{entities:t,getMany:l,fetching:p}=v();return F(()=>e.modelFilters,()=>{l(e.modelFilters)},{immediate:!0}),{props:e,models:t,fetching:p,ListDirections:$}}});function w(e,t,l,p,u,D){return h(),T(m,S({items:e.models,loading:e.fetching,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=o=>e.$emit("update:modelValue",o))},e.$attrs),{"item.tile":M(({item:o,toggleSelect:c,direction:f})=>[y(n,{imageId:o.imageId,label:o.label,code:o.code,width:f===e.ListDirections.Column?"fill":void 0,selectable:e.props.selectable,modelValue:(e.props.modelValue??[]).includes(o.id),"onUpdate:modelValue":I=>c(o)},null,8,["imageId","label","code","width","selectable","modelValue","onUpdate:modelValue"])]),_:1},16,["items","loading","selectable","modelValue"])}const i=L(C,[["render",w]]),Re={title:"Core/Components/Lists/Tile Lists/TileModelsList",component:i,tags:["autodocs"],argTypes:{...V([m],i),...g(i)}},r={args:{modelValue:[],modelFilters:{}},render:e=>({components:{FSTileModelsList:i},setup(){return{args:e}},template:`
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
