import{a as f,b}from"./properties-BMq2UD_t.js";import{F as p}from"./FSTileList-DZGMBFSx.js";import{ag as V,R as F,ah as L,ai as C,ak as T,m as S,ao as h,b as G}from"./iframe-BuabV4aR.js";import{F as u}from"./FSGroupingTileUI-CukBJN3k.js";import{L as y}from"./lists-Dmp0D7yf.js";import{u as $}from"./useGroupings-BRyFW5C_.js";import"./FSCol-6ZnQ5Nna.js";import"./css-Ct5Cx4CD.js";import"./useBreakpoints-CHtCcuGl.js";import"./FSLoader-BORkIKyP.js";import"./useColors-Bp5teqI9.js";import"./color-B3ryLaME.js";import"./elevation-liCdYPpd.js";import"./FSFadeOut-iCdwo-OR.js";import"./FSSlideGroup-SnMnfEel.js";import"./FSButtonNextIcon-YKzAWwHP.js";import"./FSButton-D5PQo3XK.js";import"./FSRouterLink-DpY-GFvn.js";import"./FSText-DyAHu9ZO.js";import"./useSlots-CXGi5-BT.js";import"./FSSpan-P1VVDxmF.js";import"./FSIcon-L7xyclwD.js";import"./VIcon-CYeE684j.js";import"./size-CgWW4P6j.js";import"./FSCard-3HVhtEPx.js";import"./FSRow-YYPS-wX9.js";import"./VProgressCircular-CEAjdkQu.js";import"./intersectionObserver-BGzEi87u.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-CuFLQqvZ.js";import"./index-C-StIGJx.js";import"./group-BZuwE2X-.js";import"./VSlideGroupItem-FCjQIsfv.js";import"./FSSearchField-qvjVInh3.js";import"./FSTextField-BJ2yJvo3.js";import"./FSBaseField-DyliRPQz.js";import"./useRules-FU8jjCOW.js";import"./VInput-ClyGyYdF.js";import"./transition-zQ425ypI.js";import"./density-CJI9eDgw.js";import"./VTextField-C0T9Y9yl.js";import"./VField-Cv8QMa1C.js";import"./VLabel-DfLRbPfk.js";import"./loader-eTP3Sk_s.js";import"./VProgressLinear-dWLqZRoJ.js";import"./anchor-0sdB4fbN.js";import"./rounded-CqJzQq8w.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DuDdkhb4.js";import"./forwardRefs-C-GTDzx5.js";import"./index-LqNL-8N0.js";import"./props-CkbQL5BV.js";import"./FSSimpleTileUI-BKx5odvO.js";import"./FSIconCard-BjetUAaT.js";import"./FSImage-C1iyWyP8.js";import"./FSImageUI-DEyxKC_q.js";import"./VImg-DWFuitYq.js";import"./useImages-B_xN8QwN.js";import"./composableFactory-CfbOSGvi.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CqtsMFxQ.js";import"./FSTile-vRHlVrvi.js";import"./FSCheckbox-DYrBPLe7.js";import"./VCheckboxBtn-Djif_M78.js";import"./VSelectionControl-B7jD6uXJ.js";import"./index-CIX_40UB.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./preload-helper-Dp1pzeXC.js";import"./FSEntityCountBadge-BWmxYjar.js";import"./FSColor-DW080F96.js";import"./badge-D9p4Oj7n.js";import"./base-Casr_G12.js";const v=V({name:"FSTileGroupingsList",components:{FSTileList:p,FSGroupingTileUI:u},props:{groupingFilters:{type:Object,required:!1,default:()=>({})},modelValue:{type:Array,required:!1,default:()=>[]},selectable:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(o){const{entities:t,getMany:m,fetching:s}=$();return F(()=>o.groupingFilters,()=>{m(o.groupingFilters)},{immediate:!0}),{props:o,groupings:t,fetching:s,ListDirections:y}}});function w(o,t,m,s,d,D){return h(),C(p,S({items:o.groupings,loading:o.fetching,selectable:o.props.selectable,modelValue:o.props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=e=>o.$emit("update:modelValue",e))},o.$attrs),{"item.tile":T(({item:e,toggleSelect:g,direction:c})=>[G(u,{icon:e.icon,iconColor:e.color,label:e.label,code:e.code,subgroupingCount:e.subgroupingCount,width:c===o.ListDirections.Column?"fill":void 0,selectable:o.props.selectable,modelValue:(o.props.modelValue??[]).includes(e.id),"onUpdate:modelValue":U=>g(e)},null,8,["icon","iconColor","label","code","subgroupingCount","width","selectable","modelValue","onUpdate:modelValue"])]),_:1},16,["items","loading","selectable","modelValue"])}const i=L(v,[["render",w]]),Zo={title:"Core/Components/Lists/Tile Lists/TileGroupingsList",component:i,tags:["autodocs"],argTypes:{...b([p],i),...f(i)}},r={args:{modelValue:[],groupingFilters:{}},render:o=>({components:{FSTileGroupingsList:i},setup(){return{args:o}},template:`
      <FSTileGroupingsList
        v-model:modelValue="args.modelValue"
        v-bind="args"
      />
    `})},_o=["Default"];var a,l,n;r.parameters={...r.parameters,docs:{...(a=r.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(n=(l=r.parameters)==null?void 0:l.docs)==null?void 0:n.source}}};export{r as Default,_o as __namedExportsOrder,Zo as default};
