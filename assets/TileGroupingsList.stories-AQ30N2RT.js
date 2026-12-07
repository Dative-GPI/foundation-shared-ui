import{a as f,b}from"./properties-BMq2UD_t.js";import{F as p}from"./FSTileList-hCsN2GBN.js";import{ag as V,R as F,ah as L,ai as C,ak as T,m as S,ao as h,b as G}from"./iframe-Dq1Ehh4q.js";import{F as u}from"./FSGroupingTileUI-DQkayUNR.js";import{L as y}from"./lists-Dmp0D7yf.js";import{u as $}from"./useGroupings-D8vPGXEs.js";import"./FSCol-DCvxQM3q.js";import"./css-B9V64UKu.js";import"./useBreakpoints-DSuMSXmM.js";import"./FSLoader-C8EXawyW.js";import"./useColors-DxKxWZRM.js";import"./color-C6JC4OL3.js";import"./elevation-DRsS3IpH.js";import"./FSFadeOut-BYrK3E-v.js";import"./FSSlideGroup-DeDkKPC5.js";import"./FSButtonNextIcon-Db_BwwZw.js";import"./FSButton-D-jQhIIy.js";import"./FSRouterLink-D8AawwqJ.js";import"./FSText-LAMX95Ai.js";import"./useSlots-BgZlUOGR.js";import"./FSSpan-Cl21WZfD.js";import"./FSIcon-BmVDCr68.js";import"./VIcon-aOXE7672.js";import"./size-Drv_KcCh.js";import"./FSCard-Clo5ybFh.js";import"./FSRow-DCXGlgzb.js";import"./VProgressCircular-inKIda1-.js";import"./intersectionObserver-BG2eFXjj.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-Bwy46KNo.js";import"./index-Bnthc0We.js";import"./group-D1avFdnx.js";import"./VSlideGroupItem-Ce1r3ksy.js";import"./FSSearchField-QolVaZ3r.js";import"./FSTextField-BY01MaMW.js";import"./FSBaseField-SQ7FYpq6.js";import"./useRules-TualVcx4.js";import"./VInput-Df3DLbaP.js";import"./transition-CRPs7TJ0.js";import"./density-RscNfGJd.js";import"./VTextField-BIybgdjo.js";import"./VField-B9oxpiEF.js";import"./VLabel-Fj21kCeb.js";import"./loader-BD12PpZ3.js";import"./VProgressLinear-ApTqAWDa.js";import"./anchor-Blcq0h28.js";import"./rounded-BXJJwnBn.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-3hTfohez.js";import"./forwardRefs-C-GTDzx5.js";import"./index-DR_ZhA5S.js";import"./props-CkbQL5BV.js";import"./FSSimpleTileUI-C0LpdQS3.js";import"./FSIconCard-B8zE3oja.js";import"./FSImage-CWY5aIRr.js";import"./FSImageUI-DI8j9GSZ.js";import"./VImg-B1d_uma7.js";import"./useImages-OcZxsXJT.js";import"./composableFactory-Dx2oMZtY.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DwNNfRcv.js";import"./FSTile-CjfnwC_3.js";import"./FSCheckbox-Cc0AQpPQ.js";import"./VCheckboxBtn-B9BQsQ8L.js";import"./VSelectionControl-CxLpy4f5.js";import"./index-ClEsxbkz.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./preload-helper-Dp1pzeXC.js";import"./FSEntityCountBadge-CZFGBqtk.js";import"./FSColor-B4axZ8xz.js";import"./badge-D9p4Oj7n.js";import"./base-6IIJyVbA.js";const v=V({name:"FSTileGroupingsList",components:{FSTileList:p,FSGroupingTileUI:u},props:{groupingFilters:{type:Object,required:!1,default:()=>({})},modelValue:{type:Array,required:!1,default:()=>[]},selectable:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(o){const{entities:t,getMany:m,fetching:s}=$();return F(()=>o.groupingFilters,()=>{m(o.groupingFilters)},{immediate:!0}),{props:o,groupings:t,fetching:s,ListDirections:y}}});function w(o,t,m,s,d,D){return h(),C(p,S({items:o.groupings,loading:o.fetching,selectable:o.props.selectable,modelValue:o.props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=e=>o.$emit("update:modelValue",e))},o.$attrs),{"item.tile":T(({item:e,toggleSelect:g,direction:c})=>[G(u,{icon:e.icon,iconColor:e.color,label:e.label,code:e.code,subgroupingCount:e.subgroupingCount,width:c===o.ListDirections.Column?"fill":void 0,selectable:o.props.selectable,modelValue:(o.props.modelValue??[]).includes(e.id),"onUpdate:modelValue":U=>g(e)},null,8,["icon","iconColor","label","code","subgroupingCount","width","selectable","modelValue","onUpdate:modelValue"])]),_:1},16,["items","loading","selectable","modelValue"])}const i=L(v,[["render",w]]),Zo={title:"Core/Components/Lists/Tile Lists/TileGroupingsList",component:i,tags:["autodocs"],argTypes:{...b([p],i),...f(i)}},r={args:{modelValue:[],groupingFilters:{}},render:o=>({components:{FSTileGroupingsList:i},setup(){return{args:o}},template:`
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
