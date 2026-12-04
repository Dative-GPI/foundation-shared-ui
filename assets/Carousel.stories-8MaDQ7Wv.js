import{g as _,u as R,a$ as W,r as z,Q as g,R as M,a as P,p as $,I as U,b as o,m as p,V as q,F as E,ad as x,ae as k,af as D,ag as O,aw as Q,as as S,at as F,am as T,ah as b,ar as A}from"./iframe-BA_5j3Yx.js";import{m as j,V,b as G,a as I}from"./VWindowItem-D60mrvbT.js";import{V as H}from"./VDefaultsProvider-B9PItuzT.js";import{V as J}from"./VBtn-D-LhJ3dz.js";import{V as K}from"./VProgressLinear-5SaN0y5Y.js";import{m as X,V as h}from"./VImg-NchEJ6yF.js";import{F as Y}from"./FSButton-KNHNJCt6.js";import"./preload-helper-Dp1pzeXC.js";import"./group-DfpjW3zB.js";import"./lazy-ChmA0NFJ.js";import"./transition-D8CuXEPr.js";import"./border-ehC9FR05.js";import"./density-CwoznOpw.js";import"./elevation-ElXkXt10.js";import"./rounded-FgSGa9rN.js";import"./variant-D0RrrqNC.js";import"./color-D0naL10Y.js";import"./loader-N-DgLuGw.js";import"./position-DEQ_0uLx.js";import"./router-DZE3r695.js";import"./size-CIMC8sfB.js";import"./index-CMzvHKHp.js";import"./VIcon-cOSes0AN.js";import"./VProgressCircular-C_aG1KR6.js";import"./intersectionObserver-BPbDnlb2.js";import"./anchor-BH1qGRT6.js";import"./index-B8NMjeEA.js";import"./FSRouterLink-BYy7ekAH.js";import"./FSText-D7oq31NB.js";import"./useColors-DoMEMiiA.js";import"./useBreakpoints-D9vy3l3Y.js";import"./useSlots-198ZAz2t.js";import"./FSSpan-B4FaiMu-.js";import"./FSIcon-VHWSg40z.js";import"./css-BG3pk8St.js";import"./FSCard-lj7OQw6v.js";import"./FSRow-DXg4tkDj.js";import"./FSCol-DsQBcOF1.js";const Z=$({color:String,cycle:Boolean,delimiterIcon:{type:U,default:"$delimiter"},height:{type:[Number,String],default:500},hideDelimiters:Boolean,hideDelimiterBackground:Boolean,interval:{type:[Number,String],default:6e3,validator:e=>Number(e)>0},progress:[Boolean,String],verticalDelimiters:[Boolean,String],...j({continuous:!0,mandatory:"force",showArrows:!0})},"VCarousel"),ee=_()({name:"VCarousel",props:Z(),emits:{"update:modelValue":e=>!0},setup(e,l){let{slots:t}=l;const r=R(e,"modelValue"),{t:n}=W(),a=z();let c=-1;g(r,u),g(()=>e.interval,u),g(()=>e.cycle,f=>{f?u():window.clearTimeout(c)}),M(i);function i(){!e.cycle||!a.value||(c=window.setTimeout(a.value.group.next,+e.interval>0?+e.interval:6e3))}function u(){window.clearTimeout(c),window.requestAnimationFrame(i)}return P(()=>{const f=V.filterProps(e);return o(V,p({ref:a},f,{modelValue:r.value,"onUpdate:modelValue":v=>r.value=v,class:["v-carousel",{"v-carousel--hide-delimiter-background":e.hideDelimiterBackground,"v-carousel--vertical-delimiters":e.verticalDelimiters},e.class],style:[{height:q(e.height)},e.style]}),{default:t.default,additional:v=>{let{group:s}=v;return o(E,null,[!e.hideDelimiters&&o("div",{class:"v-carousel__controls",style:{left:e.verticalDelimiters==="left"&&e.verticalDelimiters?0:"auto",right:e.verticalDelimiters==="right"?0:"auto"}},[s.items.value.length>0&&o(H,{defaults:{VBtn:{color:e.color,icon:e.delimiterIcon,size:"x-small",variant:"text"}},scoped:!0},{default:()=>[s.items.value.map((m,N)=>{const C={id:`carousel-item-${m.id}`,"aria-label":n("$vuetify.carousel.ariaLabel.delimiter",N+1,s.items.value.length),class:["v-carousel__controls__item",s.isSelected(m.id)&&"v-btn--active"],onClick:()=>s.select(m.id,!0)};return t.item?t.item({props:C,item:m}):o(J,p(m,C),null)})]})]),e.progress&&o(K,{class:"v-carousel__progress",color:typeof e.progress=="string"?e.progress:void 0,modelValue:(s.getItemIndex(r.value)+1)/s.items.value.length*100},null)])},prev:t.prev,next:t.next})}),{}}}),te=$({...X(),...G()},"VCarouselItem"),re=_()({name:"VCarouselItem",inheritAttrs:!1,props:te(),setup(e,l){let{slots:t,attrs:r}=l;P(()=>{const n=h.filterProps(e),a=I.filterProps(e);return o(I,p({class:["v-carousel-item",e.class]},a),{default:()=>[o(h,p(r,n),t)]})})}}),oe=x({name:"FSCarousel"});function ae(e,l,t,r,n,a){return T(),D(ee,S(F(e.$attrs)),O({_:2},[Q(e.$slots,(c,i)=>({name:i,fn:b(u=>[A(e.$slots,i,S(F(u)))])}))]),1040)}const L=k(oe,[["render",ae]]),se=x({name:"FSCarouselItem"});function le(e,l,t,r,n,a){return T(),D(re,S(F(e.$attrs)),{default:b(()=>[A(e.$slots,"default")]),_:3},16)}const ne=k(se,[["render",le]]),je={title:"Shared/Components/Carousel",component:L,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},d={args:{args:{value:0}},render:e=>({components:{FSCarousel:L,FSButton:Y,FSCarouselItem:ne},setup(){return{args:e}},template:`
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
    </div>`})},Ge=["Variations"];var w,y,B;d.parameters={...d.parameters,docs:{...(w=d.parameters)==null?void 0:w.docs,source:{originalSource:`{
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
}`,...(B=(y=d.parameters)==null?void 0:y.docs)==null?void 0:B.source}}};export{d as Variations,Ge as __namedExportsOrder,je as default};
