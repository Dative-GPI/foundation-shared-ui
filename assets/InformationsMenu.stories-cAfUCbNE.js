import{a as b,b as V}from"./properties-Qw-O9fbT.js";import{_ as d}from"./FSMenu-CGkEZsSB.js";import{aa as v,r as x,ag as T,ah as $,aj as n,m as S,an as A,as as p,b as r,ai as k,ao as z,ap as B,at as N,au as W}from"./iframe-D8phHAxG.js";import{F as M}from"./FSRow-DNEYkt72.js";import{F as u}from"./FSCard-D6zrEzCn.js";import{F as c}from"./FSText-BQXKAHto.js";import{F as m}from"./FSButton-DWPN6ylZ.js";import{C as l,u as D}from"./useColors-DVdtQ7FF.js";import{V as E}from"./VMenu-D1pjVpoz.js";import"./preload-helper-Dp1pzeXC.js";import"./css-6AmbDtvG.js";import"./useBreakpoints-8x5inhSQ.js";import"./FSRouterLink-BSVYE6Pe.js";import"./VProgressCircular-BFtFwPSB.js";import"./color-B7y0ijVh.js";import"./intersectionObserver-BzXSzSP9.js";import"./size-uXDBcgdp.js";import"./useSlots-BbVg3zx4.js";import"./FSSpan-5deBeXaD.js";import"./FSIcon-CZJwt2jm.js";import"./VIcon-CVN2DWbN.js";import"./FSCol-BbYZQNrG.js";import"./attrs-MHE5gvkP.js";import"./VOverlay-CVwyCHaz.js";import"./easing-DY7PVvcf.js";import"./anchor-CvqH9JUs.js";import"./lazy-RonyF57a.js";import"./router-xr1CfVad.js";import"./scopeId-B2G4rueF.js";import"./transition-zBH6gLA1.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C7HzX9Vd.js";import"./VDefaultsProvider-kvFsUXJ9.js";const P=v({name:"FSInformationsMenu",components:{FSMenu:d,FSCard:u,FSRow:M,FSText:c,FSButton:m},props:{content:{type:String,required:!1,default:null},location:{type:String,default:"top"},width:{type:[Array,String,Number],default:null},maxWidth:{type:[Array,String,Number],default:null},padding:{type:[Array,String,Number],default:"16px 8px"},iconSize:{type:String,default:"18px"},iconColor:{type:String,default:l.Primary},showCloseButton:{type:Boolean,default:!0},lineClamp:{type:Number,default:4}},emits:["update:modelValue"],setup(t){const e=x(!1),{getColors:f}=D(),g=f(l.Light);return{props:t,ColorEnum:l,modelValue:e,lightColors:g}}});function O(t,e,f,g,R,j){return A(),$(d,S({location:t.props.location,closeOnContentClick:!1,minWidth:"0",modelValue:t.modelValue,"onUpdate:modelValue":e[1]||(e[1]=o=>t.modelValue=o)},t.$attrs),{activator:n(({props:o})=>[p(t.$slots,"activator",N(W(o)),()=>[r(m,S(o,{color:t.props.iconColor,iconSize:t.props.iconSize,variant:"icon",icon:"mdi-information-outline"}),null,16,["color","iconSize"])])]),default:n(()=>[p(t.$slots,"menuContent",{},()=>[r(u,{maxWidth:t.props.maxWidth,width:t.props.width,padding:t.props.padding,elevation:!0,align:"center"},k({default:n(()=>[p(t.$slots,"cardContent",{},()=>[r(M,{align:"center-center"},{default:n(()=>[r(c,{font:"text-body",lineClamp:t.props.lineClamp},{default:n(()=>[z(B(t.props.content),1)]),_:1},8,["lineClamp"])]),_:1})])]),_:2},[t.props.showCloseButton?{name:"top-right",fn:n(()=>[r(m,{variant:"icon",icon:"mdi-close",iconSize:"18px",color:t.lightColors.dark,onClick:e[0]||(e[0]=o=>t.modelValue=!1)},null,8,["color"])]),key:"0"}:void 0]),1032,["maxWidth","width","padding"])])]),_:3},16,["location","modelValue"])}const a=T(P,[["render",O]]),It={title:"Shared/Components/Menu/InformationsMenu",component:a,tags:["autodocs"],argTypes:{...V([d,E],a),...b(a)}},i={render:t=>({components:{FSInformationsMenu:a},setup(){return{args:t}},template:`
    <FSInformationsMenu
      v-bind="args"
    />`}),args:{content:"I am an helpful text content. Allowed through 4 lines."}},s={render:t=>({components:{FSInformationsMenu:a,FSText:c,FSCard:u},setup(){return{args:t}},template:`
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
    `}),args:{content:"I am an helpful text content. Allowed through 4 lines."}},wt=["Default","InCardInformationsMenu"];var h,C,F;i.parameters={...i.parameters,docs:{...(h=i.parameters)==null?void 0:h.docs,source:{originalSource:`{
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
}`,...(F=(C=i.parameters)==null?void 0:C.docs)==null?void 0:F.source}}};var y,I,w;s.parameters={...s.parameters,docs:{...(y=s.parameters)==null?void 0:y.docs,source:{originalSource:`{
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
}`,...(w=(I=s.parameters)==null?void 0:I.docs)==null?void 0:w.source}}};export{i as Default,s as InCardInformationsMenu,wt as __namedExportsOrder,It as default};
