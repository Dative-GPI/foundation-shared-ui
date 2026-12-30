import{a as B,b as P}from"./properties-BMq2UD_t.js";import{_ as C}from"./FSMenu-DzEGrQ-T.js";import{ag as E,r as T,al as W,am as d,ao as o,m as c,as as i,b as r,ax as u,aq as L,F as x,aA as R,ar as q,at as H,au as U,ay as j,az as G}from"./iframe-CkBeCRg1.js";import{_ as $}from"./FSRow-pvQOH7xM.js";import{F as w}from"./FSCol-DuxGvjN4.js";import{_ as A}from"./FSIcon-rdcTBtW6.js";import{_ as f,C as J}from"./FSCard-B4zJhfCb.js";import{_ as I}from"./FSText-CyKReT4f.js";import{_ as N}from"./FSButton-DibsBrvU.js";import{C as g,u as K}from"./useColors-DXDGzb1e.js";import{_ as Q}from"./FSFadeOut-DCHLZkbs.js";import{V as X}from"./VMenu-CGYtmB1Y.js";import"./preload-helper-Dp1pzeXC.js";import"./css-BsKJOKfv.js";import"./useBreakpoints-BTX2vj2k.js";import"./VIcon-Ctu31ROp.js";import"./color-Ct6aOhJY.js";import"./size-DKGPRplY.js";import"./FSRouterLink-CsvEWju6.js";import"./VProgressCircular-BU66BvjH.js";import"./intersectionObserver-CbgPjvW6.js";import"./useSlots-BabiXxuS.js";import"./useTextFonts-JIGyrvfD.js";import"./FSSpan-DBfiF-xO.js";import"./attrs-MHE5gvkP.js";import"./VOverlay-Ci3oKc1-.js";import"./easing-DY7PVvcf.js";import"./anchor-CeiV1w57.js";import"./lazy-DaoKV79x.js";import"./router-CdDLp_WU.js";import"./scopeId-VOBto022.js";import"./transition-DIJeF4Y_.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-UweVePck.js";import"./VDefaultsProvider-D2oHsLKy.js";const Y=E({name:"FSOptionsMenu",components:{FSMenu:C,FSCard:f,FSRow:$,FSText:I,FSButton:N,FSCol:w,FSIcon:A},props:{items:{type:Array,default:()=>[]},location:{type:String,default:"bottom"},width:{type:[Array,String,Number],default:null},maxWidth:{type:[Array,String,Number],default:"90dvw"},icon:{type:String,default:"mdi-dots-horizontal"},iconSize:{type:String,default:"18px"},buttonColor:{type:String,default:g.Light},buttonVariant:{type:String,required:!1,default:"icon"}},emits:["update:modelValue"],setup(e){const n=T(!1),{getColors:S}=K(),b=S(g.Light);return{props:e,ColorEnum:g,modelValue:n,lightColors:b,CardVariants:J,onClickItem:m=>{m.onClick(),m.closeOnContentClick!==!1&&(n.value=!1)}}}});function Z(e,n,S,b,z,m){return i(),d(C,c({location:e.props.location,closeOnContentClick:!0,contained:!1,minWidth:"0",modelValue:e.modelValue,"onUpdate:modelValue":n[0]||(n[0]=t=>e.modelValue=t)},e.$attrs),{activator:o(({props:t})=>[u(e.$slots,"activator",j(G(t)),()=>[r(N,c(t,{icon:e.props.icon,iconSize:e.props.iconSize,color:e.props.buttonColor,variant:e.props.buttonVariant}),null,16,["icon","iconSize","color","variant"])])]),default:o(()=>[r(f,{maxWidth:e.props.maxWidth,width:e.props.width,padding:"2px",border:!1,elevation:!0,align:"center-center"},{default:o(()=>[u(e.$slots,"content",{},()=>[r(w,{gap:"0px"},{default:o(()=>[r(Q,{scrollOutside:!1,maxHeight:"80dvh"},{default:o(()=>[(i(!0),L(x,null,R(e.props.items,(t,k)=>(i(),d(f,{width:"100%",padding:"8px",height:"40px",key:k,color:e.ColorEnum.Light,border:!1,onClick:ee=>e.onClickItem(t)},{default:o(()=>[u(e.$slots,"item",c({ref_for:!0},{item:t,index:k}),()=>[r($,{align:"center-left"},{default:o(()=>[t.icon?(i(),d(A,{key:0,icon:t.icon},null,8,["icon"])):q("",!0),r(I,{font:"text-body"},{default:o(()=>[H(U(t.label),1)]),_:2},1024)]),_:2},1024)])]),_:2},1032,["color","onClick"]))),128))]),_:3})]),_:3})])]),_:3},8,["maxWidth","width"])]),_:3},16,["location","modelValue"])}const a=W(Y,[["render",Z]]),Pe={title:"Shared/Components/Menu/OptionsMenu",component:a,tags:["autodocs"],argTypes:{...P([C,X],a),...B(a)}},l={render:e=>({components:{FSOptionsMenu:a},setup(){return{args:e}},template:`
    <FSOptionsMenu
      v-bind="args"
    />`}),args:{items:[{label:"Display alert",icon:"mdi-alert",onClick:()=>alert("Alert triggered!")},{label:"Display notification",icon:"mdi-bell",onClick:()=>alert("Notification triggered!")},{label:"Display print",icon:"mdi-printer",onClick:()=>alert("Print triggered!")}]}},s={render:e=>({components:{FSOptionsMenu:a},setup(){return{args:e}},template:`
    <FSOptionsMenu
      v-bind="args"
    />`}),args:{buttonVariant:"standard",icon:"mdi-dots-vertical",items:[{label:"Display alert",icon:"mdi-alert",onClick:()=>alert("Alert triggered!")},{label:"Display notification with a longer longer name and longer and longer and longer and longer",onClick:()=>alert("Notification triggered!")},{label:"Display print",onClick:()=>alert("Print triggered!")}]}},p={render:e=>({components:{FSOptionsMenu:a},setup(){return{args:e}},template:`
    <FSOptionsMenu
      v-bind="args"
    />`}),args:{buttonVariant:"standard",icon:"mdi-dots-vertical",items:Array.from({length:80},(e,n)=>({label:`Item ${n+1}`,icon:"mdi-check",onClick:()=>alert(`Item ${n+1} clicked!`),closeOnContentClick:!1}))}},Ee=["Default","Button","ItemsFadeOut"];var y,F,h;l.parameters={...l.parameters,docs:{...(y=l.parameters)==null?void 0:y.docs,source:{originalSource:`{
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
}`,...(D=(M=p.parameters)==null?void 0:M.docs)==null?void 0:D.source}}};export{s as Button,l as Default,p as ItemsFadeOut,Ee as __namedExportsOrder,Pe as default};
