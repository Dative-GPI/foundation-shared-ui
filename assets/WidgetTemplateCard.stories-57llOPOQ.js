import{aa as W,ag as I,ah as i,aj as t,an as s,ao as d,b as p,ap as c,aq as m,am as y}from"./iframe-BaLUPea1.js";import{F as _}from"./FSCard-DghSOp7A.js";import{F}from"./FSCol-dFQJg_tX.js";import{F as b}from"./FSIcon-DaXlGfLM.js";import{F as U}from"./FSText-D9E-gXV9.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-DEtD5hfe.js";import"./css-C8MPQhzd.js";import"./useBreakpoints-mHBqkfQZ.js";import"./FSRouterLink-5eAAfS-F.js";import"./useColors-DQuKylj3.js";import"./VProgressCircular-D_dJsYjM.js";import"./color-Dswuju6C.js";import"./intersectionObserver-Ccqvfd_E.js";import"./size-xPJcOEsw.js";import"./VIcon-Cf7iXit6.js";import"./useSlots-PshumQhB.js";const N=W({name:"FSWidgetTemplateCardUI",components:{FSCard:_,FSCol:F,FSIcon:b,FSText:U},props:{icon:{type:String,required:!1,default:"mdi-chart-bar"},label:{type:String,required:!0}},setup(e){return{props:e}}});function $(e,k,q,D,V,B){const C=s("FSText"),w=s("FSCard");return d(),i(w,{height:"100px",width:"100%"},{default:t(()=>[p(F,{align:"center-center"},{default:t(()=>[e.icon?(d(),i(b,{key:0,size:"32px"},{default:t(()=>[c(m(e.props.icon),1)]),_:1})):y("",!0),p(C,{font:"text-overline"},{default:t(()=>[c(m(e.props.label),1)]),_:1})]),_:1})]),_:1})}const o=I(N,[["render",$]]),ee={title:"Shared/Components/WidgetTemplateCard",component:o,tags:["autodocs"],argTypes:{icon:{control:"text",description:"The icon to display in the widget card"},label:{control:"text",description:"The text label to display in the widget card"}},args:{icon:"mdi-chart-bar",label:"Widget Template"}},r={args:{icon:"mdi-chart-bar",label:"Statistics"},render:e=>({components:{FSWidgetTemplateCardUI:o},setup(){return{args:e}},template:`<div style="width: 300px; height: 200px">
      <FSWidgetTemplateCardUI v-bind="args" />
    </div>`})},a={args:{icon:void 0,label:"No Icon Widget"},render:e=>({components:{FSWidgetTemplateCardUI:o},setup(){return{args:e}},template:`<div style="width: 300px; height: 200px">
      <FSWidgetTemplateCardUI v-bind="args" />
    </div>`})},n={args:{icon:"mdi-information",label:"This is a widget with a very long description text to show how it handles overflow"},render:e=>({components:{FSWidgetTemplateCardUI:o},setup(){return{args:e}},template:`<div style="width: 300px; height: 200px">
      <FSWidgetTemplateCardUI v-bind="args" />
    </div>`})},te=["Default","WithoutIcon","LongText"];var l,g,h;r.parameters={...r.parameters,docs:{...(l=r.parameters)==null?void 0:l.docs,source:{originalSource:`{
  args: {
    icon: 'mdi-chart-bar',
    label: 'Statistics',
  },
  render: (args) => ({
    components: { FSWidgetTemplateCardUI },
    setup() {
      return { args };
    },
    template: \`<div style="width: 300px; height: 200px">
      <FSWidgetTemplateCardUI v-bind="args" />
    </div>\`,
  })
}`,...(h=(g=r.parameters)==null?void 0:g.docs)==null?void 0:h.source}}};var u,x,S;a.parameters={...a.parameters,docs:{...(u=a.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    icon: undefined,
    label: 'No Icon Widget',
  },
  render: (args) => ({
    components: { FSWidgetTemplateCardUI },
    setup() {
      return { args };
    },
    template: \`<div style="width: 300px; height: 200px">
      <FSWidgetTemplateCardUI v-bind="args" />
    </div>\`,
  })
}`,...(S=(x=a.parameters)==null?void 0:x.docs)==null?void 0:S.source}}};var f,v,T;n.parameters={...n.parameters,docs:{...(f=n.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    icon: 'mdi-information',
    label: 'This is a widget with a very long description text to show how it handles overflow',
  },
  render: (args) => ({
    components: { FSWidgetTemplateCardUI },
    setup() {
      return { args };
    },
    template: \`<div style="width: 300px; height: 200px">
      <FSWidgetTemplateCardUI v-bind="args" />
    </div>\`,
  })
}`,...(T=(v=n.parameters)==null?void 0:v.docs)==null?void 0:T.source}}};export{r as Default,n as LongText,a as WithoutIcon,te as __namedExportsOrder,ee as default};
