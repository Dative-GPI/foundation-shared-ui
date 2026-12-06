import{g as z,u as O,b2 as X,r as G,R as F,S as H,a as M,p as U,I as J,b as r,m as C,X as K,F as Q,ag as y,ah as w,ai as B,aj as Y,aw as Z,au as h,av as $,ao as P,ak as o,at as j,ap as V,aq as _,B as ee}from"./iframe-BH4-ANPI.js";import{m as re,V as k,b as te,a as D}from"./VWindowItem-CXmH7jA-.js";import{V as oe}from"./VDefaultsProvider-DbarXfNY.js";import{V as ae}from"./VBtn-L89h7UfE.js";import{V as se}from"./VProgressLinear-BCLY0ADM.js";import{m as ne,V as T}from"./VImg-CLc_QuuD.js";import{_ as I}from"./FSButton-DJyeefwW.js";import{F as le}from"./FSCol-DN5hATBE.js";import"./preload-helper-Dp1pzeXC.js";import"./group-BP4wtDAl.js";import"./lazy-Bvwr_vlf.js";import"./transition-DVqul4Lb.js";import"./border-fdcCeNVY.js";import"./density-ByJsg2Df.js";import"./elevation-D74fCQWm.js";import"./rounded-Bn7wwJ26.js";import"./variant-CApI8qPr.js";import"./color-CVWm3h_d.js";import"./loader-DjrS8I41.js";import"./position-BS7OmHWJ.js";import"./router-DMfhxDrR.js";import"./size-BHwM4Oob.js";import"./index-DWfEsNbz.js";import"./VIcon-0QF0XkUq.js";import"./VProgressCircular-C61OlY_a.js";import"./intersectionObserver-DaRZEz1_.js";import"./anchor-kKhaUkDv.js";import"./index-TzuLTxkm.js";import"./FSRouterLink-E2Jh4vVX.js";import"./FSText-D6D59gb_.js";import"./useColors-b9iW5NUu.js";import"./useBreakpoints-C_4cc6EY.js";import"./useSlots-DXLDqfrS.js";import"./FSSpan-BL9yI-eD.js";import"./FSIcon-BychSWsL.js";import"./css-veo0I_SR.js";import"./FSCard-BXDuTvED.js";import"./FSRow-CYsqV3ei.js";import"./attrs-MHE5gvkP.js";const ie=U({color:String,cycle:Boolean,delimiterIcon:{type:J,default:"$delimiter"},height:{type:[Number,String],default:500},hideDelimiters:Boolean,hideDelimiterBackground:Boolean,interval:{type:[Number,String],default:6e3,validator:e=>Number(e)>0},progress:[Boolean,String],verticalDelimiters:[Boolean,String],...re({continuous:!0,mandatory:"force",showArrows:!0})},"VCarousel"),ue=z()({name:"VCarousel",props:ie(),emits:{"update:modelValue":e=>!0},setup(e,l){let{slots:t}=l;const a=O(e,"modelValue"),{t:i}=X(),s=G();let d=-1;F(a,m),F(()=>e.interval,m),F(()=>e.cycle,v=>{v?m():window.clearTimeout(d)}),H(u);function u(){!e.cycle||!s.value||(d=window.setTimeout(s.value.group.next,+e.interval>0?+e.interval:6e3))}function m(){window.clearTimeout(d),window.requestAnimationFrame(u)}return M(()=>{const v=k.filterProps(e);return r(k,C({ref:s},v,{modelValue:a.value,"onUpdate:modelValue":g=>a.value=g,class:["v-carousel",{"v-carousel--hide-delimiter-background":e.hideDelimiterBackground,"v-carousel--vertical-delimiters":e.verticalDelimiters},e.class],style:[{height:K(e.height)},e.style]}),{default:t.default,additional:g=>{let{group:n}=g;return r(Q,null,[!e.hideDelimiters&&r("div",{class:"v-carousel__controls",style:{left:e.verticalDelimiters==="left"&&e.verticalDelimiters?0:"auto",right:e.verticalDelimiters==="right"?0:"auto"}},[n.items.value.length>0&&r(oe,{defaults:{VBtn:{color:e.color,icon:e.delimiterIcon,size:"x-small",variant:"text"}},scoped:!0},{default:()=>[n.items.value.map((c,E)=>{const b={id:`carousel-item-${c.id}`,"aria-label":i("$vuetify.carousel.ariaLabel.delimiter",E+1,n.items.value.length),class:["v-carousel__controls__item",n.isSelected(c.id)&&"v-btn--active"],onClick:()=>n.select(c.id,!0)};return t.item?t.item({props:b,item:c}):r(ae,C(c,b),null)})]})]),e.progress&&r(se,{class:"v-carousel__progress",color:typeof e.progress=="string"?e.progress:void 0,modelValue:(n.getItemIndex(a.value)+1)/n.items.value.length*100},null)])},prev:t.prev,next:t.next})}),{}}}),me=U({...ne(),...te()},"VCarouselItem"),ce=z()({name:"VCarouselItem",inheritAttrs:!1,props:me(),setup(e,l){let{slots:t,attrs:a}=l;M(()=>{const i=T.filterProps(e),s=D.filterProps(e);return r(D,C({class:["v-carousel-item",e.class]},s),{default:()=>[r(T,C(a,i),t)]})})}}),de=y({name:"FSCarousel"});function pe(e,l,t,a,i,s){return P(),B(ue,h($(e.$attrs)),Y({_:2},[Z(e.$slots,(d,u)=>({name:u,fn:o(m=>[j(e.$slots,u,h($(m)))])}))]),1040)}const x=w(de,[["render",pe]]),fe=y({name:"FSCarouselItem"});function Se(e,l,t,a,i,s){return P(),B(ce,h($(e.$attrs)),{default:o(()=>[j(e.$slots,"default")]),_:3},16)}const S=w(fe,[["render",Se]]),Ce=y({name:"CarouselVariations"});function ve(e,l,t,a,i,s){return P(),B(le,{gap:"10px"},{default:o(()=>[r(x,{direction:"vertical",continuous:!1,interval:1e3,cycle:!1,showArrows:"hover"},{default:o(()=>[r(S,null,{default:o(()=>[r(I,null,{default:o(()=>[V(_(e.$tr("ui.examples.primary-color","Primary color")),1)]),_:1})]),_:1}),r(S,null,{default:o(()=>[r(I,null,{default:o(()=>[V(_(e.$tr("ui.examples.secondary-color","Secondary color")),1)]),_:1})]),_:1}),r(S,null,{default:o(()=>[r(I,null,{default:o(()=>[V(_(e.$tr("ui.examples.tertiary-color","Tertiary color")),1)]),_:1})]),_:1})]),_:1})]),_:1})}const ge=w(Ce,[["render",ve]]),Fe=`<template>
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
`,sr={title:"Shared/Components/Carousel",component:x,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},p={render:e=>({components:{FSCarousel:x,FSCarouselItem:S},setup(){return{args:e}},template:`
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
    `})},f={render:()=>ee(ge),parameters:{controls:{disable:!0},docs:{source:{code:Fe}}}},nr=["Default","Variations"];var A,N,L;p.parameters={...p.parameters,docs:{...(A=p.parameters)==null?void 0:A.docs,source:{originalSource:`{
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
}`,...(L=(N=p.parameters)==null?void 0:N.docs)==null?void 0:L.source}}};var R,W,q;f.parameters={...f.parameters,docs:{...(R=f.parameters)==null?void 0:R.docs,source:{originalSource:`{
  render: () => h(CarouselVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: CarouselVariationsSource } } }
}`,...(q=(W=f.parameters)==null?void 0:W.docs)==null?void 0:q.source}}};export{p as Default,f as Variations,nr as __namedExportsOrder,sr as default};
