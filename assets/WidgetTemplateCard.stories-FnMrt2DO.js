import{ah as C,am as F,an as i,ap as t,at as s,b as d,au as p,av as m,as as I}from"./iframe-t61Uw_wq.js";import{_ as T}from"./FSCard-XBZ6n8AG.js";import{F as b}from"./FSCol-Cd028VgW.js";import{_ as w}from"./FSIcon-CIeoubGq.js";import{_}from"./FSText-nVm17Fai.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-COLt22nu.js";import"./css-BSHvCbFd.js";import"./useBreakpoints-DEqbQhD1.js";import"./FSRouterLink-DfAU4slr.js";import"./useColors-CDZmJYrK.js";import"./VProgressCircular-BXss7C5q.js";import"./color-DRizlGtg.js";import"./intersectionObserver-Bn79pqEF.js";import"./size-lrvAa6yI.js";import"./VIcon-DVtzRvqD.js";import"./useSlots-BDyDb83v.js";import"./useTextFonts-DIJATcgw.js";const W=C({name:"FSWidgetTemplateCardUI",components:{FSCard:T,FSCol:b,FSIcon:w,FSText:_},props:{icon:{type:String,required:!1,default:"mdi-chart-bar"},label:{type:String,required:!0}},setup(e){return{props:e}}});function y(e,U,N,$,k,D){return s(),i(T,{height:"100px",width:"100%"},{default:t(()=>[d(b,{align:"center-center"},{default:t(()=>[e.icon?(s(),i(w,{key:0,size:"32px"},{default:t(()=>[p(m(e.props.icon),1)]),_:1})):I("",!0),d(_,{font:"text-overline"},{default:t(()=>[p(m(e.props.label),1)]),_:1})]),_:1})]),_:1})}const o=F(W,[["render",y]]),Y={title:"Shared/Components/WidgetTemplateCard",component:o,tags:["autodocs"],argTypes:{icon:{control:"text",description:"The icon to display in the widget card"},label:{control:"text",description:"The text label to display in the widget card"}},args:{icon:"mdi-chart-bar",label:"Widget Template"}},r={args:{icon:"mdi-chart-bar",label:"Statistics"},render:e=>({components:{FSWidgetTemplateCardUI:o},setup(){return{args:e}},template:`<div style="width: 300px; height: 200px">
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
