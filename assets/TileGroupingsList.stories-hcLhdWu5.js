import{a as f,b}from"./properties-BMq2UD_t.js";import{F as p}from"./FSTileList-BWqFJDem.js";import{ag as V,R as F,ah as L,ai as C,ak as T,m as S,ao as h,b as G}from"./iframe-Duwswhw1.js";import{F as u}from"./FSGroupingTileUI-CbQ06j-H.js";import{L as y}from"./lists-Dmp0D7yf.js";import{u as $}from"./useGroupings-Bxuv9Mpe.js";import"./FSCol-BiSBu27b.js";import"./css-CLUuspLV.js";import"./useBreakpoints-BpDNi2Pm.js";import"./FSLoader-DqV7sbr1.js";import"./useColors-DsH6avu4.js";import"./color-BQIPoXNI.js";import"./elevation-DG6H6SV0.js";import"./FSFadeOut-TZ1GTwgC.js";import"./FSSlideGroup-UxsJGZ7L.js";import"./FSButtonNextIcon-DaeQYw0n.js";import"./FSButton-D0nSQksc.js";import"./FSRouterLink-BGcZDD54.js";import"./FSText-DXWjq02O.js";import"./useSlots-vaak-Ik_.js";import"./FSSpan-CqXvgxxs.js";import"./FSIcon-BQceSjse.js";import"./VIcon-9wuBKOGH.js";import"./size-Bhstv1GU.js";import"./FSCard-Q5nX02Yp.js";import"./FSRow-CyEp6LcL.js";import"./VProgressCircular-Q6l0bLoG.js";import"./intersectionObserver-Cz50ouP1.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-SuY598zY.js";import"./index-Cg95I4zE.js";import"./group-BSMTx46e.js";import"./VSlideGroupItem-aHuWHHXY.js";import"./FSSearchField-CfaVm4xW.js";import"./FSTextField-Bt1M9K3Q.js";import"./FSBaseField-BIvkxBA2.js";import"./useRules-CDOpGWQI.js";import"./VInput-D4JaZ_2l.js";import"./transition-v4NxO7R3.js";import"./density-CNnMn6h2.js";import"./VTextField-BJSFXvCP.js";import"./VField-0Gtt-igz.js";import"./VLabel-CeWYnHPz.js";import"./loader-DcvH1mj6.js";import"./VProgressLinear-LKwOrG7Q.js";import"./anchor-rHcz60c2.js";import"./rounded-DVdwWEfm.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-B4tgowIR.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BMb19Gtn.js";import"./props-CkbQL5BV.js";import"./FSSimpleTileUI-Dxr-4D9x.js";import"./FSIconCard-B2EDncH1.js";import"./FSImage-CspKCZ63.js";import"./FSImageUI-DhqJa9Xj.js";import"./VImg-rfkyEeN7.js";import"./useImages-DtU1Qufr.js";import"./composableFactory-BqeNWlJv.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CcjkZDRp.js";import"./FSTile-CmJ6mmh5.js";import"./FSCheckbox-uHHks2Mg.js";import"./VCheckboxBtn-Bf4DE2oz.js";import"./VSelectionControl-CoYpBZ7f.js";import"./index-SRdjOBjP.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./preload-helper-Dp1pzeXC.js";import"./FSEntityCountBadge-k0Yjmsr8.js";import"./FSColor-ypuefL5T.js";import"./badge-D9p4Oj7n.js";import"./base-DedxH9DQ.js";const v=V({name:"FSTileGroupingsList",components:{FSTileList:p,FSGroupingTileUI:u},props:{groupingFilters:{type:Object,required:!1,default:()=>({})},modelValue:{type:Array,required:!1,default:()=>[]},selectable:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(o){const{entities:t,getMany:m,fetching:s}=$();return F(()=>o.groupingFilters,()=>{m(o.groupingFilters)},{immediate:!0}),{props:o,groupings:t,fetching:s,ListDirections:y}}});function w(o,t,m,s,d,D){return h(),C(p,S({items:o.groupings,loading:o.fetching,selectable:o.props.selectable,modelValue:o.props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=e=>o.$emit("update:modelValue",e))},o.$attrs),{"item.tile":T(({item:e,toggleSelect:g,direction:c})=>[G(u,{icon:e.icon,iconColor:e.color,label:e.label,code:e.code,subgroupingCount:e.subgroupingCount,width:c===o.ListDirections.Column?"fill":void 0,selectable:o.props.selectable,modelValue:(o.props.modelValue??[]).includes(e.id),"onUpdate:modelValue":U=>g(e)},null,8,["icon","iconColor","label","code","subgroupingCount","width","selectable","modelValue","onUpdate:modelValue"])]),_:1},16,["items","loading","selectable","modelValue"])}const i=L(v,[["render",w]]),Zo={title:"Core/Components/Lists/Tile Lists/TileGroupingsList",component:i,tags:["autodocs"],argTypes:{...b([p],i),...f(i)}},r={args:{modelValue:[],groupingFilters:{}},render:o=>({components:{FSTileGroupingsList:i},setup(){return{args:o}},template:`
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
