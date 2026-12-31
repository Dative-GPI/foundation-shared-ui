import{ah as w,r as z,am as $,an as _,ap as o,m as S,at as b,ay as l,b as t,ao as T,au as V,av as v,az as k,aA as N,B as W}from"./iframe-t61Uw_wq.js";import{a as D,b as E}from"./properties-BMq2UD_t.js";import{_ as c}from"./FSMenu-CmDdMMV7.js";import{_ as x}from"./FSRow-COLt22nu.js";import{_ as f}from"./FSCard-XBZ6n8AG.js";import{_ as g}from"./FSText-nVm17Fai.js";import{_ as u}from"./FSButton-CuKpbHj0.js";import{C as d,u as P}from"./useColors-CDZmJYrK.js";import{V as R}from"./VMenu-B65fJ57W.js";import"./preload-helper-Dp1pzeXC.js";import"./css-BSHvCbFd.js";import"./useBreakpoints-DEqbQhD1.js";import"./FSRouterLink-DfAU4slr.js";import"./VProgressCircular-BXss7C5q.js";import"./color-DRizlGtg.js";import"./intersectionObserver-Bn79pqEF.js";import"./size-lrvAa6yI.js";import"./useSlots-BDyDb83v.js";import"./useTextFonts-DIJATcgw.js";import"./FSSpan-USu0kJ9F.js";import"./FSIcon-CIeoubGq.js";import"./VIcon-DVtzRvqD.js";import"./FSCol-Cd028VgW.js";import"./attrs-MHE5gvkP.js";import"./VOverlay-D2rmqGIU.js";import"./easing-DY7PVvcf.js";import"./anchor-CTQBcaU-.js";import"./lazy-D6dWcwXf.js";import"./router-BjiUc8M1.js";import"./scopeId-DqZI3lHs.js";import"./transition-BL3NSQLF.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-Cy5oGBWX.js";import"./VDefaultsProvider-ByhRhdAi.js";const O=w({name:"FSInformationsMenu",components:{FSMenu:c,FSCard:f,FSRow:x,FSText:g,FSButton:u},props:{content:{type:String,required:!1,default:null},location:{type:String,default:"top"},width:{type:[Array,String,Number],default:null},maxWidth:{type:[Array,String,Number],default:null},padding:{type:[Array,String,Number],default:"16px 8px"},iconSize:{type:String,default:"18px"},iconColor:{type:String,default:d.Primary},showCloseButton:{type:Boolean,default:!0},lineClamp:{type:Number,default:4}},emits:["update:modelValue"],setup(n){const e=z(!1),{getColors:p}=P(),m=p(d.Light);return{props:n,ColorEnum:d,modelValue:e,lightColors:m}}});function q(n,e,p,m,A,B){return b(),_(c,S({location:n.props.location,closeOnContentClick:!1,minWidth:"0",modelValue:n.modelValue,"onUpdate:modelValue":e[1]||(e[1]=r=>n.modelValue=r)},n.$attrs),{activator:o(({props:r})=>[l(n.$slots,"activator",k(N(r)),()=>[t(u,S(r,{color:n.props.iconColor,iconSize:n.props.iconSize,variant:"icon",icon:"mdi-information-outline"}),null,16,["color","iconSize"])])]),default:o(()=>[l(n.$slots,"menuContent",{},()=>[t(f,{maxWidth:n.props.maxWidth,width:n.props.width,padding:n.props.padding,elevation:!0,align:"center"},T({default:o(()=>[l(n.$slots,"cardContent",{},()=>[t(x,{align:"center-center"},{default:o(()=>[t(g,{font:"text-body",lineClamp:n.props.lineClamp},{default:o(()=>[V(v(n.props.content),1)]),_:1},8,["lineClamp"])]),_:1})])]),_:2},[n.props.showCloseButton?{name:"top-right",fn:o(()=>[t(u,{variant:"icon",icon:"mdi-close",iconSize:"18px",color:n.lightColors.dark,onClick:e[0]||(e[0]=r=>n.modelValue=!1)},null,8,["color"])]),key:"0"}:void 0]),1032,["maxWidth","width","padding"])])]),_:3},16,["location","modelValue"])}const a=$(O,[["render",q]]),L=w({name:"InformationsMenuInCardInformationsMenu"});function U(n,e,p,m,A,B){return b(),_(f,{width:"120",padding:"8"},{"top-right":o(()=>[t(a,{content:"I am an helpful text content. Allowed through 4 lines."})]),default:o(()=>[t(g,{lineClamp:2},{default:o(()=>[V(v(n.$tr("ui.examples.i-am-a-card-with-a","I am a card with a really helpful text content.")),1)]),_:1})]),_:1})}const j=$(L,[["render",U]]),G=`<template>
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
`,vn={title:"Shared/Components/Menu/InformationsMenu",component:a,tags:["autodocs"],argTypes:{...E([c,R],a),...D(a)}},i={render:n=>({components:{FSInformationsMenu:a},setup(){return{args:n}},template:`
    <FSInformationsMenu
      v-bind="args"
    />`}),args:{content:"I am an helpful text content. Allowed through 4 lines."}},s={render:()=>W(j),parameters:{controls:{disable:!0},docs:{source:{code:G}}}},xn=["Default","InCardInformationsMenu"];var h,C,I;i.parameters={...i.parameters,docs:{...(h=i.parameters)==null?void 0:h.docs,source:{originalSource:`{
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
}`,...(F=(y=s.parameters)==null?void 0:y.docs)==null?void 0:F.source}}};export{i as Default,s as InCardInformationsMenu,xn as __namedExportsOrder,vn as default};
