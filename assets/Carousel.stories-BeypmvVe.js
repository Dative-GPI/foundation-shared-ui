import{g as M,u as Q,b0 as j,r as G,Q as F,R as H,a as U,p as q,I as J,b as r,m as C,W as K,F as X,aa as y,af as w,ag as P,ah as Y,au as Z,as as h,at as $,am as B,ai as o,ar as E,an as V,ao as _,A as ee}from"./iframe-DRYd8-rE.js";import{m as re,V as k,b as te,a as D}from"./VWindowItem-B2B4SqhT.js";import{V as oe}from"./VDefaultsProvider-DcXUL0P7.js";import{V as ae}from"./VBtn-DTJXET0X.js";import{V as se}from"./VProgressLinear-BGK88qyr.js";import{m as ne,V as T}from"./VImg-CEcwWO9q.js";import{_ as I}from"./FSButton-DI7BRigq.js";import{F as le}from"./FSCol-DyMOPWAa.js";import"./preload-helper-Dp1pzeXC.js";import"./group-ChuQJhr4.js";import"./lazy-KHo24J4Z.js";import"./transition-BDc_bc7I.js";import"./border-C3aagDxB.js";import"./density--IXOrkWl.js";import"./elevation-qSDz8bRc.js";import"./rounded-D4gONot-.js";import"./variant-ytOc7xQC.js";import"./color-CwN6KGm-.js";import"./loader-cFGsCbZ9.js";import"./position-Dzay84tJ.js";import"./router-B2aUiXPD.js";import"./size-CUGKKYUk.js";import"./index-DqUDtr7i.js";import"./VIcon-FY4CLpxi.js";import"./VProgressCircular-CzDIcpQs.js";import"./intersectionObserver-tlzbhX34.js";import"./anchor-DcLjiaPz.js";import"./index-DVw7Hg4U.js";import"./FSRouterLink-uYsjdOmH.js";import"./FSText-2XczAiWf.js";import"./useColors-DLwV41R9.js";import"./useBreakpoints-BMjyCyED.js";import"./useSlots-C-JOfHb7.js";import"./FSSpan-Dih4vwh9.js";import"./FSIcon-CKa2dZht.js";import"./css-DLqjJy08.js";import"./FSCard-schC8JFg.js";import"./FSRow-C30c82we.js";import"./attrs-MHE5gvkP.js";const ie=q({color:String,cycle:Boolean,delimiterIcon:{type:J,default:"$delimiter"},height:{type:[Number,String],default:500},hideDelimiters:Boolean,hideDelimiterBackground:Boolean,interval:{type:[Number,String],default:6e3,validator:e=>Number(e)>0},progress:[Boolean,String],verticalDelimiters:[Boolean,String],...re({continuous:!0,mandatory:"force",showArrows:!0})},"VCarousel"),ue=M()({name:"VCarousel",props:ie(),emits:{"update:modelValue":e=>!0},setup(e,l){let{slots:t}=l;const a=Q(e,"modelValue"),{t:i}=j(),s=G();let d=-1;F(a,m),F(()=>e.interval,m),F(()=>e.cycle,g=>{g?m():window.clearTimeout(d)}),H(u);function u(){!e.cycle||!s.value||(d=window.setTimeout(s.value.group.next,+e.interval>0?+e.interval:6e3))}function m(){window.clearTimeout(d),window.requestAnimationFrame(u)}return U(()=>{const g=k.filterProps(e);return r(k,C({ref:s},g,{modelValue:a.value,"onUpdate:modelValue":v=>a.value=v,class:["v-carousel",{"v-carousel--hide-delimiter-background":e.hideDelimiterBackground,"v-carousel--vertical-delimiters":e.verticalDelimiters},e.class],style:[{height:K(e.height)},e.style]}),{default:t.default,additional:v=>{let{group:n}=v;return r(X,null,[!e.hideDelimiters&&r("div",{class:"v-carousel__controls",style:{left:e.verticalDelimiters==="left"&&e.verticalDelimiters?0:"auto",right:e.verticalDelimiters==="right"?0:"auto"}},[n.items.value.length>0&&r(oe,{defaults:{VBtn:{color:e.color,icon:e.delimiterIcon,size:"x-small",variant:"text"}},scoped:!0},{default:()=>[n.items.value.map((c,O)=>{const b={id:`carousel-item-${c.id}`,"aria-label":i("$vuetify.carousel.ariaLabel.delimiter",O+1,n.items.value.length),class:["v-carousel__controls__item",n.isSelected(c.id)&&"v-btn--active"],onClick:()=>n.select(c.id,!0)};return t.item?t.item({props:b,item:c}):r(ae,C(c,b),null)})]})]),e.progress&&r(se,{class:"v-carousel__progress",color:typeof e.progress=="string"?e.progress:void 0,modelValue:(n.getItemIndex(a.value)+1)/n.items.value.length*100},null)])},prev:t.prev,next:t.next})}),{}}}),me=q({...ne(),...te()},"VCarouselItem"),ce=M()({name:"VCarouselItem",inheritAttrs:!1,props:me(),setup(e,l){let{slots:t,attrs:a}=l;U(()=>{const i=T.filterProps(e),s=D.filterProps(e);return r(D,C({class:["v-carousel-item",e.class]},s),{default:()=>[r(T,C(a,i),t)]})})}}),de=y({name:"FSCarousel"});function pe(e,l,t,a,i,s){return B(),P(ue,h($(e.$attrs)),Y({_:2},[Z(e.$slots,(d,u)=>({name:u,fn:o(m=>[E(e.$slots,u,h($(m)))])}))]),1040)}const x=w(de,[["render",pe]]),fe=y({name:"FSCarouselItem"});function Se(e,l,t,a,i,s){return B(),P(ce,h($(e.$attrs)),{default:o(()=>[E(e.$slots,"default")]),_:3},16)}const S=w(fe,[["render",Se]]),Ce=y({name:"CarouselVariations"});function ge(e,l,t,a,i,s){return B(),P(le,{gap:"10px"},{default:o(()=>[r(x,{direction:"vertical",continuous:!1,interval:1e3,cycle:!1,showArrows:"hover"},{default:o(()=>[r(S,null,{default:o(()=>[r(I,null,{default:o(()=>[V(_(e.$tr("ui.examples.primary-color","Primary color")),1)]),_:1})]),_:1}),r(S,null,{default:o(()=>[r(I,null,{default:o(()=>[V(_(e.$tr("ui.examples.secondary-color","Secondary color")),1)]),_:1})]),_:1}),r(S,null,{default:o(()=>[r(I,null,{default:o(()=>[V(_(e.$tr("ui.examples.tertiary-color","Tertiary color")),1)]),_:1})]),_:1})]),_:1})]),_:1})}const ve=w(Ce,[["render",ge]]),Fe=`<template>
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
