import{aa as Z,c as s,ag as _,ah as S,aj as r,az as ee,am as g,an as h,b as C,ao as b,ap as F,as as w,at as q,au as O}from"./iframe-D8phHAxG.js";import{F as U}from"./FSCard-D6zrEzCn.js";import{F as n}from"./FSChip-BCOKph1p.js";import{F as v}from"./FSText-BQXKAHto.js";import{F as W}from"./FSRow-DNEYkt72.js";import{F as X}from"./FSCol-BbYZQNrG.js";import{u as te,C as j}from"./useColors-DVdtQ7FF.js";import{F as o}from"./FSIcon-CZJwt2jm.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRouterLink-BSVYE6Pe.js";import"./css-6AmbDtvG.js";import"./useBreakpoints-8x5inhSQ.js";import"./VProgressCircular-BFtFwPSB.js";import"./color-B7y0ijVh.js";import"./intersectionObserver-BzXSzSP9.js";import"./size-uXDBcgdp.js";import"./FSSpan-5deBeXaD.js";import"./useSlots-BbVg3zx4.js";import"./VIcon-CVN2DWbN.js";const ae=Z({name:"FSStatusRichCard",components:{FSCard:U,FSIcon:n,FSText:v,FSRow:W,FSCol:X},props:{height:{type:[Array,String,Number],required:!1,default:"100px"},width:{type:[Array,String,Number],required:!1,default:"160px"},padding:{type:[Array,String,Number],required:!1,default:"12px"},gap:{type:[Array,String,Number],required:!1,default:"8px"},title:{type:[String,null],required:!1,default:null},titleClamp:{type:Number,required:!1,default:2},color:{type:[String,null],required:!1,default:null},fillBackground:{type:Boolean,required:!1,default:!1},modelStatus:{type:Object,required:!0},statusGroup:{type:Object,required:!0}},setup(e){const{getColors:u}=te(),i=s(()=>{var t,a;return e.color??((t=e.statusGroup)==null?void 0:t.color)??((a=e.modelStatus)==null?void 0:a.colorDefault)??j.Primary}),k=s(()=>{var t,a;return((t=e.statusGroup)==null?void 0:t.icon)??((a=e.modelStatus)==null?void 0:a.iconDefault)??null}),y=s(()=>{var t;return e.title??((t=e.modelStatus)==null?void 0:t.label)??""}),T=s(()=>{var t,a,R,D,G,B;return(t=e.statusGroup)!=null&&t.label?e.statusGroup.label:(a=e.statusGroup)!=null&&a.value&&!isNaN(parseFloat((R=e.statusGroup)==null?void 0:R.value))?`${parseFloat(e.statusGroup.value).toLocaleString("fullwide",{maximumFractionDigits:2})} ${e.statusGroup.unit}`:(D=e.statusGroup)!=null&&D.value?`${(G=e.statusGroup)==null?void 0:G.value} ${(B=e.statusGroup)==null?void 0:B.unit}`:null}),Y=s(()=>({"--fs-status-rich-card-background-color":e.fillBackground?u(i.value).light:"transparent","--fs-status-rich-card-border-color":e.fillBackground?u(i.value).base:u(j.Light).dark}));return{props:e,color:i,style:Y,title:y,value:T,icon:k}}});function re(e,u,i,k,y,T){return e.props.modelStatus?(h(),S(U,{key:0,class:"fs-status-rich-card",topRightPadding:"2px",variant:"standard",padding:e.props.padding,height:e.props.height,width:e.props.width,color:e.color,style:ee(e.style)},{"top-right":r(()=>[w(e.$slots,"corner",q(O({color:e.color})))]),default:r(()=>[C(X,{align:"center-center",gap:e.props.gap},{default:r(()=>[C(W,{align:"top-center"},{default:r(()=>[e.icon?(h(),S(o,{key:0},{default:r(()=>[b(F(e.icon),1)]),_:1})):g("",!0),e.value?(h(),S(v,{key:1,font:"text-button"},{default:r(()=>[b(F(e.value),1)]),_:1})):g("",!0)]),_:1}),C(v,{font:"text-overline",align:"center",lineClamp:e.props.titleClamp},{default:r(()=>[b(F(e.title),1)]),_:1},8,["lineClamp"]),w(e.$slots,"footer",q(O({color:e.color})))]),_:3},8,["gap"])]),_:3},8,["padding","height","width","color","style"])):g("",!0)}const l=_(ae,[["render",re]]),ye={title:"Shared/Components/StatusRichCard",component:l,tags:["autodocs"],argTypes:{}},d={args:{modelStatus:{id:"1",label:"Status label that should clamp after two lines",index:1,showDefault:!1},statusGroup:{label:"",value:"70",unit:"°C",icon:"mdi-thermometer",color:"#E01515",sourceTimestamp:1726547886e3,enqueuedTimestamp:1726547952e3,processedTimestamp:1726547958156},title:void 0,titleClamp:2,fillBackground:!1},render:e=>({components:{FSStatusRichCard:l,FSChip:n,FSIcon:o},props:Object.keys(e),setup(){return{args:e}},template:`
      <FSStatusRichCard
        v-bind="args"
      />`})},c={args:{modelStatus:{id:"1",label:"Status label",index:1,showDefault:!1},statusGroup:{label:"",value:"70",unit:"°C",icon:"mdi-thermometer",color:"#E01515",sourceTimestamp:1726547886e3,enqueuedTimestamp:1726547952e3,processedTimestamp:1726547958156},title:void 0,titleClamp:1,color:"#50CC50",fillBackground:!0},render:e=>({components:{FSStatusRichCard:l,FSChip:n,FSIcon:o},props:Object.keys(e),setup(){return{args:e}},template:`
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
      </FSStatusRichCard>`})},m={args:{modelStatus:{id:"1",label:"Status label",index:1,showDefault:!1},statusGroup:{label:"Too hot",value:"",unit:"",icon:"mdi-thermometer",color:"#E01515",sourceTimestamp:1726547886e3,enqueuedTimestamp:1726547952e3,processedTimestamp:1726547958156},title:void 0,titleClamp:2,color:void 0,fillBackground:!0},render:e=>({components:{FSStatusRichCard:l,FSChip:n,FSIcon:o},props:Object.keys(e),setup(){return{args:e}},template:`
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
      </FSStatusRichCard>`})},p={args:{modelStatus:{id:"1",label:"Status label",index:1,iconDefault:"mdi-information-outline",colorDefault:"#00ff00",showDefault:!0},statusGroup:void 0,title:void 0,titleClamp:2,color:void 0,fillBackground:!0},render:e=>({components:{FSStatusRichCard:l,FSChip:n,FSIcon:o},props:Object.keys(e),setup(){return{args:e}},template:`
      <FSStatusRichCard
        v-bind="args"
        @click
      />`})},f={args:{modelStatus:{id:"1",label:"Status label",index:1,iconDefault:"mdi-information-outline",colorDefault:"#00ff00",showDefault:!0},statusGroup:{label:"Too cold",value:"",unit:"",icon:"mdi-thermometer",color:"#0088BB",sourceTimestamp:1726547886e3,enqueuedTimestamp:1726547952e3,processedTimestamp:1726547958156},title:void 0,titleClamp:2,color:void 0,fillBackground:!0},render:e=>({components:{FSStatusRichCard:l,FSChip:n,FSIcon:o},props:Object.keys(e),setup(){return{args:e}},template:`
      <FSStatusRichCard
        v-bind="args"
        @click
      />`})},Te=["Default","Footer","Corner","Clickable","OtherClickable"];var I,N,$;d.parameters={...d.parameters,docs:{...(I=d.parameters)==null?void 0:I.docs,source:{originalSource:`{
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
}`,...($=(N=d.parameters)==null?void 0:N.docs)==null?void 0:$.source}}};var x,E,A;c.parameters={...c.parameters,docs:{...(x=c.parameters)==null?void 0:x.docs,source:{originalSource:`{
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
}`,...(A=(E=c.parameters)==null?void 0:E.docs)==null?void 0:A.source}}};var P,z,V;m.parameters={...m.parameters,docs:{...(P=m.parameters)==null?void 0:P.docs,source:{originalSource:`{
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
}`,...(V=(z=m.parameters)==null?void 0:z.docs)==null?void 0:V.source}}};var L,H,J;p.parameters={...p.parameters,docs:{...(L=p.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
}`,...(J=(H=p.parameters)==null?void 0:H.docs)==null?void 0:J.source}}};var K,M,Q;f.parameters={...f.parameters,docs:{...(K=f.parameters)==null?void 0:K.docs,source:{originalSource:`{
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
}`,...(Q=(M=f.parameters)==null?void 0:M.docs)==null?void 0:Q.source}}};export{p as Clickable,m as Corner,d as Default,c as Footer,f as OtherClickable,Te as __namedExportsOrder,ye as default};
