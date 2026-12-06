import{a as f,b}from"./properties-Bh9z9y1n.js";import{F as p}from"./FSTileList-CGo7G8nj.js";import{ag as V,R as F,ah as L,ai as C,ak as T,m as S,ao as h,b as G}from"./iframe-BH4-ANPI.js";import{F as u}from"./FSGroupingTileUI-CFbw3_bf.js";import{L as y}from"./lists-Dmp0D7yf.js";import{u as $}from"./useGroupings-BDZ_jHox.js";import"./FSCol-DN5hATBE.js";import"./css-veo0I_SR.js";import"./useBreakpoints-C_4cc6EY.js";import"./FSLoader-DQw6XwiG.js";import"./useColors-b9iW5NUu.js";import"./color-CVWm3h_d.js";import"./elevation-D74fCQWm.js";import"./FSFadeOut-D8HC-V5G.js";import"./FSSlideGroup-DVZUJeyr.js";import"./FSButtonNextIcon-DkBBy9zh.js";import"./FSButton-DJyeefwW.js";import"./FSRouterLink-E2Jh4vVX.js";import"./FSText-D6D59gb_.js";import"./useSlots-DXLDqfrS.js";import"./FSSpan-BL9yI-eD.js";import"./FSIcon-BychSWsL.js";import"./VIcon-0QF0XkUq.js";import"./size-BHwM4Oob.js";import"./FSCard-BXDuTvED.js";import"./FSRow-CYsqV3ei.js";import"./VProgressCircular-C61OlY_a.js";import"./intersectionObserver-DaRZEz1_.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-zbbZ3Arp.js";import"./index-B-Qutnfi.js";import"./group-BP4wtDAl.js";import"./VSlideGroupItem-CxYvpGOv.js";import"./FSSearchField-gHvTFjKN.js";import"./FSTextField-B_RoYreF.js";import"./FSBaseField-PjyyTPcu.js";import"./useRules-BvF8CjO6.js";import"./VInput-CPA_bpAY.js";import"./transition-DVqul4Lb.js";import"./density-ByJsg2Df.js";import"./VTextField-BKmxq8Su.js";import"./VField-CLgoD6OQ.js";import"./VLabel-B2MRPALN.js";import"./loader-DjrS8I41.js";import"./VProgressLinear-BCLY0ADM.js";import"./anchor-kKhaUkDv.js";import"./rounded-Bn7wwJ26.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DbarXfNY.js";import"./forwardRefs-C-GTDzx5.js";import"./index-TzuLTxkm.js";import"./props-CkbQL5BV.js";import"./FSSimpleTileUI-CSxUdLyI.js";import"./FSIconCard-C_0Ze-Bb.js";import"./FSImage-Bilcf2am.js";import"./FSImageUI-B_TMEzHp.js";import"./VImg-CLc_QuuD.js";import"./useImages-D2UVarp7.js";import"./composableFactory-C-_zaoeK.js";import"./base-CmdGny12.js";import"./useAppAuthToken-Bzl0hGiK.js";import"./FSTile-B9WV7c2o.js";import"./FSCheckbox--LTy2tYt.js";import"./VCheckboxBtn-D_5uOXkd.js";import"./VSelectionControl-CeGilEh2.js";import"./index-DWfEsNbz.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./preload-helper-Dp1pzeXC.js";import"./FSEntityCountBadge-DwHJeA5-.js";import"./FSColor-CU2ftEzs.js";import"./badge-D9p4Oj7n.js";import"./base-Una2ec1U.js";const v=V({name:"FSTileGroupingsList",components:{FSTileList:p,FSGroupingTileUI:u},props:{groupingFilters:{type:Object,required:!1,default:()=>({})},modelValue:{type:Array,required:!1,default:()=>[]},selectable:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(o){const{entities:t,getMany:m,fetching:s}=$();return F(()=>o.groupingFilters,()=>{m(o.groupingFilters)},{immediate:!0}),{props:o,groupings:t,fetching:s,ListDirections:y}}});function w(o,t,m,s,d,D){return h(),C(p,S({items:o.groupings,loading:o.fetching,selectable:o.props.selectable,modelValue:o.props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=e=>o.$emit("update:modelValue",e))},o.$attrs),{"item.tile":T(({item:e,toggleSelect:g,direction:c})=>[G(u,{icon:e.icon,iconColor:e.color,label:e.label,code:e.code,subgroupingCount:e.subgroupingCount,width:c===o.ListDirections.Column?"fill":void 0,selectable:o.props.selectable,modelValue:(o.props.modelValue??[]).includes(e.id),"onUpdate:modelValue":U=>g(e)},null,8,["icon","iconColor","label","code","subgroupingCount","width","selectable","modelValue","onUpdate:modelValue"])]),_:1},16,["items","loading","selectable","modelValue"])}const i=L(v,[["render",w]]),Zo={title:"Core/Components/Lists/Tile Lists/TileGroupingsList",component:i,tags:["autodocs"],argTypes:{...b([p],i),...f(i)}},r={args:{modelValue:[],groupingFilters:{}},render:o=>({components:{FSTileGroupingsList:i},setup(){return{args:o}},template:`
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
