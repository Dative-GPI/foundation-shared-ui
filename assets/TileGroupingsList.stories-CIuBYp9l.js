import{a as f,b}from"./properties-Qw-O9fbT.js";import{F as p}from"./FSTileList-BqJAWUDd.js";import{ac as V,Q as F,ah as L,ai as C,ak as T,m as S,ao as h,b as G}from"./iframe-gJb_tfno.js";import{F as u}from"./FSGroupingTileUI-CJ0Q4qni.js";import{L as y}from"./lists-Dmp0D7yf.js";import{u as $}from"./useGroupings-Ct7HrwHf.js";import"./FSCol-CRfJNEao.js";import"./css-SmRiKhXQ.js";import"./useBreakpoints-DqD-EefS.js";import"./FSLoader-DKJYbotu.js";import"./useColors-Vs2IEe9j.js";import"./color-BISg-wJ0.js";import"./elevation-BemG7pDp.js";import"./FSFadeOut-Ry7pW9yW.js";import"./FSSlideGroup-CRdCUwSj.js";import"./FSButtonNextIcon-kUhkKSYP.js";import"./FSButton-DnvorPLM.js";import"./FSRouterLink-CFF_QY12.js";import"./FSText-BnJiFy9S.js";import"./useSlots-CBOFDV7Z.js";import"./FSSpan-aX1ONj3t.js";import"./FSIcon-B3gFqD9v.js";import"./VIcon-C4B1HlwY.js";import"./size-DClJ0Y2o.js";import"./FSCard-BptRxQKu.js";import"./FSRow-INmIKFdh.js";import"./VProgressCircular-Cb6PuPBj.js";import"./intersectionObserver-84nt5_EF.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-hB7nw8oN.js";import"./index-CDgzm9bu.js";import"./group-BiQ6MY7f.js";import"./VSlideGroupItem-u7UAX1Sr.js";import"./FSSearchField-MRB-Ynd4.js";import"./FSTextField-DHo1n3FT.js";import"./FSBaseField-BlPpywY8.js";import"./useRules-x0QjY4Q1.js";import"./VTextField-CE881Uh_.js";import"./VField-XEOCs5z3.js";import"./transition-Cn4y-kzG.js";import"./VLabel-Csx90f7h.js";import"./VInput-wAcnv9jX.js";import"./density-idTtANSd.js";import"./loader-BQgnoBI3.js";import"./VProgressLinear-BO9FluKC.js";import"./anchor-CHd9m5zH.js";import"./rounded-NYfqmRVi.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-Cc9yRZlY.js";import"./forwardRefs-C-GTDzx5.js";import"./index-B3ZgTeAF.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSimpleTileUI-DyrFMwvX.js";import"./FSIconCard-BXTP3DdZ.js";import"./FSImage-CQlDy3z7.js";import"./FSImageUI-B_tgWAxU.js";import"./VImg-C135ON4i.js";import"./useImages-z_EXNm9S.js";import"./composableFactory-DEM1qMGh.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BJSo7W7H.js";import"./FSTile-CMFUa2S1.js";import"./FSCheckbox-DIpcimJN.js";import"./VCheckboxBtn-BO0NagNC.js";import"./VSelectionControl-Cny4pj_Z.js";import"./index-CDlFKbNm.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./FSEntityCountBadge-CsqxVLy2.js";import"./FSColor-BxaL22Eg.js";import"./badge-D9p4Oj7n.js";import"./base-0_LGUNaf.js";const v=V({name:"FSTileGroupingsList",components:{FSTileList:p,FSGroupingTileUI:u},props:{groupingFilters:{type:Object,required:!1,default:()=>({})},modelValue:{type:Array,required:!1,default:()=>[]},selectable:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(o){const{entities:t,getMany:m,fetching:s}=$();return F(()=>o.groupingFilters,()=>{m(o.groupingFilters)},{immediate:!0}),{props:o,groupings:t,fetching:s,ListDirections:y}}});function w(o,t,m,s,d,D){return h(),C(p,S({items:o.groupings,loading:o.fetching,selectable:o.props.selectable,modelValue:o.props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=e=>o.$emit("update:modelValue",e))},o.$attrs),{"item.tile":T(({item:e,toggleSelect:g,direction:c})=>[G(u,{icon:e.icon,iconColor:e.color,label:e.label,code:e.code,subgroupingCount:e.subgroupingCount,width:c===o.ListDirections.Column?"fill":void 0,selectable:o.props.selectable,modelValue:(o.props.modelValue??[]).includes(e.id),"onUpdate:modelValue":U=>g(e)},null,8,["icon","iconColor","label","code","subgroupingCount","width","selectable","modelValue","onUpdate:modelValue"])]),_:1},16,["items","loading","selectable","modelValue"])}const i=L(v,[["render",w]]),Yo={title:"Core/Components/Lists/Tile Lists/TileGroupingsList",component:i,tags:["autodocs"],argTypes:{...b([p],i),...f(i)}},r={args:{modelValue:[],groupingFilters:{}},render:o=>({components:{FSTileGroupingsList:i},setup(){return{args:o}},template:`
      <FSTileGroupingsList
        v-model:modelValue="args.modelValue"
        v-bind="args"
      />
    `})},Zo=["Default"];var a,l,n;r.parameters={...r.parameters,docs:{...(a=r.parameters)==null?void 0:a.docs,source:{originalSource:`{
  args: {
    modelValue: [],
    groupingFilters: {}
  },
  render: (args) => ({
    components: { FSTileGroupingsList },
    setup() {
      return { args };
    },
    template: \`
      <FSTileGroupingsList
        v-model:modelValue="args.modelValue"
        v-bind="args"
      />
    \`,
  })
}`,...(n=(l=r.parameters)==null?void 0:l.docs)==null?void 0:n.source}}};export{r as Default,Zo as __namedExportsOrder,Yo as default};
