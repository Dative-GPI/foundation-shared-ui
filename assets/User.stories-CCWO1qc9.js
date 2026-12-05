import{ag as N,c as u,ah as w,ai as f,ak as r,m as y,ao as g,b as t,ap as p,aq as n,an as U}from"./iframe-ChWg1bO0.js";import{_}from"./FSImage-C5_6zqyA.js";import{_ as a}from"./FSSpan-77fyAZvC.js";import{F as s}from"./FSTile-RKM1Dnuc.js";import{F}from"./FSCol-COe1NFk4.js";import{_ as I}from"./FSRow-BXp5ti0G.js";import{u as b}from"./useBreakpoints-CwUsbGmo.js";import{a as T,b as V}from"./properties-Bh9z9y1n.js";import{_ as q}from"./FSCard-B5u5-E6q.js";import"./preload-helper-Dp1pzeXC.js";import"./FSImageUI-B73LTKgq.js";import"./FSLoader-g1qUD_xw.js";import"./useColors-is7B3m9j.js";import"./css-COcwi08l.js";import"./color-D4e_dZpm.js";import"./elevation-DiSDk9It.js";import"./VImg-C0XMNFpw.js";import"./rounded-BtWJHexY.js";import"./transition-DD5wxsg9.js";import"./index-DPanDaW9.js";import"./useImages-espLT7Nm.js";import"./composableFactory-_-_URc74.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CQBWLJw3.js";import"./useSlots-DBH3ABeW.js";import"./FSCheckbox-CIwd1V_q.js";import"./FSIcon-Bp3sTx73.js";import"./VIcon-DaRJxL6b.js";import"./size-CngttphG.js";import"./useRules-BMprzCjs.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-BvWYl0In.js";import"./VSelectionControl-CYtfIvGR.js";import"./density-OKRASUA3.js";import"./index-DhraZP1z.js";import"./VLabel-8FdqaVPU.js";import"./VInput-qaCOmFrR.js";import"./index-rGAyaoUO.js";import"./FSRouterLink-CF3ryPgf.js";import"./VProgressCircular-Cr5R5rQ4.js";import"./intersectionObserver-D-TFQjrw.js";const v=N({name:"FSUserTileUI",components:{FSImage:_,FSSpan:a,FSTile:s,FSCol:F,FSRow:I},props:{imageId:{type:String,required:!1,default:null},width:{type:[Array,String,Number],required:!1,default:()=>[352,336]},firstName:{type:String,required:!0},lastName:{type:String,required:!0},email:{type:String,required:!0},phoneNumber:{type:String,required:!1,default:null},modelValue:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{isMobileSized:l}=b(),m=u(()=>e.imageId?l.value?90:100:0),d=u(()=>e.imageId?`calc(100% - ${m.value}px - 24px)`:"100%");return{props:e,imageSize:m,infoWidth:d}}});function $(e,l,m,d,C,k){return g(),f(s,y({width:e.props.width,modelValue:e.props.modelValue},e.$attrs),{default:r(()=>[t(I,{wrap:!1,gap:"24px",height:"fill",align:"center-left"},{default:r(()=>[t(F,{width:e.infoWidth},{default:r(()=>[t(a,{font:"text-button"},{default:r(()=>[p(n(`${e.props.firstName} ${e.props.lastName}`),1)]),_:1}),t(a,{font:"text-overline"},{default:r(()=>[p(n(e.props.email),1)]),_:1}),t(a,{font:"text-overline"},{default:r(()=>[p(n(e.props.phoneNumber),1)]),_:1})]),_:1},8,["width"]),e.props.imageId?(g(),f(_,{key:0,imageId:e.props.imageId,width:e.imageSize},null,8,["imageId","width"])):U("",!0)]),_:1})]),_:1},16,["width","modelValue"])}const i=w(v,[["render",$]]),Ie={title:"Shared/Components/Tiles/User",component:i,tags:["autodocs"],argTypes:{...V([s,q],i),...T(i)}},o={args:{firstName:"John",lastName:"Doe",email:"john.doe@example.com"},render:e=>({components:{FSUserTileUI:i},setup(){return{args:e}},template:`
    <FSUserTileUI
      v-model="args.modelValue"
      v-bind="args"
    />`})},Ne=["Default"];var c,S,h;o.parameters={...o.parameters,docs:{...(c=o.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
