import{aa as w,r as B,ag as $,ah as b,aj as e,m as h,an as V,as as l,b as t,ai as N,ao as v,ap as x,at as T,au as W,A as D}from"./iframe-B-aTjdgU.js";import{a as E,b as P}from"./properties-Qw-O9fbT.js";import{_ as c}from"./FSMenu-B862qL2H.js";import{F as A}from"./FSRow-CA_gLnG8.js";import{F as f}from"./FSCard-BZg6SCzt.js";import{F as g}from"./FSText-C9yQxUsL.js";import{F as u}from"./FSButton-CnMC0QuD.js";import{C as d,u as _}from"./useColors-CjhsT2PJ.js";import{V as O}from"./VMenu-Dvtg1ILC.js";import"./preload-helper-Dp1pzeXC.js";import"./css-B_AZAk4r.js";import"./useBreakpoints-BUlwDCMl.js";import"./FSRouterLink-qMGg9vPi.js";import"./VProgressCircular-BVXw5LOz.js";import"./color-CmU1hPGL.js";import"./intersectionObserver-DeAXVn_K.js";import"./size-DBAVtyfh.js";import"./useSlots-BVnWFlln.js";import"./FSSpan-C0hD_rtU.js";import"./FSIcon-kYxhQpBa.js";import"./VIcon-pB5lRje4.js";import"./FSCol-CbFaK-Y1.js";import"./attrs-MHE5gvkP.js";import"./VOverlay-m43Qd8Ie.js";import"./easing-DY7PVvcf.js";import"./anchor-CUFzslut.js";import"./lazy-Ba4sW-ox.js";import"./router-4VCx4_Ap.js";import"./scopeId-yDI1GnDA.js";import"./transition-6b1RHmDX.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CgoHC2GQ.js";import"./VDefaultsProvider-D5yqZOZX.js";const R=w({name:"FSInformationsMenu",components:{FSMenu:c,FSCard:f,FSRow:A,FSText:g,FSButton:u},props:{content:{type:String,required:!1,default:null},location:{type:String,default:"top"},width:{type:[Array,String,Number],default:null},maxWidth:{type:[Array,String,Number],default:null},padding:{type:[Array,String,Number],default:"16px 8px"},iconSize:{type:String,default:"18px"},iconColor:{type:String,default:d.Primary},showCloseButton:{type:Boolean,default:!0},lineClamp:{type:Number,default:4}},emits:["update:modelValue"],setup(n){const o=B(!1),{getColors:p}=_(),m=p(d.Light);return{props:n,ColorEnum:d,modelValue:o,lightColors:m}}});function j(n,o,p,m,k,z){return V(),b(c,h({location:n.props.location,closeOnContentClick:!1,minWidth:"0",modelValue:n.modelValue,"onUpdate:modelValue":o[1]||(o[1]=r=>n.modelValue=r)},n.$attrs),{activator:e(({props:r})=>[l(n.$slots,"activator",T(W(r)),()=>[t(u,h(r,{color:n.props.iconColor,iconSize:n.props.iconSize,variant:"icon",icon:"mdi-information-outline"}),null,16,["color","iconSize"])])]),default:e(()=>[l(n.$slots,"menuContent",{},()=>[t(f,{maxWidth:n.props.maxWidth,width:n.props.width,padding:n.props.padding,elevation:!0,align:"center"},N({default:e(()=>[l(n.$slots,"cardContent",{},()=>[t(A,{align:"center-center"},{default:e(()=>[t(g,{font:"text-body",lineClamp:n.props.lineClamp},{default:e(()=>[v(x(n.props.content),1)]),_:1},8,["lineClamp"])]),_:1})])]),_:2},[n.props.showCloseButton?{name:"top-right",fn:e(()=>[t(u,{variant:"icon",icon:"mdi-close",iconSize:"18px",color:n.lightColors.dark,onClick:o[0]||(o[0]=r=>n.modelValue=!1)},null,8,["color"])]),key:"0"}:void 0]),1032,["maxWidth","width","padding"])])]),_:3},16,["location","modelValue"])}const a=$(R,[["render",j]]),q=w({name:"InformationsMenuInCardInformationsMenu"});function L(n,o,p,m,k,z){return V(),b(f,{width:"120",padding:"8"},{"top-right":e(()=>[t(a,{content:"I am an helpful text content. Allowed through 4 lines."})]),default:e(()=>[t(g,{lineClamp:2},{default:e(()=>[v(x(n.$tr("ui.examples.i-am-a-card-with-a","I am a card with a really helpful text content.")),1)]),_:1})]),_:1})}const U=$(q,[["render",L]]),G=`<template>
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
