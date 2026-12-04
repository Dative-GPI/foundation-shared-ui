import{a as x,b as V}from"./properties-Qw-O9fbT.js";import{F as y}from"./FSMenu-LqiPt2Im.js";import{af as T,r as A,ag as k,ah as z,aj as n,m as c,an as p,ao as B,at as l,b as r,ai as N,ap as W,aq as P,au as D,av as E}from"./iframe-Mi2eNX2m.js";import{F as I}from"./FSRow-DwHOXwQy.js";import{F as $}from"./FSCard-Bi3yHnRH.js";import{F as w}from"./FSText-nAnQandJ.js";import{F as d}from"./FSButton-AWxWEMZe.js";import{C as m,u as q}from"./useColors-ID7wYEyi.js";import{V as O}from"./VMenu-BxHhIivw.js";import"./preload-helper-Dp1pzeXC.js";import"./css-CPtEQI-m.js";import"./useBreakpoints-C_woxSra.js";import"./FSRouterLink-rgKTqnzA.js";import"./VProgressCircular-BxvNHW1P.js";import"./color-D0eHgHfR.js";import"./intersectionObserver-CjPH3Pov.js";import"./size-Me_OVGVz.js";import"./useSlots-SJVUhN_d.js";import"./FSSpan-BB0fkNzc.js";import"./FSIcon-y6WkFsx5.js";import"./VIcon-CALWg0qU.js";import"./FSCol-BOD_w1bJ.js";import"./VOverlay-IHTCszhz.js";import"./easing-DY7PVvcf.js";import"./anchor-q-uUiDsq.js";import"./lazy-CkC6JbMR.js";import"./router-BfjfGIyX.js";import"./scopeId-BBUTI6pF.js";import"./transition-Bz-WQG0V.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DVzKEBXs.js";import"./VDefaultsProvider-D61k8P8W.js";const R=T({name:"FSInformationsMenu",components:{FSMenu:y,FSCard:$,FSRow:I,FSText:w,FSButton:d},props:{content:{type:String,required:!1,default:null},location:{type:String,default:"top"},width:{type:[Array,String,Number],default:null},maxWidth:{type:[Array,String,Number],default:null},padding:{type:[Array,String,Number],default:"16px 8px"},iconSize:{type:String,default:"18px"},iconColor:{type:String,default:m.Primary},showCloseButton:{type:Boolean,default:!0},lineClamp:{type:Number,default:4}},emits:["update:modelValue"],setup(){const t=A(!1),{getColors:e}=q(),u=e(m.Light);return{ColorEnum:m,modelValue:t,lightColors:u}}});function j(t,e,u,L,U,G){const M=p("FSText"),v=p("FSCard"),b=p("FSMenu");return B(),z(b,c({location:t.$props.location,closeOnContentClick:!1,minWidth:"0",modelValue:t.modelValue,"onUpdate:modelValue":e[1]||(e[1]=o=>t.modelValue=o)},t.$attrs),{activator:n(({props:o})=>[l(t.$slots,"activator",D(E(o)),()=>[r(d,c(o,{color:t.$props.iconColor,iconSize:t.$props.iconSize,variant:"icon",icon:"mdi-information-outline"}),null,16,["color","iconSize"])])]),default:n(()=>[l(t.$slots,"menuContent",{},()=>[r(v,{maxWidth:t.$props.maxWidth,width:t.$props.width,padding:t.$props.padding,elevation:!0,align:"center"},N({default:n(()=>[l(t.$slots,"cardContent",{},()=>[r(I,{align:"center-center"},{default:n(()=>[r(M,{font:"text-body",lineClamp:t.$props.lineClamp},{default:n(()=>[W(P(t.$props.content),1)]),_:1},8,["lineClamp"])]),_:1})])]),_:2},[t.$props.showCloseButton?{name:"top-right",fn:n(()=>[r(d,{variant:"icon",icon:"mdi-close",iconSize:"18px",color:t.lightColors.dark,onClick:e[0]||(e[0]=o=>t.modelValue=!1)},null,8,["color"])]),key:"0"}:void 0]),1032,["maxWidth","width","padding"])])]),_:3},16,["location","modelValue"])}const a=k(R,[["render",j]]),Mt={title:"Shared/Components/Menu/InformationsMenu",component:a,tags:["autodocs"],argTypes:{...V([y,O],a),...x(a)}},s={render:t=>({components:{FSInformationsMenu:a},setup(){return{args:t}},template:`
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
