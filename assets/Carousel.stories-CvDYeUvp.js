import{g as E,u as K,bl as O,r as j,L as F,V as G,a as M,p as U,I as H,b as r,m as C,$ as Q,F as X,ap as y,aw as w,ax as B,ay as Y,aL as Z,aJ as $,aK as h,aD as P,az as o,aI as q,aE as V,aF as _,B as ee}from"./iframe-DE0PSNpF.js";import{m as re,V as D,b as te,a as k}from"./VWindowItem-F-GrX5if.js";import{V as oe}from"./VDefaultsProvider-CU2E4UAU.js";import{V as ae}from"./VBtn-DKRmqglV.js";import{V as se}from"./VProgressLinear-Bu19yu2l.js";import{m as ne,V as T}from"./VImg-D_d_1EC7.js";import{_ as I}from"./FSButton-C8y4Fd45.js";import{F as le}from"./FSCol-SFln5q6S.js";import"./preload-helper-Dp1pzeXC.js";import"./group-MUhr319V.js";import"./lazy-Bde-i1Y5.js";import"./transition-CCN_XYGc.js";import"./border-p01P-H_n.js";import"./density-D8tUBPLx.js";import"./elevation-DGIbz1Az.js";import"./rounded-DdyJDo-i.js";import"./variant-8ww4ZRAC.js";import"./color-CSCN9iko.js";import"./loader-aoK7dGbT.js";import"./location-BbSjO5nV.js";import"./anchor-BSGtnJlr.js";import"./position-BY71hR0B.js";import"./router-DYlWxc7o.js";import"./size-_Zvqg3hZ.js";import"./index-DQCVmCfB.js";import"./VIcon-BtfoQ3Lm.js";import"./VProgressCircular-CfHOzanm.js";import"./intersectionObserver-DXovxQU9.js";import"./index-BgljU0R7.js";import"./FSRouterLink-peYKLZ9L.js";import"./FSText-BHJjQfdE.js";import"./useColors-Fl1lmcuN.js";import"./useSlots-8z78zF_U.js";import"./useTextFonts-UiDDq2-4.js";import"./useBreakpoints-C6_F8sBy.js";import"./FSSpan-Dc3tA2yx.js";import"./FSIcon-D691SAmY.js";import"./css-Vx_gdQ6_.js";import"./FSCard-DTGX-Qok.js";import"./FSRow-4-fufKzE.js";import"./attrs-MHE5gvkP.js";const ie=U({color:String,cycle:Boolean,delimiterIcon:{type:H,default:"$delimiter"},height:{type:[Number,String],default:500},hideDelimiters:Boolean,hideDelimiterBackground:Boolean,interval:{type:[Number,String],default:6e3,validator:e=>Number(e)>0},progress:[Boolean,String],verticalDelimiters:[Boolean,String],...re({continuous:!0,mandatory:"force",showArrows:!0})},"VCarousel"),ue=E()({name:"VCarousel",props:ie(),emits:{"update:modelValue":e=>!0},setup(e,l){let{slots:t}=l;const a=K(e,"modelValue"),{t:i}=O(),s=j();let d=-1;F(a,m),F(()=>e.interval,m),F(()=>e.cycle,v=>{v?m():window.clearTimeout(d)}),G(u);function u(){!e.cycle||!s.value||(d=window.setTimeout(s.value.group.next,+e.interval>0?+e.interval:6e3))}function m(){window.clearTimeout(d),window.requestAnimationFrame(u)}return M(()=>{const v=D.filterProps(e);return r(D,C({ref:s},v,{modelValue:a.value,"onUpdate:modelValue":g=>a.value=g,class:["v-carousel",{"v-carousel--hide-delimiter-background":e.hideDelimiterBackground,"v-carousel--vertical-delimiters":e.verticalDelimiters},e.class],style:[{height:Q(e.height)},e.style]}),{default:t.default,additional:g=>{let{group:n}=g;return r(X,null,[!e.hideDelimiters&&r("div",{class:"v-carousel__controls",style:{left:e.verticalDelimiters==="left"&&e.verticalDelimiters?0:"auto",right:e.verticalDelimiters==="right"?0:"auto"}},[n.items.value.length>0&&r(oe,{defaults:{VBtn:{color:e.color,icon:e.delimiterIcon,size:"x-small",variant:"text"}},scoped:!0},{default:()=>[n.items.value.map((c,J)=>{const b={id:`carousel-item-${c.id}`,"aria-label":i("$vuetify.carousel.ariaLabel.delimiter",J+1,n.items.value.length),class:["v-carousel__controls__item",n.isSelected(c.id)&&"v-btn--active"],onClick:()=>n.select(c.id,!0)};return t.item?t.item({props:b,item:c}):r(ae,C(c,b),null)})]})]),e.progress&&r(se,{class:"v-carousel__progress",color:typeof e.progress=="string"?e.progress:void 0,modelValue:(n.getItemIndex(a.value)+1)/n.items.value.length*100},null)])},prev:t.prev,next:t.next})}),{}}}),me=U({...ne(),...te()},"VCarouselItem"),ce=E()({name:"VCarouselItem",inheritAttrs:!1,props:me(),setup(e,l){let{slots:t,attrs:a}=l;M(()=>{const i=T.filterProps(e),s=k.filterProps(e);return r(k,C({class:["v-carousel-item",e.class]},s),{default:()=>[r(T,C(a,i),t)]})})}}),de=y({name:"FSCarousel"});function pe(e,l,t,a,i,s){return P(),B(ue,$(h(e.$attrs)),Y({_:2},[Z(e.$slots,(d,u)=>({name:u,fn:o(m=>[q(e.$slots,u,$(h(m)))])}))]),1040)}const x=w(de,[["render",pe]]),fe=y({name:"FSCarouselItem"});function Se(e,l,t,a,i,s){return P(),B(ce,$(h(e.$attrs)),{default:o(()=>[q(e.$slots,"default")]),_:3},16)}const S=w(fe,[["render",Se]]),Ce=y({name:"CarouselVariations"});function ve(e,l,t,a,i,s){return P(),B(le,{gap:"10px"},{default:o(()=>[r(x,{direction:"vertical",continuous:!1,interval:1e3,cycle:!1,showArrows:"hover"},{default:o(()=>[r(S,null,{default:o(()=>[r(I,null,{default:o(()=>[V(_(e.$tr("ui.examples.primary-color","Primary color")),1)]),_:1})]),_:1}),r(S,null,{default:o(()=>[r(I,null,{default:o(()=>[V(_(e.$tr("ui.examples.secondary-color","Secondary color")),1)]),_:1})]),_:1}),r(S,null,{default:o(()=>[r(I,null,{default:o(()=>[V(_(e.$tr("ui.examples.tertiary-color","Tertiary color")),1)]),_:1})]),_:1})]),_:1})]),_:1})}const ge=w(Ce,[["render",ve]]),Fe=`<template>
  <FSCol
    gap="10px"
  >
    <FSCarousel
      direction="vertical"
      :continuous="false"
      :interval="1000"
      :cycle="false"
      showArrows="hover"
    >
      <FSCarouselItem>
        <FSButton>
          {{ $tr("ui.examples.primary-color", "Primary color") }}
        </FSButton>
      </FSCarouselItem>
      <FSCarouselItem>
        <FSButton>
          {{ $tr("ui.examples.secondary-color", "Secondary color") }}
        </FSButton>
      </FSCarouselItem>
      <FSCarouselItem>
        <FSButton>
          {{ $tr("ui.examples.tertiary-color", "Tertiary color") }}
        </FSButton>
      </FSCarouselItem>
    </FSCarousel>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "CarouselVariations"
});
<\/script>
`,lr={title:"Shared/Components/Carousel",component:x,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},p={render:e=>({components:{FSCarousel:x,FSCarouselItem:S},setup(){return{args:e}},template:`
      <FSCarousel
        v-bind="args"
      >
        <FSCarouselItem>
          First slide
        </FSCarouselItem>
        <FSCarouselItem>
          Second slide
        </FSCarouselItem>
      </FSCarousel>
    `})},f={render:()=>ee(ge),parameters:{controls:{disable:!0},docs:{source:{code:Fe}}}},ir=["Default","Variations"];var L,A,N;p.parameters={...p.parameters,docs:{...(L=p.parameters)==null?void 0:L.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSCarousel, FSCarouselItem },
    setup() {
      return { args };
    },
    template: \`
      <FSCarousel
        v-bind="args"
      >
        <FSCarouselItem>
          First slide
        </FSCarouselItem>
        <FSCarouselItem>
          Second slide
        </FSCarouselItem>
      </FSCarousel>
    \`
  })
}`,...(N=(A=p.parameters)==null?void 0:A.docs)==null?void 0:N.source}}};var W,z,R;f.parameters={...f.parameters,docs:{...(W=f.parameters)==null?void 0:W.docs,source:{originalSource:`{
  render: () => h(CarouselVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: CarouselVariationsSource } } }
}`,...(R=(z=f.parameters)==null?void 0:z.docs)==null?void 0:R.source}}};export{p as Default,f as Variations,ir as __namedExportsOrder,lr as default};
