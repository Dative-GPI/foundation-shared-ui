import{a as g,b as V}from"./properties-BMq2UD_t.js";import{F as m}from"./FSTileList-DFfrnoMe.js";import{ag as b,K as F,al as L,am as T,ao as M,m as S,as as h,b as y}from"./iframe-B4pK-IKK.js";import{F as n}from"./FSModelTileUI-Cf4yGbDS.js";import{L as $}from"./lists-Dmp0D7yf.js";import{u as v}from"./useModels-decbtorC.js";import"./FSCol-BoTXoxNu.js";import"./css-DJb9Hz50.js";import"./useBreakpoints-CU-rq_Bp.js";import"./FSLoader-BLGLkYtk.js";import"./useColors-mqfpXsmO.js";import"./color-CYSonI7u.js";import"./elevation-CNhtlUtL.js";import"./FSFadeOut-_MH2rMvq.js";import"./FSSlideGroup-ChLbMr1t.js";import"./FSButtonNextIcon-CFBbKqoA.js";import"./FSButton-CP8xiyWj.js";import"./FSRouterLink-MniU8QuP.js";import"./FSText-BKQzWpfn.js";import"./useSlots-_vXim9Ks.js";import"./useTextFonts-yUQu_fel.js";import"./FSSpan-D__xtPXl.js";import"./FSIcon-fd8zgc1y.js";import"./VIcon-B_ynWHT8.js";import"./size-BlSHxfGZ.js";import"./FSCard-Drjh_a42.js";import"./FSRow-DNH4slfy.js";import"./VProgressCircular-Zho1nol-.js";import"./intersectionObserver-DzKo3Atn.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-U0HgitXK.js";import"./index-nc_5LqLx.js";import"./group-CmkgsT9t.js";import"./VSlideGroupItem-DLI7SCac.js";import"./FSSearchField-zar1YX7l.js";import"./FSTextField-giR4Iv0n.js";import"./FSBaseField-Cjj2sVJl.js";import"./useRules-7d5QhEFm.js";import"./VInput-ACMQU6yY.js";import"./transition-ioqhlhLR.js";import"./density-BAC7rnVs.js";import"./VTextField-CqCcaAVf.js";import"./VField-Bhtp1Hqd.js";import"./VLabel-DmK8_2Sf.js";import"./loader-AzfzDzS0.js";import"./VProgressLinear-belKh7j7.js";import"./anchor-B_aSHcVB.js";import"./rounded-yrQoEyeS.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-D_tJYghF.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Dgu8HksN.js";import"./props-CkbQL5BV.js";import"./FSSimpleTileUI-CxD_ex43.js";import"./FSIconCard-DN7J_ZV-.js";import"./FSImage-Cc9Zp9GQ.js";import"./FSImageUI-DFYXbpAC.js";import"./VImg-DtLkQOZW.js";import"./useImages-hdLVlWpQ.js";import"./composableFactory-D4rEFOey.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BSTltWay.js";import"./FSTile-BbRakAhB.js";import"./FSCheckbox-CmqEcEG-.js";import"./VCheckboxBtn-ShPWscRP.js";import"./VSelectionControl-CaqPOOoy.js";import"./index-DSoKD-cV.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./preload-helper-Dp1pzeXC.js";import"./modelInfos-C734A82I.js";import"./base-DHAdHjFF.js";const C=b({name:"FSTileModelsList",components:{FSTileList:m,FSModelTileUI:n},props:{modelFilters:{type:Object,required:!1,default:()=>({})},modelValue:{type:Array,required:!1,default:()=>[]},selectable:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{entities:t,getMany:l,fetching:p}=v();return F(()=>e.modelFilters,()=>{l(e.modelFilters)},{immediate:!0}),{props:e,models:t,fetching:p,ListDirections:$}}});function w(e,t,l,p,u,D){return h(),T(m,S({items:e.models,loading:e.fetching,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=o=>e.$emit("update:modelValue",o))},e.$attrs),{"item.tile":M(({item:o,toggleSelect:c,direction:f})=>[y(n,{imageId:o.imageId,label:o.label,code:o.code,width:f===e.ListDirections.Column?"fill":void 0,selectable:e.props.selectable,modelValue:(e.props.modelValue??[]).includes(o.id),"onUpdate:modelValue":I=>c(o)},null,8,["imageId","label","code","width","selectable","modelValue","onUpdate:modelValue"])]),_:1},16,["items","loading","selectable","modelValue"])}const i=L(C,[["render",w]]),Xe={title:"Core/Components/Lists/Tile Lists/TileModelsList",component:i,tags:["autodocs"],argTypes:{...V([m],i),...g(i)}},r={args:{modelValue:[],modelFilters:{}},render:e=>({components:{FSTileModelsList:i},setup(){return{args:e}},template:`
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
