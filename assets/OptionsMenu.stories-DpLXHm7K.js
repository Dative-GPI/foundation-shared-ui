import{a as T,b as E}from"./properties-Qw-O9fbT.js";import{F as _}from"./FSMenu-DKiqLMJT.js";import{af as W,r as L,ag as x,ah as d,aj as o,m as c,an as u,ao as i,b as r,at as g,al as q,F as R,ay as j,am as H,ap as U,aq as G,au as J,av as K}from"./iframe-BA4YvDXV.js";import{F as w}from"./FSRow-CXpG3h5N.js";import{F as A}from"./FSCol-BkhUY45U.js";import{F as I}from"./FSIcon-BAj-WuY7.js";import{F as Q,C as X}from"./FSCard-6ZmDQv0w.js";import{F as Y}from"./FSText-vlW3Hdvx.js";import{F as N}from"./FSButton-Dr79wryi.js";import{C as f,u as Z}from"./useColors-Qw2_e5NM.js";import{_ as ee}from"./FSFadeOut-D-qUiHQN.js";import{V as te}from"./VMenu-aX5G9uH9.js";import"./preload-helper-Dp1pzeXC.js";import"./css-Dv8y04Ht.js";import"./useBreakpoints-uE1swXB9.js";import"./VIcon-DI4mIUoj.js";import"./color-CtvvVvxy.js";import"./size-ChtvE9TN.js";import"./FSRouterLink-CSHEO-RV.js";import"./VProgressCircular-BHSwQN8w.js";import"./intersectionObserver-DXqyntog.js";import"./useSlots-DGj2SLml.js";import"./FSSpan-C8ID-C0D.js";import"./VOverlay-C7yA1o7r.js";import"./easing-DY7PVvcf.js";import"./anchor-CMOPXtNZ.js";import"./lazy-CAKVSqNo.js";import"./router-LPP0-oQ6.js";import"./scopeId-Dc9qcj6a.js";import"./transition-9__N8JpF.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-0CrSdrYN.js";import"./VDefaultsProvider-BnwK4LrK.js";const ne=W({name:"FSOptionsMenu",components:{FSMenu:_,FSCard:Q,FSRow:w,FSText:Y,FSButton:N,FSCol:A,FSIcon:I},props:{items:{type:Array,default:()=>[]},location:{type:String,default:"bottom"},width:{type:[Array,String,Number],default:null},maxWidth:{type:[Array,String,Number],default:"90dvw"},icon:{type:String,default:"mdi-dots-horizontal"},iconSize:{type:String,default:"18px"},buttonColor:{type:String,default:f.Light},buttonVariant:{type:String,required:!1,default:"icon"}},emits:["update:modelValue"],setup(e){const n=L(!1),{getColors:C}=Z(),S=C(f.Light);return{props:e,ColorEnum:f,modelValue:n,lightColors:S,CardVariants:X,onClickItem:m=>{m.onClick(),m.closeOnContentClick!==!1&&(n.value=!1)}}}});function oe(e,n,C,S,z,m){const B=u("FSText"),b=u("FSCard"),P=u("FSMenu");return i(),d(P,c({location:e.props.location,closeOnContentClick:!0,contained:!1,minWidth:"0",modelValue:e.modelValue,"onUpdate:modelValue":n[0]||(n[0]=t=>e.modelValue=t)},e.$attrs),{activator:o(({props:t})=>[g(e.$slots,"activator",J(K(t)),()=>[r(N,c(t,{icon:e.props.icon,iconSize:e.props.iconSize,color:e.props.buttonColor,variant:e.props.buttonVariant}),null,16,["icon","iconSize","color","variant"])])]),default:o(()=>[r(b,{maxWidth:e.props.maxWidth,width:e.props.width,padding:"2px",border:!1,elevation:!0,align:"center-center"},{default:o(()=>[g(e.$slots,"content",{},()=>[r(A,{gap:"0px"},{default:o(()=>[r(ee,{scrollOutside:!1,maxHeight:"80dvh"},{default:o(()=>[(i(!0),q(R,null,j(e.props.items,(t,F)=>(i(),d(b,{width:"100%",padding:"8px",height:"40px",key:F,color:e.ColorEnum.Light,border:!1,onClick:re=>e.onClickItem(t)},{default:o(()=>[g(e.$slots,"item",c({ref_for:!0},{item:t,index:F}),()=>[r(w,{align:"center-left"},{default:o(()=>[t.icon?(i(),d(I,{key:0,icon:t.icon},null,8,["icon"])):H("",!0),r(B,{font:"text-body"},{default:o(()=>[U(G(t.label),1)]),_:2},1024)]),_:2},1024)])]),_:2},1032,["color","onClick"]))),128))]),_:3})]),_:3})])]),_:3},8,["maxWidth","width"])]),_:3},16,["location","modelValue"])}const a=x(ne,[["render",oe]]),Ee={title:"Shared/Components/Menu/OptionsMenu",component:a,tags:["autodocs"],argTypes:{...E([_,te],a),...T(a)}},l={render:e=>({components:{FSOptionsMenu:a},setup(){return{args:e}},template:`
    <FSOptionsMenu
      v-bind="args"
    />`}),args:{items:[{label:"Display alert",icon:"mdi-alert",onClick:()=>alert("Alert triggered!")},{label:"Display notification",icon:"mdi-bell",onClick:()=>alert("Notification triggered!")},{label:"Display print",icon:"mdi-printer",onClick:()=>alert("Print triggered!")}]}},s={render:e=>({components:{FSOptionsMenu:a},setup(){return{args:e}},template:`
    <FSOptionsMenu
      v-bind="args"
    />`}),args:{buttonVariant:"standard",icon:"mdi-dots-vertical",items:[{label:"Display alert",icon:"mdi-alert",onClick:()=>alert("Alert triggered!")},{label:"Display notification with a longer longer name and longer and longer and longer and longer",onClick:()=>alert("Notification triggered!")},{label:"Display print",onClick:()=>alert("Print triggered!")}]}},p={render:e=>({components:{FSOptionsMenu:a},setup(){return{args:e}},template:`
    <FSOptionsMenu
      v-bind="args"
    />`}),args:{buttonVariant:"standard",icon:"mdi-dots-vertical",items:Array.from({length:80},(e,n)=>({label:`Item ${n+1}`,icon:"mdi-check",onClick:()=>alert(`Item ${n+1} clicked!`),closeOnContentClick:!1}))}},We=["Default","Button","ItemsFadeOut"];var k,y,h;l.parameters={...l.parameters,docs:{...(k=l.parameters)==null?void 0:k.docs,source:{originalSource:`{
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
}`,...(h=(y=l.parameters)==null?void 0:y.docs)==null?void 0:h.source}}};var v,O,V;s.parameters={...s.parameters,docs:{...(v=s.parameters)==null?void 0:v.docs,source:{originalSource:`{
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
}`,...(V=(O=s.parameters)==null?void 0:O.docs)==null?void 0:V.source}}};var M,D,$;p.parameters={...p.parameters,docs:{...(M=p.parameters)==null?void 0:M.docs,source:{originalSource:`{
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
}`,...($=(D=p.parameters)==null?void 0:D.docs)==null?void 0:$.source}}};export{s as Button,l as Default,p as ItemsFadeOut,We as __namedExportsOrder,Ee as default};
