import{g as U,u as O,b6 as Y,r as j,K as F,U as G,a as M,p as q,I as H,b as r,m as C,Y as J,F as Q,ag as $,al as w,am as B,an as X,aA as Z,ay as h,az as y,as as P,ao as o,ax as E,at as V,au as _,B as ee}from"./iframe-CkBeCRg1.js";import{m as re,V as k,b as te,a as D}from"./VWindowItem-D3f5loxa.js";import{V as oe}from"./VDefaultsProvider-D2oHsLKy.js";import{V as ae}from"./VBtn-D9El6D-2.js";import{V as se}from"./VProgressLinear-BjSd6vXX.js";import{m as ne,V as T}from"./VImg-iqPmkQz6.js";import{_ as I}from"./FSButton-DibsBrvU.js";import{F as le}from"./FSCol-DuxGvjN4.js";import"./preload-helper-Dp1pzeXC.js";import"./group-Butnmyzx.js";import"./lazy-DaoKV79x.js";import"./transition-DIJeF4Y_.js";import"./border-BXlwZ-YJ.js";import"./density-CmXovJGs.js";import"./elevation-CKTqC80q.js";import"./rounded-5pa_Yr3u.js";import"./variant-DgP50nPh.js";import"./color-Ct6aOhJY.js";import"./loader-1QOPZvdT.js";import"./position-CA_7mKIn.js";import"./router-CdDLp_WU.js";import"./size-DKGPRplY.js";import"./index-CnZgQ0jw.js";import"./VIcon-Ctu31ROp.js";import"./VProgressCircular-BU66BvjH.js";import"./intersectionObserver-CbgPjvW6.js";import"./anchor-CeiV1w57.js";import"./index-Dc-Krd6_.js";import"./FSRouterLink-CsvEWju6.js";import"./FSText-CyKReT4f.js";import"./useColors-DXDGzb1e.js";import"./useSlots-BabiXxuS.js";import"./useTextFonts-JIGyrvfD.js";import"./useBreakpoints-BTX2vj2k.js";import"./FSSpan-DBfiF-xO.js";import"./FSIcon-rdcTBtW6.js";import"./css-BsKJOKfv.js";import"./FSCard-B4zJhfCb.js";import"./FSRow-pvQOH7xM.js";import"./attrs-MHE5gvkP.js";const ie=q({color:String,cycle:Boolean,delimiterIcon:{type:H,default:"$delimiter"},height:{type:[Number,String],default:500},hideDelimiters:Boolean,hideDelimiterBackground:Boolean,interval:{type:[Number,String],default:6e3,validator:e=>Number(e)>0},progress:[Boolean,String],verticalDelimiters:[Boolean,String],...re({continuous:!0,mandatory:"force",showArrows:!0})},"VCarousel"),ue=U()({name:"VCarousel",props:ie(),emits:{"update:modelValue":e=>!0},setup(e,l){let{slots:t}=l;const a=O(e,"modelValue"),{t:i}=Y(),s=j();let d=-1;F(a,m),F(()=>e.interval,m),F(()=>e.cycle,g=>{g?m():window.clearTimeout(d)}),G(u);function u(){!e.cycle||!s.value||(d=window.setTimeout(s.value.group.next,+e.interval>0?+e.interval:6e3))}function m(){window.clearTimeout(d),window.requestAnimationFrame(u)}return M(()=>{const g=k.filterProps(e);return r(k,C({ref:s},g,{modelValue:a.value,"onUpdate:modelValue":v=>a.value=v,class:["v-carousel",{"v-carousel--hide-delimiter-background":e.hideDelimiterBackground,"v-carousel--vertical-delimiters":e.verticalDelimiters},e.class],style:[{height:J(e.height)},e.style]}),{default:t.default,additional:v=>{let{group:n}=v;return r(Q,null,[!e.hideDelimiters&&r("div",{class:"v-carousel__controls",style:{left:e.verticalDelimiters==="left"&&e.verticalDelimiters?0:"auto",right:e.verticalDelimiters==="right"?0:"auto"}},[n.items.value.length>0&&r(oe,{defaults:{VBtn:{color:e.color,icon:e.delimiterIcon,size:"x-small",variant:"text"}},scoped:!0},{default:()=>[n.items.value.map((c,K)=>{const b={id:`carousel-item-${c.id}`,"aria-label":i("$vuetify.carousel.ariaLabel.delimiter",K+1,n.items.value.length),class:["v-carousel__controls__item",n.isSelected(c.id)&&"v-btn--active"],onClick:()=>n.select(c.id,!0)};return t.item?t.item({props:b,item:c}):r(ae,C(c,b),null)})]})]),e.progress&&r(se,{class:"v-carousel__progress",color:typeof e.progress=="string"?e.progress:void 0,modelValue:(n.getItemIndex(a.value)+1)/n.items.value.length*100},null)])},prev:t.prev,next:t.next})}),{}}}),me=q({...ne(),...te()},"VCarouselItem"),ce=U()({name:"VCarouselItem",inheritAttrs:!1,props:me(),setup(e,l){let{slots:t,attrs:a}=l;M(()=>{const i=T.filterProps(e),s=D.filterProps(e);return r(D,C({class:["v-carousel-item",e.class]},s),{default:()=>[r(T,C(a,i),t)]})})}}),de=$({name:"FSCarousel"});function pe(e,l,t,a,i,s){return P(),B(ue,h(y(e.$attrs)),X({_:2},[Z(e.$slots,(d,u)=>({name:u,fn:o(m=>[E(e.$slots,u,h(y(m)))])}))]),1040)}const x=w(de,[["render",pe]]),fe=$({name:"FSCarouselItem"});function Se(e,l,t,a,i,s){return P(),B(ce,h(y(e.$attrs)),{default:o(()=>[E(e.$slots,"default")]),_:3},16)}const S=w(fe,[["render",Se]]),Ce=$({name:"CarouselVariations"});function ge(e,l,t,a,i,s){return P(),B(le,{gap:"10px"},{default:o(()=>[r(x,{direction:"vertical",continuous:!1,interval:1e3,cycle:!1,showArrows:"hover"},{default:o(()=>[r(S,null,{default:o(()=>[r(I,null,{default:o(()=>[V(_(e.$tr("ui.examples.primary-color","Primary color")),1)]),_:1})]),_:1}),r(S,null,{default:o(()=>[r(I,null,{default:o(()=>[V(_(e.$tr("ui.examples.secondary-color","Secondary color")),1)]),_:1})]),_:1}),r(S,null,{default:o(()=>[r(I,null,{default:o(()=>[V(_(e.$tr("ui.examples.tertiary-color","Tertiary color")),1)]),_:1})]),_:1})]),_:1})]),_:1})}const ve=w(Ce,[["render",ge]]),Fe=`<template>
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
    `})},f={render:()=>ee(ve),parameters:{controls:{disable:!0},docs:{source:{code:Fe}}}},lr=["Default","Variations"];var A,N,L;p.parameters={...p.parameters,docs:{...(A=p.parameters)==null?void 0:A.docs,source:{originalSource:`{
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
