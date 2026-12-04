import{a as B,b as T}from"./properties-Qw-O9fbT.js";import{F as D}from"./FSMenu-DVscY-5z.js";import{ad as E,r as W,ae as L,af as d,ah as n,m as c,al as u,am as i,b as r,ar as g,aj as x,F as R,aw as j,ak as q,an as H,ao as U,as as G,at as J}from"./iframe-DGrE3sco.js";import{F as w}from"./FSRow-Ccnaq1UN.js";import{F as I}from"./FSCol-B4lut_Yk.js";import{F as _}from"./FSIcon-CR-ALsl0.js";import{F as K,C as Q}from"./FSCard-BNvHxZT9.js";import{F as X}from"./FSText-DPNvdYH1.js";import{F as A}from"./FSButton-CtM9feb2.js";import{C as f,u as Y}from"./useColors-aktergZq.js";import{_ as Z}from"./FSFadeOut-jZUJ09kn.js";import{V as ee}from"./VMenu-CxaS74po.js";import"./preload-helper-Dp1pzeXC.js";import"./css-Bz4_iJT-.js";import"./useBreakpoints-ShZ6aliv.js";import"./VIcon-B6Rfdn3W.js";import"./color-DsfGJZ6Z.js";import"./size-DTposuRR.js";import"./FSRouterLink-BA5iOh5w.js";import"./VProgressCircular-DMX7k46v.js";import"./intersectionObserver-R5_4huu0.js";import"./useSlots-C5a0tuM-.js";import"./FSSpan-C9ZQ8dZv.js";import"./VOverlay-Cnb4h0O1.js";import"./easing-DY7PVvcf.js";import"./anchor-DhP_U-tY.js";import"./lazy-DWM--laN.js";import"./router-_AjY-pdN.js";import"./scopeId-Daeg8USE.js";import"./transition-lEJicoeG.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DayDqd7v.js";import"./VDefaultsProvider-DUeChZyb.js";const te=E({name:"FSInformationsMenu",components:{FSMenu:D,FSCard:K,FSRow:w,FSText:X,FSButton:A,FSCol:I,FSIcon:_},props:{items:{type:Array,default:()=>[]},location:{type:String,default:"bottom"},width:{type:[Array,String,Number],default:null},maxWidth:{type:[Array,String,Number],default:"90dvw"},icon:{type:String,default:"mdi-dots-horizontal"},iconSize:{type:String,default:"18px"},buttonColor:{type:String,default:f.Light},buttonVariant:{type:String,required:!1,default:"icon"}},emits:["update:modelValue"],setup(){const e=W(!1),{getColors:o}=Y(),C=o(f.Light);return{ColorEnum:f,modelValue:e,lightColors:C,CardVariants:Q,onClickItem:m=>{m.onClick(),m.closeOnContentClick!==!1&&(e.value=!1)}}}});function ne(e,o,C,N,m,oe){const P=u("FSText"),S=u("FSCard"),z=u("FSMenu");return i(),d(z,c({location:e.$props.location,closeOnContentClick:!0,contained:!1,minWidth:"0",modelValue:e.modelValue,"onUpdate:modelValue":o[0]||(o[0]=t=>e.modelValue=t)},e.$attrs),{activator:n(({props:t})=>[g(e.$slots,"activator",G(J(t)),()=>[r(A,c(t,{icon:e.$props.icon,iconSize:e.$props.iconSize,color:e.$props.buttonColor,variant:e.$props.buttonVariant}),null,16,["icon","iconSize","color","variant"])])]),default:n(()=>[r(S,{maxWidth:e.$props.maxWidth,width:e.$props.width,padding:"2px",border:!1,elevation:!0,align:"center-center"},{default:n(()=>[g(e.$slots,"content",{},()=>[r(I,{gap:"0px"},{default:n(()=>[r(Z,{scrollOutside:!1,maxHeight:"80dvh"},{default:n(()=>[(i(!0),x(R,null,j(e.$props.items,(t,b)=>(i(),d(S,{width:"100%",padding:"8px",height:"40px",key:b,color:e.ColorEnum.Light,border:!1,onClick:re=>e.onClickItem(t)},{default:n(()=>[g(e.$slots,"item",c({ref_for:!0},{item:t,index:b}),()=>[r(w,{align:"center-left"},{default:n(()=>[t.icon?(i(),d(_,{key:0,icon:t.icon},null,8,["icon"])):q("",!0),r(P,{font:"text-body"},{default:n(()=>[H(U(t.label),1)]),_:2},1024)]),_:2},1024)])]),_:2},1032,["color","onClick"]))),128))]),_:3})]),_:3})])]),_:3},8,["maxWidth","width"])]),_:3},16,["location","modelValue"])}const a=L(te,[["render",ne]]),Ee={title:"Shared/Components/Menu/OptionsMenu",component:a,tags:["autodocs"],argTypes:{...T([D,ee],a),...B(a)}},l={render:e=>({components:{FSOptionsMenu:a},setup(){return{args:e}},template:`
    <FSOptionsMenu
      v-bind="args"
    />`}),args:{items:[{label:"Display alert",icon:"mdi-alert",onClick:()=>alert("Alert triggered!")},{label:"Display notification",icon:"mdi-bell",onClick:()=>alert("Notification triggered!")},{label:"Display print",icon:"mdi-printer",onClick:()=>alert("Print triggered!")}]}},s={render:e=>({components:{FSOptionsMenu:a},setup(){return{args:e}},template:`
    <FSOptionsMenu
      v-bind="args"
    />`}),args:{buttonVariant:"standard",icon:"mdi-dots-vertical",items:[{label:"Display alert",icon:"mdi-alert",onClick:()=>alert("Alert triggered!")},{label:"Display notification with a longer longer name and longer and longer and longer and longer",onClick:()=>alert("Notification triggered!")},{label:"Display print",onClick:()=>alert("Print triggered!")}]}},p={render:e=>({components:{FSOptionsMenu:a},setup(){return{args:e}},template:`
    <FSOptionsMenu
      v-bind="args"
    />`}),args:{buttonVariant:"standard",icon:"mdi-dots-vertical",items:Array.from({length:80},(e,o)=>({label:`Item ${o+1}`,icon:"mdi-check",onClick:()=>alert(`Item ${o+1} clicked!`),closeOnContentClick:!1}))}},We=["Default","Button","ItemsFadeOut"];var F,k,y;l.parameters={...l.parameters,docs:{...(F=l.parameters)==null?void 0:F.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSOptionsMenu },
    setup() {
      return { args };
    },
    template: \`
    <FSOptionsMenu
      v-bind="args"
    />\`
  }),
  args: {
    items: [
      { label: 'Display alert', icon: 'mdi-alert', onClick: () => alert('Alert triggered!') },
      { label: 'Display notification', icon: 'mdi-bell', onClick: () => alert('Notification triggered!') },
      { label: 'Display print', icon: 'mdi-printer', onClick: () => alert('Print triggered!') }
    ]
  },
}`,...(y=(k=l.parameters)==null?void 0:k.docs)==null?void 0:y.source}}};var h,v,$;s.parameters={...s.parameters,docs:{...(h=s.parameters)==null?void 0:h.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSOptionsMenu },
    setup() {
      return { args };
    },
    template: \`
    <FSOptionsMenu
      v-bind="args"
    />\`
  }),
  args: {
    buttonVariant: 'standard',
    icon: "mdi-dots-vertical",
    items: [
      { label: 'Display alert', icon: 'mdi-alert', onClick: () => alert('Alert triggered!') },
      { label: 'Display notification with a longer longer name and longer and longer and longer and longer', onClick: () => alert('Notification triggered!') },
      { label: 'Display print', onClick: () => alert('Print triggered!') }
    ]
  },
}`,...($=(v=s.parameters)==null?void 0:v.docs)==null?void 0:$.source}}};var O,V,M;p.parameters={...p.parameters,docs:{...(O=p.parameters)==null?void 0:O.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSOptionsMenu },
    setup() {
      return { args };
    },
    template: \`
    <FSOptionsMenu
      v-bind="args"
    />\`
  }),
  args: {
    buttonVariant: 'standard',
    icon: "mdi-dots-vertical",
    items: Array.from({ length: 80 }, (_, i) => ({
      label: \`Item \${i + 1}\`,
      icon: 'mdi-check',
      onClick: () => alert(\`Item \${i + 1} clicked!\`),
      closeOnContentClick: false
    })),
  },
}`,...(M=(V=p.parameters)==null?void 0:V.docs)==null?void 0:M.source}}};export{s as Button,l as Default,p as ItemsFadeOut,We as __namedExportsOrder,Ee as default};
