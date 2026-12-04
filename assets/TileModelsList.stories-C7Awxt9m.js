import{a as F,b}from"./properties-Qw-O9fbT.js";import{F as d}from"./FSTileList-DRRDADWA.js";import{aa as T,Q as L,ag as S,ah as M,aj as h,m as v,an as s,ao as y,b as C}from"./iframe-o7GgpNdu.js";import{F as $}from"./FSModelTileUI-Bg7nkSz6.js";import{L as I}from"./lists-Dmp0D7yf.js";import{u as U}from"./useModels-2sfI92Ks.js";import"./FSCol-CBBt1YBe.js";import"./css-A97KoUEy.js";import"./useBreakpoints-6tUIJjJR.js";import"./FSLoader-DdvCd2sP.js";import"./useColors-BNi1wxOe.js";import"./color-DDM4Y9pa.js";import"./elevation-B_fVqdLU.js";import"./FSFadeOut-Dc3RHuYd.js";import"./FSSlideGroup-BvUPanh2.js";import"./FSButtonNextIcon-Cbh3apXY.js";import"./FSButton-CLru_L5p.js";import"./FSRouterLink-BG_A7DIL.js";import"./FSText-D0dKs_t9.js";import"./useSlots-CjW_5Cz9.js";import"./FSSpan-Cp8O4g9-.js";import"./FSIcon-isME0-an.js";import"./VIcon-D02Iicnb.js";import"./size-DhAKDz45.js";import"./FSCard-Ddd0yIaT.js";import"./FSRow-DM2IM-Hj.js";import"./VProgressCircular-CtxYPqn-.js";import"./intersectionObserver-DX81dqJW.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-DzDDalKl.js";import"./index-gJ20pEED.js";import"./group-vCi1fCL6.js";import"./VSlideGroupItem-Cazg-bbS.js";import"./FSSearchField-lme8CPHi.js";import"./FSTextField-D3vmmlPh.js";import"./FSBaseField-CStME5XA.js";import"./useRules-CGVwkWbl.js";import"./VTextField-t15LRDsE.js";import"./VField-DONdCVzH.js";import"./transition-D10ufFqv.js";import"./VLabel-DAzXnBvd.js";import"./VInput-A5Fv9amJ.js";import"./density-CZHwXjVL.js";import"./loader-BSh9PpMF.js";import"./VProgressLinear-DEDWrNei.js";import"./anchor-CyDNMOHR.js";import"./rounded-Cvb6P2KU.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-5t0ixeJt.js";import"./forwardRefs-C-GTDzx5.js";import"./index-XlQsFLJ6.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSimpleTileUI-B4Z54uoY.js";import"./FSIconCard-CNk1mSrq.js";import"./FSImage-D9NQLewT.js";import"./FSImageUI-DxYBZcFS.js";import"./VImg-C3IHoHl8.js";import"./useImages-B3IHY3zq.js";import"./composableFactory-CJj8kFxG.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BloxA9xi.js";import"./FSTile-DHSuf-M5.js";import"./FSCheckbox-BwrE-0eJ.js";import"./VCheckboxBtn-BtLHiER_.js";import"./VSelectionControl-DO2DSXVc.js";import"./index-2ij-qyu-.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./modelInfos-C734A82I.js";import"./base-DfP5nJyS.js";const w=T({name:"FSTileModelsList",components:{FSTileList:d,FSModelTileUI:$},props:{modelFilters:{type:Object,required:!1,default:()=>({})},modelValue:{type:Array,required:!1,default:()=>[]},selectable:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{entities:t,getMany:m,fetching:l}=U();return L(()=>e.modelFilters,()=>{m(e.modelFilters)},{immediate:!0}),{props:e,models:t,fetching:l,ListDirections:I}}});function D(e,t,m,l,u,_){const c=s("FSModelTileUI"),f=s("FSTileList");return y(),M(f,v({items:e.models,loading:e.fetching,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=o=>e.$emit("update:modelValue",o))},e.$attrs),{"item.tile":h(({item:o,toggleSelect:g,direction:V})=>[C(c,{imageId:o.imageId,label:o.label,code:o.code,width:V===e.ListDirections.Column?"fill":void 0,selectable:e.props.selectable,modelValue:(e.props.modelValue??[]).includes(o.id),"onUpdate:modelValue":q=>g(o)},null,8,["imageId","label","code","width","selectable","modelValue","onUpdate:modelValue"])]),_:1},16,["items","loading","selectable","modelValue"])}const i=S(w,[["render",D]]),Xe={title:"Core/Components/Lists/Tile Lists/TileModelsList",component:i,tags:["autodocs"],argTypes:{...b([d],i),...F(i)}},r={args:{modelValue:[],modelFilters:{}},render:e=>({components:{FSTileModelsList:i},setup(){return{args:e}},template:`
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
