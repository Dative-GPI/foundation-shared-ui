import{aa as _,c as d,ag as w,ah as u,aj as r,m as U,an as f,ao as g,b as t,ap as p,aq as n,am as b}from"./iframe-BaLUPea1.js";import{F as V}from"./FSImage-BsYeGg4-.js";import{_ as a}from"./FSSpan-BXGPCEyL.js";import{F}from"./FSTile-s91BNRLz.js";import{F as I}from"./FSCol-dFQJg_tX.js";import{F as N}from"./FSRow-DEtD5hfe.js";import{u as v}from"./useBreakpoints-mHBqkfQZ.js";import{a as q,b as C}from"./properties-Qw-O9fbT.js";import{F as $}from"./FSCard-DghSOp7A.js";import"./preload-helper-Dp1pzeXC.js";import"./FSImageUI-ve9H5vtU.js";import"./FSLoader-BCE0Ug7E.js";import"./useColors-DQuKylj3.js";import"./css-C8MPQhzd.js";import"./color-Dswuju6C.js";import"./elevation-C_ATaTfY.js";import"./VImg-CDlrZXeL.js";import"./rounded-BmqS52hG.js";import"./transition-BGx4dyRK.js";import"./index-5jHbMU5G.js";import"./useImages-BAwD4oDa.js";import"./composableFactory-BGKFFg4n.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DaYE9mXo.js";import"./useSlots-PshumQhB.js";import"./FSCheckbox-xRO4DLnd.js";import"./FSIcon-DaXlGfLM.js";import"./VIcon-Cf7iXit6.js";import"./size-xPJcOEsw.js";import"./useRules-CcH8zU3k.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-WI-wAUQo.js";import"./VSelectionControl-DVbBdQYJ.js";import"./density-BO_3Fu6Z.js";import"./index-DQw4OJGR.js";import"./VLabel-BPHFbvxB.js";import"./VInput-DT7spkfJ.js";import"./index-Bvdor4wQ.js";import"./FSRouterLink-5eAAfS-F.js";import"./VProgressCircular-D_dJsYjM.js";import"./intersectionObserver-Ccqvfd_E.js";const D=_({name:"FSUserTileUI",components:{FSImage:V,FSSpan:a,FSTile:F,FSCol:I,FSRow:N},props:{imageId:{type:String,required:!1,default:null},width:{type:[Array,String,Number],required:!1,default:()=>[352,336]},firstName:{type:String,required:!0},lastName:{type:String,required:!0},email:{type:String,required:!0},phoneNumber:{type:String,required:!1,default:null},modelValue:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{isMobileSized:s}=v(),i=d(()=>e.imageId?s.value?90:100:0),l=d(()=>e.imageId?`calc(100% - ${i.value}px - 24px)`:"100%");return{props:e,imageSize:i,infoWidth:l}}});function k(e,s,i,l,B,j){const y=f("FSImage"),T=f("FSTile");return g(),u(T,U({width:e.props.width,modelValue:e.props.modelValue},e.$attrs),{default:r(()=>[t(N,{wrap:!1,gap:"24px",height:"fill",align:"center-left"},{default:r(()=>[t(I,{width:e.infoWidth},{default:r(()=>[t(a,{font:"text-button"},{default:r(()=>[p(n(`${e.props.firstName} ${e.props.lastName}`),1)]),_:1}),t(a,{font:"text-overline"},{default:r(()=>[p(n(e.props.email),1)]),_:1}),t(a,{font:"text-overline"},{default:r(()=>[p(n(e.props.phoneNumber),1)]),_:1})]),_:1},8,["width"]),e.props.imageId?(g(),u(y,{key:0,imageId:e.props.imageId,width:e.imageSize},null,8,["imageId","width"])):b("",!0)]),_:1})]),_:1},16,["width","modelValue"])}const m=w(D,[["render",k]]),_e={title:"Shared/Components/Tiles/User",component:m,tags:["autodocs"],argTypes:{...C([F,$],m),...q(m)}},o={args:{firstName:"John",lastName:"Doe",email:"john.doe@example.com"},render:e=>({components:{FSUserTileUI:m},setup(){return{args:e}},template:`
    <FSUserTileUI
      v-model="args.modelValue"
      v-bind="args"
    />`})},we=["Default"];var c,S,h;o.parameters={...o.parameters,docs:{...(c=o.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
}`,...(h=(S=o.parameters)==null?void 0:S.docs)==null?void 0:h.source}}};export{o as Default,we as __namedExportsOrder,_e as default};
