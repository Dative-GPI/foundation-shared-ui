import{ag as C,al as F,am as i,ao as t,as as s,b as d,at as p,au as m,ar as I}from"./iframe-CHdT1Dsh.js";import{_ as T}from"./FSCard-DR1Ecsgv.js";import{F as b}from"./FSCol-TykoByYv.js";import{_ as w}from"./FSIcon-CVpC2YIh.js";import{_}from"./FSText-jkujOz3O.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-C4Mzg3R8.js";import"./css-D4F6Be9X.js";import"./useBreakpoints-DPNULOQ8.js";import"./FSRouterLink-5wM8jwoh.js";import"./useColors-DcO9tLdB.js";import"./VProgressCircular-Dg1_B1gU.js";import"./color-DRFkTEW5.js";import"./intersectionObserver-BeJ1z5HJ.js";import"./size-BDsGud4c.js";import"./VIcon-B6j4Vz2Z.js";import"./useSlots-C9B7MCtF.js";import"./useTextFonts-CWMYelCo.js";const W=C({name:"FSWidgetTemplateCardUI",components:{FSCard:T,FSCol:b,FSIcon:w,FSText:_},props:{icon:{type:String,required:!1,default:"mdi-chart-bar"},label:{type:String,required:!0}},setup(e){return{props:e}}});function y(e,U,N,$,k,D){return s(),i(T,{height:"100px",width:"100%"},{default:t(()=>[d(b,{align:"center-center"},{default:t(()=>[e.icon?(s(),i(w,{key:0,size:"32px"},{default:t(()=>[p(m(e.props.icon),1)]),_:1})):I("",!0),d(_,{font:"text-overline"},{default:t(()=>[p(m(e.props.label),1)]),_:1})]),_:1})]),_:1})}const o=F(W,[["render",y]]),Y={title:"Shared/Components/WidgetTemplateCard",component:o,tags:["autodocs"],argTypes:{icon:{control:"text",description:"The icon to display in the widget card"},label:{control:"text",description:"The text label to display in the widget card"}},args:{icon:"mdi-chart-bar",label:"Widget Template"}},r={args:{icon:"mdi-chart-bar",label:"Statistics"},render:e=>({components:{FSWidgetTemplateCardUI:o},setup(){return{args:e}},template:`<div style="width: 300px; height: 200px">
      <FSWidgetTemplateCardUI v-bind="args" />
    </div>`})},a={args:{icon:void 0,label:"No Icon Widget"},render:e=>({components:{FSWidgetTemplateCardUI:o},setup(){return{args:e}},template:`<div style="width: 300px; height: 200px">
      <FSWidgetTemplateCardUI v-bind="args" />
    </div>`})},n={args:{icon:"mdi-information",label:"This is a widget with a very long description text to show how it handles overflow"},render:e=>({components:{FSWidgetTemplateCardUI:o},setup(){return{args:e}},template:`<div style="width: 300px; height: 200px">
      <FSWidgetTemplateCardUI v-bind="args" />
    </div>`})},Z=["Default","WithoutIcon","LongText"];var c,l,g;r.parameters={...r.parameters,docs:{...(c=r.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    icon: "mdi-chart-bar",
    label: "Statistics",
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
}`,...(g=(l=r.parameters)==null?void 0:l.docs)==null?void 0:g.source}}};var h,u,x;a.parameters={...a.parameters,docs:{...(h=a.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    icon: undefined,
    label: "No Icon Widget",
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
}`,...(x=(u=a.parameters)==null?void 0:u.docs)==null?void 0:x.source}}};var S,f,v;n.parameters={...n.parameters,docs:{...(S=n.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    icon: "mdi-information",
    label: "This is a widget with a very long description text to show how it handles overflow",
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
}`,...(v=(f=n.parameters)==null?void 0:f.docs)==null?void 0:v.source}}};export{r as Default,n as LongText,a as WithoutIcon,Z as __namedExportsOrder,Y as default};
