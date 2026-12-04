import{g as _,u as R,b2 as W,r as z,Q as g,R as M,a as P,p as $,I as U,b as o,m as p,V as j,F as q,aa as x,ag as k,ah as b,ai as E,ay as O,au as S,av as F,ao as D,aj as T,at as A}from"./iframe-o7GgpNdu.js";import{m as Q,V,b as G,a as I}from"./VWindowItem-nY2aBIft.js";import{V as H}from"./VDefaultsProvider-5t0ixeJt.js";import{V as J}from"./VBtn-BBHEeRNm.js";import{V as K}from"./VProgressLinear-DEDWrNei.js";import{m as X,V as h}from"./VImg-C3IHoHl8.js";import{F as Y}from"./FSButton-CLru_L5p.js";import"./preload-helper-Dp1pzeXC.js";import"./group-vCi1fCL6.js";import"./lazy-CcKdUnD5.js";import"./transition-D10ufFqv.js";import"./border-3XQmQahu.js";import"./density-CZHwXjVL.js";import"./elevation-B_fVqdLU.js";import"./rounded-Cvb6P2KU.js";import"./variant-CODucLhw.js";import"./color-DDM4Y9pa.js";import"./loader-BSh9PpMF.js";import"./position-CssFoGFK.js";import"./router-DcfpD76d.js";import"./size-DhAKDz45.js";import"./index-2ij-qyu-.js";import"./VIcon-D02Iicnb.js";import"./VProgressCircular-CtxYPqn-.js";import"./intersectionObserver-DX81dqJW.js";import"./anchor-CyDNMOHR.js";import"./index-XlQsFLJ6.js";import"./FSRouterLink-BG_A7DIL.js";import"./FSText-D0dKs_t9.js";import"./useColors-BNi1wxOe.js";import"./useBreakpoints-6tUIJjJR.js";import"./useSlots-CjW_5Cz9.js";import"./FSSpan-Cp8O4g9-.js";import"./FSIcon-isME0-an.js";import"./css-A97KoUEy.js";import"./FSCard-Ddd0yIaT.js";import"./FSRow-DM2IM-Hj.js";import"./FSCol-CBBt1YBe.js";import"./attrs-MHE5gvkP.js";const Z=$({color:String,cycle:Boolean,delimiterIcon:{type:U,default:"$delimiter"},height:{type:[Number,String],default:500},hideDelimiters:Boolean,hideDelimiterBackground:Boolean,interval:{type:[Number,String],default:6e3,validator:e=>Number(e)>0},progress:[Boolean,String],verticalDelimiters:[Boolean,String],...Q({continuous:!0,mandatory:"force",showArrows:!0})},"VCarousel"),ee=_()({name:"VCarousel",props:Z(),emits:{"update:modelValue":e=>!0},setup(e,l){let{slots:t}=l;const r=R(e,"modelValue"),{t:i}=W(),a=z();let c=-1;g(r,u),g(()=>e.interval,u),g(()=>e.cycle,f=>{f?u():window.clearTimeout(c)}),M(n);function n(){!e.cycle||!a.value||(c=window.setTimeout(a.value.group.next,+e.interval>0?+e.interval:6e3))}function u(){window.clearTimeout(c),window.requestAnimationFrame(n)}return P(()=>{const f=V.filterProps(e);return o(V,p({ref:a},f,{modelValue:r.value,"onUpdate:modelValue":v=>r.value=v,class:["v-carousel",{"v-carousel--hide-delimiter-background":e.hideDelimiterBackground,"v-carousel--vertical-delimiters":e.verticalDelimiters},e.class],style:[{height:j(e.height)},e.style]}),{default:t.default,additional:v=>{let{group:s}=v;return o(q,null,[!e.hideDelimiters&&o("div",{class:"v-carousel__controls",style:{left:e.verticalDelimiters==="left"&&e.verticalDelimiters?0:"auto",right:e.verticalDelimiters==="right"?0:"auto"}},[s.items.value.length>0&&o(H,{defaults:{VBtn:{color:e.color,icon:e.delimiterIcon,size:"x-small",variant:"text"}},scoped:!0},{default:()=>[s.items.value.map((m,N)=>{const C={id:`carousel-item-${m.id}`,"aria-label":i("$vuetify.carousel.ariaLabel.delimiter",N+1,s.items.value.length),class:["v-carousel__controls__item",s.isSelected(m.id)&&"v-btn--active"],onClick:()=>s.select(m.id,!0)};return t.item?t.item({props:C,item:m}):o(J,p(m,C),null)})]})]),e.progress&&o(K,{class:"v-carousel__progress",color:typeof e.progress=="string"?e.progress:void 0,modelValue:(s.getItemIndex(r.value)+1)/s.items.value.length*100},null)])},prev:t.prev,next:t.next})}),{}}}),te=$({...X(),...G()},"VCarouselItem"),re=_()({name:"VCarouselItem",inheritAttrs:!1,props:te(),setup(e,l){let{slots:t,attrs:r}=l;P(()=>{const i=h.filterProps(e),a=I.filterProps(e);return o(I,p({class:["v-carousel-item",e.class]},a),{default:()=>[o(h,p(r,i),t)]})})}}),oe=x({name:"FSCarousel"});function ae(e,l,t,r,i,a){return D(),b(ee,S(F(e.$attrs)),E({_:2},[O(e.$slots,(c,n)=>({name:n,fn:T(u=>[A(e.$slots,n,S(F(u)))])}))]),1040)}const L=k(oe,[["render",ae]]),se=x({name:"FSCarouselItem"});function le(e,l,t,r,i,a){return D(),b(re,S(F(e.$attrs)),{default:T(()=>[A(e.$slots,"default")]),_:3},16)}const ie=k(se,[["render",le]]),Ge={title:"Shared/Components/Carousel",component:L,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},d={args:{args:{value:0}},render:e=>({components:{FSCarousel:L,FSButton:Y,FSCarouselItem:ie},setup(){return{args:e}},template:`
    <div style="display: flex; flex-direction: column; gap: 10px; align: center;">
      <FSCarousel  direction="vertical" :continuous="false" :interval="1000" :cycle="false" :showArrows="'hover'" >
          <FSCarouselItem>
              <FSButton> Primary color </FSButton> 
          </FSCarouselItem>

          <FSCarouselItem>
              <FSButton> Secondary color </FSButton>
          </FSCarouselItem>

          <FSCarouselItem>
              <FSButton> Tertiary color </FSButton>
          </FSCarouselItem>
      </FSCarousel>
    </div>`})},He=["Variations"];var y,w,B;d.parameters={...d.parameters,docs:{...(y=d.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: {
    args: {
      value: 0
    }
  },
  render: (args) => ({
    components: { FSCarousel, FSButton, FSCarouselItem },
    setup() {
      return { args };
    },
    template: \`
    <div style="display: flex; flex-direction: column; gap: 10px; align: center;">
      <FSCarousel  direction="vertical" :continuous="false" :interval="1000" :cycle="false" :showArrows="'hover'" >
          <FSCarouselItem>
              <FSButton> Primary color </FSButton> 
          </FSCarouselItem>

          <FSCarouselItem>
              <FSButton> Secondary color </FSButton>
          </FSCarouselItem>

          <FSCarouselItem>
              <FSButton> Tertiary color </FSButton>
          </FSCarouselItem>
      </FSCarousel>
    </div>\`
  })
}`,...(B=(w=d.parameters)==null?void 0:w.docs)==null?void 0:B.source}}};export{d as Variations,He as __namedExportsOrder,Ge as default};
