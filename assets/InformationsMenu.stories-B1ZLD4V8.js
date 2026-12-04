import{a as T,b as $}from"./properties-Qw-O9fbT.js";import{F as I}from"./FSMenu-CJeGlHP2.js";import{aa as A,r as k,ag as z,ah as B,aj as n,m as f,an as p,ao as N,at as l,b as r,ai as W,ap as D,aq as E,au as P,av as q}from"./iframe-o7GgpNdu.js";import{F as w}from"./FSRow-DM2IM-Hj.js";import{F as M}from"./FSCard-Ddd0yIaT.js";import{F as v}from"./FSText-D0dKs_t9.js";import{F as d}from"./FSButton-CLru_L5p.js";import{C as m,u as O}from"./useColors-BNi1wxOe.js";import{V as R}from"./VMenu-Dl9OL8OS.js";import"./preload-helper-Dp1pzeXC.js";import"./css-A97KoUEy.js";import"./useBreakpoints-6tUIJjJR.js";import"./FSRouterLink-BG_A7DIL.js";import"./VProgressCircular-CtxYPqn-.js";import"./color-DDM4Y9pa.js";import"./intersectionObserver-DX81dqJW.js";import"./size-DhAKDz45.js";import"./useSlots-CjW_5Cz9.js";import"./FSSpan-Cp8O4g9-.js";import"./FSIcon-isME0-an.js";import"./VIcon-D02Iicnb.js";import"./FSCol-CBBt1YBe.js";import"./attrs-MHE5gvkP.js";import"./VOverlay-DI2MrZW_.js";import"./easing-DY7PVvcf.js";import"./anchor-CyDNMOHR.js";import"./lazy-CcKdUnD5.js";import"./router-DcfpD76d.js";import"./scopeId-Dii2pI2k.js";import"./transition-D10ufFqv.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-BPKwZFaQ.js";import"./VDefaultsProvider-5t0ixeJt.js";const j=A({name:"FSInformationsMenu",components:{FSMenu:I,FSCard:M,FSRow:w,FSText:v,FSButton:d},props:{content:{type:String,required:!1,default:null},location:{type:String,default:"top"},width:{type:[Array,String,Number],default:null},maxWidth:{type:[Array,String,Number],default:null},padding:{type:[Array,String,Number],default:"16px 8px"},iconSize:{type:String,default:"18px"},iconColor:{type:String,default:m.Primary},showCloseButton:{type:Boolean,default:!0},lineClamp:{type:Number,default:4}},emits:["update:modelValue"],setup(t){const e=k(!1),{getColors:u}=O(),c=u(m.Light);return{props:t,ColorEnum:m,modelValue:e,lightColors:c}}});function L(t,e,u,c,U,G){const b=p("FSText"),x=p("FSCard"),V=p("FSMenu");return N(),B(V,f({location:t.props.location,closeOnContentClick:!1,minWidth:"0",modelValue:t.modelValue,"onUpdate:modelValue":e[1]||(e[1]=o=>t.modelValue=o)},t.$attrs),{activator:n(({props:o})=>[l(t.$slots,"activator",P(q(o)),()=>[r(d,f(o,{color:t.props.iconColor,iconSize:t.props.iconSize,variant:"icon",icon:"mdi-information-outline"}),null,16,["color","iconSize"])])]),default:n(()=>[l(t.$slots,"menuContent",{},()=>[r(x,{maxWidth:t.props.maxWidth,width:t.props.width,padding:t.props.padding,elevation:!0,align:"center"},W({default:n(()=>[l(t.$slots,"cardContent",{},()=>[r(w,{align:"center-center"},{default:n(()=>[r(b,{font:"text-body",lineClamp:t.props.lineClamp},{default:n(()=>[D(E(t.props.content),1)]),_:1},8,["lineClamp"])]),_:1})])]),_:2},[t.props.showCloseButton?{name:"top-right",fn:n(()=>[r(d,{variant:"icon",icon:"mdi-close",iconSize:"18px",color:t.lightColors.dark,onClick:e[0]||(e[0]=o=>t.modelValue=!1)},null,8,["color"])]),key:"0"}:void 0]),1032,["maxWidth","width","padding"])])]),_:3},16,["location","modelValue"])}const a=z(j,[["render",L]]),bt={title:"Shared/Components/Menu/InformationsMenu",component:a,tags:["autodocs"],argTypes:{...$([I,R],a),...T(a)}},s={render:t=>({components:{FSInformationsMenu:a},setup(){return{args:t}},template:`
    <FSInformationsMenu
      v-bind="args"
    />`}),args:{content:"I am an helpful text content. Allowed through 4 lines."}},i={render:t=>({components:{FSInformationsMenu:a,FSText:v,FSCard:M},setup(){return{args:t}},template:`
    <FSCard
      width="120"
      padding="8"
    >
      <FSText
        :lineClamp="2"
      >
        I am a card with a really helpful text content.
      </FSText>
      <template #top-right>
        <FSInformationsMenu
          v-bind="args"
        />
      </template>
    </FSCard>
    `}),args:{content:"I am an helpful text content. Allowed through 4 lines."}},xt=["Default","InCardInformationsMenu"];var S,g,C;s.parameters={...s.parameters,docs:{...(S=s.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSInformationsMenu },
    setup() {
      return { args };
    },
    template: \`
    <FSInformationsMenu
      v-bind="args"
    />\`
  }),
  args: {
    content: "I am an helpful text content. Allowed through 4 lines.",
  },
}`,...(C=(g=s.parameters)==null?void 0:g.docs)==null?void 0:C.source}}};var h,F,y;i.parameters={...i.parameters,docs:{...(h=i.parameters)==null?void 0:h.docs,source:{originalSource:`{
  render: (args) => ({
    components: {
      FSInformationsMenu,
      FSText,
      FSCard
    },
    setup() {
      return { args };
    },
    template: \`
    <FSCard
      width="120"
      padding="8"
    >
      <FSText
        :lineClamp="2"
      >
        I am a card with a really helpful text content.
      </FSText>
      <template #top-right>
        <FSInformationsMenu
          v-bind="args"
        />
      </template>
    </FSCard>
    \`
  }),
  args: {
    content: "I am an helpful text content. Allowed through 4 lines.",
  },
}`,...(y=(F=i.parameters)==null?void 0:F.docs)==null?void 0:y.source}}};export{s as Default,i as InCardInformationsMenu,xt as __namedExportsOrder,bt as default};
