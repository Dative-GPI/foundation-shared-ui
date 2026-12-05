import{a as z,b as P}from"./properties-Qw-O9fbT.js";import{_ as C}from"./FSMenu-Bx2pp_V2.js";import{aa as E,r as T,af as W,ag as d,ai as o,m as c,am as i,b as r,ar as u,ak as L,F as R,au as x,al as q,an as H,ao as U,as as j,at as G}from"./iframe-D-Lm1ZSB.js";import{_ as $}from"./FSRow-BbuXmPKh.js";import{F as w}from"./FSCol-Dhfbj6jn.js";import{_ as I}from"./FSIcon-3DroAcs3.js";import{_ as f,C as J}from"./FSCard-BGN562bP.js";import{_ as A}from"./FSText-KUhZRMY_.js";import{_ as N}from"./FSButton-BP_GE6yv.js";import{C as g,u as K}from"./useColors-7DlMpR-s.js";import{_ as Q}from"./FSFadeOut-C3KIs8RU.js";import{V as X}from"./VMenu-BIT6Xmha.js";import"./preload-helper-Dp1pzeXC.js";import"./css-WAlZBjis.js";import"./useBreakpoints-BDWaL2c-.js";import"./VIcon-Ni5f6OF3.js";import"./color-Dn05MXIw.js";import"./size-DpIwAbtt.js";import"./FSRouterLink-fvZvQwqw.js";import"./VProgressCircular-2GgbkSvj.js";import"./intersectionObserver-Dh3z5og5.js";import"./useSlots-CGiAkX1m.js";import"./FSSpan-D1Gg2fZl.js";import"./attrs-MHE5gvkP.js";import"./VOverlay-BrYByvNc.js";import"./easing-DY7PVvcf.js";import"./anchor-RG79y_xj.js";import"./lazy-DxYvXh6p.js";import"./router-B8aW_YU5.js";import"./scopeId-ozRD-iDR.js";import"./transition-oDenVfbm.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition--9x4uNxZ.js";import"./VDefaultsProvider-BCuxqd4x.js";const Y=E({name:"FSOptionsMenu",components:{FSMenu:C,FSCard:f,FSRow:$,FSText:A,FSButton:N,FSCol:w,FSIcon:I},props:{items:{type:Array,default:()=>[]},location:{type:String,default:"bottom"},width:{type:[Array,String,Number],default:null},maxWidth:{type:[Array,String,Number],default:"90dvw"},icon:{type:String,default:"mdi-dots-horizontal"},iconSize:{type:String,default:"18px"},buttonColor:{type:String,default:g.Light},buttonVariant:{type:String,required:!1,default:"icon"}},emits:["update:modelValue"],setup(e){const n=T(!1),{getColors:S}=K(),b=S(g.Light);return{props:e,ColorEnum:g,modelValue:n,lightColors:b,CardVariants:J,onClickItem:m=>{m.onClick(),m.closeOnContentClick!==!1&&(n.value=!1)}}}});function Z(e,n,S,b,B,m){return i(),d(C,c({location:e.props.location,closeOnContentClick:!0,contained:!1,minWidth:"0",modelValue:e.modelValue,"onUpdate:modelValue":n[0]||(n[0]=t=>e.modelValue=t)},e.$attrs),{activator:o(({props:t})=>[u(e.$slots,"activator",j(G(t)),()=>[r(N,c(t,{icon:e.props.icon,iconSize:e.props.iconSize,color:e.props.buttonColor,variant:e.props.buttonVariant}),null,16,["icon","iconSize","color","variant"])])]),default:o(()=>[r(f,{maxWidth:e.props.maxWidth,width:e.props.width,padding:"2px",border:!1,elevation:!0,align:"center-center"},{default:o(()=>[u(e.$slots,"content",{},()=>[r(w,{gap:"0px"},{default:o(()=>[r(Q,{scrollOutside:!1,maxHeight:"80dvh"},{default:o(()=>[(i(!0),L(R,null,x(e.props.items,(t,k)=>(i(),d(f,{width:"100%",padding:"8px",height:"40px",key:k,color:e.ColorEnum.Light,border:!1,onClick:ee=>e.onClickItem(t)},{default:o(()=>[u(e.$slots,"item",c({ref_for:!0},{item:t,index:k}),()=>[r($,{align:"center-left"},{default:o(()=>[t.icon?(i(),d(I,{key:0,icon:t.icon},null,8,["icon"])):q("",!0),r(A,{font:"text-body"},{default:o(()=>[H(U(t.label),1)]),_:2},1024)]),_:2},1024)])]),_:2},1032,["color","onClick"]))),128))]),_:3})]),_:3})])]),_:3},8,["maxWidth","width"])]),_:3},16,["location","modelValue"])}const a=W(Y,[["render",Z]]),ze={title:"Shared/Components/Menu/OptionsMenu",component:a,tags:["autodocs"],argTypes:{...P([C,X],a),...z(a)}},l={render:e=>({components:{FSOptionsMenu:a},setup(){return{args:e}},template:`
    <FSOptionsMenu
      v-bind="args"
    />`}),args:{items:[{label:"Display alert",icon:"mdi-alert",onClick:()=>alert("Alert triggered!")},{label:"Display notification",icon:"mdi-bell",onClick:()=>alert("Notification triggered!")},{label:"Display print",icon:"mdi-printer",onClick:()=>alert("Print triggered!")}]}},s={render:e=>({components:{FSOptionsMenu:a},setup(){return{args:e}},template:`
    <FSOptionsMenu
      v-bind="args"
    />`}),args:{buttonVariant:"standard",icon:"mdi-dots-vertical",items:[{label:"Display alert",icon:"mdi-alert",onClick:()=>alert("Alert triggered!")},{label:"Display notification with a longer longer name and longer and longer and longer and longer",onClick:()=>alert("Notification triggered!")},{label:"Display print",onClick:()=>alert("Print triggered!")}]}},p={render:e=>({components:{FSOptionsMenu:a},setup(){return{args:e}},template:`
    <FSOptionsMenu
      v-bind="args"
    />`}),args:{buttonVariant:"standard",icon:"mdi-dots-vertical",items:Array.from({length:80},(e,n)=>({label:`Item ${n+1}`,icon:"mdi-check",onClick:()=>alert(`Item ${n+1} clicked!`),closeOnContentClick:!1}))}},Pe=["Default","Button","ItemsFadeOut"];var y,F,h;l.parameters={...l.parameters,docs:{...(y=l.parameters)==null?void 0:y.docs,source:{originalSource:`{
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
    buttonVariant: 'standard',
    icon: "mdi-dots-vertical",
    items: [
      { label: 'Display alert', icon: 'mdi-alert', onClick: () => alert('Alert triggered!') },
      { label: 'Display notification with a longer longer name and longer and longer and longer and longer', onClick: () => alert('Notification triggered!') },
      { label: 'Display print', onClick: () => alert('Print triggered!') }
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
    buttonVariant: 'standard',
    icon: "mdi-dots-vertical",
    items: Array.from({ length: 80 }, (_, i) => ({
      label: \`Item \${i + 1}\`,
      icon: 'mdi-check',
      onClick: () => alert(\`Item \${i + 1} clicked!\`),
      closeOnContentClick: false
    })),
  },
}`,...(D=(M=p.parameters)==null?void 0:M.docs)==null?void 0:D.source}}};export{s as Button,l as Default,p as ItemsFadeOut,Pe as __namedExportsOrder,ze as default};
