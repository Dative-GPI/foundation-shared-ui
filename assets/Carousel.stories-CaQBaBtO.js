import{g as _,u as R,b2 as W,r as z,Q as g,R as M,a as P,p as $,I as U,b as o,m as p,V as j,F as q,aa as x,ag as k,ah as b,ai as E,av as O,at as S,au as F,an as D,aj as T,as as A}from"./iframe-D8phHAxG.js";import{m as Q,V,b as G,a as I}from"./VWindowItem-swqp9a2T.js";import{V as H}from"./VDefaultsProvider-kvFsUXJ9.js";import{V as J}from"./VBtn-CgxPacH6.js";import{V as K}from"./VProgressLinear-r5tY0tfC.js";import{m as X,V as h}from"./VImg-D-mh1uH4.js";import{F as Y}from"./FSButton-DWPN6ylZ.js";import"./preload-helper-Dp1pzeXC.js";import"./group-8JIuoJiM.js";import"./lazy-RonyF57a.js";import"./transition-zBH6gLA1.js";import"./border-DxkjDhO0.js";import"./density-D6dIbi6y.js";import"./elevation-HIVNgnQq.js";import"./rounded-ClCisKvx.js";import"./variant-CfiBIABN.js";import"./color-B7y0ijVh.js";import"./loader-BgFcNljJ.js";import"./position-BAtZm6P0.js";import"./router-xr1CfVad.js";import"./size-uXDBcgdp.js";import"./index-Deb6ziTb.js";import"./VIcon-CVN2DWbN.js";import"./VProgressCircular-BFtFwPSB.js";import"./intersectionObserver-BzXSzSP9.js";import"./anchor-CvqH9JUs.js";import"./index-C-jEX435.js";import"./FSRouterLink-BSVYE6Pe.js";import"./FSText-BQXKAHto.js";import"./useColors-DVdtQ7FF.js";import"./useBreakpoints-8x5inhSQ.js";import"./useSlots-BbVg3zx4.js";import"./FSSpan-5deBeXaD.js";import"./FSIcon-CZJwt2jm.js";import"./css-6AmbDtvG.js";import"./FSCard-D6zrEzCn.js";import"./FSRow-DNEYkt72.js";import"./FSCol-BbYZQNrG.js";import"./attrs-MHE5gvkP.js";const Z=$({color:String,cycle:Boolean,delimiterIcon:{type:U,default:"$delimiter"},height:{type:[Number,String],default:500},hideDelimiters:Boolean,hideDelimiterBackground:Boolean,interval:{type:[Number,String],default:6e3,validator:e=>Number(e)>0},progress:[Boolean,String],verticalDelimiters:[Boolean,String],...Q({continuous:!0,mandatory:"force",showArrows:!0})},"VCarousel"),ee=_()({name:"VCarousel",props:Z(),emits:{"update:modelValue":e=>!0},setup(e,l){let{slots:t}=l;const r=R(e,"modelValue"),{t:i}=W(),a=z();let c=-1;g(r,u),g(()=>e.interval,u),g(()=>e.cycle,f=>{f?u():window.clearTimeout(c)}),M(n);function n(){!e.cycle||!a.value||(c=window.setTimeout(a.value.group.next,+e.interval>0?+e.interval:6e3))}function u(){window.clearTimeout(c),window.requestAnimationFrame(n)}return P(()=>{const f=V.filterProps(e);return o(V,p({ref:a},f,{modelValue:r.value,"onUpdate:modelValue":v=>r.value=v,class:["v-carousel",{"v-carousel--hide-delimiter-background":e.hideDelimiterBackground,"v-carousel--vertical-delimiters":e.verticalDelimiters},e.class],style:[{height:j(e.height)},e.style]}),{default:t.default,additional:v=>{let{group:s}=v;return o(q,null,[!e.hideDelimiters&&o("div",{class:"v-carousel__controls",style:{left:e.verticalDelimiters==="left"&&e.verticalDelimiters?0:"auto",right:e.verticalDelimiters==="right"?0:"auto"}},[s.items.value.length>0&&o(H,{defaults:{VBtn:{color:e.color,icon:e.delimiterIcon,size:"x-small",variant:"text"}},scoped:!0},{default:()=>[s.items.value.map((m,N)=>{const C={id:`carousel-item-${m.id}`,"aria-label":i("$vuetify.carousel.ariaLabel.delimiter",N+1,s.items.value.length),class:["v-carousel__controls__item",s.isSelected(m.id)&&"v-btn--active"],onClick:()=>s.select(m.id,!0)};return t.item?t.item({props:C,item:m}):o(J,p(m,C),null)})]})]),e.progress&&o(K,{class:"v-carousel__progress",color:typeof e.progress=="string"?e.progress:void 0,modelValue:(s.getItemIndex(r.value)+1)/s.items.value.length*100},null)])},prev:t.prev,next:t.next})}),{}}}),te=$({...X(),...G()},"VCarouselItem"),re=_()({name:"VCarouselItem",inheritAttrs:!1,props:te(),setup(e,l){let{slots:t,attrs:r}=l;P(()=>{const i=h.filterProps(e),a=I.filterProps(e);return o(I,p({class:["v-carousel-item",e.class]},a),{default:()=>[o(h,p(r,i),t)]})})}}),oe=x({name:"FSCarousel"});function ae(e,l,t,r,i,a){return D(),b(ee,S(F(e.$attrs)),E({_:2},[O(e.$slots,(c,n)=>({name:n,fn:T(u=>[A(e.$slots,n,S(F(u)))])}))]),1040)}const L=k(oe,[["render",ae]]),se=x({name:"FSCarouselItem"});function le(e,l,t,r,i,a){return D(),b(re,S(F(e.$attrs)),{default:T(()=>[A(e.$slots,"default")]),_:3},16)}const ie=k(se,[["render",le]]),Ge={title:"Shared/Components/Carousel",component:L,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},d={args:{args:{value:0}},render:e=>({components:{FSCarousel:L,FSButton:Y,FSCarouselItem:ie},setup(){return{args:e}},template:`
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
    </div>`})},He=["Variations"];var w,y,B;d.parameters={...d.parameters,docs:{...(w=d.parameters)==null?void 0:w.docs,source:{originalSource:`{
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
}`,...(B=(y=d.parameters)==null?void 0:y.docs)==null?void 0:B.source}}};export{d as Variations,He as __namedExportsOrder,Ge as default};
