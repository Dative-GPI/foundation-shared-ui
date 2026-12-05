import{a as f,b}from"./properties-Qw-O9fbT.js";import{F as p}from"./FSTileList-ClMAlyRs.js";import{aa as V,Q as F,af as L,ag as C,ai as T,m as S,am as G,b as h}from"./iframe-DCShB-YT.js";import{F as u}from"./FSGroupingTileUI-thamKf1V.js";import{L as y}from"./lists-Dmp0D7yf.js";import{u as $}from"./useGroupings-CxWn-rqe.js";import"./FSCol-CW9w_jFJ.js";import"./css-B95V08Qz.js";import"./useBreakpoints-SI6kURv0.js";import"./FSLoader-DqBrYnTa.js";import"./useColors-DV2JO-RJ.js";import"./color-D-eh9wYE.js";import"./elevation-cW7DwKlx.js";import"./FSFadeOut-mPGfDtM9.js";import"./FSSlideGroup-CCCJcvGX.js";import"./FSButtonNextIcon-aqL0Zoso.js";import"./FSButton-CXvVxdTp.js";import"./FSRouterLink-BwOfIvKL.js";import"./FSText-BhZEvkyh.js";import"./useSlots-BCTY6I8h.js";import"./FSSpan-BmIWtC-4.js";import"./FSIcon-BMPa4YUc.js";import"./VIcon-DENSUaUO.js";import"./size-BeVhU3ol.js";import"./FSCard-BX1Lphlb.js";import"./FSRow-BRUz8C5e.js";import"./VProgressCircular-Cge7DoVz.js";import"./intersectionObserver-BEsCRQVN.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-BowKuZQZ.js";import"./index-BWWq-r2K.js";import"./group-D7Bet1N3.js";import"./VSlideGroupItem-DFcWIViM.js";import"./FSSearchField-CCRRQoO4.js";import"./FSTextField-3PvWni6A.js";import"./FSBaseField-BPTLlCSs.js";import"./useRules-Dxh9h8F9.js";import"./VTextField-CG-V1ahL.js";import"./VField-DSjFWGHl.js";import"./transition-zT-vWVdu.js";import"./VLabel-UyGS8-Mo.js";import"./VInput-wklDkECJ.js";import"./density-SMNsfjKz.js";import"./loader-BhzQ4rl6.js";import"./VProgressLinear-XX5CdX_K.js";import"./anchor-B8Qnrq2Q.js";import"./rounded-D7XKqZwP.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-CJEuOC_M.js";import"./forwardRefs-C-GTDzx5.js";import"./index-UiRQittj.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSimpleTileUI-f3B_RAr9.js";import"./FSIconCard-J98aUy16.js";import"./FSImage-DKqE3YO1.js";import"./FSImageUI-DE1Mp9-d.js";import"./VImg-n3OB9Ox1.js";import"./useImages-Dx0E8Del.js";import"./composableFactory-Xnzj5c_Y.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CQwMK_B1.js";import"./FSTile-CxS5eceN.js";import"./FSCheckbox-CZgBZNn_.js";import"./VCheckboxBtn-DRt2q_tW.js";import"./VSelectionControl-DcqPXNMY.js";import"./index-B_6q26Ko.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./FSEntityCountBadge-Bk9x8j1E.js";import"./FSColor-BQESLsEe.js";import"./badge-D9p4Oj7n.js";import"./base-CE7vTLiH.js";const v=V({name:"FSTileGroupingsList",components:{FSTileList:p,FSGroupingTileUI:u},props:{groupingFilters:{type:Object,required:!1,default:()=>({})},modelValue:{type:Array,required:!1,default:()=>[]},selectable:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(o){const{entities:t,getMany:m,fetching:s}=$();return F(()=>o.groupingFilters,()=>{m(o.groupingFilters)},{immediate:!0}),{props:o,groupings:t,fetching:s,ListDirections:y}}});function w(o,t,m,s,d,D){return G(),C(p,S({items:o.groupings,loading:o.fetching,selectable:o.props.selectable,modelValue:o.props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=e=>o.$emit("update:modelValue",e))},o.$attrs),{"item.tile":T(({item:e,toggleSelect:g,direction:c})=>[h(u,{icon:e.icon,iconColor:e.color,label:e.label,code:e.code,subgroupingCount:e.subgroupingCount,width:c===o.ListDirections.Column?"fill":void 0,selectable:o.props.selectable,modelValue:(o.props.modelValue??[]).includes(e.id),"onUpdate:modelValue":U=>g(e)},null,8,["icon","iconColor","label","code","subgroupingCount","width","selectable","modelValue","onUpdate:modelValue"])]),_:1},16,["items","loading","selectable","modelValue"])}const i=L(v,[["render",w]]),Yo={title:"Core/Components/Lists/Tile Lists/TileGroupingsList",component:i,tags:["autodocs"],argTypes:{...b([p],i),...f(i)}},r={args:{modelValue:[],groupingFilters:{}},render:o=>({components:{FSTileGroupingsList:i},setup(){return{args:o}},template:`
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
