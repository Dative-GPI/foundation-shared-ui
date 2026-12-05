import{a as f,b}from"./properties-Qw-O9fbT.js";import{F as p}from"./FSTileList-BjkcxNie.js";import{aa as V,Q as F,ag as L,ah as C,aj as T,m as S,an as h,b as G}from"./iframe-Cj2ttLEu.js";import{F as u}from"./FSGroupingTileUI-DUNv-g2U.js";import{L as y}from"./lists-Dmp0D7yf.js";import{u as $}from"./useGroupings-YRGaVbxH.js";import"./FSCol-DHHZv121.js";import"./css-DsfpuPmX.js";import"./useBreakpoints-AKP3XcxB.js";import"./FSLoader-B_kONFug.js";import"./useColors-nOdo2XZ2.js";import"./color-Bv9JFTUI.js";import"./elevation-DFd_OhsK.js";import"./FSFadeOut-A_NF1uyt.js";import"./FSSlideGroup-D5elD6ZD.js";import"./FSButtonNextIcon-DHVwtzjq.js";import"./FSButton-rojmkbRL.js";import"./FSRouterLink-BFYwQFcw.js";import"./FSText-CsyEJBoc.js";import"./useSlots-BCLRn2H4.js";import"./FSSpan-DOE4Ga_2.js";import"./FSIcon-BBsQHmYN.js";import"./VIcon-CWaX5SSm.js";import"./size-Bbp2depq.js";import"./FSCard-CxEDYwGB.js";import"./FSRow-BSlmTsCq.js";import"./VProgressCircular-Dhcfg2kl.js";import"./intersectionObserver-Dj6ccKpx.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-DJN6PIG2.js";import"./index-CrqLqI5l.js";import"./group-BBzqqZdw.js";import"./VSlideGroupItem-CAnppEGw.js";import"./FSSearchField-kUVy8Hq2.js";import"./FSTextField-Dg_5M2MH.js";import"./FSBaseField-Dr0Q4XzG.js";import"./useRules-BLoUbczm.js";import"./VTextField-1tIGNa-i.js";import"./VField-CsCQsDzP.js";import"./transition-CN7hegjx.js";import"./VLabel-Cf7YjJ7N.js";import"./VInput-BkF0QTdO.js";import"./density-Dm6Mlz-a.js";import"./loader-Cbg3Y0Vf.js";import"./VProgressLinear-RvPbLduh.js";import"./anchor-CQvTtae8.js";import"./rounded-v9l-in7i.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-tu-Vxr-2.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BbGajGbl.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSimpleTileUI-DDnEHnEw.js";import"./FSIconCard-8pg9lZCK.js";import"./FSImage-mX7pKVD8.js";import"./FSImageUI-DmaRjYyo.js";import"./VImg-CY5Q6A1W.js";import"./useImages-BGG_Z_GW.js";import"./composableFactory-DT0jZi-t.js";import"./base-CmdGny12.js";import"./useAppAuthToken-Cigt_R1y.js";import"./FSTile-B4YIWYrw.js";import"./FSCheckbox-k4OsyMXy.js";import"./VCheckboxBtn-DdyRYrFv.js";import"./VSelectionControl-ZxFsSXB6.js";import"./index-BUVokY3D.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./FSEntityCountBadge-DMrQsi6_.js";import"./FSColor-Bc40D9zx.js";import"./badge-D9p4Oj7n.js";import"./base-Cw0qdHrJ.js";const v=V({name:"FSTileGroupingsList",components:{FSTileList:p,FSGroupingTileUI:u},props:{groupingFilters:{type:Object,required:!1,default:()=>({})},modelValue:{type:Array,required:!1,default:()=>[]},selectable:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(o){const{entities:t,getMany:m,fetching:s}=$();return F(()=>o.groupingFilters,()=>{m(o.groupingFilters)},{immediate:!0}),{props:o,groupings:t,fetching:s,ListDirections:y}}});function w(o,t,m,s,d,D){return h(),C(p,S({items:o.groupings,loading:o.fetching,selectable:o.props.selectable,modelValue:o.props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=e=>o.$emit("update:modelValue",e))},o.$attrs),{"item.tile":T(({item:e,toggleSelect:g,direction:c})=>[G(u,{icon:e.icon,iconColor:e.color,label:e.label,code:e.code,subgroupingCount:e.subgroupingCount,width:c===o.ListDirections.Column?"fill":void 0,selectable:o.props.selectable,modelValue:(o.props.modelValue??[]).includes(e.id),"onUpdate:modelValue":U=>g(e)},null,8,["icon","iconColor","label","code","subgroupingCount","width","selectable","modelValue","onUpdate:modelValue"])]),_:1},16,["items","loading","selectable","modelValue"])}const i=L(v,[["render",w]]),Yo={title:"Core/Components/Lists/Tile Lists/TileGroupingsList",component:i,tags:["autodocs"],argTypes:{...b([p],i),...f(i)}},r={args:{modelValue:[],groupingFilters:{}},render:o=>({components:{FSTileGroupingsList:i},setup(){return{args:o}},template:`
      <FSTileGroupingsList
        v-model:modelValue="args.modelValue"
        v-bind="args"
      />
    `})},Zo=["Default"];var a,n,l;r.parameters={...r.parameters,docs:{...(a=r.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(l=(n=r.parameters)==null?void 0:n.docs)==null?void 0:l.source}}};export{r as Default,Zo as __namedExportsOrder,Yo as default};
