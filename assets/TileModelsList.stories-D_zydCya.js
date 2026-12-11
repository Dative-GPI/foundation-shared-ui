import{a as g,b as V}from"./properties-BMq2UD_t.js";import{F as m}from"./FSTileList-CfevY8c9.js";import{ac as b,R as F,ah as L,ai as T,ak as M,m as S,ao as h,b as y}from"./iframe-DYrOfB0-.js";import{F as n}from"./FSModelTileUI-BHu5lYfK.js";import{L as $}from"./lists-Dmp0D7yf.js";import{u as v}from"./useModels-BzjDvtwN.js";import"./FSCol-DmvFj65y.js";import"./css-DgSz3KQb.js";import"./useBreakpoints-By5wChpW.js";import"./FSLoader-FzBjhKub.js";import"./useColors-Da6DB1f5.js";import"./color-CDLOe4ns.js";import"./elevation-DyyD9Et5.js";import"./FSFadeOut-B8XsoSHY.js";import"./FSSlideGroup-DmwH1h3C.js";import"./FSButtonNextIcon-Dc0ssEQN.js";import"./FSButton-DTKiSQgP.js";import"./FSRouterLink-UhHVjO7M.js";import"./FSText-MVCHgY9z.js";import"./useSlots-rzjKwVv1.js";import"./FSSpan-De6pWvYa.js";import"./FSIcon-DBU9YXSn.js";import"./VIcon-By5JXaO3.js";import"./size-CwVR4NAN.js";import"./FSCard-2vAhYZlM.js";import"./FSRow-CngEgrH8.js";import"./VProgressCircular-B-ztZj6o.js";import"./intersectionObserver-DA1T39dV.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-CKm7I6_N.js";import"./index-BZmU3gUN.js";import"./group-Cjp5G90B.js";import"./VSlideGroupItem-7n3N_k3E.js";import"./FSSearchField-BSjEX7qz.js";import"./FSTextField-Dw2lc1iA.js";import"./FSBaseField-DMMkpiF2.js";import"./useRules-CeVomHsU.js";import"./VInput-B-4dh-n6.js";import"./transition-BBC3DTGV.js";import"./density-B5-Jnt1p.js";import"./VTextField-BIkipThq.js";import"./VField-DTR-bNrv.js";import"./VLabel-Dz5LA2CW.js";import"./loader-C-9sQSV1.js";import"./VProgressLinear-ClKDgd-T.js";import"./anchor-CohdFJn6.js";import"./rounded-CH54MlZ8.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-B55PBrFR.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BAgk6rcu.js";import"./props-CkbQL5BV.js";import"./FSSimpleTileUI-DEcnKt-I.js";import"./FSIconCard-BXTmxD7Y.js";import"./FSImage-CBM9rNlb.js";import"./FSImageUI-C492ylpT.js";import"./VImg-DWjBSeFs.js";import"./useImages-BLeIQ7EE.js";import"./composableFactory-lBWZPFt2.js";import"./base-CmdGny12.js";import"./useAppAuthToken-swEnbZfa.js";import"./FSTile-9411d6_D.js";import"./FSCheckbox-DepDDl28.js";import"./VCheckboxBtn-DD8VNNo3.js";import"./VSelectionControl-BQTPg_B6.js";import"./index-Qb3EliSM.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./preload-helper-Dp1pzeXC.js";import"./modelInfos-C734A82I.js";import"./base-YnABMk0q.js";const C=b({name:"FSTileModelsList",components:{FSTileList:m,FSModelTileUI:n},props:{modelFilters:{type:Object,required:!1,default:()=>({})},modelValue:{type:Array,required:!1,default:()=>[]},selectable:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{entities:t,getMany:l,fetching:p}=v();return F(()=>e.modelFilters,()=>{l(e.modelFilters)},{immediate:!0}),{props:e,models:t,fetching:p,ListDirections:$}}});function w(e,t,l,p,u,D){return h(),T(m,S({items:e.models,loading:e.fetching,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=o=>e.$emit("update:modelValue",o))},e.$attrs),{"item.tile":M(({item:o,toggleSelect:c,direction:f})=>[y(n,{imageId:o.imageId,label:o.label,code:o.code,width:f===e.ListDirections.Column?"fill":void 0,selectable:e.props.selectable,modelValue:(e.props.modelValue??[]).includes(o.id),"onUpdate:modelValue":I=>c(o)},null,8,["imageId","label","code","width","selectable","modelValue","onUpdate:modelValue"])]),_:1},16,["items","loading","selectable","modelValue"])}const i=L(C,[["render",w]]),We={title:"Core/Components/Lists/Tile Lists/TileModelsList",component:i,tags:["autodocs"],argTypes:{...V([m],i),...g(i)}},r={args:{modelValue:[],modelFilters:{}},render:e=>({components:{FSTileModelsList:i},setup(){return{args:e}},template:`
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
