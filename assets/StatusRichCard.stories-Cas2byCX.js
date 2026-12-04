import{ad as X,c as u,ae as Y,af as g,ah as n,aJ as Z,ak as h,al as w,am as C,b,an as F,ao as y,ar as q,as as $,at as O}from"./iframe-Bns9NQvz.js";import{F as ee}from"./FSCard-56BXbROH.js";import{F as o}from"./FSChip-BMRSMPT4.js";import{F as te}from"./FSText-BTB6CV5U.js";import{F as U}from"./FSRow-BXtkxrak.js";import{F as W}from"./FSCol-BisTvxip.js";import{u as ae,C as j}from"./useColors-DMslDC7c.js";import{F as s}from"./FSIcon-BvPbSLLd.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRouterLink--Gzry7sP.js";import"./css-BndYlxap.js";import"./useBreakpoints-CjVfPaIT.js";import"./VProgressCircular-qEQFvE5y.js";import"./color-CsOgBmzK.js";import"./intersectionObserver-BY0nEVbd.js";import"./size-BQfbS-ay.js";import"./FSSpan-BnfpebKd.js";import"./useSlots-CBaAnHrY.js";import"./VIcon-Ctw1uxON.js";const re=X({name:"FSStatusRichCard",components:{FSCard:ee,FSIcon:o,FSText:te,FSRow:U,FSCol:W},props:{height:{type:[Array,String,Number],required:!1,default:"100px"},width:{type:[Array,String,Number],required:!1,default:"160px"},padding:{type:[Array,String,Number],required:!1,default:"12px"},gap:{type:[Array,String,Number],required:!1,default:"8px"},title:{type:[String,null],required:!1,default:null},titleClamp:{type:Number,required:!1,default:2},color:{type:[String,null],required:!1,default:null},fillBackground:{type:Boolean,required:!1,default:!1},modelStatus:{type:Object,required:!0},statusGroup:{type:Object,required:!0}},setup(e){const{getColors:t}=ae(),i=u(()=>{var a,r;return e.color??((a=e.statusGroup)==null?void 0:a.color)??((r=e.modelStatus)==null?void 0:r.colorDefault)??j.Primary}),T=u(()=>{var a,r;return((a=e.statusGroup)==null?void 0:a.icon)??((r=e.modelStatus)==null?void 0:r.iconDefault)??null}),v=u(()=>{var a;return e.title??((a=e.modelStatus)==null?void 0:a.label)??""}),k=u(()=>{var a,r,R,D,G,B;return(a=e.statusGroup)!=null&&a.label?e.statusGroup.label:(r=e.statusGroup)!=null&&r.value&&!isNaN(parseFloat((R=e.statusGroup)==null?void 0:R.value))?`${parseFloat(e.statusGroup.value).toLocaleString("fullwide",{maximumFractionDigits:2})} ${e.statusGroup.unit}`:(D=e.statusGroup)!=null&&D.value?`${(G=e.statusGroup)==null?void 0:G.value} ${(B=e.statusGroup)==null?void 0:B.unit}`:null}),d=u(()=>({"--fs-status-rich-card-background-color":e.fillBackground?t(i.value).light:"transparent","--fs-status-rich-card-border-color":e.fillBackground?t(i.value).base:t(j.Light).dark}));return{color:i,style:d,title:v,value:k,icon:T}}});function ne(e,t,i,T,v,k){const d=w("FSText"),a=w("FSCard");return e.$props.modelStatus?(C(),g(a,{key:0,class:"fs-status-rich-card",topRightPadding:"2px",variant:"standard",padding:e.$props.padding,height:e.$props.height,width:e.$props.width,color:e.color,style:Z(e.style)},{"top-right":n(()=>[q(e.$slots,"corner",$(O({color:e.color})))]),default:n(()=>[b(W,{align:"center-center",gap:e.$props.gap},{default:n(()=>[b(U,{align:"top-center"},{default:n(()=>[e.icon?(C(),g(s,{key:0},{default:n(()=>[F(y(e.icon),1)]),_:1})):h("",!0),e.value?(C(),g(d,{key:1,font:"text-button"},{default:n(()=>[F(y(e.value),1)]),_:1})):h("",!0)]),_:1}),b(d,{font:"text-overline",align:"center",lineClamp:e.$props.titleClamp},{default:n(()=>[F(y(e.title),1)]),_:1},8,["lineClamp"]),q(e.$slots,"footer",$(O({color:e.color})))]),_:3},8,["gap"])]),_:3},8,["padding","height","width","color","style"])):h("",!0)}const l=Y(re,[["render",ne]]),ke={title:"Shared/Components/StatusRichCard",component:l,tags:["autodocs"],argTypes:{}},c={args:{modelStatus:{id:"1",label:"Status label that should clamp after two lines",index:1,showDefault:!1},statusGroup:{label:"",value:"70",unit:"°C",icon:"mdi-thermometer",color:"#E01515",sourceTimestamp:1726547886e3,enqueuedTimestamp:1726547952e3,processedTimestamp:1726547958156},title:void 0,titleClamp:2,fillBackground:!1},render:(e,{argTypes:t})=>({components:{FSStatusRichCard:l,FSChip:o,FSIcon:s},props:Object.keys(t),setup(){return{args:e}},template:`
      <FSStatusRichCard
        v-bind="args"
      />`})},m={args:{modelStatus:{id:"1",label:"Status label",index:1,showDefault:!1},statusGroup:{label:"",value:"70",unit:"°C",icon:"mdi-thermometer",color:"#E01515",sourceTimestamp:1726547886e3,enqueuedTimestamp:1726547952e3,processedTimestamp:1726547958156},title:void 0,titleClamp:1,color:"#50CC50",fillBackground:!0},render:(e,{argTypes:t})=>({components:{FSStatusRichCard:l,FSChip:o,FSIcon:s},props:Object.keys(t),setup(){return{args:e}},template:`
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
      </FSStatusRichCard>`})},p={args:{modelStatus:{id:"1",label:"Status label",index:1,showDefault:!1},statusGroup:{label:"Too hot",value:"",unit:"",icon:"mdi-thermometer",color:"#E01515",sourceTimestamp:1726547886e3,enqueuedTimestamp:1726547952e3,processedTimestamp:1726547958156},title:void 0,titleClamp:2,color:void 0,fillBackground:!0},render:(e,{argTypes:t})=>({components:{FSStatusRichCard:l,FSChip:o,FSIcon:s},props:Object.keys(t),setup(){return{args:e}},template:`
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
      </FSStatusRichCard>`})},f={args:{modelStatus:{id:"1",label:"Status label",index:1,iconDefault:"mdi-information-outline",colorDefault:"#00ff00",showDefault:!0},statusGroup:void 0,title:void 0,titleClamp:2,color:void 0,fillBackground:!0},render:(e,{argTypes:t})=>({components:{FSStatusRichCard:l,FSChip:o,FSIcon:s},props:Object.keys(t),setup(){return{args:e}},template:`
      <FSStatusRichCard
        v-bind="args"
        @click
      />`})},S={args:{modelStatus:{id:"1",label:"Status label",index:1,iconDefault:"mdi-information-outline",colorDefault:"#00ff00",showDefault:!0},statusGroup:{label:"Too cold",value:"",unit:"",icon:"mdi-thermometer",color:"#0088BB",sourceTimestamp:1726547886e3,enqueuedTimestamp:1726547952e3,processedTimestamp:1726547958156},title:void 0,titleClamp:2,color:void 0,fillBackground:!0},render:(e,{argTypes:t})=>({components:{FSStatusRichCard:l,FSChip:o,FSIcon:s},props:Object.keys(t),setup(){return{args:e}},template:`
      <FSStatusRichCard
        v-bind="args"
        @click
      />`})},Re=["Default","Footer","Corner","Clickable","OtherClickable"];var I,x,N;c.parameters={...c.parameters,docs:{...(I=c.parameters)==null?void 0:I.docs,source:{originalSource:`{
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
  render: (args, { argTypes }) => ({
    components: { FSStatusRichCard, FSChip, FSIcon },
    props: Object.keys(argTypes),
    setup() {
      return { args };
    },
    template: \`
      <FSStatusRichCard
        v-bind="args"
      />\`
  })
}`,...(N=(x=c.parameters)==null?void 0:x.docs)==null?void 0:N.source}}};var E,A,P;m.parameters={...m.parameters,docs:{...(E=m.parameters)==null?void 0:E.docs,source:{originalSource:`{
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
  render: (args, { argTypes }) => ({
    components: { FSStatusRichCard, FSChip, FSIcon },
    props: Object.keys(argTypes),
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
}`,...(P=(A=m.parameters)==null?void 0:A.docs)==null?void 0:P.source}}};var V,_,z;p.parameters={...p.parameters,docs:{...(V=p.parameters)==null?void 0:V.docs,source:{originalSource:`{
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
  render: (args, { argTypes }) => ({
    components: { FSStatusRichCard, FSChip, FSIcon },
    props: Object.keys(argTypes),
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
}`,...(z=(_=p.parameters)==null?void 0:_.docs)==null?void 0:z.source}}};var L,J,H;f.parameters={...f.parameters,docs:{...(L=f.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
  render: (args, { argTypes }) => ({
    components: { FSStatusRichCard, FSChip, FSIcon },
    props: Object.keys(argTypes),
    setup() {
      return { args };
    },
    template: \`
      <FSStatusRichCard
        v-bind="args"
        @click
      />\`
  })
}`,...(H=(J=f.parameters)==null?void 0:J.docs)==null?void 0:H.source}}};var K,M,Q;S.parameters={...S.parameters,docs:{...(K=S.parameters)==null?void 0:K.docs,source:{originalSource:`{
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
  render: (args, { argTypes }) => ({
    components: { FSStatusRichCard, FSChip, FSIcon },
    props: Object.keys(argTypes),
    setup() {
      return { args };
    },
    template: \`
      <FSStatusRichCard
        v-bind="args"
        @click
      />\`
  })
}`,...(Q=(M=S.parameters)==null?void 0:M.docs)==null?void 0:Q.source}}};export{f as Clickable,p as Corner,c as Default,m as Footer,S as OtherClickable,Re as __namedExportsOrder,ke as default};
