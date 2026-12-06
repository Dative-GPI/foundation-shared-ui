import{a as f,b}from"./properties-Bh9z9y1n.js";import{F as p}from"./FSTileList-BY_YIXyf.js";import{ag as V,R as F,ah as L,ai as C,ak as T,m as S,ao as h,b as G}from"./iframe-CkC45jAy.js";import{F as u}from"./FSGroupingTileUI-ImqUGS5Q.js";import{L as y}from"./lists-Dmp0D7yf.js";import{u as $}from"./useGroupings-CWlLVGGW.js";import"./FSCol-DTldi-Hq.js";import"./css-CzU187de.js";import"./useBreakpoints-CkGckYhj.js";import"./FSLoader-B1eMTG5o.js";import"./useColors-BPnqWDtq.js";import"./color-CeUo9Cvb.js";import"./elevation-Bxu9WcxU.js";import"./FSFadeOut-GmNMJsYw.js";import"./FSSlideGroup-C7vwuNjw.js";import"./FSButtonNextIcon-BT3hKNRR.js";import"./FSButton-2cbrHP3b.js";import"./FSRouterLink-DdMVO48O.js";import"./FSText-DmbNpsZA.js";import"./useSlots-CKYINoUb.js";import"./FSSpan-DWR0FWec.js";import"./FSIcon-B99MOAiC.js";import"./VIcon-CdtM-kKo.js";import"./size-Dpp-Nah2.js";import"./FSCard-DPrAgtxq.js";import"./FSRow-CfxGF3lD.js";import"./VProgressCircular-By3910Lh.js";import"./intersectionObserver-B0Nx4cg7.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-bvzmESIM.js";import"./index-BP3LWmJf.js";import"./group-Ccn3b0dJ.js";import"./VSlideGroupItem-CpTUKd2a.js";import"./FSSearchField-C0ZPRHFr.js";import"./FSTextField-Bu1jQwms.js";import"./FSBaseField-CoM_WPvN.js";import"./useRules-BXgbV_Io.js";import"./VInput-CJPu8h-W.js";import"./transition-BAHyRWKk.js";import"./density-D_Y6eBsA.js";import"./VTextField-BBwFQ8Gz.js";import"./VField-Ba_y-uGj.js";import"./VLabel-BxoJ80u_.js";import"./loader-Cwv3c3T7.js";import"./VProgressLinear-Bf389hLX.js";import"./anchor-tFamw4V2.js";import"./rounded-C57XKifA.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-BMQtpPZn.js";import"./forwardRefs-C-GTDzx5.js";import"./index-eEZOnZF6.js";import"./props-CkbQL5BV.js";import"./FSSimpleTileUI-nistjFfv.js";import"./FSIconCard-DbwGMtaM.js";import"./FSImage-CywfENen.js";import"./FSImageUI-DMwk3lKm.js";import"./VImg-B0nrH3ec.js";import"./useImages-SNANDCXo.js";import"./composableFactory-BTru4etf.js";import"./base-CmdGny12.js";import"./useAppAuthToken-AioeS6a9.js";import"./FSTile-BZN4_F4Z.js";import"./FSCheckbox-C6AEqwzG.js";import"./VCheckboxBtn-CtxEOnNx.js";import"./VSelectionControl-BhqIkav0.js";import"./index-B_wRhrLL.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./preload-helper-Dp1pzeXC.js";import"./FSEntityCountBadge-CDfc9lnE.js";import"./FSColor-C9yQn3WY.js";import"./badge-D9p4Oj7n.js";import"./base-CmNQKn1t.js";const v=V({name:"FSTileGroupingsList",components:{FSTileList:p,FSGroupingTileUI:u},props:{groupingFilters:{type:Object,required:!1,default:()=>({})},modelValue:{type:Array,required:!1,default:()=>[]},selectable:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(o){const{entities:t,getMany:m,fetching:s}=$();return F(()=>o.groupingFilters,()=>{m(o.groupingFilters)},{immediate:!0}),{props:o,groupings:t,fetching:s,ListDirections:y}}});function w(o,t,m,s,d,D){return h(),C(p,S({items:o.groupings,loading:o.fetching,selectable:o.props.selectable,modelValue:o.props.modelValue,"onUpdate:modelValue":t[0]||(t[0]=e=>o.$emit("update:modelValue",e))},o.$attrs),{"item.tile":T(({item:e,toggleSelect:g,direction:c})=>[G(u,{icon:e.icon,iconColor:e.color,label:e.label,code:e.code,subgroupingCount:e.subgroupingCount,width:c===o.ListDirections.Column?"fill":void 0,selectable:o.props.selectable,modelValue:(o.props.modelValue??[]).includes(e.id),"onUpdate:modelValue":U=>g(e)},null,8,["icon","iconColor","label","code","subgroupingCount","width","selectable","modelValue","onUpdate:modelValue"])]),_:1},16,["items","loading","selectable","modelValue"])}const i=L(v,[["render",w]]),Zo={title:"Core/Components/Lists/Tile Lists/TileGroupingsList",component:i,tags:["autodocs"],argTypes:{...b([p],i),...f(i)}},r={args:{modelValue:[],groupingFilters:{}},render:o=>({components:{FSTileGroupingsList:i},setup(){return{args:o}},template:`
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
