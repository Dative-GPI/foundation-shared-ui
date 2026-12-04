import{a as T,b as $}from"./properties-Qw-O9fbT.js";import{F as I}from"./FSMenu-DKiqLMJT.js";import{af as A,r as k,ag as z,ah as B,aj as n,m as f,an as p,ao as N,at as l,b as r,ai as W,ap as D,aq as E,au as P,av as q}from"./iframe-BA4YvDXV.js";import{F as w}from"./FSRow-CXpG3h5N.js";import{F as M}from"./FSCard-6ZmDQv0w.js";import{F as v}from"./FSText-vlW3Hdvx.js";import{F as d}from"./FSButton-Dr79wryi.js";import{C as m,u as O}from"./useColors-Qw2_e5NM.js";import{V as R}from"./VMenu-aX5G9uH9.js";import"./preload-helper-Dp1pzeXC.js";import"./css-Dv8y04Ht.js";import"./useBreakpoints-uE1swXB9.js";import"./FSRouterLink-CSHEO-RV.js";import"./VProgressCircular-BHSwQN8w.js";import"./color-CtvvVvxy.js";import"./intersectionObserver-DXqyntog.js";import"./size-ChtvE9TN.js";import"./useSlots-DGj2SLml.js";import"./FSSpan-C8ID-C0D.js";import"./FSIcon-BAj-WuY7.js";import"./VIcon-DI4mIUoj.js";import"./FSCol-BkhUY45U.js";import"./VOverlay-C7yA1o7r.js";import"./easing-DY7PVvcf.js";import"./anchor-CMOPXtNZ.js";import"./lazy-CAKVSqNo.js";import"./router-LPP0-oQ6.js";import"./scopeId-Dc9qcj6a.js";import"./transition-9__N8JpF.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-0CrSdrYN.js";import"./VDefaultsProvider-BnwK4LrK.js";const j=A({name:"FSInformationsMenu",components:{FSMenu:I,FSCard:M,FSRow:w,FSText:v,FSButton:d},props:{content:{type:String,required:!1,default:null},location:{type:String,default:"top"},width:{type:[Array,String,Number],default:null},maxWidth:{type:[Array,String,Number],default:null},padding:{type:[Array,String,Number],default:"16px 8px"},iconSize:{type:String,default:"18px"},iconColor:{type:String,default:m.Primary},showCloseButton:{type:Boolean,default:!0},lineClamp:{type:Number,default:4}},emits:["update:modelValue"],setup(t){const e=k(!1),{getColors:u}=O(),c=u(m.Light);return{props:t,ColorEnum:m,modelValue:e,lightColors:c}}});function L(t,e,u,c,U,G){const b=p("FSText"),x=p("FSCard"),V=p("FSMenu");return N(),B(V,f({location:t.props.location,closeOnContentClick:!1,minWidth:"0",modelValue:t.modelValue,"onUpdate:modelValue":e[1]||(e[1]=o=>t.modelValue=o)},t.$attrs),{activator:n(({props:o})=>[l(t.$slots,"activator",P(q(o)),()=>[r(d,f(o,{color:t.props.iconColor,iconSize:t.props.iconSize,variant:"icon",icon:"mdi-information-outline"}),null,16,["color","iconSize"])])]),default:n(()=>[l(t.$slots,"menuContent",{},()=>[r(x,{maxWidth:t.props.maxWidth,width:t.props.width,padding:t.props.padding,elevation:!0,align:"center"},W({default:n(()=>[l(t.$slots,"cardContent",{},()=>[r(w,{align:"center-center"},{default:n(()=>[r(b,{font:"text-body",lineClamp:t.props.lineClamp},{default:n(()=>[D(E(t.props.content),1)]),_:1},8,["lineClamp"])]),_:1})])]),_:2},[t.props.showCloseButton?{name:"top-right",fn:n(()=>[r(d,{variant:"icon",icon:"mdi-close",iconSize:"18px",color:t.lightColors.dark,onClick:e[0]||(e[0]=o=>t.modelValue=!1)},null,8,["color"])]),key:"0"}:void 0]),1032,["maxWidth","width","padding"])])]),_:3},16,["location","modelValue"])}const a=z(j,[["render",L]]),vt={title:"Shared/Components/Menu/InformationsMenu",component:a,tags:["autodocs"],argTypes:{...$([I,R],a),...T(a)}},s={render:t=>({components:{FSInformationsMenu:a},setup(){return{args:t}},template:`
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
    `}),args:{content:"I am an helpful text content. Allowed through 4 lines."}},bt=["Default","InCardInformationsMenu"];var S,g,C;s.parameters={...s.parameters,docs:{...(S=s.parameters)==null?void 0:S.docs,source:{originalSource:`{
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
}`,...(y=(F=i.parameters)==null?void 0:F.docs)==null?void 0:y.source}}};export{s as Default,i as InCardInformationsMenu,bt as __namedExportsOrder,vt as default};
