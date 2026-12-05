import{aa as w,c as u,af as _,ag as i,ai as r,ay as re,al as y,am as c,b as m,an as k,ao as v,ar as E,as as x,at as O,A as Z,a7 as ne}from"./iframe-CqaQTXhi.js";import{_ as ee}from"./FSCard-DJEuwrFk.js";import{_ as d}from"./FSChip-kcyIS3CE.js";import{_ as R}from"./FSText-D37cMHUP.js";import{_ as te}from"./FSRow-KyG-G4t4.js";import{F as ae}from"./FSCol-Cwu5D1SH.js";import{u as oe,C as I}from"./useColors-CW83VpO0.js";import{_ as p}from"./FSIcon-BsqnJI98.js";import{c as se}from"./vueWarnings-jehrWq8U.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRouterLink-Bcec8x0Q.js";import"./css-CTi5GDz8.js";import"./useBreakpoints-7I0ayDPc.js";import"./VProgressCircular-Bj1JBNa6.js";import"./color-uQlCN3pX.js";import"./intersectionObserver-BbWUxd57.js";import"./size-DyCck3zO.js";import"./FSSpan-Cigt6HQ5.js";import"./useSlots-j8gPBmhn.js";import"./VIcon-DOwf5xO9.js";const le=w({name:"FSStatusRichCard",components:{FSCard:ee,FSIcon:d,FSText:R,FSRow:te,FSCol:ae},props:{height:{type:[Array,String,Number],required:!1,default:"100px"},width:{type:[Array,String,Number],required:!1,default:"160px"},padding:{type:[Array,String,Number],required:!1,default:"12px"},gap:{type:[Array,String,Number],required:!1,default:"8px"},title:{type:[String,null],required:!1,default:null},titleClamp:{type:Number,required:!1,default:2},color:{type:[String,null],required:!1,default:null},fillBackground:{type:Boolean,required:!1,default:!1},modelStatus:{type:Object,required:!0},statusGroup:{type:Object,required:!1,default:null}},setup(e){const{getColors:t}=oe(),n=u(()=>{var a,o;return e.color??((a=e.statusGroup)==null?void 0:a.color)??((o=e.modelStatus)==null?void 0:o.colorDefault)??I.Primary}),f=u(()=>{var a,o;return((a=e.statusGroup)==null?void 0:a.icon)??((o=e.modelStatus)==null?void 0:o.iconDefault)??null}),S=u(()=>{var a;return e.title??((a=e.modelStatus)==null?void 0:a.label)??""}),C=u(()=>{var a,o,B,D,$,q;return(a=e.statusGroup)!=null&&a.label?e.statusGroup.label:(o=e.statusGroup)!=null&&o.value&&!isNaN(parseFloat((B=e.statusGroup)==null?void 0:B.value))?`${parseFloat(e.statusGroup.value).toLocaleString("fullwide",{maximumFractionDigits:2})} ${e.statusGroup.unit}`:(D=e.statusGroup)!=null&&D.value?`${($=e.statusGroup)==null?void 0:$.value} ${(q=e.statusGroup)==null?void 0:q.unit}`:null}),l=u(()=>({"--fs-status-rich-card-background-color":e.fillBackground?t(n.value).light:"transparent","--fs-status-rich-card-border-color":e.fillBackground?t(n.value).base:t(I.Light).dark}));return{props:e,color:n,style:l,title:S,value:C,icon:f}}});function ue(e,t,n,f,S,C){return e.props.modelStatus?(c(),i(ee,{key:0,class:"fs-status-rich-card",topRightPadding:"2px",variant:"standard",padding:e.props.padding,height:e.props.height,width:e.props.width,color:e.color,style:re(e.style)},{"top-right":r(()=>[E(e.$slots,"corner",x(O({color:e.color})))]),default:r(()=>[m(ae,{align:"center-center",gap:e.props.gap},{default:r(()=>[m(te,{align:"top-center"},{default:r(()=>[e.icon?(c(),i(p,{key:0},{default:r(()=>[k(v(e.icon),1)]),_:1})):y("",!0),e.value?(c(),i(R,{key:1,font:"text-button"},{default:r(()=>[k(v(e.value),1)]),_:1})):y("",!0)]),_:1}),m(R,{font:"text-overline",align:"center",lineClamp:e.props.titleClamp},{default:r(()=>[k(v(e.title),1)]),_:1},8,["lineClamp"]),E(e.$slots,"footer",x(O({color:e.color})))]),_:3},8,["gap"])]),_:3},8,["padding","height","width","color","style"])):y("",!0)}const s=_(le,[["render",ue]]),ie=w({name:"StatusRichCardFooter",setup(){return{modelStatus:{id:"1",label:"Status label",index:1,showDefault:!1},statusGroup:{label:"",value:"70",unit:"°C",icon:"mdi-thermometer",color:"#E01515",sourceTimestamp:1726547886e3,enqueuedTimestamp:1726547952e3,processedTimestamp:1726547958156}}}});function ce(e,t,n,f,S,C){return c(),i(s,{modelStatus:e.modelStatus,statusGroup:e.statusGroup,titleClamp:1,color:"#50CC50",fillBackground:!0},{footer:r(({color:l})=>[m(d,{color:l,label:e.$tr("ui.examples.target-69-c","Target: 69°C")},null,8,["color","label"])]),_:1},8,["modelStatus","statusGroup"])}const me=_(ie,[["render",ce]]),de=`<template>
  <FSStatusRichCard
    :modelStatus="modelStatus"
    :statusGroup="statusGroup"
    :titleClamp="1"
    color="#50CC50"
    :fillBackground="true"
  >
    <template
      #footer="{ color }"
    >
      <FSChip
        :color="color"
        :label="$tr('ui.examples.target-69-c', 'Target: 69°C')"
      />
    </template>
  </FSStatusRichCard>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "StatusRichCardFooter",
  setup() {
    const modelStatus = {
          id: '1',
          label: 'Status label',
          index: 1,
          showDefault: false
        };
    const statusGroup = {
          label: '',
          value: '70',
          unit: '°C',
          icon: 'mdi-thermometer',
          color: '#E01515',
          sourceTimestamp: 1726547886000,
          enqueuedTimestamp: 1726547952000,
          processedTimestamp: 1726547958156,
        };

    return {
      modelStatus,
      statusGroup
    };
  }
});
<\/script>
`,pe=w({name:"StatusRichCardCorner",setup(){return{modelStatus:{id:"1",label:"Status label",index:1,showDefault:!1},statusGroup:{label:"Too hot",value:"",unit:"",icon:"mdi-thermometer",color:"#E01515",sourceTimestamp:1726547886e3,enqueuedTimestamp:1726547952e3,processedTimestamp:1726547958156}}}});function fe(e,t,n,f,S,C){return c(),i(s,{modelStatus:e.modelStatus,statusGroup:e.statusGroup,titleClamp:2,fillBackground:!0},{corner:r(({color:l})=>[m(p,{color:l},{default:r(()=>[...t[0]||(t[0]=[k(" mdi-information-outline ",-1)])]),_:1},8,["color"])]),_:1},8,["modelStatus","statusGroup"])}const Se=_(pe,[["render",fe]]),Ce=`<template>
  <FSStatusRichCard
    :modelStatus="modelStatus"
    :statusGroup="statusGroup"
    :titleClamp="2"
    :fillBackground="true"
  >
    <template
      #corner="{ color }"
    >
      <FSIcon
        :color="color"
      >
        mdi-information-outline
      </FSIcon>
    </template>
  </FSStatusRichCard>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "StatusRichCardCorner",
  setup() {
    const modelStatus = {
          id: '1',
          label: 'Status label',
          index: 1,
          showDefault: false
        };
    const statusGroup = {
          label: 'Too hot',
          value: '',
          unit: '',
          icon: 'mdi-thermometer',
          color: '#E01515',
          sourceTimestamp: 1726547886000,
          enqueuedTimestamp: 1726547952000,
          processedTimestamp: 1726547958156,
        };

    return {
      modelStatus,
      statusGroup
    };
  }
});
<\/script>
`;ne();const{expect:N,fn:he}=__STORYBOOK_MODULE_TEST__,je={title:"Shared/Components/StatusRichCard",component:s,tags:["autodocs"],argTypes:{}},h={args:{modelStatus:{id:"1",label:"Status label that should clamp after two lines",index:1,showDefault:!1},statusGroup:{label:"",value:"70",unit:"°C",icon:"mdi-thermometer",color:"#E01515",sourceTimestamp:1726547886e3,enqueuedTimestamp:1726547952e3,processedTimestamp:1726547958156},titleClamp:2,fillBackground:!1},render:e=>({components:{FSStatusRichCard:s,FSChip:d,FSIcon:p},props:Object.keys(e),setup(){return{args:e}},template:`
      <FSStatusRichCard
        v-bind="args"
      />`})},g={render:()=>Z(me),parameters:{controls:{disable:!0},docs:{source:{code:de}}}},b={render:()=>Z(Se),parameters:{controls:{disable:!0},docs:{source:{code:Ce}}}};let G;const F={args:{modelStatus:{id:"1",label:"Status label",index:1,iconDefault:"mdi-information-outline",colorDefault:"#00ff00",showDefault:!0},titleClamp:2,fillBackground:!0,onClick:he()},beforeEach:()=>(G=se(),G.restore),play:async({canvas:e,userEvent:t,args:n})=>{await t.click(await e.findByText("Status label")),await N(n.onClick).toHaveBeenCalledTimes(1),await N(G.messages()).toEqual([])},render:e=>({components:{FSStatusRichCard:s,FSChip:d,FSIcon:p},props:Object.keys(e),setup(){return{args:e}},template:`
      <FSStatusRichCard
        v-bind="args"
      />`})},T={args:{modelStatus:{id:"1",label:"Status label",index:1,iconDefault:"mdi-information-outline",colorDefault:"#00ff00",showDefault:!0},statusGroup:{label:"Too cold",value:"",unit:"",icon:"mdi-thermometer",color:"#0088BB",sourceTimestamp:1726547886e3,enqueuedTimestamp:1726547952e3,processedTimestamp:1726547958156},titleClamp:2,fillBackground:!0},render:e=>({components:{FSStatusRichCard:s,FSChip:d,FSIcon:p},props:Object.keys(e),setup(){return{args:e}},template:`
      <FSStatusRichCard
        v-bind="args"
      />`})},We=["Default","Footer","Corner","Clickable","OtherClickable"];var j,W,A;h.parameters={...h.parameters,docs:{...(j=h.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    modelStatus: {
      id: '1',
      label: 'Status label that should clamp after two lines',
      index: 1,
      showDefault: false
    },
    statusGroup: {
      label: '',
      value: '70',
      unit: '°C',
      icon: 'mdi-thermometer',
      color: '#E01515',
      sourceTimestamp: 1726547886000,
      enqueuedTimestamp: 1726547952000,
      processedTimestamp: 1726547958156,
    },
    titleClamp: 2,
    fillBackground: false
  },
  render: (args) => ({
    components: { FSStatusRichCard, FSChip, FSIcon },
    props: Object.keys(args),
    setup() {
      return { args };
    },
    template: \`
      <FSStatusRichCard
        v-bind="args"
      />\`
  })
}`,...(A=(W=h.parameters)==null?void 0:W.docs)==null?void 0:A.source}}};var V,P,L;g.parameters={...g.parameters,docs:{...(V=g.parameters)==null?void 0:V.docs,source:{originalSource:`{
  render: () => h(StatusRichCardFooter),
  parameters: { controls: { disable: true }, docs: { source: { code: StatusRichCardFooterSource } } }
}`,...(L=(P=g.parameters)==null?void 0:P.docs)==null?void 0:L.source}}};var z,H,K;b.parameters={...b.parameters,docs:{...(z=b.parameters)==null?void 0:z.docs,source:{originalSource:`{
  render: () => h(StatusRichCardCorner),
  parameters: { controls: { disable: true }, docs: { source: { code: StatusRichCardCornerSource } } }
}`,...(K=(H=b.parameters)==null?void 0:H.docs)==null?void 0:K.source}}};var M,U,Y;F.parameters={...F.parameters,docs:{...(M=F.parameters)==null?void 0:M.docs,source:{originalSource:`{
  args: {
    modelStatus: {
      id: '1',
      label: 'Status label',
      index: 1,
      iconDefault: 'mdi-information-outline',
      colorDefault: '#00ff00',
      showDefault: true
    },
    titleClamp: 2,
    fillBackground: true,
    onClick: fn()
  },
  beforeEach: () => {
    clickableWarnings = captureVueWarnings();
    return clickableWarnings.restore;
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(await canvas.findByText("Status label"));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
    await expect(clickableWarnings.messages()).toEqual([]);
  },
  render: (args) => ({
    components: { FSStatusRichCard, FSChip, FSIcon },
    props: Object.keys(args),
    setup() {
      return { args };
    },
    template: \`
      <FSStatusRichCard
        v-bind="args"
      />\`
  })
}`,...(Y=(U=F.parameters)==null?void 0:U.docs)==null?void 0:Y.source}}};var J,Q,X;T.parameters={...T.parameters,docs:{...(J=T.parameters)==null?void 0:J.docs,source:{originalSource:`{
  args: {
    modelStatus: {
      id: '1',
      label: 'Status label',
      index: 1,
      iconDefault: 'mdi-information-outline',
      colorDefault: '#00ff00',
      showDefault: true
    },
    statusGroup: {
      label: 'Too cold',
      value: '',
      unit: '',
      icon: 'mdi-thermometer',
      color: '#0088BB',
      sourceTimestamp: 1726547886000,
      enqueuedTimestamp: 1726547952000,
      processedTimestamp: 1726547958156,
    },
    titleClamp: 2,
    fillBackground: true
  },
  render: (args) => ({
    components: { FSStatusRichCard, FSChip, FSIcon },
    props: Object.keys(args),
    setup() {
      return { args };
    },
    template: \`
      <FSStatusRichCard
        v-bind="args"
      />\`
  })
}`,...(X=(Q=T.parameters)==null?void 0:Q.docs)==null?void 0:X.source}}};export{F as Clickable,b as Corner,h as Default,g as Footer,T as OtherClickable,We as __namedExportsOrder,je as default};
