import{ac as N,c as u,ah as w,ai as f,ak as r,m as y,ao as c,b as t,ap as p,aq as n,an as U}from"./iframe-ExwPJFd7.js";import{_}from"./FSImage-DmNPMN2d.js";import{_ as a}from"./FSSpan-DbrC5Ip0.js";import{F as s}from"./FSTile-DGlXpRuG.js";import{F}from"./FSCol-OvhJ4lbn.js";import{_ as I}from"./FSRow-BDUIMMGj.js";import{u as b}from"./useBreakpoints-Doc62VyH.js";import{a as T,b as V}from"./properties-Qw-O9fbT.js";import{_ as q}from"./FSCard-Bl0ku44n.js";import"./preload-helper-Dp1pzeXC.js";import"./FSImageUI-ByJHvqQX.js";import"./FSLoader-2kEgpA0f.js";import"./useColors-Chewymdx.js";import"./css-B2WhetwD.js";import"./color-BTrFAm3n.js";import"./elevation-Cr9IrqMl.js";import"./VImg-BIfO0Exd.js";import"./rounded-DnMIT-T1.js";import"./transition-1lzuOnyA.js";import"./index-BbazAI_w.js";import"./useImages-5ri6TyT5.js";import"./composableFactory-AS1QxYzf.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DpUmSv3d.js";import"./useSlots-fL82tTrx.js";import"./FSCheckbox-49XB8l2y.js";import"./FSIcon-DO5Y-l8O.js";import"./VIcon-CxQ2aFm1.js";import"./size-Cb5ANOj1.js";import"./useRules-C2TFlXxS.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-0ZFH43IT.js";import"./VSelectionControl-Gln509u9.js";import"./density-U1A_NptW.js";import"./index-BV6ewYxl.js";import"./VLabel-WTQkzZ0o.js";import"./VInput-BlUYXqLm.js";import"./index-2AM6l_Cl.js";import"./FSRouterLink-BeiiLHHl.js";import"./VProgressCircular-B7p8wHzs.js";import"./intersectionObserver-CkC2d8G6.js";const v=N({name:"FSUserTileUI",components:{FSImage:_,FSSpan:a,FSTile:s,FSCol:F,FSRow:I},props:{imageId:{type:String,required:!1,default:null},width:{type:[Array,String,Number],required:!1,default:()=>[352,336]},firstName:{type:String,required:!0},lastName:{type:String,required:!0},email:{type:String,required:!0},phoneNumber:{type:String,required:!1,default:null},modelValue:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{isMobileSized:l}=b(),m=u(()=>e.imageId?l.value?90:100:0),d=u(()=>e.imageId?`calc(100% - ${m.value}px - 24px)`:"100%");return{props:e,imageSize:m,infoWidth:d}}});function $(e,l,m,d,C,k){return c(),f(s,y({width:e.props.width,modelValue:e.props.modelValue},e.$attrs),{default:r(()=>[t(I,{wrap:!1,gap:"24px",height:"fill",align:"center-left"},{default:r(()=>[t(F,{width:e.infoWidth},{default:r(()=>[t(a,{font:"text-button"},{default:r(()=>[p(n(`${e.props.firstName} ${e.props.lastName}`),1)]),_:1}),t(a,{font:"text-overline"},{default:r(()=>[p(n(e.props.email),1)]),_:1}),t(a,{font:"text-overline"},{default:r(()=>[p(n(e.props.phoneNumber),1)]),_:1})]),_:1},8,["width"]),e.props.imageId?(c(),f(_,{key:0,imageId:e.props.imageId,width:e.imageSize},null,8,["imageId","width"])):U("",!0)]),_:1})]),_:1},16,["width","modelValue"])}const i=w(v,[["render",$]]),Ie={title:"Shared/Components/Tiles/User",component:i,tags:["autodocs"],argTypes:{...V([s,q],i),...T(i)}},o={args:{firstName:"John",lastName:"Doe",email:"john.doe@example.com"},render:e=>({components:{FSUserTileUI:i},setup(){return{args:e}},template:`
    <FSUserTileUI
      v-model="args.modelValue"
      v-bind="args"
    />`})},Ne=["Default"];var g,S,h;o.parameters={...o.parameters,docs:{...(g=o.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com'
  },
  render: (args) => ({
  components: { FSUserTileUI },
  setup() {
    return { args };
  },
  template: \`
    <FSUserTileUI
      v-model="args.modelValue"
      v-bind="args"
    />\`
  })
}`,...(h=(S=o.parameters)==null?void 0:S.docs)==null?void 0:h.source}}};export{o as Default,Ne as __namedExportsOrder,Ie as default};
