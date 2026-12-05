import{g as M,u as Q,b0 as j,r as G,Q as F,R as H,a as U,p as q,I as J,b as r,m as C,W as K,F as X,aa as y,af as w,ag as P,ah as Y,au as Z,as as h,at as $,am as B,ai as o,ar as E,an as V,ao as _,A as ee}from"./iframe-DCShB-YT.js";import{m as re,V as k,b as te,a as D}from"./VWindowItem-Dvmji_YP.js";import{V as oe}from"./VDefaultsProvider-CJEuOC_M.js";import{V as ae}from"./VBtn-CEMYX4Vq.js";import{V as se}from"./VProgressLinear-XX5CdX_K.js";import{m as ne,V as T}from"./VImg-n3OB9Ox1.js";import{_ as I}from"./FSButton-CXvVxdTp.js";import{F as le}from"./FSCol-CW9w_jFJ.js";import"./preload-helper-Dp1pzeXC.js";import"./group-D7Bet1N3.js";import"./lazy-CVTjXEbE.js";import"./transition-zT-vWVdu.js";import"./border-BFSXOvKu.js";import"./density-SMNsfjKz.js";import"./elevation-cW7DwKlx.js";import"./rounded-D7XKqZwP.js";import"./variant-B2FcwuGG.js";import"./color-D-eh9wYE.js";import"./loader-BhzQ4rl6.js";import"./position-CYoph8Bw.js";import"./router-zEdBB9lq.js";import"./size-BeVhU3ol.js";import"./index-B_6q26Ko.js";import"./VIcon-DENSUaUO.js";import"./VProgressCircular-Cge7DoVz.js";import"./intersectionObserver-BEsCRQVN.js";import"./anchor-B8Qnrq2Q.js";import"./index-UiRQittj.js";import"./FSRouterLink-BwOfIvKL.js";import"./FSText-BhZEvkyh.js";import"./useColors-DV2JO-RJ.js";import"./useBreakpoints-SI6kURv0.js";import"./useSlots-BCTY6I8h.js";import"./FSSpan-BmIWtC-4.js";import"./FSIcon-BMPa4YUc.js";import"./css-B95V08Qz.js";import"./FSCard-BX1Lphlb.js";import"./FSRow-BRUz8C5e.js";import"./attrs-MHE5gvkP.js";const ie=q({color:String,cycle:Boolean,delimiterIcon:{type:J,default:"$delimiter"},height:{type:[Number,String],default:500},hideDelimiters:Boolean,hideDelimiterBackground:Boolean,interval:{type:[Number,String],default:6e3,validator:e=>Number(e)>0},progress:[Boolean,String],verticalDelimiters:[Boolean,String],...re({continuous:!0,mandatory:"force",showArrows:!0})},"VCarousel"),ue=M()({name:"VCarousel",props:ie(),emits:{"update:modelValue":e=>!0},setup(e,l){let{slots:t}=l;const a=Q(e,"modelValue"),{t:i}=j(),s=G();let d=-1;F(a,m),F(()=>e.interval,m),F(()=>e.cycle,g=>{g?m():window.clearTimeout(d)}),H(u);function u(){!e.cycle||!s.value||(d=window.setTimeout(s.value.group.next,+e.interval>0?+e.interval:6e3))}function m(){window.clearTimeout(d),window.requestAnimationFrame(u)}return U(()=>{const g=k.filterProps(e);return r(k,C({ref:s},g,{modelValue:a.value,"onUpdate:modelValue":v=>a.value=v,class:["v-carousel",{"v-carousel--hide-delimiter-background":e.hideDelimiterBackground,"v-carousel--vertical-delimiters":e.verticalDelimiters},e.class],style:[{height:K(e.height)},e.style]}),{default:t.default,additional:v=>{let{group:n}=v;return r(X,null,[!e.hideDelimiters&&r("div",{class:"v-carousel__controls",style:{left:e.verticalDelimiters==="left"&&e.verticalDelimiters?0:"auto",right:e.verticalDelimiters==="right"?0:"auto"}},[n.items.value.length>0&&r(oe,{defaults:{VBtn:{color:e.color,icon:e.delimiterIcon,size:"x-small",variant:"text"}},scoped:!0},{default:()=>[n.items.value.map((c,O)=>{const b={id:`carousel-item-${c.id}`,"aria-label":i("$vuetify.carousel.ariaLabel.delimiter",O+1,n.items.value.length),class:["v-carousel__controls__item",n.isSelected(c.id)&&"v-btn--active"],onClick:()=>n.select(c.id,!0)};return t.item?t.item({props:b,item:c}):r(ae,C(c,b),null)})]})]),e.progress&&r(se,{class:"v-carousel__progress",color:typeof e.progress=="string"?e.progress:void 0,modelValue:(n.getItemIndex(a.value)+1)/n.items.value.length*100},null)])},prev:t.prev,next:t.next})}),{}}}),me=q({...ne(),...te()},"VCarouselItem"),ce=M()({name:"VCarouselItem",inheritAttrs:!1,props:me(),setup(e,l){let{slots:t,attrs:a}=l;U(()=>{const i=T.filterProps(e),s=D.filterProps(e);return r(D,C({class:["v-carousel-item",e.class]},s),{default:()=>[r(T,C(a,i),t)]})})}}),de=y({name:"FSCarousel"});function pe(e,l,t,a,i,s){return B(),P(ue,h($(e.$attrs)),Y({_:2},[Z(e.$slots,(d,u)=>({name:u,fn:o(m=>[E(e.$slots,u,h($(m)))])}))]),1040)}const x=w(de,[["render",pe]]),fe=y({name:"FSCarouselItem"});function Se(e,l,t,a,i,s){return B(),P(ce,h($(e.$attrs)),{default:o(()=>[E(e.$slots,"default")]),_:3},16)}const S=w(fe,[["render",Se]]),Ce=y({name:"CarouselVariations"});function ge(e,l,t,a,i,s){return B(),P(le,{gap:"10px"},{default:o(()=>[r(x,{direction:"vertical",continuous:!1,interval:1e3,cycle:!1,showArrows:"hover"},{default:o(()=>[r(S,null,{default:o(()=>[r(I,null,{default:o(()=>[V(_(e.$tr("ui.examples.primary-color","Primary color")),1)]),_:1})]),_:1}),r(S,null,{default:o(()=>[r(I,null,{default:o(()=>[V(_(e.$tr("ui.examples.secondary-color","Secondary color")),1)]),_:1})]),_:1}),r(S,null,{default:o(()=>[r(I,null,{default:o(()=>[V(_(e.$tr("ui.examples.tertiary-color","Tertiary color")),1)]),_:1})]),_:1})]),_:1})]),_:1})}const ve=w(Ce,[["render",ge]]),Fe=`<template>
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
    `})},f={render:()=>ee(ve),parameters:{controls:{disable:!0},docs:{source:{code:Fe}}}},nr=["Default","Variations"];var A,N,W;p.parameters={...p.parameters,docs:{...(A=p.parameters)==null?void 0:A.docs,source:{originalSource:`{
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
}`,...(W=(N=p.parameters)==null?void 0:N.docs)==null?void 0:W.source}}};var L,R,z;f.parameters={...f.parameters,docs:{...(L=f.parameters)==null?void 0:L.docs,source:{originalSource:`{
  render: () => h(CarouselVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: CarouselVariationsSource } } }
}`,...(z=(R=f.parameters)==null?void 0:R.docs)==null?void 0:z.source}}};export{p as Default,f as Variations,nr as __namedExportsOrder,sr as default};
