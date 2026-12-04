import{af as X,c as l,ag as Y,ah as g,aj as r,aL as Z,am as h,an as q,ao as C,b,ap as F,aq as v,at as w,au as O,av as j}from"./iframe-BA4YvDXV.js";import{F as ee}from"./FSCard-6ZmDQv0w.js";import{F as n}from"./FSChip-BZUNPY4e.js";import{F as te}from"./FSText-vlW3Hdvx.js";import{F as U}from"./FSRow-CXpG3h5N.js";import{F as W}from"./FSCol-BkhUY45U.js";import{u as ae,C as I}from"./useColors-Qw2_e5NM.js";import{F as o}from"./FSIcon-BAj-WuY7.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRouterLink-CSHEO-RV.js";import"./css-Dv8y04Ht.js";import"./useBreakpoints-uE1swXB9.js";import"./VProgressCircular-BHSwQN8w.js";import"./color-CtvvVvxy.js";import"./intersectionObserver-DXqyntog.js";import"./size-ChtvE9TN.js";import"./FSSpan-C8ID-C0D.js";import"./useSlots-DGj2SLml.js";import"./VIcon-DI4mIUoj.js";const re=X({name:"FSStatusRichCard",components:{FSCard:ee,FSIcon:n,FSText:te,FSRow:U,FSCol:W},props:{height:{type:[Array,String,Number],required:!1,default:"100px"},width:{type:[Array,String,Number],required:!1,default:"160px"},padding:{type:[Array,String,Number],required:!1,default:"12px"},gap:{type:[Array,String,Number],required:!1,default:"8px"},title:{type:[String,null],required:!1,default:null},titleClamp:{type:Number,required:!1,default:2},color:{type:[String,null],required:!1,default:null},fillBackground:{type:Boolean,required:!1,default:!1},modelStatus:{type:Object,required:!0},statusGroup:{type:Object,required:!0}},setup(e){const{getColors:u}=ae(),i=l(()=>{var t,a;return e.color??((t=e.statusGroup)==null?void 0:t.color)??((a=e.modelStatus)==null?void 0:a.colorDefault)??I.Primary}),k=l(()=>{var t,a;return((t=e.statusGroup)==null?void 0:t.icon)??((a=e.modelStatus)==null?void 0:a.iconDefault)??null}),y=l(()=>{var t;return e.title??((t=e.modelStatus)==null?void 0:t.label)??""}),T=l(()=>{var t,a,R,D,G,B;return(t=e.statusGroup)!=null&&t.label?e.statusGroup.label:(a=e.statusGroup)!=null&&a.value&&!isNaN(parseFloat((R=e.statusGroup)==null?void 0:R.value))?`${parseFloat(e.statusGroup.value).toLocaleString("fullwide",{maximumFractionDigits:2})} ${e.statusGroup.unit}`:(D=e.statusGroup)!=null&&D.value?`${(G=e.statusGroup)==null?void 0:G.value} ${(B=e.statusGroup)==null?void 0:B.unit}`:null}),c=l(()=>({"--fs-status-rich-card-background-color":e.fillBackground?u(i.value).light:"transparent","--fs-status-rich-card-border-color":e.fillBackground?u(i.value).base:u(I.Light).dark}));return{props:e,color:i,style:c,title:y,value:T,icon:k}}});function ne(e,u,i,k,y,T){const c=q("FSText"),t=q("FSCard");return e.props.modelStatus?(C(),g(t,{key:0,class:"fs-status-rich-card",topRightPadding:"2px",variant:"standard",padding:e.props.padding,height:e.props.height,width:e.props.width,color:e.color,style:Z(e.style)},{"top-right":r(()=>[w(e.$slots,"corner",O(j({color:e.color})))]),default:r(()=>[b(W,{align:"center-center",gap:e.props.gap},{default:r(()=>[b(U,{align:"top-center"},{default:r(()=>[e.icon?(C(),g(o,{key:0},{default:r(()=>[F(v(e.icon),1)]),_:1})):h("",!0),e.value?(C(),g(c,{key:1,font:"text-button"},{default:r(()=>[F(v(e.value),1)]),_:1})):h("",!0)]),_:1}),b(c,{font:"text-overline",align:"center",lineClamp:e.props.titleClamp},{default:r(()=>[F(v(e.title),1)]),_:1},8,["lineClamp"]),w(e.$slots,"footer",O(j({color:e.color})))]),_:3},8,["gap"])]),_:3},8,["padding","height","width","color","style"])):h("",!0)}const s=Y(re,[["render",ne]]),Te={title:"Shared/Components/StatusRichCard",component:s,tags:["autodocs"],argTypes:{}},d={args:{modelStatus:{id:"1",label:"Status label that should clamp after two lines",index:1,showDefault:!1},statusGroup:{label:"",value:"70",unit:"°C",icon:"mdi-thermometer",color:"#E01515",sourceTimestamp:1726547886e3,enqueuedTimestamp:1726547952e3,processedTimestamp:1726547958156},title:void 0,titleClamp:2,fillBackground:!1},render:e=>({components:{FSStatusRichCard:s,FSChip:n,FSIcon:o},props:Object.keys(e),setup(){return{args:e}},template:`
      <FSStatusRichCard
        v-bind="args"
      />`})},m={args:{modelStatus:{id:"1",label:"Status label",index:1,showDefault:!1},statusGroup:{label:"",value:"70",unit:"°C",icon:"mdi-thermometer",color:"#E01515",sourceTimestamp:1726547886e3,enqueuedTimestamp:1726547952e3,processedTimestamp:1726547958156},title:void 0,titleClamp:1,color:"#50CC50",fillBackground:!0},render:e=>({components:{FSStatusRichCard:s,FSChip:n,FSIcon:o},props:Object.keys(e),setup(){return{args:e}},template:`
      <FSStatusRichCard
        v-bind="args"
      >
        <template
          #footer="{ color }"
        >
          <FSChip
            :color="color"
            label="Target: 69°C"
          />
        </template>
      </FSStatusRichCard>`})},p={args:{modelStatus:{id:"1",label:"Status label",index:1,showDefault:!1},statusGroup:{label:"Too hot",value:"",unit:"",icon:"mdi-thermometer",color:"#E01515",sourceTimestamp:1726547886e3,enqueuedTimestamp:1726547952e3,processedTimestamp:1726547958156},title:void 0,titleClamp:2,color:void 0,fillBackground:!0},render:e=>({components:{FSStatusRichCard:s,FSChip:n,FSIcon:o},props:Object.keys(e),setup(){return{args:e}},template:`
      <FSStatusRichCard
        v-bind="args"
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
      </FSStatusRichCard>`})},f={args:{modelStatus:{id:"1",label:"Status label",index:1,iconDefault:"mdi-information-outline",colorDefault:"#00ff00",showDefault:!0},statusGroup:void 0,title:void 0,titleClamp:2,color:void 0,fillBackground:!0},render:e=>({components:{FSStatusRichCard:s,FSChip:n,FSIcon:o},props:Object.keys(e),setup(){return{args:e}},template:`
      <FSStatusRichCard
        v-bind="args"
        @click
      />`})},S={args:{modelStatus:{id:"1",label:"Status label",index:1,iconDefault:"mdi-information-outline",colorDefault:"#00ff00",showDefault:!0},statusGroup:{label:"Too cold",value:"",unit:"",icon:"mdi-thermometer",color:"#0088BB",sourceTimestamp:1726547886e3,enqueuedTimestamp:1726547952e3,processedTimestamp:1726547958156},title:void 0,titleClamp:2,color:void 0,fillBackground:!0},render:e=>({components:{FSStatusRichCard:s,FSChip:n,FSIcon:o},props:Object.keys(e),setup(){return{args:e}},template:`
      <FSStatusRichCard
        v-bind="args"
        @click
      />`})},Re=["Default","Footer","Corner","Clickable","OtherClickable"];var x,N,$;d.parameters={...d.parameters,docs:{...(x=d.parameters)==null?void 0:x.docs,source:{originalSource:`{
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
}`,...($=(N=d.parameters)==null?void 0:N.docs)==null?void 0:$.source}}};var E,A,P;m.parameters={...m.parameters,docs:{...(E=m.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    modelStatus: {
      id: '1',
      label: 'Status label',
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
    titleClamp: 1,
    color: "#50CC50",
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
      >
        <template
          #footer="{ color }"
        >
          <FSChip
            :color="color"
            label="Target: 69°C"
          />
        </template>
      </FSStatusRichCard>\`
  })
}`,...(P=(A=m.parameters)==null?void 0:A.docs)==null?void 0:P.source}}};var L,V,_;p.parameters={...p.parameters,docs:{...(L=p.parameters)==null?void 0:L.docs,source:{originalSource:`{
  args: {
    modelStatus: {
      id: '1',
      label: 'Status label',
      index: 1,
      showDefault: false
    },
    statusGroup: {
      label: 'Too hot',
      value: '',
      unit: '',
      icon: 'mdi-thermometer',
      color: '#E01515',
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
      </FSStatusRichCard>\`
  })
}`,...(_=(V=p.parameters)==null?void 0:V.docs)==null?void 0:_.source}}};var z,H,J;f.parameters={...f.parameters,docs:{...(z=f.parameters)==null?void 0:z.docs,source:{originalSource:`{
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
        @click
      />\`
  })
}`,...(J=(H=f.parameters)==null?void 0:H.docs)==null?void 0:J.source}}};var K,M,Q;S.parameters={...S.parameters,docs:{...(K=S.parameters)==null?void 0:K.docs,source:{originalSource:`{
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
        @click
      />\`
  })
}`,...(Q=(M=S.parameters)==null?void 0:M.docs)==null?void 0:Q.source}}};export{f as Clickable,p as Corner,d as Default,m as Footer,S as OtherClickable,Re as __namedExportsOrder,Te as default};
