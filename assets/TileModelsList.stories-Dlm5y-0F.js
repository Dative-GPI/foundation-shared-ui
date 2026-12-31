import{a as g,b as V}from"./properties-BMq2UD_t.js";import{F as m}from"./FSTileList-cQseyKmM.js";import{ah as b,K as F,am as L,an as T,ap as M,m as S,at as h,b as y}from"./iframe-Bla3ysyI.js";import{F as n}from"./FSModelTileUI-CdPCJEMY.js";import{L as $}from"./lists-Dmp0D7yf.js";import{u as v}from"./useModels-BH8H_3Ox.js";import"./FSCol-DWOHqMvw.js";import"./css-9ijL1Z7D.js";import"./useBreakpoints-C-_RovfE.js";import"./FSLoader-t2nLANo3.js";import"./useColors-CvWdWTD-.js";import"./color-C8tM1JjY.js";import"./elevation-DpnZQtOp.js";import"./FSFadeOut-DWMDF0ln.js";import"./FSSlideGroup-DW4hLikk.js";import"./FSButtonNextIcon-CTLQhOZ7.js";import"./FSButton-CcbGG3Av.js";import"./FSRouterLink-BV1bG_Nk.js";import"./FSText-BSwaf2eJ.js";import"./useSlots-Dc3WPIvm.js";import"./useTextFonts-DFqoQwgg.js";import"./FSSpan-CIFcnJ1k.js";import"./FSIcon-BDu9pm0c.js";import"./VIcon-QyYTs4DH.js";import"./size-SHR7cyV3.js";import"./FSCard-DXDTY8wP.js";import"./FSRow-BpQ6HypM.js";import"./VProgressCircular-BO2luBtg.js";import"./intersectionObserver-jrYND8Ec.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-BDtNOgzf.js";import"./index-C7u_LPZA.js";import"./group-hH3s0td-.js";import"./VSlideGroupItem-BguhmIME.js";import"./FSSearchField-DptnknMd.js";import"./FSTextField-CeUTI5zm.js";import"./FSBaseField-BSCN0f2M.js";import"./useRules-B2xozqXz.js";import"./VInput-ykbSfnxz.js";import"./transition-B_sWmcWN.js";import"./density-Bkl6-puU.js";import"./VTextField-s58IlufD.js";import"./VField-DFFziswe.js";import"./VLabel-BX9n1WbK.js";import"./loader-DUj1pZwm.js";import"./VProgressLinear-Bn717WnV.js";import"./anchor-HyqRjU46.js";import"./rounded-BXn8TchD.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DThSxL_X.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Dm-oDpf6.js";import"./props-CkbQL5BV.js";import"./FSSimpleTileUI-BqnaR7ID.js";import"./FSIconCard-BvL4UbG_.js";import"./FSImage-DUcDvd7o.js";import"./FSImageUI-BCo7in9z.js";import"./VImg-DDoV2nby.js";import"./useImages-k-4Ft0Xr.js";import"./composableFactory-B0JEktX8.js";import"./base-CmdGny12.js";import"./useAppAuthToken-tcXUSrcK.js";import"./FSTile-DAOtwa9K.js";import"./FSCheckbox-DYwLJhHe.js";import"./VCheckboxBtn-Fu39OrFZ.js";import"./VSelectionControl-CSYycDU3.js";import"./index-BXs9pQTN.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./preload-helper-Dp1pzeXC.js";import"./modelDetails-DjLhYWYo.js";import"./modelInfos-C734A82I.js";import"./base-_2KXNnk9.js";const C=b({name:"FSTileModelsList",components:{FSTileList:m,FSModelTileUI:n},props:{modelFilters:{type:Object,required:!1,default:()=>({})},modelValue:{type:Array,required:!1,default:()=>[]},selectable:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{entities:t,getMany:p,fetching:l}=v();return F(()=>e.modelFilters,()=>{p(e.modelFilters)},{immediate:!0}),{props:e,models:t,fetching:l,ListDirections:$}}});function w(e,t,p,l,u,D){return h(),T(m,S({items:e.models,loading:e.fetching,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=o=>e.$emit("update:modelValue",o))},e.$attrs),{"item.tile":M(({item:o,toggleSelect:c,direction:f})=>[y(n,{imageId:o.imageId,label:o.label,code:o.code,width:f===e.ListDirections.Column?"fill":void 0,selectable:e.props.selectable,modelValue:(e.props.modelValue??[]).includes(o.id),"onUpdate:modelValue":I=>c(o)},null,8,["imageId","label","code","width","selectable","modelValue","onUpdate:modelValue"])]),_:1},16,["items","loading","selectable","modelValue"])}const i=L(C,[["render",w]]),Ye={title:"Core/Components/Lists/Tile Lists/TileModelsList",component:i,tags:["autodocs"],argTypes:{...V([m],i),...g(i)}},r={args:{modelValue:[],modelFilters:{}},render:e=>({components:{FSTileModelsList:i},setup(){return{args:e}},template:`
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
