import{aa as w,r as B,ag as $,ah as b,aj as e,m as h,an as V,as as l,b as t,ai as N,ao as v,ap as x,at as T,au as W,A as D}from"./iframe-Cj2ttLEu.js";import{a as E,b as P}from"./properties-Qw-O9fbT.js";import{_ as c}from"./FSMenu-C3RA8a69.js";import{F as A}from"./FSRow-BSlmTsCq.js";import{F as f}from"./FSCard-CxEDYwGB.js";import{F as g}from"./FSText-CsyEJBoc.js";import{F as u}from"./FSButton-rojmkbRL.js";import{C as d,u as _}from"./useColors-nOdo2XZ2.js";import{V as O}from"./VMenu-CVjtczrw.js";import"./preload-helper-Dp1pzeXC.js";import"./css-DsfpuPmX.js";import"./useBreakpoints-AKP3XcxB.js";import"./FSRouterLink-BFYwQFcw.js";import"./VProgressCircular-Dhcfg2kl.js";import"./color-Bv9JFTUI.js";import"./intersectionObserver-Dj6ccKpx.js";import"./size-Bbp2depq.js";import"./useSlots-BCLRn2H4.js";import"./FSSpan-DOE4Ga_2.js";import"./FSIcon-BBsQHmYN.js";import"./VIcon-CWaX5SSm.js";import"./FSCol-DHHZv121.js";import"./attrs-MHE5gvkP.js";import"./VOverlay-z2HSrnNE.js";import"./easing-DY7PVvcf.js";import"./anchor-CQvTtae8.js";import"./lazy-CGIAKWhl.js";import"./router-BZm7qkai.js";import"./scopeId-CG86n1Mt.js";import"./transition-CN7hegjx.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-dTKbjZ-1.js";import"./VDefaultsProvider-tu-Vxr-2.js";const R=w({name:"FSInformationsMenu",components:{FSMenu:c,FSCard:f,FSRow:A,FSText:g,FSButton:u},props:{content:{type:String,required:!1,default:null},location:{type:String,default:"top"},width:{type:[Array,String,Number],default:null},maxWidth:{type:[Array,String,Number],default:null},padding:{type:[Array,String,Number],default:"16px 8px"},iconSize:{type:String,default:"18px"},iconColor:{type:String,default:d.Primary},showCloseButton:{type:Boolean,default:!0},lineClamp:{type:Number,default:4}},emits:["update:modelValue"],setup(n){const o=B(!1),{getColors:p}=_(),m=p(d.Light);return{props:n,ColorEnum:d,modelValue:o,lightColors:m}}});function j(n,o,p,m,k,z){return V(),b(c,h({location:n.props.location,closeOnContentClick:!1,minWidth:"0",modelValue:n.modelValue,"onUpdate:modelValue":o[1]||(o[1]=r=>n.modelValue=r)},n.$attrs),{activator:e(({props:r})=>[l(n.$slots,"activator",T(W(r)),()=>[t(u,h(r,{color:n.props.iconColor,iconSize:n.props.iconSize,variant:"icon",icon:"mdi-information-outline"}),null,16,["color","iconSize"])])]),default:e(()=>[l(n.$slots,"menuContent",{},()=>[t(f,{maxWidth:n.props.maxWidth,width:n.props.width,padding:n.props.padding,elevation:!0,align:"center"},N({default:e(()=>[l(n.$slots,"cardContent",{},()=>[t(A,{align:"center-center"},{default:e(()=>[t(g,{font:"text-body",lineClamp:n.props.lineClamp},{default:e(()=>[v(x(n.props.content),1)]),_:1},8,["lineClamp"])]),_:1})])]),_:2},[n.props.showCloseButton?{name:"top-right",fn:e(()=>[t(u,{variant:"icon",icon:"mdi-close",iconSize:"18px",color:n.lightColors.dark,onClick:o[0]||(o[0]=r=>n.modelValue=!1)},null,8,["color"])]),key:"0"}:void 0]),1032,["maxWidth","width","padding"])])]),_:3},16,["location","modelValue"])}const a=$(R,[["render",j]]),q=w({name:"InformationsMenuInCardInformationsMenu"});function L(n,o,p,m,k,z){return V(),b(f,{width:"120",padding:"8"},{"top-right":e(()=>[t(a,{content:"I am an helpful text content. Allowed through 4 lines."})]),default:e(()=>[t(g,{lineClamp:2},{default:e(()=>[v(x(n.$tr("ui.examples.i-am-a-card-with-a","I am a card with a really helpful text content.")),1)]),_:1})]),_:1})}const U=$(q,[["render",L]]),G=`<template>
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
`,vn={title:"Shared/Components/Menu/InformationsMenu",component:a,tags:["autodocs"],argTypes:{...P([c,O],a),...E(a)}},i={render:n=>({components:{FSInformationsMenu:a},setup(){return{args:n}},template:`
    <FSInformationsMenu
      v-bind="args"
    />`}),args:{content:"I am an helpful text content. Allowed through 4 lines."}},s={render:()=>D(U),parameters:{controls:{disable:!0},docs:{source:{code:G}}}},xn=["Default","InCardInformationsMenu"];var C,S,I;i.parameters={...i.parameters,docs:{...(C=i.parameters)==null?void 0:C.docs,source:{originalSource:`{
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
}`,...(I=(S=i.parameters)==null?void 0:S.docs)==null?void 0:I.source}}};var M,y,F;s.parameters={...s.parameters,docs:{...(M=s.parameters)==null?void 0:M.docs,source:{originalSource:`{
  render: () => h(InformationsMenuInCardInformationsMenu),
  parameters: { controls: { disable: true }, docs: { source: { code: InformationsMenuInCardInformationsMenuSource } } }
}`,...(F=(y=s.parameters)==null?void 0:y.docs)==null?void 0:F.source}}};export{i as Default,s as InCardInformationsMenu,xn as __namedExportsOrder,vn as default};
