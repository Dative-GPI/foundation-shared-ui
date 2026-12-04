import{a as T,b as $}from"./properties-Qw-O9fbT.js";import{F as I}from"./FSMenu-CBRFKOXN.js";import{aa as A,r as k,ag as z,ah as B,aj as n,m as f,an as p,ao as N,at as l,b as r,ai as W,ap as D,aq as E,au as P,av as q}from"./iframe-DlyuLlRf.js";import{F as w}from"./FSRow-Bf0_rEGm.js";import{F as M}from"./FSCard-d-UG1ugV.js";import{F as v}from"./FSText-BA6K_Ux5.js";import{F as d}from"./FSButton-BWw-DcjC.js";import{C as m,u as O}from"./useColors-DM2uc4hv.js";import{V as R}from"./VMenu-BUYag6TQ.js";import"./preload-helper-Dp1pzeXC.js";import"./css-b9clbzqz.js";import"./useBreakpoints-Bo7Vz9Lm.js";import"./FSRouterLink-EjJeIo1b.js";import"./VProgressCircular-CiEv4GLy.js";import"./color-Cc7hPuSA.js";import"./intersectionObserver-CUWXNr_f.js";import"./size-BRtepytB.js";import"./useSlots-BcMWqHgk.js";import"./FSSpan-DCcJhXII.js";import"./FSIcon-CkifHRCh.js";import"./VIcon-8GWb4HvZ.js";import"./FSCol-CyS6Xbs4.js";import"./attrs-MHE5gvkP.js";import"./VOverlay-mbKp0k7I.js";import"./easing-DY7PVvcf.js";import"./anchor-CrqI_jVN.js";import"./lazy-BpOh6EEu.js";import"./router-DjysLGqs.js";import"./scopeId-BMP1zl6p.js";import"./transition-DHy3m992.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-2REZvEKu.js";import"./VDefaultsProvider-BDL2LWlN.js";const j=A({name:"FSInformationsMenu",components:{FSMenu:I,FSCard:M,FSRow:w,FSText:v,FSButton:d},props:{content:{type:String,required:!1,default:null},location:{type:String,default:"top"},width:{type:[Array,String,Number],default:null},maxWidth:{type:[Array,String,Number],default:null},padding:{type:[Array,String,Number],default:"16px 8px"},iconSize:{type:String,default:"18px"},iconColor:{type:String,default:m.Primary},showCloseButton:{type:Boolean,default:!0},lineClamp:{type:Number,default:4}},emits:["update:modelValue"],setup(t){const e=k(!1),{getColors:u}=O(),c=u(m.Light);return{props:t,ColorEnum:m,modelValue:e,lightColors:c}}});function L(t,e,u,c,U,G){const b=p("FSText"),x=p("FSCard"),V=p("FSMenu");return N(),B(V,f({location:t.props.location,closeOnContentClick:!1,minWidth:"0",modelValue:t.modelValue,"onUpdate:modelValue":e[1]||(e[1]=o=>t.modelValue=o)},t.$attrs),{activator:n(({props:o})=>[l(t.$slots,"activator",P(q(o)),()=>[r(d,f(o,{color:t.props.iconColor,iconSize:t.props.iconSize,variant:"icon",icon:"mdi-information-outline"}),null,16,["color","iconSize"])])]),default:n(()=>[l(t.$slots,"menuContent",{},()=>[r(x,{maxWidth:t.props.maxWidth,width:t.props.width,padding:t.props.padding,elevation:!0,align:"center"},W({default:n(()=>[l(t.$slots,"cardContent",{},()=>[r(w,{align:"center-center"},{default:n(()=>[r(b,{font:"text-body",lineClamp:t.props.lineClamp},{default:n(()=>[D(E(t.props.content),1)]),_:1},8,["lineClamp"])]),_:1})])]),_:2},[t.props.showCloseButton?{name:"top-right",fn:n(()=>[r(d,{variant:"icon",icon:"mdi-close",iconSize:"18px",color:t.lightColors.dark,onClick:e[0]||(e[0]=o=>t.modelValue=!1)},null,8,["color"])]),key:"0"}:void 0]),1032,["maxWidth","width","padding"])])]),_:3},16,["location","modelValue"])}const a=z(j,[["render",L]]),bt={title:"Shared/Components/Menu/InformationsMenu",component:a,tags:["autodocs"],argTypes:{...$([I,R],a),...T(a)}},s={render:t=>({components:{FSInformationsMenu:a},setup(){return{args:t}},template:`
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
