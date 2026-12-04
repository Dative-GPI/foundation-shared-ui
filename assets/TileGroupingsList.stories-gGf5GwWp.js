import{a as V,b as F}from"./properties-Qw-O9fbT.js";import{F as u}from"./FSTileList-DBKE4R6w.js";import{af as T,Q as L,ag as S,ah as C,aj as $,m as G,an as s,ao as h,b as v}from"./iframe-Mi2eNX2m.js";import{F as y}from"./FSGroupingTileUI-DdvPVB8m.js";import{L as U}from"./lists-Dmp0D7yf.js";import{u as w}from"./useGroupings-RUog7y0n.js";import"./FSCol-BOD_w1bJ.js";import"./css-CPtEQI-m.js";import"./useBreakpoints-C_woxSra.js";import"./FSLoader-Bh-xRumn.js";import"./useColors-ID7wYEyi.js";import"./color-D0eHgHfR.js";import"./elevation-DkMsEqSF.js";import"./FSFadeOut-BFFTSpvg.js";import"./FSSlideGroup-CbOkHVP7.js";import"./FSButtonNextIcon-CECgl4fe.js";import"./FSButton-AWxWEMZe.js";import"./FSRouterLink-rgKTqnzA.js";import"./FSText-nAnQandJ.js";import"./useSlots-SJVUhN_d.js";import"./FSSpan-BB0fkNzc.js";import"./FSIcon-y6WkFsx5.js";import"./VIcon-CALWg0qU.js";import"./size-Me_OVGVz.js";import"./FSCard-Bi3yHnRH.js";import"./FSRow-DwHOXwQy.js";import"./VProgressCircular-BxvNHW1P.js";import"./intersectionObserver-CjPH3Pov.js";import"./VSlideGroup-Ojf8MK3G.js";import"./index-DzpMdIL-.js";import"./group-1Segt5IE.js";import"./VSlideGroupItem-De83fOls.js";import"./FSSearchField-DEKxMiYQ.js";import"./FSTextField-D4hvv6fX.js";import"./FSBaseField-hVnOEn1q.js";import"./useRules-C18I3UL8.js";import"./VTextField--2PEycw0.js";import"./VField-J2ehurFp.js";import"./transition-Bz-WQG0V.js";import"./VLabel-USvNaPl3.js";import"./VInput-FfklJrH8.js";import"./density-DwCNQOys.js";import"./loader-hGVh0Fuq.js";import"./VProgressLinear-CG-KPv0d.js";import"./anchor-q-uUiDsq.js";import"./rounded-SLYbuqW-.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-D61k8P8W.js";import"./forwardRefs-C-GTDzx5.js";import"./index-KutvwFBR.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSimpleTileUI-DqoI4nFa.js";import"./FSIconCard-wnOITo50.js";import"./FSImage-CbzcFN-0.js";import"./FSImageUI-Qppxf8Be.js";import"./VImg-B6n46JUy.js";import"./useImages-Dg9_lXRg.js";import"./composableFactory-BBkt5JTg.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DCeUWmCy.js";import"./FSTile-CVnAWut0.js";import"./FSCheckbox-DJYKeBtY.js";import"./VCheckboxBtn-BghAVlKL.js";import"./VSelectionControl-BpvRzSPh.js";import"./index-Ds3Rk0Uz.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./FSEntityCountBadge-D6fI6GMt.js";import"./FSColor-D29Arfv8.js";import"./badge-D9p4Oj7n.js";import"./base-BYKcgPof.js";const D=T({name:"FSTileGroupingsList",components:{FSTileList:u,FSGroupingTileUI:y},props:{groupingFilters:{type:Object,required:!1,default:()=>({})},modelValue:{type:Array,required:!1,default:()=>[]},selectable:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(o){const{entities:t,getMany:p,fetching:m}=w();return L(()=>o.groupingFilters,()=>{p(o.groupingFilters)},{immediate:!0}),{groupings:t,fetching:m,ListDirections:U}}});function _(o,t,p,m,d,q){const g=s("FSGroupingTileUI"),c=s("FSTileList");return h(),C(c,G({items:o.groupings,loading:o.fetching,selectable:o.$props.selectable,modelValue:o.$props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=e=>o.$emit("update:modelValue",e))},o.$attrs),{"item.tile":$(({item:e,toggleSelect:f,direction:b})=>[v(g,{icon:e.icon,iconColor:e.color,label:e.label,code:e.code,subgroupingCount:e.subgroupingCount,width:b===o.ListDirections.Column?"fill":void 0,selectable:o.$props.selectable,modelValue:(o.$props.modelValue??[]).includes(e.id),"onUpdate:modelValue":B=>f(e)},null,8,["icon","iconColor","label","code","subgroupingCount","width","selectable","modelValue","onUpdate:modelValue"])]),_:1},16,["items","loading","selectable","modelValue"])}const i=S(D,[["render",_]]),Zo={title:"Core/Components/Lists/Tile Lists/TileGroupingsList",component:i,tags:["autodocs"],argTypes:{...F([u],i),...V(i)}},r={args:{modelValue:[],groupingFilters:{}},render:o=>({components:{FSTileGroupingsList:i},setup(){return{args:o}},template:`
      <FSTileGroupingsList
        v-model:modelValue="args.modelValue"
        v-bind="args"
      />
    `})},xo=["Default"];var n,l,a;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(a=(l=r.parameters)==null?void 0:l.docs)==null?void 0:a.source}}};export{r as Default,xo as __namedExportsOrder,Zo as default};
