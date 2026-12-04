import{aa as y,c as l,ag as D,ah as i,aj as r,az as te,am as T,an as d,b as c,ao as G,ap as k,as as O,at as _,au as E,A as W,a7 as ae}from"./iframe-B-aTjdgU.js";import{F as X}from"./FSCard-BZg6SCzt.js";import{F as m}from"./FSChip-iwM-4Nnr.js";import{F as R}from"./FSText-C9yQxUsL.js";import{F as Z}from"./FSRow-CA_gLnG8.js";import{F as ee}from"./FSCol-CbFaK-Y1.js";import{u as re,C as N}from"./useColors-CjhsT2PJ.js";import{F as p}from"./FSIcon-kYxhQpBa.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRouterLink-qMGg9vPi.js";import"./css-B_AZAk4r.js";import"./useBreakpoints-BUlwDCMl.js";import"./VProgressCircular-BVXw5LOz.js";import"./color-CmU1hPGL.js";import"./intersectionObserver-DeAXVn_K.js";import"./size-DBAVtyfh.js";import"./FSSpan-C0hD_rtU.js";import"./useSlots-BVnWFlln.js";import"./VIcon-pB5lRje4.js";const ne=y({name:"FSStatusRichCard",components:{FSCard:X,FSIcon:m,FSText:R,FSRow:Z,FSCol:ee},props:{height:{type:[Array,String,Number],required:!1,default:"100px"},width:{type:[Array,String,Number],required:!1,default:"160px"},padding:{type:[Array,String,Number],required:!1,default:"12px"},gap:{type:[Array,String,Number],required:!1,default:"8px"},title:{type:[String,null],required:!1,default:null},titleClamp:{type:Number,required:!1,default:2},color:{type:[String,null],required:!1,default:null},fillBackground:{type:Boolean,required:!1,default:!1},modelStatus:{type:Object,required:!0},statusGroup:{type:Object,required:!0}},setup(e){const{getColors:a}=re(),o=l(()=>{var t,n;return e.color??((t=e.statusGroup)==null?void 0:t.color)??((n=e.modelStatus)==null?void 0:n.colorDefault)??N.Primary}),f=l(()=>{var t,n;return((t=e.statusGroup)==null?void 0:t.icon)??((n=e.modelStatus)==null?void 0:n.iconDefault)??null}),S=l(()=>{var t;return e.title??((t=e.modelStatus)==null?void 0:t.label)??""}),h=l(()=>{var t,n,$,B,w,q;return(t=e.statusGroup)!=null&&t.label?e.statusGroup.label:(n=e.statusGroup)!=null&&n.value&&!isNaN(parseFloat(($=e.statusGroup)==null?void 0:$.value))?`${parseFloat(e.statusGroup.value).toLocaleString("fullwide",{maximumFractionDigits:2})} ${e.statusGroup.unit}`:(B=e.statusGroup)!=null&&B.value?`${(w=e.statusGroup)==null?void 0:w.value} ${(q=e.statusGroup)==null?void 0:q.unit}`:null}),u=l(()=>({"--fs-status-rich-card-background-color":e.fillBackground?a(o.value).light:"transparent","--fs-status-rich-card-border-color":e.fillBackground?a(o.value).base:a(N.Light).dark}));return{props:e,color:o,style:u,title:S,value:h,icon:f}}});function oe(e,a,o,f,S,h){return e.props.modelStatus?(d(),i(X,{key:0,class:"fs-status-rich-card",topRightPadding:"2px",variant:"standard",padding:e.props.padding,height:e.props.height,width:e.props.width,color:e.color,style:te(e.style)},{"top-right":r(()=>[O(e.$slots,"corner",_(E({color:e.color})))]),default:r(()=>[c(ee,{align:"center-center",gap:e.props.gap},{default:r(()=>[c(Z,{align:"top-center"},{default:r(()=>[e.icon?(d(),i(p,{key:0},{default:r(()=>[G(k(e.icon),1)]),_:1})):T("",!0),e.value?(d(),i(R,{key:1,font:"text-button"},{default:r(()=>[G(k(e.value),1)]),_:1})):T("",!0)]),_:1}),c(R,{font:"text-overline",align:"center",lineClamp:e.props.titleClamp},{default:r(()=>[G(k(e.title),1)]),_:1},8,["lineClamp"]),O(e.$slots,"footer",_(E({color:e.color})))]),_:3},8,["gap"])]),_:3},8,["padding","height","width","color","style"])):T("",!0)}const s=D(ne,[["render",oe]]),se=y({name:"StatusRichCardFooter",setup(){return{modelStatus:{id:"1",label:"Status label",index:1,showDefault:!1},statusGroup:{label:"",value:"70",unit:"°C",icon:"mdi-thermometer",color:"#E01515",sourceTimestamp:1726547886e3,enqueuedTimestamp:1726547952e3,processedTimestamp:1726547958156}}}});function ue(e,a,o,f,S,h){return d(),i(s,{modelStatus:e.modelStatus,statusGroup:e.statusGroup,title:void 0,titleClamp:1,color:"#50CC50",fillBackground:!0},{footer:r(({color:u})=>[c(m,{color:u,label:e.$tr("ui.examples.target-69-c","Target: 69°C")},null,8,["color","label"])]),_:1},8,["modelStatus","statusGroup"])}const le=D(se,[["render",ue]]),ie=`<template>
  <FSStatusRichCard
    :modelStatus="modelStatus"
    :statusGroup="statusGroup"
    :title="undefined"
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
`,de=y({name:"StatusRichCardCorner",setup(){return{modelStatus:{id:"1",label:"Status label",index:1,showDefault:!1},statusGroup:{label:"Too hot",value:"",unit:"",icon:"mdi-thermometer",color:"#E01515",sourceTimestamp:1726547886e3,enqueuedTimestamp:1726547952e3,processedTimestamp:1726547958156}}}});function ce(e,a,o,f,S,h){return d(),i(s,{modelStatus:e.modelStatus,statusGroup:e.statusGroup,title:void 0,titleClamp:2,color:void 0,fillBackground:!0},{corner:r(({color:u})=>[c(p,{color:u},{default:r(()=>[...a[0]||(a[0]=[G(" mdi-information-outline ",-1)])]),_:1},8,["color"])]),_:1},8,["modelStatus","statusGroup"])}const me=D(de,[["render",ce]]),pe=`<template>
  <FSStatusRichCard
    :modelStatus="modelStatus"
    :statusGroup="statusGroup"
    :title="undefined"
    :titleClamp="2"
    :color="undefined"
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
`;ae();const{fn:fe}=__STORYBOOK_MODULE_TEST__,Ee={title:"Shared/Components/StatusRichCard",component:s,tags:["autodocs"],argTypes:{}},C={args:{modelStatus:{id:"1",label:"Status label that should clamp after two lines",index:1,showDefault:!1},statusGroup:{label:"",value:"70",unit:"°C",icon:"mdi-thermometer",color:"#E01515",sourceTimestamp:1726547886e3,enqueuedTimestamp:1726547952e3,processedTimestamp:1726547958156},title:void 0,titleClamp:2,fillBackground:!1},render:e=>({components:{FSStatusRichCard:s,FSChip:m,FSIcon:p},props:Object.keys(e),setup(){return{args:e}},template:`
      <FSStatusRichCard
        v-bind="args"
      />`})},g={render:()=>W(le),parameters:{controls:{disable:!0},docs:{source:{code:ie}}}},b={render:()=>W(me),parameters:{controls:{disable:!0},docs:{source:{code:pe}}}},F={args:{modelStatus:{id:"1",label:"Status label",index:1,iconDefault:"mdi-information-outline",colorDefault:"#00ff00",showDefault:!0},statusGroup:void 0,title:void 0,titleClamp:2,color:void 0,fillBackground:!0,onClick:fe()},render:e=>({components:{FSStatusRichCard:s,FSChip:m,FSIcon:p},props:Object.keys(e),setup(){return{args:e}},template:`
      <FSStatusRichCard
        v-bind="args"
      />`})},v={args:{modelStatus:{id:"1",label:"Status label",index:1,iconDefault:"mdi-information-outline",colorDefault:"#00ff00",showDefault:!0},statusGroup:{label:"Too cold",value:"",unit:"",icon:"mdi-thermometer",color:"#0088BB",sourceTimestamp:1726547886e3,enqueuedTimestamp:1726547952e3,processedTimestamp:1726547958156},title:void 0,titleClamp:2,color:void 0,fillBackground:!0},render:e=>({components:{FSStatusRichCard:s,FSChip:m,FSIcon:p},props:Object.keys(e),setup(){return{args:e}},template:`
      <FSStatusRichCard
        v-bind="args"
      />`})},Ne=["Default","Footer","Corner","Clickable","OtherClickable"];var j,x,I;C.parameters={...C.parameters,docs:{...(j=C.parameters)==null?void 0:j.docs,source:{originalSource:`{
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
    title: undefined,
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
}`,...(I=(x=C.parameters)==null?void 0:x.docs)==null?void 0:I.source}}};var A,P,z;g.parameters={...g.parameters,docs:{...(A=g.parameters)==null?void 0:A.docs,source:{originalSource:`{
  render: () => h(StatusRichCardFooter),
  parameters: { controls: { disable: true }, docs: { source: { code: StatusRichCardFooterSource } } }
}`,...(z=(P=g.parameters)==null?void 0:P.docs)==null?void 0:z.source}}};var L,V,K;b.parameters={...b.parameters,docs:{...(L=b.parameters)==null?void 0:L.docs,source:{originalSource:`{
  render: () => h(StatusRichCardCorner),
  parameters: { controls: { disable: true }, docs: { source: { code: StatusRichCardCornerSource } } }
}`,...(K=(V=b.parameters)==null?void 0:V.docs)==null?void 0:K.source}}};var M,U,Y;F.parameters={...F.parameters,docs:{...(M=F.parameters)==null?void 0:M.docs,source:{originalSource:`{
  args: {
    modelStatus: {
      id: '1',
      label: 'Status label',
      index: 1,
      iconDefault: 'mdi-information-outline',
      colorDefault: '#00ff00',
      showDefault: true
    },
    statusGroup: undefined,
    title: undefined,
    titleClamp: 2,
    color: undefined,
    fillBackground: true,
    onClick: fn()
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
}`,...(Y=(U=F.parameters)==null?void 0:U.docs)==null?void 0:Y.source}}};var H,J,Q;v.parameters={...v.parameters,docs:{...(H=v.parameters)==null?void 0:H.docs,source:{originalSource:`{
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
    title: undefined,
    titleClamp: 2,
    color: undefined,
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
}`,...(Q=(J=v.parameters)==null?void 0:J.docs)==null?void 0:Q.source}}};export{F as Clickable,b as Corner,C as Default,g as Footer,v as OtherClickable,Ne as __namedExportsOrder,Ee as default};
