import{aa as D,c as u,af as q,ag as i,ai as r,ay as ie,al as G,am as c,b as d,an as k,ao as R,ar as W,as as N,at as I,A as ne,a7 as ce}from"./iframe-DCShB-YT.js";import{_ as oe}from"./FSCard-BX1Lphlb.js";import{_ as m}from"./FSChip-iYhhD5MK.js";import{_}from"./FSText-BhZEvkyh.js";import{_ as se}from"./FSRow-BRUz8C5e.js";import{F as le}from"./FSCol-CW9w_jFJ.js";import{u as de,C as j}from"./useColors-DV2JO-RJ.js";import{_ as p}from"./FSIcon-BMPa4YUc.js";import{c as ue}from"./vueWarnings-BAcwuay_.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRouterLink-BwOfIvKL.js";import"./css-B95V08Qz.js";import"./useBreakpoints-SI6kURv0.js";import"./VProgressCircular-Cge7DoVz.js";import"./color-D-eh9wYE.js";import"./intersectionObserver-BEsCRQVN.js";import"./size-BeVhU3ol.js";import"./FSSpan-BmIWtC-4.js";import"./useSlots-BCTY6I8h.js";import"./VIcon-DENSUaUO.js";const me=D({name:"FSStatusRichCard",components:{FSCard:oe,FSIcon:m,FSText:_,FSRow:se,FSCol:le},props:{height:{type:[Array,String,Number],required:!1,default:"100px"},width:{type:[Array,String,Number],required:!1,default:"160px"},padding:{type:[Array,String,Number],required:!1,default:"12px"},gap:{type:[Array,String,Number],required:!1,default:"8px"},title:{type:[String,null],required:!1,default:null},titleClamp:{type:Number,required:!1,default:2},color:{type:[String,null],required:!1,default:null},fillBackground:{type:Boolean,required:!1,default:!1},modelStatus:{type:Object,required:!1,default:null},statusGroup:{type:Object,required:!1,default:null}},setup(e){const{getColors:t}=de(),n=u(()=>{var a,o;return e.color??((a=e.statusGroup)==null?void 0:a.color)??((o=e.modelStatus)==null?void 0:o.colorDefault)??j.Primary}),S=u(()=>{var a,o;return((a=e.statusGroup)==null?void 0:a.icon)??((o=e.modelStatus)==null?void 0:o.iconDefault)??null}),f=u(()=>{var a;return e.title??((a=e.modelStatus)==null?void 0:a.label)??""}),g=u(()=>{var a,o,$,E,x,O;return(a=e.statusGroup)!=null&&a.label?e.statusGroup.label:(o=e.statusGroup)!=null&&o.value&&!isNaN(parseFloat(($=e.statusGroup)==null?void 0:$.value))?`${parseFloat(e.statusGroup.value).toLocaleString("fullwide",{maximumFractionDigits:2})} ${e.statusGroup.unit}`:(E=e.statusGroup)!=null&&E.value?`${(x=e.statusGroup)==null?void 0:x.value} ${(O=e.statusGroup)==null?void 0:O.unit}`:null}),l=u(()=>({"--fs-status-rich-card-background-color":e.fillBackground?t(n.value).light:"transparent","--fs-status-rich-card-border-color":e.fillBackground?t(n.value).base:t(j.Light).dark}));return{props:e,color:n,style:l,title:f,value:g,icon:S}}});function pe(e,t,n,S,f,g){return e.props.modelStatus?(c(),i(oe,{key:0,class:"fs-status-rich-card",topRightPadding:"2px",variant:"standard",padding:e.props.padding,height:e.props.height,width:e.props.width,color:e.color,style:ie(e.style)},{"top-right":r(()=>[W(e.$slots,"corner",N(I({color:e.color})))]),default:r(()=>[d(le,{align:"center-center",gap:e.props.gap},{default:r(()=>[d(se,{align:"top-center"},{default:r(()=>[e.icon?(c(),i(p,{key:0},{default:r(()=>[k(R(e.icon),1)]),_:1})):G("",!0),e.value?(c(),i(_,{key:1,font:"text-button"},{default:r(()=>[k(R(e.value),1)]),_:1})):G("",!0)]),_:1}),d(_,{font:"text-overline",align:"center",lineClamp:e.props.titleClamp},{default:r(()=>[k(R(e.title),1)]),_:1},8,["lineClamp"]),W(e.$slots,"footer",N(I({color:e.color})))]),_:3},8,["gap"])]),_:3},8,["padding","height","width","color","style"])):G("",!0)}const s=q(me,[["render",pe]]),Se=D({name:"StatusRichCardFooter",setup(){return{modelStatus:{id:"1",label:"Status label",index:1,showDefault:!1},statusGroup:{label:"",value:"70",unit:"°C",icon:"mdi-thermometer",color:"#E01515",sourceTimestamp:1726547886e3,enqueuedTimestamp:1726547952e3,processedTimestamp:1726547958156}}}});function fe(e,t,n,S,f,g){return c(),i(s,{modelStatus:e.modelStatus,statusGroup:e.statusGroup,titleClamp:1,color:"#50CC50",fillBackground:!0},{footer:r(({color:l})=>[d(m,{color:l,label:e.$tr("ui.examples.target-69-c","Target: 69°C")},null,8,["color","label"])]),_:1},8,["modelStatus","statusGroup"])}const ge=q(Se,[["render",fe]]),he=`<template>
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
`,Ce=D({name:"StatusRichCardCorner",setup(){return{modelStatus:{id:"1",label:"Status label",index:1,showDefault:!1},statusGroup:{label:"Too hot",value:"",unit:"",icon:"mdi-thermometer",color:"#E01515",sourceTimestamp:1726547886e3,enqueuedTimestamp:1726547952e3,processedTimestamp:1726547958156}}}});function be(e,t,n,S,f,g){return c(),i(s,{modelStatus:e.modelStatus,statusGroup:e.statusGroup,titleClamp:2,fillBackground:!0},{corner:r(({color:l})=>[d(p,{color:l},{default:r(()=>[...t[0]||(t[0]=[k(" mdi-information-outline ",-1)])]),_:1},8,["color"])]),_:1},8,["modelStatus","statusGroup"])}const Fe=q(Ce,[["render",be]]),ye=`<template>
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
`;ce();const{expect:v,fn:Te}=__STORYBOOK_MODULE_TEST__,Pe={title:"Shared/Components/StatusRichCard",component:s,tags:["autodocs"],argTypes:{}},h={args:{modelStatus:{id:"1",label:"Status label that should clamp after two lines",index:1,showDefault:!1},statusGroup:{label:"",value:"70",unit:"°C",icon:"mdi-thermometer",color:"#E01515",sourceTimestamp:1726547886e3,enqueuedTimestamp:1726547952e3,processedTimestamp:1726547958156},titleClamp:2,fillBackground:!1},render:e=>({components:{FSStatusRichCard:s,FSChip:m,FSIcon:p},props:Object.keys(e),setup(){return{args:e}},template:`
      <FSStatusRichCard
        v-bind="args"
      />`})},C={render:()=>ne(ge),parameters:{controls:{disable:!0},docs:{source:{code:he}}}},b={render:()=>ne(Fe),parameters:{controls:{disable:!0},docs:{source:{code:ye}}}};let w;const F={args:{modelStatus:{id:"1",label:"Status label",index:1,iconDefault:"mdi-information-outline",colorDefault:"#00ff00",showDefault:!0},titleClamp:2,fillBackground:!0,onClick:Te()},beforeEach:()=>(w=ue(),w.restore),play:async({canvas:e,userEvent:t,args:n})=>{await t.click(await e.findByText("Status label")),await v(n.onClick).toHaveBeenCalledTimes(1),await v(w.messages()).toEqual([])},render:e=>({components:{FSStatusRichCard:s,FSChip:m,FSIcon:p},props:Object.keys(e),setup(){return{args:e}},template:`
      <FSStatusRichCard
        v-bind="args"
      />`})},y={args:{modelStatus:{id:"1",label:"Status label",index:1,iconDefault:"mdi-information-outline",colorDefault:"#00ff00",showDefault:!0},statusGroup:{label:"Too cold",value:"",unit:"",icon:"mdi-thermometer",color:"#0088BB",sourceTimestamp:1726547886e3,enqueuedTimestamp:1726547952e3,processedTimestamp:1726547958156},titleClamp:2,fillBackground:!0},render:e=>({components:{FSStatusRichCard:s,FSChip:m,FSIcon:p},props:Object.keys(e),setup(){return{args:e}},template:`
      <FSStatusRichCard
        v-bind="args"
      />`})};let B;const T={args:{title:"Status label"},beforeEach:()=>(B=ue(),B.restore),play:async({canvas:e})=>{await v(e.queryByText("Status label")).toBeNull(),await v(B.messages()).toEqual([])}},Le=["Default","Footer","Corner","Clickable","OtherClickable","WithoutModelStatus"];var M,V,A;h.parameters={...h.parameters,docs:{...(M=h.parameters)==null?void 0:M.docs,source:{originalSource:`{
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
}`,...(A=(V=h.parameters)==null?void 0:V.docs)==null?void 0:A.source}}};var P,L,z;C.parameters={...C.parameters,docs:{...(P=C.parameters)==null?void 0:P.docs,source:{originalSource:`{
  render: () => h(StatusRichCardFooter),
  parameters: { controls: { disable: true }, docs: { source: { code: StatusRichCardFooterSource } } }
}`,...(z=(L=C.parameters)==null?void 0:L.docs)==null?void 0:z.source}}};var H,K,U;b.parameters={...b.parameters,docs:{...(H=b.parameters)==null?void 0:H.docs,source:{originalSource:`{
  render: () => h(StatusRichCardCorner),
  parameters: { controls: { disable: true }, docs: { source: { code: StatusRichCardCornerSource } } }
}`,...(U=(K=b.parameters)==null?void 0:K.docs)==null?void 0:U.source}}};var Y,J,Q;F.parameters={...F.parameters,docs:{...(Y=F.parameters)==null?void 0:Y.docs,source:{originalSource:`{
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
}`,...(Q=(J=F.parameters)==null?void 0:J.docs)==null?void 0:Q.source}}};var X,Z,ee;y.parameters={...y.parameters,docs:{...(X=y.parameters)==null?void 0:X.docs,source:{originalSource:`{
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
}`,...(ee=(Z=y.parameters)==null?void 0:Z.docs)==null?void 0:ee.source}}};var te,ae,re;T.parameters={...T.parameters,docs:{...(te=T.parameters)==null?void 0:te.docs,source:{originalSource:`{
  args: {
    title: "Status label"
  },
  beforeEach: () => {
    noModelStatusWarnings = captureVueWarnings();
    return noModelStatusWarnings.restore;
  },
  play: async ({ canvas }) => {
    await expect(canvas.queryByText("Status label")).toBeNull();
    await expect(noModelStatusWarnings.messages()).toEqual([]);
  }
}`,...(re=(ae=T.parameters)==null?void 0:ae.docs)==null?void 0:re.source}}};export{F as Clickable,b as Corner,h as Default,C as Footer,y as OtherClickable,T as WithoutModelStatus,Le as __namedExportsOrder,Pe as default};
