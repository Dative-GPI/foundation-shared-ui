import{a as g,b as V}from"./properties-Qw-O9fbT.js";import{F as m}from"./FSTileList-80rEPC1e.js";import{aa as b,Q as F,af as L,ag as T,ai as M,m as S,am as h,b as y}from"./iframe-De564Lvy.js";import{F as n}from"./FSModelTileUI-MNvUAKoM.js";import{L as $}from"./lists-Dmp0D7yf.js";import{u as v}from"./useModels-DN-PGgJ0.js";import"./FSCol-DWYCFRJ_.js";import"./css-B2gyzWSq.js";import"./useBreakpoints-B_yvx5Ag.js";import"./FSLoader-oAg19riV.js";import"./useColors-BWhAc6hj.js";import"./color-Dew67lZ5.js";import"./elevation-CXA75yB2.js";import"./FSFadeOut-BYwklNOo.js";import"./FSSlideGroup-vr5ut--Z.js";import"./FSButtonNextIcon-BDtBU_0g.js";import"./FSButton-g4jUB-bX.js";import"./FSRouterLink-DPG4bpex.js";import"./FSText-CNxgkCgG.js";import"./useSlots-BcFBxyLv.js";import"./FSSpan-NdrW4Ufv.js";import"./FSIcon-jJ3SMmGH.js";import"./VIcon-CSI-R79Y.js";import"./size-DwV3e8PF.js";import"./FSCard-Czht5O4F.js";import"./FSRow-Bc1yQcyV.js";import"./VProgressCircular-BLQwFda8.js";import"./intersectionObserver-CGOawXOz.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-C7jIwNI5.js";import"./index-VQR60qMC.js";import"./group-ChN9oS04.js";import"./VSlideGroupItem-BS6uoQCK.js";import"./FSSearchField-BuStPIrZ.js";import"./FSTextField-BcWANB9A.js";import"./FSBaseField-pEuhmNA0.js";import"./useRules-Djw0cvfd.js";import"./VTextField-CV0iuRnu.js";import"./VField-DX4H6ylp.js";import"./transition-CF66bC4x.js";import"./VLabel-sK8Ev69S.js";import"./VInput-DewRWV_j.js";import"./density-Bl9AYoQi.js";import"./loader-BzuVwr0b.js";import"./VProgressLinear-Z731IhGj.js";import"./anchor-CCs4m8hj.js";import"./rounded-CAyt5aWE.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-CykbZMRH.js";import"./forwardRefs-C-GTDzx5.js";import"./index-3iFR3_JY.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSimpleTileUI-DNvhKcqg.js";import"./FSIconCard-CopZY7Mc.js";import"./FSImage-BRxSeNm2.js";import"./FSImageUI-Dgmh9Lc-.js";import"./VImg-CaNpXLnj.js";import"./useImages-et-JNlfO.js";import"./composableFactory-CgvDcGkH.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BSqErqwQ.js";import"./FSTile-CbY0Bf07.js";import"./FSCheckbox-CMJTx6IY.js";import"./VCheckboxBtn-C7Noa2vL.js";import"./VSelectionControl-7yZRjnbi.js";import"./index-CvTcGn1x.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./modelInfos-C734A82I.js";import"./base-Cba2z5b0.js";const C=b({name:"FSTileModelsList",components:{FSTileList:m,FSModelTileUI:n},props:{modelFilters:{type:Object,required:!1,default:()=>({})},modelValue:{type:Array,required:!1,default:()=>[]},selectable:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{entities:t,getMany:l,fetching:p}=v();return F(()=>e.modelFilters,()=>{l(e.modelFilters)},{immediate:!0}),{props:e,models:t,fetching:p,ListDirections:$}}});function w(e,t,l,p,u,D){return h(),T(m,S({items:e.models,loading:e.fetching,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=o=>e.$emit("update:modelValue",o))},e.$attrs),{"item.tile":M(({item:o,toggleSelect:c,direction:f})=>[y(n,{imageId:o.imageId,label:o.label,code:o.code,width:f===e.ListDirections.Column?"fill":void 0,selectable:e.props.selectable,modelValue:(e.props.modelValue??[]).includes(o.id),"onUpdate:modelValue":I=>c(o)},null,8,["imageId","label","code","width","selectable","modelValue","onUpdate:modelValue"])]),_:1},16,["items","loading","selectable","modelValue"])}const i=L(C,[["render",w]]),Re={title:"Core/Components/Lists/Tile Lists/TileModelsList",component:i,tags:["autodocs"],argTypes:{...V([m],i),...g(i)}},r={args:{modelValue:[],modelFilters:{}},render:e=>({components:{FSTileModelsList:i},setup(){return{args:e}},template:`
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
