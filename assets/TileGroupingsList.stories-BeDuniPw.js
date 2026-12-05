import{a as f,b}from"./properties-Qw-O9fbT.js";import{F as p}from"./FSTileList-ESYhe8zT.js";import{ac as V,Q as F,ah as L,ai as C,ak as T,m as S,ao as h,b as G}from"./iframe-ExwPJFd7.js";import{F as u}from"./FSGroupingTileUI-CcXDGJWu.js";import{L as y}from"./lists-Dmp0D7yf.js";import{u as $}from"./useGroupings-DMwGjZ3y.js";import"./FSCol-OvhJ4lbn.js";import"./css-B2WhetwD.js";import"./useBreakpoints-Doc62VyH.js";import"./FSLoader-2kEgpA0f.js";import"./useColors-Chewymdx.js";import"./color-BTrFAm3n.js";import"./elevation-Cr9IrqMl.js";import"./FSFadeOut-9gCNiGmc.js";import"./FSSlideGroup-Be1ARMtc.js";import"./FSButtonNextIcon-DwYXRehP.js";import"./FSButton-CrfX37jn.js";import"./FSRouterLink-BeiiLHHl.js";import"./FSText-XDVhCmI3.js";import"./useSlots-fL82tTrx.js";import"./FSSpan-DbrC5Ip0.js";import"./FSIcon-DO5Y-l8O.js";import"./VIcon-CxQ2aFm1.js";import"./size-Cb5ANOj1.js";import"./FSCard-Bl0ku44n.js";import"./FSRow-BDUIMMGj.js";import"./VProgressCircular-B7p8wHzs.js";import"./intersectionObserver-CkC2d8G6.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-BY65HxHy.js";import"./index-2AM6l_Cl.js";import"./group-CFhWssG4.js";import"./VSlideGroupItem-Dv08ob8y.js";import"./FSSearchField-CC6iJC7p.js";import"./FSTextField-YHYXlvvx.js";import"./FSBaseField-CVvc-bdr.js";import"./useRules-C2TFlXxS.js";import"./VTextField-C0CUnwWL.js";import"./VField-DYM9v5Ru.js";import"./transition-1lzuOnyA.js";import"./VLabel-WTQkzZ0o.js";import"./VInput-BlUYXqLm.js";import"./density-U1A_NptW.js";import"./loader-CO1PgCbT.js";import"./VProgressLinear-23O4EKdj.js";import"./anchor-BoHI9Jfw.js";import"./rounded-DnMIT-T1.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-FPpERqd3.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BbazAI_w.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSimpleTileUI-DnV-syhS.js";import"./FSIconCard-CkXReHaF.js";import"./FSImage-DmNPMN2d.js";import"./FSImageUI-ByJHvqQX.js";import"./VImg-BIfO0Exd.js";import"./useImages-5ri6TyT5.js";import"./composableFactory-AS1QxYzf.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DpUmSv3d.js";import"./FSTile-DGlXpRuG.js";import"./FSCheckbox-49XB8l2y.js";import"./VCheckboxBtn-0ZFH43IT.js";import"./VSelectionControl-Gln509u9.js";import"./index-BV6ewYxl.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./FSEntityCountBadge-duAcDG2q.js";import"./FSColor-GMV4wD8s.js";import"./badge-D9p4Oj7n.js";import"./base-7BrNhPTl.js";const v=V({name:"FSTileGroupingsList",components:{FSTileList:p,FSGroupingTileUI:u},props:{groupingFilters:{type:Object,required:!1,default:()=>({})},modelValue:{type:Array,required:!1,default:()=>[]},selectable:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(o){const{entities:t,getMany:m,fetching:s}=$();return F(()=>o.groupingFilters,()=>{m(o.groupingFilters)},{immediate:!0}),{props:o,groupings:t,fetching:s,ListDirections:y}}});function w(o,t,m,s,d,D){return h(),C(p,S({items:o.groupings,loading:o.fetching,selectable:o.props.selectable,modelValue:o.props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=e=>o.$emit("update:modelValue",e))},o.$attrs),{"item.tile":T(({item:e,toggleSelect:g,direction:c})=>[G(u,{icon:e.icon,iconColor:e.color,label:e.label,code:e.code,subgroupingCount:e.subgroupingCount,width:c===o.ListDirections.Column?"fill":void 0,selectable:o.props.selectable,modelValue:(o.props.modelValue??[]).includes(e.id),"onUpdate:modelValue":U=>g(e)},null,8,["icon","iconColor","label","code","subgroupingCount","width","selectable","modelValue","onUpdate:modelValue"])]),_:1},16,["items","loading","selectable","modelValue"])}const i=L(v,[["render",w]]),Yo={title:"Core/Components/Lists/Tile Lists/TileGroupingsList",component:i,tags:["autodocs"],argTypes:{...b([p],i),...f(i)}},r={args:{modelValue:[],groupingFilters:{}},render:o=>({components:{FSTileGroupingsList:i},setup(){return{args:o}},template:`
      <FSTileGroupingsList
        v-model:modelValue="args.modelValue"
        v-bind="args"
      />
    `})},Zo=["Default"];var a,l,n;r.parameters={...r.parameters,docs:{...(a=r.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(n=(l=r.parameters)==null?void 0:l.docs)==null?void 0:n.source}}};export{r as Default,Zo as __namedExportsOrder,Yo as default};
