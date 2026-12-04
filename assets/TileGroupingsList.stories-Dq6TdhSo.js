import{a as V,b as F}from"./properties-Qw-O9fbT.js";import{F as u}from"./FSTileList-BP83Y70l.js";import{ad as T,Q as L,ae as S,af as C,ah as $,m as G,al as s,am as h,b as v}from"./iframe-DXtIDDGi.js";import{F as y}from"./FSGroupingTileUI-B5qZkab4.js";import{L as U}from"./lists-Dmp0D7yf.js";import{u as w}from"./useGroupings-DgYZ5ls1.js";import"./FSCol-Xbj7V-5e.js";import"./css-J5INed-7.js";import"./useBreakpoints-NU2m1vFX.js";import"./FSLoader-BTXtLmr3.js";import"./useColors-DbidNPa-.js";import"./color-CiZNKEHW.js";import"./elevation-BvyDh-WW.js";import"./FSFadeOut-Ch8GedMV.js";import"./FSSlideGroup-BPOte5xP.js";import"./FSButtonNextIcon-BF_SISD9.js";import"./FSButton-k88LjDrh.js";import"./FSRouterLink-CJmS8FXl.js";import"./FSText-CvrXZ9l8.js";import"./useSlots-DAYNJ7Da.js";import"./FSSpan-Bp9Bjgpc.js";import"./FSIcon-DgFNltrl.js";import"./VIcon-CWz0YBAd.js";import"./size-BYy0uziP.js";import"./FSCard-C4Y7iaLs.js";import"./FSRow-BXvpFw5b.js";import"./VProgressCircular-C78jtxRu.js";import"./intersectionObserver-DE_1t0jw.js";import"./VSlideGroup-D9-qW5T3.js";import"./index-KqrmgjWc.js";import"./group-CNg0JH4X.js";import"./VSlideGroupItem-CsKMfk6q.js";import"./FSSearchField-D2zdwnAE.js";import"./FSTextField-ucnxP3l7.js";import"./FSBaseField-CicpQd_5.js";import"./useRules-A47m6nC8.js";import"./VTextField-Dn2cPFL2.js";import"./VField-D0HKL7t8.js";import"./transition-9tt8Ko_E.js";import"./VLabel-rvESlPiW.js";import"./VInput-B-gvObcH.js";import"./density-DjRrwrpK.js";import"./loader-B4YLcC0o.js";import"./VProgressLinear-gGu_iJU0.js";import"./anchor-DI7QqZxQ.js";import"./rounded-CS5t-qw8.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DH5p6Q02.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Cb9y5HRs.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSimpleTileUI-CKNwu7x6.js";import"./FSIconCard-DLsngm4R.js";import"./FSImage-CAkssBKK.js";import"./FSImageUI-C_gZhTtO.js";import"./VImg-D62Dk3q8.js";import"./useImages-NPpbNHzx.js";import"./composableFactory-BFCuaLUG.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BVY363Lb.js";import"./FSTile-jSQqY7e2.js";import"./FSCheckbox-B9B1ZIkD.js";import"./VCheckboxBtn-C0FTrVqY.js";import"./VSelectionControl-ByepaX_0.js";import"./index-Dphu82nd.js";import"./filter-C1K_d8Vd.js";import"./FSEntityCountBadge-DfljBLOj.js";import"./FSColor-CsumtYcT.js";import"./badge-D9p4Oj7n.js";import"./base-DN2r4D2v.js";const D=T({name:"FSTileGroupingsList",components:{FSTileList:u,FSGroupingTileUI:y},props:{groupingFilters:{type:Object,required:!1,default:()=>({})},modelValue:{type:Array,required:!1,default:()=>[]},selectable:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(o){const{entities:t,getMany:p,fetching:m}=w();return L(()=>o.groupingFilters,()=>{p(o.groupingFilters)},{immediate:!0}),{groupings:t,fetching:m,ListDirections:U}}});function _(o,t,p,m,d,q){const g=s("FSGroupingTileUI"),c=s("FSTileList");return h(),C(c,G({items:o.groupings,loading:o.fetching,selectable:o.$props.selectable,modelValue:o.$props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=e=>o.$emit("update:modelValue",e))},o.$attrs),{"item.tile":$(({item:e,toggleSelect:f,direction:b})=>[v(g,{icon:e.icon,iconColor:e.color,label:e.label,code:e.code,subgroupingCount:e.subgroupingCount,width:b===o.ListDirections.Column?"fill":void 0,selectable:o.$props.selectable,modelValue:(o.$props.modelValue??[]).includes(e.id),"onUpdate:modelValue":B=>f(e)},null,8,["icon","iconColor","label","code","subgroupingCount","width","selectable","modelValue","onUpdate:modelValue"])]),_:1},16,["items","loading","selectable","modelValue"])}const i=S(D,[["render",_]]),Yo={title:"Core/Components/Lists/Tile Lists/TileGroupingsList",component:i,tags:["autodocs"],argTypes:{...F([u],i),...V(i)}},r={args:{modelValue:[],groupingFilters:{}},render:o=>({components:{FSTileGroupingsList:i},setup(){return{args:o}},template:`
      <FSTileGroupingsList
        v-model:modelValue="args.modelValue"
        v-bind="args"
      />
    `})},Zo=["Default"];var n,l,a;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(a=(l=r.parameters)==null?void 0:l.docs)==null?void 0:a.source}}};export{r as Default,Zo as __namedExportsOrder,Yo as default};
