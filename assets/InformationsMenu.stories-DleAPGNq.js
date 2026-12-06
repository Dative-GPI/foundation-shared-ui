import{ag as w,r as k,ah as $,ai as _,ak as o,m as S,ao as b,at as l,b as t,aj as T,ap as V,aq as v,au as z,av as N,B as W}from"./iframe-CkC45jAy.js";import{a as D,b as E}from"./properties-Bh9z9y1n.js";import{_ as c}from"./FSMenu-Dg6wbJjK.js";import{_ as x}from"./FSRow-CfxGF3lD.js";import{_ as f}from"./FSCard-DPrAgtxq.js";import{_ as g}from"./FSText-DmbNpsZA.js";import{_ as u}from"./FSButton-2cbrHP3b.js";import{C as d,u as P}from"./useColors-BPnqWDtq.js";import{V as R}from"./VMenu-DOjS2EKI.js";import"./preload-helper-Dp1pzeXC.js";import"./css-CzU187de.js";import"./useBreakpoints-CkGckYhj.js";import"./FSRouterLink-DdMVO48O.js";import"./VProgressCircular-By3910Lh.js";import"./color-CeUo9Cvb.js";import"./intersectionObserver-B0Nx4cg7.js";import"./size-Dpp-Nah2.js";import"./useSlots-CKYINoUb.js";import"./FSSpan-DWR0FWec.js";import"./FSIcon-B99MOAiC.js";import"./VIcon-CdtM-kKo.js";import"./FSCol-DTldi-Hq.js";import"./attrs-MHE5gvkP.js";import"./VOverlay-BUBVTt7-.js";import"./easing-DY7PVvcf.js";import"./anchor-tFamw4V2.js";import"./lazy-B7DjjUrR.js";import"./router-CQxsOXnD.js";import"./scopeId-3nkrrvQP.js";import"./transition-BAHyRWKk.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C-2l8wz5.js";import"./VDefaultsProvider-BMQtpPZn.js";const q=w({name:"FSInformationsMenu",components:{FSMenu:c,FSCard:f,FSRow:x,FSText:g,FSButton:u},props:{content:{type:String,required:!1,default:null},location:{type:String,default:"top"},width:{type:[Array,String,Number],default:null},maxWidth:{type:[Array,String,Number],default:null},padding:{type:[Array,String,Number],default:"16px 8px"},iconSize:{type:String,default:"18px"},iconColor:{type:String,default:d.Primary},showCloseButton:{type:Boolean,default:!0},lineClamp:{type:Number,default:4}},emits:["update:modelValue"],setup(n){const e=k(!1),{getColors:p}=P(),m=p(d.Light);return{props:n,ColorEnum:d,modelValue:e,lightColors:m}}});function O(n,e,p,m,A,B){return b(),_(c,S({location:n.props.location,closeOnContentClick:!1,minWidth:"0",modelValue:n.modelValue,"onUpdate:modelValue":e[1]||(e[1]=r=>n.modelValue=r)},n.$attrs),{activator:o(({props:r})=>[l(n.$slots,"activator",z(N(r)),()=>[t(u,S(r,{color:n.props.iconColor,iconSize:n.props.iconSize,variant:"icon",icon:"mdi-information-outline"}),null,16,["color","iconSize"])])]),default:o(()=>[l(n.$slots,"menuContent",{},()=>[t(f,{maxWidth:n.props.maxWidth,width:n.props.width,padding:n.props.padding,elevation:!0,align:"center"},T({default:o(()=>[l(n.$slots,"cardContent",{},()=>[t(x,{align:"center-center"},{default:o(()=>[t(g,{font:"text-body",lineClamp:n.props.lineClamp},{default:o(()=>[V(v(n.props.content),1)]),_:1},8,["lineClamp"])]),_:1})])]),_:2},[n.props.showCloseButton?{name:"top-right",fn:o(()=>[t(u,{variant:"icon",icon:"mdi-close",iconSize:"18px",color:n.lightColors.dark,onClick:e[0]||(e[0]=r=>n.modelValue=!1)},null,8,["color"])]),key:"0"}:void 0]),1032,["maxWidth","width","padding"])])]),_:3},16,["location","modelValue"])}const a=$(q,[["render",O]]),j=w({name:"InformationsMenuInCardInformationsMenu"});function L(n,e,p,m,A,B){return b(),_(f,{width:"120",padding:"8"},{"top-right":o(()=>[t(a,{content:"I am an helpful text content. Allowed through 4 lines."})]),default:o(()=>[t(g,{lineClamp:2},{default:o(()=>[V(v(n.$tr("ui.examples.i-am-a-card-with-a","I am a card with a really helpful text content.")),1)]),_:1})]),_:1})}const U=$(j,[["render",L]]),G=`<template>
  <FSCard
    width="120"
    padding="8"
  >
    <FSText
      :lineClamp="2"
    >
      {{ $tr("ui.examples.i-am-a-card-with-a", "I am a card with a really helpful text content.") }}
    </FSText>
    <template
      #top-right
    >
      <FSInformationsMenu
        content="I am an helpful text content. Allowed through 4 lines."
      />
    </template>
  </FSCard>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "InformationsMenuInCardInformationsMenu"
});
<\/script>
`,Vn={title:"Shared/Components/Menu/InformationsMenu",component:a,tags:["autodocs"],argTypes:{...E([c,R],a),...D(a)}},i={render:n=>({components:{FSInformationsMenu:a},setup(){return{args:n}},template:`
    <FSInformationsMenu
      v-bind="args"
    />`}),args:{content:"I am an helpful text content. Allowed through 4 lines."}},s={render:()=>W(U),parameters:{controls:{disable:!0},docs:{source:{code:G}}}},vn=["Default","InCardInformationsMenu"];var h,C,I;i.parameters={...i.parameters,docs:{...(h=i.parameters)==null?void 0:h.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSInformationsMenu },
    setup() {
      return { args };
    },
    template: \`
    <FSInformationsMenu
      v-bind="args"
    />\`
  }),
  args: {
    content: "I am an helpful text content. Allowed through 4 lines.",
  },
}`,...(I=(C=i.parameters)==null?void 0:C.docs)==null?void 0:I.source}}};var M,y,F;s.parameters={...s.parameters,docs:{...(M=s.parameters)==null?void 0:M.docs,source:{originalSource:`{
  render: () => h(InformationsMenuInCardInformationsMenu),
  parameters: { controls: { disable: true }, docs: { source: { code: InformationsMenuInCardInformationsMenuSource } } }
}`,...(F=(y=s.parameters)==null?void 0:y.docs)==null?void 0:F.source}}};export{i as Default,s as InCardInformationsMenu,vn as __namedExportsOrder,Vn as default};
