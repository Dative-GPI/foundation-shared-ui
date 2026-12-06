import{ag as N,c as u,ah as w,ai as f,ak as r,m as y,ao as g,b as t,ap as p,aq as n,an as U}from"./iframe-CkC45jAy.js";import{_}from"./FSImage-CywfENen.js";import{_ as a}from"./FSSpan-DWR0FWec.js";import{F as s}from"./FSTile-BZN4_F4Z.js";import{F}from"./FSCol-DTldi-Hq.js";import{_ as I}from"./FSRow-CfxGF3lD.js";import{u as b}from"./useBreakpoints-CkGckYhj.js";import{a as T,b as V}from"./properties-Bh9z9y1n.js";import{_ as q}from"./FSCard-DPrAgtxq.js";import"./preload-helper-Dp1pzeXC.js";import"./FSImageUI-DMwk3lKm.js";import"./FSLoader-B1eMTG5o.js";import"./useColors-BPnqWDtq.js";import"./css-CzU187de.js";import"./color-CeUo9Cvb.js";import"./elevation-Bxu9WcxU.js";import"./VImg-B0nrH3ec.js";import"./rounded-C57XKifA.js";import"./transition-BAHyRWKk.js";import"./index-eEZOnZF6.js";import"./useImages-SNANDCXo.js";import"./composableFactory-BTru4etf.js";import"./base-CmdGny12.js";import"./useAppAuthToken-AioeS6a9.js";import"./useSlots-CKYINoUb.js";import"./FSCheckbox-C6AEqwzG.js";import"./FSIcon-B99MOAiC.js";import"./VIcon-CdtM-kKo.js";import"./size-Dpp-Nah2.js";import"./useRules-BXgbV_Io.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-CtxEOnNx.js";import"./VSelectionControl-BhqIkav0.js";import"./density-D_Y6eBsA.js";import"./index-B_wRhrLL.js";import"./VLabel-BxoJ80u_.js";import"./VInput-CJPu8h-W.js";import"./index-BP3LWmJf.js";import"./FSRouterLink-DdMVO48O.js";import"./VProgressCircular-By3910Lh.js";import"./intersectionObserver-B0Nx4cg7.js";const v=N({name:"FSUserTileUI",components:{FSImage:_,FSSpan:a,FSTile:s,FSCol:F,FSRow:I},props:{imageId:{type:String,required:!1,default:null},width:{type:[Array,String,Number],required:!1,default:()=>[352,336]},firstName:{type:String,required:!0},lastName:{type:String,required:!0},email:{type:String,required:!0},phoneNumber:{type:String,required:!1,default:null},modelValue:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{isMobileSized:l}=b(),m=u(()=>e.imageId?l.value?90:100:0),d=u(()=>e.imageId?`calc(100% - ${m.value}px - 24px)`:"100%");return{props:e,imageSize:m,infoWidth:d}}});function $(e,l,m,d,C,k){return g(),f(s,y({width:e.props.width,modelValue:e.props.modelValue},e.$attrs),{default:r(()=>[t(I,{wrap:!1,gap:"24px",height:"fill",align:"center-left"},{default:r(()=>[t(F,{width:e.infoWidth},{default:r(()=>[t(a,{font:"text-button"},{default:r(()=>[p(n(`${e.props.firstName} ${e.props.lastName}`),1)]),_:1}),t(a,{font:"text-overline"},{default:r(()=>[p(n(e.props.email),1)]),_:1}),t(a,{font:"text-overline"},{default:r(()=>[p(n(e.props.phoneNumber),1)]),_:1})]),_:1},8,["width"]),e.props.imageId?(g(),f(_,{key:0,imageId:e.props.imageId,width:e.imageSize},null,8,["imageId","width"])):U("",!0)]),_:1})]),_:1},16,["width","modelValue"])}const i=w(v,[["render",$]]),Ie={title:"Shared/Components/Tiles/User",component:i,tags:["autodocs"],argTypes:{...V([s,q],i),...T(i)}},o={args:{firstName:"John",lastName:"Doe",email:"john.doe@example.com"},render:e=>({components:{FSUserTileUI:i},setup(){return{args:e}},template:`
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
