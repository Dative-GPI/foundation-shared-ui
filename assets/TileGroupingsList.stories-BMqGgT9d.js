import{a as V,b as F}from"./properties-Qw-O9fbT.js";import{F as u}from"./FSTileList-CpdDbbG4.js";import{ad as T,Q as L,ae as S,af as C,ah as $,m as G,al as s,am as h,b as v}from"./iframe-DGrE3sco.js";import{F as y}from"./FSGroupingTileUI-BHpnlzuL.js";import{L as U}from"./lists-Dmp0D7yf.js";import{u as w}from"./useGroupings-qPx3e2Vk.js";import"./FSCol-B4lut_Yk.js";import"./css-Bz4_iJT-.js";import"./useBreakpoints-ShZ6aliv.js";import"./FSLoader-ofnKdx29.js";import"./useColors-aktergZq.js";import"./color-DsfGJZ6Z.js";import"./elevation-B7lIuU2x.js";import"./FSFadeOut-jZUJ09kn.js";import"./FSSlideGroup-4ok6jlZD.js";import"./FSButtonNextIcon-DNnEGI8p.js";import"./FSButton-CtM9feb2.js";import"./FSRouterLink-BA5iOh5w.js";import"./FSText-DPNvdYH1.js";import"./useSlots-C5a0tuM-.js";import"./FSSpan-C9ZQ8dZv.js";import"./FSIcon-CR-ALsl0.js";import"./VIcon-B6Rfdn3W.js";import"./size-DTposuRR.js";import"./FSCard-BNvHxZT9.js";import"./FSRow-Ccnaq1UN.js";import"./VProgressCircular-DMX7k46v.js";import"./intersectionObserver-R5_4huu0.js";import"./VSlideGroup-BCMsx4se.js";import"./index-CWwdxThY.js";import"./group-nORMLEI4.js";import"./VSlideGroupItem-BvmhvPWw.js";import"./FSSearchField-Gs5Bsysy.js";import"./FSTextField-BMvfRZ8P.js";import"./FSBaseField-D_dO2cBO.js";import"./useRules-C5gkZ8R5.js";import"./VTextField-YwKa6Hf1.js";import"./VField-wPiBzKt3.js";import"./transition-lEJicoeG.js";import"./VLabel-DEzKMAP_.js";import"./VInput-CmJbNFlQ.js";import"./density-DyGLdfAA.js";import"./loader-C9-5g6D5.js";import"./VProgressLinear-C-aZ_95_.js";import"./anchor-DhP_U-tY.js";import"./rounded-D6dLEKrX.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DUeChZyb.js";import"./forwardRefs-C-GTDzx5.js";import"./index-CWr6aFMC.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSimpleTileUI-B0W7CHDR.js";import"./FSIconCard-Dr4XmsWV.js";import"./FSImage-BgUtvRc0.js";import"./FSImageUI-rzHXHdpm.js";import"./VImg-DHf39lJ6.js";import"./useImages-NJ5T1qis.js";import"./composableFactory-B8Qo0fHg.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CTciF7P2.js";import"./FSTile-CW1_cCT1.js";import"./FSCheckbox-CgqEEmTd.js";import"./VCheckboxBtn-BYMn3TcE.js";import"./VSelectionControl-C6Fjdpdq.js";import"./index-BzPQW7Tv.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./FSEntityCountBadge-DhxSzB0X.js";import"./FSColor-DnqNTB1N.js";import"./badge-D9p4Oj7n.js";import"./base-C4ijpkyU.js";const D=T({name:"FSTileGroupingsList",components:{FSTileList:u,FSGroupingTileUI:y},props:{groupingFilters:{type:Object,required:!1,default:()=>({})},modelValue:{type:Array,required:!1,default:()=>[]},selectable:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(o){const{entities:t,getMany:p,fetching:m}=w();return L(()=>o.groupingFilters,()=>{p(o.groupingFilters)},{immediate:!0}),{groupings:t,fetching:m,ListDirections:U}}});function _(o,t,p,m,d,q){const g=s("FSGroupingTileUI"),c=s("FSTileList");return h(),C(c,G({items:o.groupings,loading:o.fetching,selectable:o.$props.selectable,modelValue:o.$props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=e=>o.$emit("update:modelValue",e))},o.$attrs),{"item.tile":$(({item:e,toggleSelect:f,direction:b})=>[v(g,{icon:e.icon,iconColor:e.color,label:e.label,code:e.code,subgroupingCount:e.subgroupingCount,width:b===o.ListDirections.Column?"fill":void 0,selectable:o.$props.selectable,modelValue:(o.$props.modelValue??[]).includes(e.id),"onUpdate:modelValue":B=>f(e)},null,8,["icon","iconColor","label","code","subgroupingCount","width","selectable","modelValue","onUpdate:modelValue"])]),_:1},16,["items","loading","selectable","modelValue"])}const i=S(D,[["render",_]]),Zo={title:"Core/Components/Lists/Tile Lists/TileGroupingsList",component:i,tags:["autodocs"],argTypes:{...F([u],i),...V(i)}},r={args:{modelValue:[],groupingFilters:{}},render:o=>({components:{FSTileGroupingsList:i},setup(){return{args:o}},template:`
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
