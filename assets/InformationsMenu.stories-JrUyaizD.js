import{a as x,b as V}from"./properties-Qw-O9fbT.js";import{F as y}from"./FSMenu-Bew_QLX1.js";import{ad as T,r as A,ae as k,af as z,ah as n,m as c,al as l,am as B,ar as p,b as r,ag as N,an as W,ao as P,as as D,at as E}from"./iframe-Bns9NQvz.js";import{F as I}from"./FSRow-BXtkxrak.js";import{F as $}from"./FSCard-56BXbROH.js";import{F as w}from"./FSText-BTB6CV5U.js";import{F as d}from"./FSButton-Cxf3xCJ4.js";import{C as m,u as O}from"./useColors-DMslDC7c.js";import{V as R}from"./VMenu-CNL8KkVA.js";import"./preload-helper-Dp1pzeXC.js";import"./css-BndYlxap.js";import"./useBreakpoints-CjVfPaIT.js";import"./FSRouterLink--Gzry7sP.js";import"./VProgressCircular-qEQFvE5y.js";import"./color-CsOgBmzK.js";import"./intersectionObserver-BY0nEVbd.js";import"./size-BQfbS-ay.js";import"./useSlots-CBaAnHrY.js";import"./FSSpan-BnfpebKd.js";import"./FSIcon-BvPbSLLd.js";import"./VIcon-Ctw1uxON.js";import"./FSCol-BisTvxip.js";import"./VOverlay-BnYE_mqJ.js";import"./easing-DY7PVvcf.js";import"./anchor-DRO528L2.js";import"./lazy-Bqch8qpe.js";import"./router-0hoWCn6U.js";import"./scopeId-CjhUNWqp.js";import"./transition-C8IOkPaZ.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DdGZtZ0M.js";import"./VDefaultsProvider-WoZXdPOe.js";const q=T({name:"FSInformationsMenu",components:{FSMenu:y,FSCard:$,FSRow:I,FSText:w,FSButton:d},props:{content:{type:String,required:!1,default:null},location:{type:String,default:"top"},width:{type:[Array,String,Number],default:null},maxWidth:{type:[Array,String,Number],default:null},padding:{type:[Array,String,Number],default:"16px 8px"},iconSize:{type:String,default:"18px"},iconColor:{type:String,default:m.Primary},showCloseButton:{type:Boolean,default:!0},lineClamp:{type:Number,default:4}},emits:["update:modelValue"],setup(){const t=A(!1),{getColors:e}=O(),u=e(m.Light);return{ColorEnum:m,modelValue:t,lightColors:u}}});function L(t,e,u,U,j,G){const M=l("FSText"),v=l("FSCard"),b=l("FSMenu");return B(),z(b,c({location:t.$props.location,closeOnContentClick:!1,minWidth:"0",modelValue:t.modelValue,"onUpdate:modelValue":e[1]||(e[1]=o=>t.modelValue=o)},t.$attrs),{activator:n(({props:o})=>[p(t.$slots,"activator",D(E(o)),()=>[r(d,c(o,{color:t.$props.iconColor,iconSize:t.$props.iconSize,variant:"icon",icon:"mdi-information-outline"}),null,16,["color","iconSize"])])]),default:n(()=>[p(t.$slots,"menuContent",{},()=>[r(v,{maxWidth:t.$props.maxWidth,width:t.$props.width,padding:t.$props.padding,elevation:!0,align:"center"},N({default:n(()=>[p(t.$slots,"cardContent",{},()=>[r(I,{align:"center-center"},{default:n(()=>[r(M,{font:"text-body",lineClamp:t.$props.lineClamp},{default:n(()=>[W(P(t.$props.content),1)]),_:1},8,["lineClamp"])]),_:1})])]),_:2},[t.$props.showCloseButton?{name:"top-right",fn:n(()=>[r(d,{variant:"icon",icon:"mdi-close",iconSize:"18px",color:t.lightColors.dark,onClick:e[0]||(e[0]=o=>t.modelValue=!1)},null,8,["color"])]),key:"0"}:void 0]),1032,["maxWidth","width","padding"])])]),_:3},16,["location","modelValue"])}const a=k(q,[["render",L]]),Mt={title:"Shared/Components/Menu/InformationsMenu",component:a,tags:["autodocs"],argTypes:{...V([y,R],a),...x(a)}},s={render:t=>({components:{FSInformationsMenu:a},setup(){return{args:t}},template:`
    <FSInformationsMenu
      v-bind="args"
    />`}),args:{content:"I am an helpful text content. Allowed through 4 lines."}},i={render:t=>({components:{FSInformationsMenu:a,FSText:w,FSCard:$},setup(){return{args:t}},template:`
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
    `}),args:{content:"I am an helpful text content. Allowed through 4 lines."}},vt=["Default","InCardInformationsMenu"];var f,S,g;s.parameters={...s.parameters,docs:{...(f=s.parameters)==null?void 0:f.docs,source:{originalSource:`{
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
}`,...(g=(S=s.parameters)==null?void 0:S.docs)==null?void 0:g.source}}};var C,h,F;i.parameters={...i.parameters,docs:{...(C=i.parameters)==null?void 0:C.docs,source:{originalSource:`{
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
}`,...(F=(h=i.parameters)==null?void 0:h.docs)==null?void 0:F.source}}};export{s as Default,i as InCardInformationsMenu,vt as __namedExportsOrder,Mt as default};
