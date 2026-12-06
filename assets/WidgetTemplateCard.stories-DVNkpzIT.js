import{ag as C,ah as F,ai as i,ak as t,ao as s,b as d,ap as p,aq as c,an as I}from"./iframe-Bao-OUmR.js";import{_ as T}from"./FSCard-EzdnbMrk.js";import{F as b}from"./FSCol-SbtrZ6o0.js";import{_ as w}from"./FSIcon-DqizC1PF.js";import{_}from"./FSText-CukNoJWl.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-CuOoJEzT.js";import"./css-DKar_vS8.js";import"./useBreakpoints-DDDHtjoh.js";import"./FSRouterLink-Dv5nvmjp.js";import"./useColors-Cp5QIfjM.js";import"./VProgressCircular-Chfbgu5C.js";import"./color-DI0vkQ8V.js";import"./intersectionObserver-DGaMNDBi.js";import"./size-C7C4LaU-.js";import"./VIcon-Cn-eaUuZ.js";import"./useSlots-CUugBx_z.js";const W=C({name:"FSWidgetTemplateCardUI",components:{FSCard:T,FSCol:b,FSIcon:w,FSText:_},props:{icon:{type:String,required:!1,default:"mdi-chart-bar"},label:{type:String,required:!0}},setup(e){return{props:e}}});function y(e,U,N,k,$,q){return s(),i(T,{height:"100px",width:"100%"},{default:t(()=>[d(b,{align:"center-center"},{default:t(()=>[e.icon?(s(),i(w,{key:0,size:"32px"},{default:t(()=>[p(c(e.props.icon),1)]),_:1})):I("",!0),d(_,{font:"text-overline"},{default:t(()=>[p(c(e.props.label),1)]),_:1})]),_:1})]),_:1})}const o=F(W,[["render",y]]),X={title:"Shared/Components/WidgetTemplateCard",component:o,tags:["autodocs"],argTypes:{icon:{control:"text",description:"The icon to display in the widget card"},label:{control:"text",description:"The text label to display in the widget card"}},args:{icon:"mdi-chart-bar",label:"Widget Template"}},r={args:{icon:"mdi-chart-bar",label:"Statistics"},render:e=>({components:{FSWidgetTemplateCardUI:o},setup(){return{args:e}},template:`<div style="width: 300px; height: 200px">
      <FSWidgetTemplateCardUI v-bind="args" />
    </div>`})},a={args:{icon:void 0,label:"No Icon Widget"},render:e=>({components:{FSWidgetTemplateCardUI:o},setup(){return{args:e}},template:`<div style="width: 300px; height: 200px">
      <FSWidgetTemplateCardUI v-bind="args" />
    </div>`})},n={args:{icon:"mdi-information",label:"This is a widget with a very long description text to show how it handles overflow"},render:e=>({components:{FSWidgetTemplateCardUI:o},setup(){return{args:e}},template:`<div style="width: 300px; height: 200px">
      <FSWidgetTemplateCardUI v-bind="args" />
    </div>`})},Y=["Default","WithoutIcon","LongText"];var m,l,g;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
}`,...(g=(l=r.parameters)==null?void 0:l.docs)==null?void 0:g.source}}};var h,u,x;a.parameters={...a.parameters,docs:{...(h=a.parameters)==null?void 0:h.docs,source:{originalSource:`{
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
}`,...(x=(u=a.parameters)==null?void 0:u.docs)==null?void 0:x.source}}};var S,f,v;n.parameters={...n.parameters,docs:{...(S=n.parameters)==null?void 0:S.docs,source:{originalSource:`{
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
}`,...(v=(f=n.parameters)==null?void 0:f.docs)==null?void 0:v.source}}};export{r as Default,n as LongText,a as WithoutIcon,Y as __namedExportsOrder,X as default};
