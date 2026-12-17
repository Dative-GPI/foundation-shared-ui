import{a as B,b as P}from"./properties-BMq2UD_t.js";import{_ as C}from"./FSMenu-B840i9KW.js";import{ag as E,r as T,al as W,am as d,ao as o,m as c,as as i,b as r,ax as u,aq as L,F as x,aA as R,ar as q,at as H,au as U,ay as j,az as G}from"./iframe-CHdT1Dsh.js";import{_ as $}from"./FSRow-C4Mzg3R8.js";import{F as w}from"./FSCol-TykoByYv.js";import{_ as A}from"./FSIcon-CVpC2YIh.js";import{_ as f,C as J}from"./FSCard-DR1Ecsgv.js";import{_ as I}from"./FSText-jkujOz3O.js";import{_ as N}from"./FSButton-DE2717xg.js";import{C as g,u as K}from"./useColors-DcO9tLdB.js";import{_ as Q}from"./FSFadeOut-CmTR45D5.js";import{V as X}from"./VMenu-BjTgnYuc.js";import"./vuetify-CTP8_15k.js";import"./preload-helper-Dp1pzeXC.js";import"./css-D4F6Be9X.js";import"./useBreakpoints-DPNULOQ8.js";import"./VIcon-B6j4Vz2Z.js";import"./color-DRFkTEW5.js";import"./size-BDsGud4c.js";import"./FSRouterLink-5wM8jwoh.js";import"./VProgressCircular-Dg1_B1gU.js";import"./intersectionObserver-BeJ1z5HJ.js";import"./useSlots-C9B7MCtF.js";import"./useTextFonts-CWMYelCo.js";import"./FSSpan-DOgtGiXg.js";import"./attrs-MHE5gvkP.js";import"./VOverlay-vdqufRfq.js";import"./easing-DY7PVvcf.js";import"./anchor-B4n-pRPM.js";import"./lazy-DjLRdmY-.js";import"./router-BJ_66DnL.js";import"./scopeId-Bzd1ySwb.js";import"./transition-DigiY9AW.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CIn-DG6_.js";import"./VDefaultsProvider-Ddjv852W.js";const Y=E({name:"FSOptionsMenu",components:{FSMenu:C,FSCard:f,FSRow:$,FSText:I,FSButton:N,FSCol:w,FSIcon:A},props:{items:{type:Array,default:()=>[]},location:{type:String,default:"bottom"},width:{type:[Array,String,Number],default:null},maxWidth:{type:[Array,String,Number],default:"90dvw"},icon:{type:String,default:"mdi-dots-horizontal"},iconSize:{type:String,default:"18px"},buttonColor:{type:String,default:g.Light},buttonVariant:{type:String,required:!1,default:"icon"}},emits:["update:modelValue"],setup(e){const n=T(!1),{getColors:S}=K(),b=S(g.Light);return{props:e,ColorEnum:g,modelValue:n,lightColors:b,CardVariants:J,onClickItem:m=>{m.onClick(),m.closeOnContentClick!==!1&&(n.value=!1)}}}});function Z(e,n,S,b,z,m){return i(),d(C,c({location:e.props.location,closeOnContentClick:!0,contained:!1,minWidth:"0",modelValue:e.modelValue,"onUpdate:modelValue":n[0]||(n[0]=t=>e.modelValue=t)},e.$attrs),{activator:o(({props:t})=>[u(e.$slots,"activator",j(G(t)),()=>[r(N,c(t,{icon:e.props.icon,iconSize:e.props.iconSize,color:e.props.buttonColor,variant:e.props.buttonVariant}),null,16,["icon","iconSize","color","variant"])])]),default:o(()=>[r(f,{maxWidth:e.props.maxWidth,width:e.props.width,padding:"2px",border:!1,elevation:!0,align:"center-center"},{default:o(()=>[u(e.$slots,"content",{},()=>[r(w,{gap:"0px"},{default:o(()=>[r(Q,{scrollOutside:!1,maxHeight:"80dvh"},{default:o(()=>[(i(!0),L(x,null,R(e.props.items,(t,k)=>(i(),d(f,{width:"100%",padding:"8px",height:"40px",key:k,color:e.ColorEnum.Light,border:!1,onClick:ee=>e.onClickItem(t)},{default:o(()=>[u(e.$slots,"item",c({ref_for:!0},{item:t,index:k}),()=>[r($,{align:"center-left"},{default:o(()=>[t.icon?(i(),d(A,{key:0,icon:t.icon},null,8,["icon"])):q("",!0),r(I,{font:"text-body"},{default:o(()=>[H(U(t.label),1)]),_:2},1024)]),_:2},1024)])]),_:2},1032,["color","onClick"]))),128))]),_:3})]),_:3})])]),_:3},8,["maxWidth","width"])]),_:3},16,["location","modelValue"])}const a=W(Y,[["render",Z]]),Ee={title:"Shared/Components/Menu/OptionsMenu",component:a,tags:["autodocs"],argTypes:{...P([C,X],a),...B(a)}},l={render:e=>({components:{FSOptionsMenu:a},setup(){return{args:e}},template:`
    <FSOptionsMenu
      v-bind="args"
    />`}),args:{items:[{label:"Display alert",icon:"mdi-alert",onClick:()=>alert("Alert triggered!")},{label:"Display notification",icon:"mdi-bell",onClick:()=>alert("Notification triggered!")},{label:"Display print",icon:"mdi-printer",onClick:()=>alert("Print triggered!")}]}},s={render:e=>({components:{FSOptionsMenu:a},setup(){return{args:e}},template:`
    <FSOptionsMenu
      v-bind="args"
    />`}),args:{buttonVariant:"standard",icon:"mdi-dots-vertical",items:[{label:"Display alert",icon:"mdi-alert",onClick:()=>alert("Alert triggered!")},{label:"Display notification with a longer longer name and longer and longer and longer and longer",onClick:()=>alert("Notification triggered!")},{label:"Display print",onClick:()=>alert("Print triggered!")}]}},p={render:e=>({components:{FSOptionsMenu:a},setup(){return{args:e}},template:`
    <FSOptionsMenu
      v-bind="args"
    />`}),args:{buttonVariant:"standard",icon:"mdi-dots-vertical",items:Array.from({length:80},(e,n)=>({label:`Item ${n+1}`,icon:"mdi-check",onClick:()=>alert(`Item ${n+1} clicked!`),closeOnContentClick:!1}))}},Te=["Default","Button","ItemsFadeOut"];var y,F,h;l.parameters={...l.parameters,docs:{...(y=l.parameters)==null?void 0:y.docs,source:{originalSource:`{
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
      { label: "Display alert", icon: "mdi-alert", onClick: () => alert("Alert triggered!") },
      { label: "Display notification", icon: "mdi-bell", onClick: () => alert("Notification triggered!") },
      { label: "Display print", icon: "mdi-printer", onClick: () => alert("Print triggered!") }
    ]
  },
}`,...(h=(F=l.parameters)==null?void 0:F.docs)==null?void 0:h.source}}};var _,O,v;s.parameters={...s.parameters,docs:{...(_=s.parameters)==null?void 0:_.docs,source:{originalSource:`{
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
    buttonVariant: "standard",
    icon: "mdi-dots-vertical",
    items: [
      { label: "Display alert", icon: "mdi-alert", onClick: () => alert("Alert triggered!") },
      { label: "Display notification with a longer longer name and longer and longer and longer and longer", onClick: () => alert("Notification triggered!") },
      { label: "Display print", onClick: () => alert("Print triggered!") }
    ]
  },
}`,...(v=(O=s.parameters)==null?void 0:O.docs)==null?void 0:v.source}}};var V,M,D;p.parameters={...p.parameters,docs:{...(V=p.parameters)==null?void 0:V.docs,source:{originalSource:`{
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
    buttonVariant: "standard",
    icon: "mdi-dots-vertical",
    items: Array.from({ length: 80 }, (_, i) => ({
      label: \`Item \${i + 1}\`,
      icon: "mdi-check",
      onClick: () => alert(\`Item \${i + 1} clicked!\`),
      closeOnContentClick: false
    })),
  },
}`,...(D=(M=p.parameters)==null?void 0:M.docs)==null?void 0:D.source}}};export{s as Button,l as Default,p as ItemsFadeOut,Te as __namedExportsOrder,Ee as default};
