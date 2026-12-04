import{a as V,b as F}from"./properties-Qw-O9fbT.js";import{F as u}from"./FSTileList-EGq5M0iz.js";import{ad as T,Q as L,ae as S,af as C,ah as $,m as G,al as s,am as h,b as v}from"./iframe-BA_5j3Yx.js";import{F as y}from"./FSGroupingTileUI-DCsKIWEN.js";import{L as U}from"./lists-Dmp0D7yf.js";import{u as w}from"./useGroupings-Bap7a08m.js";import"./FSCol-DsQBcOF1.js";import"./css-BG3pk8St.js";import"./useBreakpoints-D9vy3l3Y.js";import"./FSLoader-B5BUhDEP.js";import"./useColors-DoMEMiiA.js";import"./color-D0naL10Y.js";import"./elevation-ElXkXt10.js";import"./FSFadeOut-D_aY6XOv.js";import"./FSSlideGroup-COLyeAiC.js";import"./FSButtonNextIcon-CtpdBpVC.js";import"./FSButton-KNHNJCt6.js";import"./FSRouterLink-BYy7ekAH.js";import"./FSText-D7oq31NB.js";import"./useSlots-198ZAz2t.js";import"./FSSpan-B4FaiMu-.js";import"./FSIcon-VHWSg40z.js";import"./VIcon-cOSes0AN.js";import"./size-CIMC8sfB.js";import"./FSCard-lj7OQw6v.js";import"./FSRow-DXg4tkDj.js";import"./VProgressCircular-C_aG1KR6.js";import"./intersectionObserver-BPbDnlb2.js";import"./VSlideGroup-BLW3G-H1.js";import"./index-BKzF_qPE.js";import"./group-DfpjW3zB.js";import"./VSlideGroupItem-LwcG536P.js";import"./FSSearchField-Bth37n9l.js";import"./FSTextField-CfNRjohq.js";import"./FSBaseField-BqsZ3yfA.js";import"./useRules-ilGMijOd.js";import"./VTextField-9mVyUoo_.js";import"./VField-D-JQiGZd.js";import"./transition-D8CuXEPr.js";import"./VLabel-ClZrJ-dm.js";import"./VInput-PIBurckS.js";import"./density-CwoznOpw.js";import"./loader-N-DgLuGw.js";import"./VProgressLinear-5SaN0y5Y.js";import"./anchor-BH1qGRT6.js";import"./rounded-FgSGa9rN.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-B9PItuzT.js";import"./forwardRefs-C-GTDzx5.js";import"./index-B8NMjeEA.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSimpleTileUI-DPxe8CKq.js";import"./FSIconCard-DsBLk_nT.js";import"./FSImage-DxHm_23s.js";import"./FSImageUI-DgYYMmJh.js";import"./VImg-NchEJ6yF.js";import"./useImages-aekmuIAw.js";import"./composableFactory-dL1w0j3x.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BVH0TQsE.js";import"./FSTile-BhscJEnC.js";import"./FSCheckbox-f3s3G2KI.js";import"./VCheckboxBtn-CMcM03Ph.js";import"./VSelectionControl-0IHuryyM.js";import"./index-CMzvHKHp.js";import"./filter-C1K_d8Vd.js";import"./FSEntityCountBadge-BC3j5yPw.js";import"./FSColor-DO32_W6-.js";import"./badge-D9p4Oj7n.js";import"./base-D9UyQI5D.js";const D=T({name:"FSTileGroupingsList",components:{FSTileList:u,FSGroupingTileUI:y},props:{groupingFilters:{type:Object,required:!1,default:()=>({})},modelValue:{type:Array,required:!1,default:()=>[]},selectable:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(o){const{entities:t,getMany:p,fetching:m}=w();return L(()=>o.groupingFilters,()=>{p(o.groupingFilters)},{immediate:!0}),{groupings:t,fetching:m,ListDirections:U}}});function _(o,t,p,m,d,q){const g=s("FSGroupingTileUI"),c=s("FSTileList");return h(),C(c,G({items:o.groupings,loading:o.fetching,selectable:o.$props.selectable,modelValue:o.$props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=e=>o.$emit("update:modelValue",e))},o.$attrs),{"item.tile":$(({item:e,toggleSelect:f,direction:b})=>[v(g,{icon:e.icon,iconColor:e.color,label:e.label,code:e.code,subgroupingCount:e.subgroupingCount,width:b===o.ListDirections.Column?"fill":void 0,selectable:o.$props.selectable,modelValue:(o.$props.modelValue??[]).includes(e.id),"onUpdate:modelValue":B=>f(e)},null,8,["icon","iconColor","label","code","subgroupingCount","width","selectable","modelValue","onUpdate:modelValue"])]),_:1},16,["items","loading","selectable","modelValue"])}const i=S(D,[["render",_]]),Yo={title:"Core/Components/Lists/Tile Lists/TileGroupingsList",component:i,tags:["autodocs"],argTypes:{...F([u],i),...V(i)}},r={args:{modelValue:[],groupingFilters:{}},render:o=>({components:{FSTileGroupingsList:i},setup(){return{args:o}},template:`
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
