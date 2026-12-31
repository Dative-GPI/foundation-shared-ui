import{g as U,u as O,b8 as Y,r as j,K as F,U as G,a as M,p as q,I as H,b as r,m as C,Y as J,F as Q,ah as $,am as w,an as B,ao as X,aB as Z,az as h,aA as y,at as P,ap as o,ay as E,au as V,av as _,B as ee}from"./iframe-QyqT_2C4.js";import{m as re,V as k,b as te,a as D}from"./VWindowItem-DIMIn98H.js";import{V as oe}from"./VDefaultsProvider-ChHn_CqX.js";import{V as ae}from"./VBtn-BKA0HRFs.js";import{V as se}from"./VProgressLinear-D_a9G1P8.js";import{m as ne,V as T}from"./VImg-fqzqBs6j.js";import{_ as I}from"./FSButton-YORmWKyJ.js";import{F as le}from"./FSCol-DMOCFiX8.js";import"./preload-helper-Dp1pzeXC.js";import"./group-Cl8bIyWd.js";import"./lazy-C1D2Du4o.js";import"./transition-CjAUwc8X.js";import"./border-CWBXqozT.js";import"./density-Dcin4X7K.js";import"./elevation-BoErLJ_a.js";import"./rounded-DV--YyXZ.js";import"./variant-DnV325QX.js";import"./color-D9QnzjdJ.js";import"./loader-BOFz_yvj.js";import"./position-BaCKu1Px.js";import"./router-4a0_ZTME.js";import"./size-DIT7cU7l.js";import"./index-BTb9hcEt.js";import"./VIcon-BxpqLi_P.js";import"./VProgressCircular-BqwXfPEn.js";import"./intersectionObserver-1kdTzm0k.js";import"./anchor-Dyu46PMu.js";import"./index-7uazTp-I.js";import"./FSRouterLink-5sxPwtsQ.js";import"./FSText-D3E8ajF9.js";import"./useColors-ZRmFGePm.js";import"./useSlots-DXyfLvAW.js";import"./useTextFonts-BI8h0ufG.js";import"./useBreakpoints-DNvbRGDk.js";import"./FSSpan-xQAFXdYG.js";import"./FSIcon-DWFB6_mQ.js";import"./css-1aRicoCy.js";import"./FSCard-DScNKM0y.js";import"./FSRow-xJ-qW8-Z.js";import"./attrs-MHE5gvkP.js";const ie=q({color:String,cycle:Boolean,delimiterIcon:{type:H,default:"$delimiter"},height:{type:[Number,String],default:500},hideDelimiters:Boolean,hideDelimiterBackground:Boolean,interval:{type:[Number,String],default:6e3,validator:e=>Number(e)>0},progress:[Boolean,String],verticalDelimiters:[Boolean,String],...re({continuous:!0,mandatory:"force",showArrows:!0})},"VCarousel"),ue=U()({name:"VCarousel",props:ie(),emits:{"update:modelValue":e=>!0},setup(e,l){let{slots:t}=l;const a=O(e,"modelValue"),{t:i}=Y(),s=j();let d=-1;F(a,m),F(()=>e.interval,m),F(()=>e.cycle,v=>{v?m():window.clearTimeout(d)}),G(u);function u(){!e.cycle||!s.value||(d=window.setTimeout(s.value.group.next,+e.interval>0?+e.interval:6e3))}function m(){window.clearTimeout(d),window.requestAnimationFrame(u)}return M(()=>{const v=k.filterProps(e);return r(k,C({ref:s},v,{modelValue:a.value,"onUpdate:modelValue":g=>a.value=g,class:["v-carousel",{"v-carousel--hide-delimiter-background":e.hideDelimiterBackground,"v-carousel--vertical-delimiters":e.verticalDelimiters},e.class],style:[{height:J(e.height)},e.style]}),{default:t.default,additional:g=>{let{group:n}=g;return r(Q,null,[!e.hideDelimiters&&r("div",{class:"v-carousel__controls",style:{left:e.verticalDelimiters==="left"&&e.verticalDelimiters?0:"auto",right:e.verticalDelimiters==="right"?0:"auto"}},[n.items.value.length>0&&r(oe,{defaults:{VBtn:{color:e.color,icon:e.delimiterIcon,size:"x-small",variant:"text"}},scoped:!0},{default:()=>[n.items.value.map((c,K)=>{const b={id:`carousel-item-${c.id}`,"aria-label":i("$vuetify.carousel.ariaLabel.delimiter",K+1,n.items.value.length),class:["v-carousel__controls__item",n.isSelected(c.id)&&"v-btn--active"],onClick:()=>n.select(c.id,!0)};return t.item?t.item({props:b,item:c}):r(ae,C(c,b),null)})]})]),e.progress&&r(se,{class:"v-carousel__progress",color:typeof e.progress=="string"?e.progress:void 0,modelValue:(n.getItemIndex(a.value)+1)/n.items.value.length*100},null)])},prev:t.prev,next:t.next})}),{}}}),me=q({...ne(),...te()},"VCarouselItem"),ce=U()({name:"VCarouselItem",inheritAttrs:!1,props:me(),setup(e,l){let{slots:t,attrs:a}=l;M(()=>{const i=T.filterProps(e),s=D.filterProps(e);return r(D,C({class:["v-carousel-item",e.class]},s),{default:()=>[r(T,C(a,i),t)]})})}}),de=$({name:"FSCarousel"});function pe(e,l,t,a,i,s){return P(),B(ue,h(y(e.$attrs)),X({_:2},[Z(e.$slots,(d,u)=>({name:u,fn:o(m=>[E(e.$slots,u,h(y(m)))])}))]),1040)}const x=w(de,[["render",pe]]),fe=$({name:"FSCarouselItem"});function Se(e,l,t,a,i,s){return P(),B(ce,h(y(e.$attrs)),{default:o(()=>[E(e.$slots,"default")]),_:3},16)}const S=w(fe,[["render",Se]]),Ce=$({name:"CarouselVariations"});function ve(e,l,t,a,i,s){return P(),B(le,{gap:"10px"},{default:o(()=>[r(x,{direction:"vertical",continuous:!1,interval:1e3,cycle:!1,showArrows:"hover"},{default:o(()=>[r(S,null,{default:o(()=>[r(I,null,{default:o(()=>[V(_(e.$tr("ui.examples.primary-color","Primary color")),1)]),_:1})]),_:1}),r(S,null,{default:o(()=>[r(I,null,{default:o(()=>[V(_(e.$tr("ui.examples.secondary-color","Secondary color")),1)]),_:1})]),_:1}),r(S,null,{default:o(()=>[r(I,null,{default:o(()=>[V(_(e.$tr("ui.examples.tertiary-color","Tertiary color")),1)]),_:1})]),_:1})]),_:1})]),_:1})}const ge=w(Ce,[["render",ve]]),Fe=`<template>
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
`,nr={title:"Shared/Components/Carousel",component:x,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},p={render:e=>({components:{FSCarousel:x,FSCarouselItem:S},setup(){return{args:e}},template:`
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
    `})},f={render:()=>ee(ge),parameters:{controls:{disable:!0},docs:{source:{code:Fe}}}},lr=["Default","Variations"];var A,N,L;p.parameters={...p.parameters,docs:{...(A=p.parameters)==null?void 0:A.docs,source:{originalSource:`{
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
}`,...(L=(N=p.parameters)==null?void 0:N.docs)==null?void 0:L.source}}};var W,z,R;f.parameters={...f.parameters,docs:{...(W=f.parameters)==null?void 0:W.docs,source:{originalSource:`{
  render: () => h(CarouselVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: CarouselVariationsSource } } }
}`,...(R=(z=f.parameters)==null?void 0:z.docs)==null?void 0:R.source}}};export{p as Default,f as Variations,lr as __namedExportsOrder,nr as default};
