import{a as T,b as $}from"./properties-Qw-O9fbT.js";import{F as I}from"./FSMenu-DR4Wg9gt.js";import{aa as A,r as k,ag as z,ah as B,aj as n,m as f,an as p,ao as N,at as l,b as r,ai as W,ap as D,aq as E,au as P,av as q}from"./iframe-BaLUPea1.js";import{F as w}from"./FSRow-DEtD5hfe.js";import{F as M}from"./FSCard-DghSOp7A.js";import{F as v}from"./FSText-D9E-gXV9.js";import{F as d}from"./FSButton-4CHE5SBg.js";import{C as m,u as O}from"./useColors-DQuKylj3.js";import{V as R}from"./VMenu-sZm-xXtX.js";import"./preload-helper-Dp1pzeXC.js";import"./css-C8MPQhzd.js";import"./useBreakpoints-mHBqkfQZ.js";import"./FSRouterLink-5eAAfS-F.js";import"./VProgressCircular-D_dJsYjM.js";import"./color-Dswuju6C.js";import"./intersectionObserver-Ccqvfd_E.js";import"./size-xPJcOEsw.js";import"./useSlots-PshumQhB.js";import"./FSSpan-BXGPCEyL.js";import"./FSIcon-DaXlGfLM.js";import"./VIcon-Cf7iXit6.js";import"./FSCol-dFQJg_tX.js";import"./attrs-MHE5gvkP.js";import"./VOverlay-DrH2TwTu.js";import"./easing-DY7PVvcf.js";import"./anchor-B2pFNVeY.js";import"./lazy-B9IDCka2.js";import"./router-CpU6c2kN.js";import"./scopeId-BOjS5wsO.js";import"./transition-BGx4dyRK.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-yHqngvFA.js";import"./VDefaultsProvider-hogOzKZg.js";const j=A({name:"FSInformationsMenu",components:{FSMenu:I,FSCard:M,FSRow:w,FSText:v,FSButton:d},props:{content:{type:String,required:!1,default:null},location:{type:String,default:"top"},width:{type:[Array,String,Number],default:null},maxWidth:{type:[Array,String,Number],default:null},padding:{type:[Array,String,Number],default:"16px 8px"},iconSize:{type:String,default:"18px"},iconColor:{type:String,default:m.Primary},showCloseButton:{type:Boolean,default:!0},lineClamp:{type:Number,default:4}},emits:["update:modelValue"],setup(t){const e=k(!1),{getColors:u}=O(),c=u(m.Light);return{props:t,ColorEnum:m,modelValue:e,lightColors:c}}});function L(t,e,u,c,U,G){const b=p("FSText"),x=p("FSCard"),V=p("FSMenu");return N(),B(V,f({location:t.props.location,closeOnContentClick:!1,minWidth:"0",modelValue:t.modelValue,"onUpdate:modelValue":e[1]||(e[1]=o=>t.modelValue=o)},t.$attrs),{activator:n(({props:o})=>[l(t.$slots,"activator",P(q(o)),()=>[r(d,f(o,{color:t.props.iconColor,iconSize:t.props.iconSize,variant:"icon",icon:"mdi-information-outline"}),null,16,["color","iconSize"])])]),default:n(()=>[l(t.$slots,"menuContent",{},()=>[r(x,{maxWidth:t.props.maxWidth,width:t.props.width,padding:t.props.padding,elevation:!0,align:"center"},W({default:n(()=>[l(t.$slots,"cardContent",{},()=>[r(w,{align:"center-center"},{default:n(()=>[r(b,{font:"text-body",lineClamp:t.props.lineClamp},{default:n(()=>[D(E(t.props.content),1)]),_:1},8,["lineClamp"])]),_:1})])]),_:2},[t.props.showCloseButton?{name:"top-right",fn:n(()=>[r(d,{variant:"icon",icon:"mdi-close",iconSize:"18px",color:t.lightColors.dark,onClick:e[0]||(e[0]=o=>t.modelValue=!1)},null,8,["color"])]),key:"0"}:void 0]),1032,["maxWidth","width","padding"])])]),_:3},16,["location","modelValue"])}const a=z(j,[["render",L]]),bt={title:"Shared/Components/Menu/InformationsMenu",component:a,tags:["autodocs"],argTypes:{...$([I,R],a),...T(a)}},s={render:t=>({components:{FSInformationsMenu:a},setup(){return{args:t}},template:`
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
