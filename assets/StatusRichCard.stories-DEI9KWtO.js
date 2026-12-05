import{ac as B,c as u,ah as w,ai as i,ak as r,aA as se,an as k,ao as c,b as d,ap as v,aq as G,at as x,au as O,av as E,A as te,a9 as le}from"./iframe-ExwPJFd7.js";import{_ as ae}from"./FSCard-Bl0ku44n.js";import{_ as m}from"./FSChip-CV9gpu6U.js";import{_ as R}from"./FSText-XDVhCmI3.js";import{_ as re}from"./FSRow-BDUIMMGj.js";import{F as ne}from"./FSCol-OvhJ4lbn.js";import{u as ue,C as N}from"./useColors-Chewymdx.js";import{_ as p}from"./FSIcon-DO5Y-l8O.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRouterLink-BeiiLHHl.js";import"./css-B2WhetwD.js";import"./useBreakpoints-Doc62VyH.js";import"./VProgressCircular-B7p8wHzs.js";import"./color-BTrFAm3n.js";import"./intersectionObserver-CkC2d8G6.js";import"./size-Cb5ANOj1.js";import"./FSSpan-DbrC5Ip0.js";import"./useSlots-fL82tTrx.js";import"./VIcon-CxQ2aFm1.js";const ie=B({name:"FSStatusRichCard",components:{FSCard:ae,FSIcon:m,FSText:R,FSRow:re,FSCol:ne},props:{height:{type:[Array,String,Number],required:!1,default:"100px"},width:{type:[Array,String,Number],required:!1,default:"160px"},padding:{type:[Array,String,Number],required:!1,default:"12px"},gap:{type:[Array,String,Number],required:!1,default:"8px"},title:{type:[String,null],required:!1,default:null},titleClamp:{type:Number,required:!1,default:2},color:{type:[String,null],required:!1,default:null},fillBackground:{type:Boolean,required:!1,default:!1},modelStatus:{type:Object,required:!1,default:null},statusGroup:{type:Object,required:!1,default:null}},setup(e){const{getColors:t}=ue(),n=u(()=>{var a,o;return e.color??((a=e.statusGroup)==null?void 0:a.color)??((o=e.modelStatus)==null?void 0:o.colorDefault)??N.Primary}),S=u(()=>{var a,o;return((a=e.statusGroup)==null?void 0:a.icon)??((o=e.modelStatus)==null?void 0:o.iconDefault)??null}),f=u(()=>{var a;return e.title??((a=e.modelStatus)==null?void 0:a.label)??""}),C=u(()=>{var a,o,_,D,$,q;return(a=e.statusGroup)!=null&&a.label?e.statusGroup.label:(o=e.statusGroup)!=null&&o.value&&!isNaN(parseFloat((_=e.statusGroup)==null?void 0:_.value))?`${parseFloat(e.statusGroup.value).toLocaleString("fullwide",{maximumFractionDigits:2})} ${e.statusGroup.unit}`:(D=e.statusGroup)!=null&&D.value?`${($=e.statusGroup)==null?void 0:$.value} ${(q=e.statusGroup)==null?void 0:q.unit}`:null}),l=u(()=>({"--fs-status-rich-card-background-color":e.fillBackground?t(n.value).light:"transparent","--fs-status-rich-card-border-color":e.fillBackground?t(n.value).base:t(N.Light).dark}));return{props:e,color:n,style:l,title:f,value:C,icon:S}}});function ce(e,t,n,S,f,C){return e.props.modelStatus?(c(),i(ae,{key:0,class:"fs-status-rich-card",topRightPadding:"2px",variant:"standard",padding:e.props.padding,height:e.props.height,width:e.props.width,color:e.color,style:se(e.style)},{"top-right":r(()=>[x(e.$slots,"corner",O(E({color:e.color})))]),default:r(()=>[d(ne,{align:"center-center",gap:e.props.gap},{default:r(()=>[d(re,{align:"top-center"},{default:r(()=>[e.icon?(c(),i(p,{key:0},{default:r(()=>[v(G(e.icon),1)]),_:1})):k("",!0),e.value?(c(),i(R,{key:1,font:"text-button"},{default:r(()=>[v(G(e.value),1)]),_:1})):k("",!0)]),_:1}),d(R,{font:"text-overline",align:"center",lineClamp:e.props.titleClamp},{default:r(()=>[v(G(e.title),1)]),_:1},8,["lineClamp"]),x(e.$slots,"footer",O(E({color:e.color})))]),_:3},8,["gap"])]),_:3},8,["padding","height","width","color","style"])):k("",!0)}const s=w(ie,[["render",ce]]),de=B({name:"StatusRichCardFooter",setup(){return{modelStatus:{id:"1",label:"Status label",index:1,showDefault:!1},statusGroup:{label:"",value:"70",unit:"°C",icon:"mdi-thermometer",color:"#E01515",sourceTimestamp:1726547886e3,enqueuedTimestamp:1726547952e3,processedTimestamp:1726547958156}}}});function me(e,t,n,S,f,C){return c(),i(s,{modelStatus:e.modelStatus,statusGroup:e.statusGroup,titleClamp:1,color:"#50CC50",fillBackground:!0},{footer:r(({color:l})=>[d(m,{color:l,label:e.$tr("ui.examples.target-69-c","Target: 69°C")},null,8,["color","label"])]),_:1},8,["modelStatus","statusGroup"])}const pe=w(de,[["render",me]]),Se=`<template>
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
`,fe=B({name:"StatusRichCardCorner",setup(){return{modelStatus:{id:"1",label:"Status label",index:1,showDefault:!1},statusGroup:{label:"Too hot",value:"",unit:"",icon:"mdi-thermometer",color:"#E01515",sourceTimestamp:1726547886e3,enqueuedTimestamp:1726547952e3,processedTimestamp:1726547958156}}}});function Ce(e,t,n,S,f,C){return c(),i(s,{modelStatus:e.modelStatus,statusGroup:e.statusGroup,titleClamp:2,fillBackground:!0},{corner:r(({color:l})=>[d(p,{color:l},{default:r(()=>[...t[0]||(t[0]=[v(" mdi-information-outline ",-1)])]),_:1},8,["color"])]),_:1},8,["modelStatus","statusGroup"])}const he=w(fe,[["render",Ce]]),ge=`<template>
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
`;le();const{expect:oe,fn:be}=__STORYBOOK_MODULE_TEST__,Ae={title:"Shared/Components/StatusRichCard",component:s,tags:["autodocs"],argTypes:{}},h={args:{modelStatus:{id:"1",label:"Status label that should clamp after two lines",index:1,showDefault:!1},statusGroup:{label:"",value:"70",unit:"°C",icon:"mdi-thermometer",color:"#E01515",sourceTimestamp:1726547886e3,enqueuedTimestamp:1726547952e3,processedTimestamp:1726547958156},titleClamp:2,fillBackground:!1},render:e=>({components:{FSStatusRichCard:s,FSChip:m,FSIcon:p},props:Object.keys(e),setup(){return{args:e}},template:`
      <FSStatusRichCard
        v-bind="args"
      />`})},g={render:()=>te(pe),parameters:{controls:{disable:!0},docs:{source:{code:Se}}}},b={render:()=>te(he),parameters:{controls:{disable:!0},docs:{source:{code:ge}}}},F={args:{modelStatus:{id:"1",label:"Status label",index:1,iconDefault:"mdi-information-outline",colorDefault:"#00ff00",showDefault:!0},titleClamp:2,fillBackground:!0,onClick:be()},play:async({canvas:e,userEvent:t,args:n})=>{await t.click(await e.findByText("Status label")),await oe(n.onClick).toHaveBeenCalledTimes(1)},render:e=>({components:{FSStatusRichCard:s,FSChip:m,FSIcon:p},props:Object.keys(e),setup(){return{args:e}},template:`
      <FSStatusRichCard
        v-bind="args"
      />`})},y={args:{modelStatus:{id:"1",label:"Status label",index:1,iconDefault:"mdi-information-outline",colorDefault:"#00ff00",showDefault:!0},statusGroup:{label:"Too cold",value:"",unit:"",icon:"mdi-thermometer",color:"#0088BB",sourceTimestamp:1726547886e3,enqueuedTimestamp:1726547952e3,processedTimestamp:1726547958156},titleClamp:2,fillBackground:!0},render:e=>({components:{FSStatusRichCard:s,FSChip:m,FSIcon:p},props:Object.keys(e),setup(){return{args:e}},template:`
      <FSStatusRichCard
        v-bind="args"
      />`})},T={args:{title:"Status label"},play:async({canvas:e})=>{await oe(e.queryByText("Status label")).toBeNull()}},Pe=["Default","Footer","Corner","Clickable","OtherClickable","WithoutModelStatus"];var I,j,A;h.parameters={...h.parameters,docs:{...(I=h.parameters)==null?void 0:I.docs,source:{originalSource:`{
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
}`,...(A=(j=h.parameters)==null?void 0:j.docs)==null?void 0:A.source}}};var P,L,M;g.parameters={...g.parameters,docs:{...(P=g.parameters)==null?void 0:P.docs,source:{originalSource:`{
  render: () => h(StatusRichCardFooter),
  parameters: { controls: { disable: true }, docs: { source: { code: StatusRichCardFooterSource } } }
}`,...(M=(L=g.parameters)==null?void 0:L.docs)==null?void 0:M.source}}};var V,z,H;b.parameters={...b.parameters,docs:{...(V=b.parameters)==null?void 0:V.docs,source:{originalSource:`{
  render: () => h(StatusRichCardCorner),
  parameters: { controls: { disable: true }, docs: { source: { code: StatusRichCardCornerSource } } }
}`,...(H=(z=b.parameters)==null?void 0:z.docs)==null?void 0:H.source}}};var W,K,U;F.parameters={...F.parameters,docs:{...(W=F.parameters)==null?void 0:W.docs,source:{originalSource:`{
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
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(await canvas.findByText("Status label"));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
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
}`,...(U=(K=F.parameters)==null?void 0:K.docs)==null?void 0:U.source}}};var Y,J,Q;y.parameters={...y.parameters,docs:{...(Y=y.parameters)==null?void 0:Y.docs,source:{originalSource:`{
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
}`,...(Q=(J=y.parameters)==null?void 0:J.docs)==null?void 0:Q.source}}};var X,Z,ee;T.parameters={...T.parameters,docs:{...(X=T.parameters)==null?void 0:X.docs,source:{originalSource:`{
  args: {
    title: "Status label"
  },
  play: async ({ canvas }) => {
    await expect(canvas.queryByText("Status label")).toBeNull();
  }
}`,...(ee=(Z=T.parameters)==null?void 0:Z.docs)==null?void 0:ee.source}}};export{F as Clickable,b as Corner,h as Default,g as Footer,y as OtherClickable,T as WithoutModelStatus,Pe as __namedExportsOrder,Ae as default};
