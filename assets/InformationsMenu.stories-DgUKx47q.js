import{ah as w,r as z,am as $,an as _,ap as o,m as S,at as b,ay as l,b as t,ao as T,au as V,av as v,az as k,aA as N,B as W}from"./iframe-CBSP965r.js";import{a as D,b as E}from"./properties-BMq2UD_t.js";import{_ as c}from"./FSMenu-DHanUbd1.js";import{_ as x}from"./FSRow-BKKDkAVt.js";import{_ as f}from"./FSCard-Du7tz7Zp.js";import{_ as g}from"./FSText-al-eTlJz.js";import{_ as u}from"./FSButton-CYG9BlzJ.js";import{C as d,u as P}from"./useColors-B9Ga33B2.js";import{V as R}from"./VMenu-bmi8pWVg.js";import"./preload-helper-Dp1pzeXC.js";import"./css-CZjRhrIJ.js";import"./useBreakpoints-5qf3p28L.js";import"./FSRouterLink-BSvu3ADS.js";import"./VProgressCircular-PvWtt3gy.js";import"./color-D1yWOD9O.js";import"./intersectionObserver-C9Rszfpe.js";import"./size-BueL-okc.js";import"./useSlots-CoufHin3.js";import"./useTextFonts-C3Na6Fk5.js";import"./FSSpan-YX63x6Ec.js";import"./FSIcon-BX4CHYfq.js";import"./VIcon-DdkXg_v-.js";import"./FSCol-C6hAAl5_.js";import"./attrs-MHE5gvkP.js";import"./VOverlay-HjrGNQ60.js";import"./easing-DY7PVvcf.js";import"./anchor-CcvQLfZ_.js";import"./lazy-BJeLx-0v.js";import"./router-Bz2Ev0be.js";import"./scopeId-DtteNiQB.js";import"./transition-DHheypKH.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-zJH15o0d.js";import"./VDefaultsProvider-BJhUJ9cQ.js";const O=w({name:"FSInformationsMenu",components:{FSMenu:c,FSCard:f,FSRow:x,FSText:g,FSButton:u},props:{content:{type:String,required:!1,default:null},location:{type:String,default:"top"},width:{type:[Array,String,Number],default:null},maxWidth:{type:[Array,String,Number],default:null},padding:{type:[Array,String,Number],default:"16px 8px"},iconSize:{type:String,default:"18px"},iconColor:{type:String,default:d.Primary},showCloseButton:{type:Boolean,default:!0},lineClamp:{type:Number,default:4}},emits:["update:modelValue"],setup(n){const e=z(!1),{getColors:p}=P(),m=p(d.Light);return{props:n,ColorEnum:d,modelValue:e,lightColors:m}}});function q(n,e,p,m,A,B){return b(),_(c,S({location:n.props.location,closeOnContentClick:!1,minWidth:"0",modelValue:n.modelValue,"onUpdate:modelValue":e[1]||(e[1]=r=>n.modelValue=r)},n.$attrs),{activator:o(({props:r})=>[l(n.$slots,"activator",k(N(r)),()=>[t(u,S(r,{color:n.props.iconColor,iconSize:n.props.iconSize,variant:"icon",icon:"mdi-information-outline"}),null,16,["color","iconSize"])])]),default:o(()=>[l(n.$slots,"menuContent",{},()=>[t(f,{maxWidth:n.props.maxWidth,width:n.props.width,padding:n.props.padding,elevation:!0,align:"center"},T({default:o(()=>[l(n.$slots,"cardContent",{},()=>[t(x,{align:"center-center"},{default:o(()=>[t(g,{font:"text-body",lineClamp:n.props.lineClamp},{default:o(()=>[V(v(n.props.content),1)]),_:1},8,["lineClamp"])]),_:1})])]),_:2},[n.props.showCloseButton?{name:"top-right",fn:o(()=>[t(u,{variant:"icon",icon:"mdi-close",iconSize:"18px",color:n.lightColors.dark,onClick:e[0]||(e[0]=r=>n.modelValue=!1)},null,8,["color"])]),key:"0"}:void 0]),1032,["maxWidth","width","padding"])])]),_:3},16,["location","modelValue"])}const a=$(O,[["render",q]]),L=w({name:"InformationsMenuInCardInformationsMenu"});function U(n,e,p,m,A,B){return b(),_(f,{width:"120",padding:"8"},{"top-right":o(()=>[t(a,{content:"I am an helpful text content. Allowed through 4 lines."})]),default:o(()=>[t(g,{lineClamp:2},{default:o(()=>[V(v(n.$tr("ui.examples.i-am-a-card-with-a","I am a card with a really helpful text content.")),1)]),_:1})]),_:1})}const j=$(L,[["render",U]]),G=`<template>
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
