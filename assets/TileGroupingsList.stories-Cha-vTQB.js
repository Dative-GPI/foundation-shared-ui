import{a as f,b}from"./properties-BMq2UD_t.js";import{F as p}from"./FSTileList-D8mVZ2iP.js";import{af as V,R as F,ak as L,al as C,an as T,m as S,ar as G,b as h}from"./iframe-B2tmmtrZ.js";import{F as u}from"./FSGroupingTileUI-BK0dNFH1.js";import{L as y}from"./lists-Dmp0D7yf.js";import{u as $}from"./useGroupings-BoJMK7mK.js";import"./FSCol-BZAyVGY5.js";import"./css-CxUcJr3i.js";import"./useBreakpoints-BgKkZEs2.js";import"./FSLoader-BXQ5aJwA.js";import"./useColors-CjOonG2V.js";import"./color-e2DXD-Yc.js";import"./elevation-DWJKMoZ7.js";import"./FSFadeOut-Di6Qmclo.js";import"./FSSlideGroup-BTJPcOjB.js";import"./FSButtonNextIcon-CDmmtWzf.js";import"./FSButton-D42lPUoY.js";import"./FSRouterLink-DeouOJ8A.js";import"./FSText-CKBDuNBO.js";import"./useSlots-DjUAJY28.js";import"./FSSpan-TFmrMckI.js";import"./FSIcon-NesiT0Qb.js";import"./VIcon-CL07pHB2.js";import"./size-IRir-LdZ.js";import"./FSCard-DYwToATe.js";import"./FSRow-D6vQm9fv.js";import"./VProgressCircular-B96aqRDH.js";import"./intersectionObserver-BrlPWFk0.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-CNkDJRUT.js";import"./index-D3lThSxs.js";import"./group-B7j21ldN.js";import"./VSlideGroupItem-C9jrYm6-.js";import"./FSSearchField-RcUmrG4u.js";import"./FSTextField-BBgF_lrl.js";import"./FSBaseField-53jy7ulj.js";import"./useRules-0auqTLxy.js";import"./VInput-BF5cV1lj.js";import"./transition-DaW3Ir8g.js";import"./density-B3qsT9f1.js";import"./VTextField-B3aleaPU.js";import"./VField-DbBXeuEM.js";import"./VLabel-Bp3pqAvw.js";import"./loader-SqxN3W3c.js";import"./VProgressLinear-D3TGtgUr.js";import"./anchor-Bog-mXrk.js";import"./rounded-B7yX6N47.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-BhzperQm.js";import"./forwardRefs-C-GTDzx5.js";import"./index-C2k4QwqR.js";import"./props-CkbQL5BV.js";import"./FSSimpleTileUI-lfJOmTAv.js";import"./FSIconCard-CRzswqEW.js";import"./FSImage-C5W0vTT8.js";import"./FSImageUI-DiODbibW.js";import"./VImg-Dvfij_oL.js";import"./useImages-BqPF1--l.js";import"./composableFactory-63nSY6qm.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DaMCK_pC.js";import"./FSTile-BNHT3MDw.js";import"./FSCheckbox-x2EOW7iB.js";import"./VCheckboxBtn-BjqlMOF8.js";import"./VSelectionControl-DGtVOC7r.js";import"./index-D_wKekIb.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./preload-helper-Dp1pzeXC.js";import"./FSEntityCountBadge-CklQGwos.js";import"./FSColor-CkVIJ4yh.js";import"./badge-D9p4Oj7n.js";import"./base-DQF4Nuhs.js";const v=V({name:"FSTileGroupingsList",components:{FSTileList:p,FSGroupingTileUI:u},props:{groupingFilters:{type:Object,required:!1,default:()=>({})},modelValue:{type:Array,required:!1,default:()=>[]},selectable:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(o){const{entities:r,getMany:m,fetching:s}=$();return F(()=>o.groupingFilters,()=>{m(o.groupingFilters)},{immediate:!0}),{props:o,groupings:r,fetching:s,ListDirections:y}}});function w(o,r,m,s,d,D){return G(),C(p,S({items:o.groupings,loading:o.fetching,selectable:o.props.selectable,modelValue:o.props.modelValue,"onUpdate:modelValue":r[0]||(r[0]=e=>o.$emit("update:modelValue",e))},o.$attrs),{"item.tile":T(({item:e,toggleSelect:g,direction:c})=>[h(u,{icon:e.icon,iconColor:e.color,label:e.label,code:e.code,subgroupingCount:e.subgroupingCount,width:c===o.ListDirections.Column?"fill":void 0,selectable:o.props.selectable,modelValue:(o.props.modelValue??[]).includes(e.id),"onUpdate:modelValue":U=>g(e)},null,8,["icon","iconColor","label","code","subgroupingCount","width","selectable","modelValue","onUpdate:modelValue"])]),_:1},16,["items","loading","selectable","modelValue"])}const i=L(v,[["render",w]]),Zo={title:"Core/Components/Lists/Tile Lists/TileGroupingsList",component:i,tags:["autodocs"],argTypes:{...b([p],i),...f(i)}},t={args:{modelValue:[],groupingFilters:{}},render:o=>({components:{FSTileGroupingsList:i},setup(){return{args:o}},template:`
      <FSTileGroupingsList
        v-model:modelValue="args.modelValue"
        v-bind="args"
      />
    `})},_o=["Default"];var a,l,n;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(n=(l=t.parameters)==null?void 0:l.docs)==null?void 0:n.source}}};export{t as Default,_o as __namedExportsOrder,Zo as default};
