import{g as M,u as O,b1 as Q,r as G,Q as F,R as H,a as U,p as j,I as J,b as r,m as C,V as K,F as X,aa as y,ag as w,ah as P,ai as Y,av as Z,at as h,au as $,an as B,aj as o,as as q,ao as V,ap as _,A as ee}from"./iframe-B-aTjdgU.js";import{m as re,V as k,b as te,a as D}from"./VWindowItem-DReSIsIx.js";import{V as oe}from"./VDefaultsProvider-D5yqZOZX.js";import{V as ae}from"./VBtn-lhwc0ATv.js";import{V as se}from"./VProgressLinear-DhKv4yer.js";import{m as ne,V as T}from"./VImg-PXy5QiD8.js";import{F as I}from"./FSButton-CnMC0QuD.js";import{F as le}from"./FSCol-CbFaK-Y1.js";import"./preload-helper-Dp1pzeXC.js";import"./group-DXpaBL_F.js";import"./lazy-Ba4sW-ox.js";import"./transition-6b1RHmDX.js";import"./border-DxaGyx2f.js";import"./density-CdvoM63E.js";import"./elevation-CvGBrAyr.js";import"./rounded-Da_MCWre.js";import"./variant-BIa0M5zm.js";import"./color-CmU1hPGL.js";import"./loader-Da8VCqo0.js";import"./position-0YWoewom.js";import"./router-4VCx4_Ap.js";import"./size-DBAVtyfh.js";import"./index-CE-Aj58t.js";import"./VIcon-pB5lRje4.js";import"./VProgressCircular-BVXw5LOz.js";import"./intersectionObserver-DeAXVn_K.js";import"./anchor-CUFzslut.js";import"./index-X_8bFy3h.js";import"./FSRouterLink-qMGg9vPi.js";import"./FSText-C9yQxUsL.js";import"./useColors-CjhsT2PJ.js";import"./useBreakpoints-BUlwDCMl.js";import"./useSlots-BVnWFlln.js";import"./FSSpan-C0hD_rtU.js";import"./FSIcon-kYxhQpBa.js";import"./css-B_AZAk4r.js";import"./FSCard-BZg6SCzt.js";import"./FSRow-CA_gLnG8.js";import"./attrs-MHE5gvkP.js";const ie=j({color:String,cycle:Boolean,delimiterIcon:{type:J,default:"$delimiter"},height:{type:[Number,String],default:500},hideDelimiters:Boolean,hideDelimiterBackground:Boolean,interval:{type:[Number,String],default:6e3,validator:e=>Number(e)>0},progress:[Boolean,String],verticalDelimiters:[Boolean,String],...re({continuous:!0,mandatory:"force",showArrows:!0})},"VCarousel"),ue=M()({name:"VCarousel",props:ie(),emits:{"update:modelValue":e=>!0},setup(e,l){let{slots:t}=l;const a=O(e,"modelValue"),{t:i}=Q(),s=G();let d=-1;F(a,m),F(()=>e.interval,m),F(()=>e.cycle,v=>{v?m():window.clearTimeout(d)}),H(u);function u(){!e.cycle||!s.value||(d=window.setTimeout(s.value.group.next,+e.interval>0?+e.interval:6e3))}function m(){window.clearTimeout(d),window.requestAnimationFrame(u)}return U(()=>{const v=k.filterProps(e);return r(k,C({ref:s},v,{modelValue:a.value,"onUpdate:modelValue":g=>a.value=g,class:["v-carousel",{"v-carousel--hide-delimiter-background":e.hideDelimiterBackground,"v-carousel--vertical-delimiters":e.verticalDelimiters},e.class],style:[{height:K(e.height)},e.style]}),{default:t.default,additional:g=>{let{group:n}=g;return r(X,null,[!e.hideDelimiters&&r("div",{class:"v-carousel__controls",style:{left:e.verticalDelimiters==="left"&&e.verticalDelimiters?0:"auto",right:e.verticalDelimiters==="right"?0:"auto"}},[n.items.value.length>0&&r(oe,{defaults:{VBtn:{color:e.color,icon:e.delimiterIcon,size:"x-small",variant:"text"}},scoped:!0},{default:()=>[n.items.value.map((c,E)=>{const b={id:`carousel-item-${c.id}`,"aria-label":i("$vuetify.carousel.ariaLabel.delimiter",E+1,n.items.value.length),class:["v-carousel__controls__item",n.isSelected(c.id)&&"v-btn--active"],onClick:()=>n.select(c.id,!0)};return t.item?t.item({props:b,item:c}):r(ae,C(c,b),null)})]})]),e.progress&&r(se,{class:"v-carousel__progress",color:typeof e.progress=="string"?e.progress:void 0,modelValue:(n.getItemIndex(a.value)+1)/n.items.value.length*100},null)])},prev:t.prev,next:t.next})}),{}}}),me=j({...ne(),...te()},"VCarouselItem"),ce=M()({name:"VCarouselItem",inheritAttrs:!1,props:me(),setup(e,l){let{slots:t,attrs:a}=l;U(()=>{const i=T.filterProps(e),s=D.filterProps(e);return r(D,C({class:["v-carousel-item",e.class]},s),{default:()=>[r(T,C(a,i),t)]})})}}),de=y({name:"FSCarousel"});function pe(e,l,t,a,i,s){return B(),P(ue,h($(e.$attrs)),Y({_:2},[Z(e.$slots,(d,u)=>({name:u,fn:o(m=>[q(e.$slots,u,h($(m)))])}))]),1040)}const x=w(de,[["render",pe]]),fe=y({name:"FSCarouselItem"});function Se(e,l,t,a,i,s){return B(),P(ce,h($(e.$attrs)),{default:o(()=>[q(e.$slots,"default")]),_:3},16)}const S=w(fe,[["render",Se]]),Ce=y({name:"CarouselVariations"});function ve(e,l,t,a,i,s){return B(),P(le,{gap:"10px"},{default:o(()=>[r(x,{direction:"vertical",continuous:!1,interval:1e3,cycle:!1,showArrows:"hover"},{default:o(()=>[r(S,null,{default:o(()=>[r(I,null,{default:o(()=>[V(_(e.$tr("ui.examples.primary-color","Primary color")),1)]),_:1})]),_:1}),r(S,null,{default:o(()=>[r(I,null,{default:o(()=>[V(_(e.$tr("ui.examples.secondary-color","Secondary color")),1)]),_:1})]),_:1}),r(S,null,{default:o(()=>[r(I,null,{default:o(()=>[V(_(e.$tr("ui.examples.tertiary-color","Tertiary color")),1)]),_:1})]),_:1})]),_:1})]),_:1})}const ge=w(Ce,[["render",ve]]),Fe=`<template>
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
}`,...(L=(N=p.parameters)==null?void 0:N.docs)==null?void 0:L.source}}};var R,W,z;f.parameters={...f.parameters,docs:{...(R=f.parameters)==null?void 0:R.docs,source:{originalSource:`{
  render: () => h(CarouselVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: CarouselVariationsSource } } }
}`,...(z=(W=f.parameters)==null?void 0:W.docs)==null?void 0:z.source}}};export{p as Default,f as Variations,nr as __namedExportsOrder,sr as default};
