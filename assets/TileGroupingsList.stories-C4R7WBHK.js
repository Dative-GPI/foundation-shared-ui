import{a as f,b}from"./properties-Qw-O9fbT.js";import{F as p}from"./FSTileList-B_UAPjYl.js";import{aa as V,Q as F,af as L,ag as C,ai as T,m as S,am as G,b as h}from"./iframe-CqaQTXhi.js";import{F as u}from"./FSGroupingTileUI-COjQicXl.js";import{L as y}from"./lists-Dmp0D7yf.js";import{u as $}from"./useGroupings-DayWVLM5.js";import"./FSCol-Cwu5D1SH.js";import"./css-CTi5GDz8.js";import"./useBreakpoints-7I0ayDPc.js";import"./FSLoader-Cn4ADndb.js";import"./useColors-CW83VpO0.js";import"./color-uQlCN3pX.js";import"./elevation-DTU_jagA.js";import"./FSFadeOut-TuKQc4Tg.js";import"./FSSlideGroup-DFA1sMf8.js";import"./FSButtonNextIcon-DG0PNbIs.js";import"./FSButton-DCNW1ZiI.js";import"./FSRouterLink-Bcec8x0Q.js";import"./FSText-D37cMHUP.js";import"./useSlots-j8gPBmhn.js";import"./FSSpan-Cigt6HQ5.js";import"./FSIcon-BsqnJI98.js";import"./VIcon-DOwf5xO9.js";import"./size-DyCck3zO.js";import"./FSCard-DJEuwrFk.js";import"./FSRow-KyG-G4t4.js";import"./VProgressCircular-Bj1JBNa6.js";import"./intersectionObserver-BbWUxd57.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-BwcSqDQX.js";import"./index-GbsXjlHU.js";import"./group-CV58SCwO.js";import"./VSlideGroupItem-BrIPr7cD.js";import"./FSSearchField-Wm6K5J4p.js";import"./FSTextField-CyLMPtJU.js";import"./FSBaseField-DvrmTAzk.js";import"./useRules-GoBI7Ym2.js";import"./VTextField-BY6wN4kB.js";import"./VField-2tInPkDC.js";import"./transition-cZksfqAw.js";import"./VLabel-B1MvBBM5.js";import"./VInput-CUxohOSp.js";import"./density-HjwagAH_.js";import"./loader-C-V43v27.js";import"./VProgressLinear-DHTzBir_.js";import"./anchor-ubzqal2j.js";import"./rounded-DuTI7A7b.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-WTYbr8Xj.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Cqbt-H4n.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSimpleTileUI-4MBIhhMn.js";import"./FSIconCard-I8wtYV9R.js";import"./FSImage-BKJEq3zw.js";import"./FSImageUI-BIMNX4JA.js";import"./VImg-Cp6dxyK8.js";import"./useImages-BzI7XPWC.js";import"./composableFactory-BlDK59NH.js";import"./base-CmdGny12.js";import"./useAppAuthToken-C1SkQV_7.js";import"./FSTile-Dw_6_bqO.js";import"./FSCheckbox-rhLLa7bD.js";import"./VCheckboxBtn-CK1eLeOJ.js";import"./VSelectionControl-BuX0H___.js";import"./index-CMGC8Mb5.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./FSEntityCountBadge-CfuhX2XO.js";import"./FSColor-Da43_VVe.js";import"./badge-D9p4Oj7n.js";import"./base-BD9mHHcQ.js";const v=V({name:"FSTileGroupingsList",components:{FSTileList:p,FSGroupingTileUI:u},props:{groupingFilters:{type:Object,required:!1,default:()=>({})},modelValue:{type:Array,required:!1,default:()=>[]},selectable:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(o){const{entities:t,getMany:m,fetching:s}=$();return F(()=>o.groupingFilters,()=>{m(o.groupingFilters)},{immediate:!0}),{props:o,groupings:t,fetching:s,ListDirections:y}}});function w(o,t,m,s,d,D){return G(),C(p,S({items:o.groupings,loading:o.fetching,selectable:o.props.selectable,modelValue:o.props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=e=>o.$emit("update:modelValue",e))},o.$attrs),{"item.tile":T(({item:e,toggleSelect:g,direction:c})=>[h(u,{icon:e.icon,iconColor:e.color,label:e.label,code:e.code,subgroupingCount:e.subgroupingCount,width:c===o.ListDirections.Column?"fill":void 0,selectable:o.props.selectable,modelValue:(o.props.modelValue??[]).includes(e.id),"onUpdate:modelValue":U=>g(e)},null,8,["icon","iconColor","label","code","subgroupingCount","width","selectable","modelValue","onUpdate:modelValue"])]),_:1},16,["items","loading","selectable","modelValue"])}const i=L(v,[["render",w]]),Yo={title:"Core/Components/Lists/Tile Lists/TileGroupingsList",component:i,tags:["autodocs"],argTypes:{...b([p],i),...f(i)}},r={args:{modelValue:[],groupingFilters:{}},render:o=>({components:{FSTileGroupingsList:i},setup(){return{args:o}},template:`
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
