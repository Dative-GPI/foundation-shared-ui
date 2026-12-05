import{aa as N,c as u,af as w,ag as f,ai as r,m as y,am as g,b as t,an as p,ao as n,al as U}from"./iframe-BLABslcA.js";import{_}from"./FSImage-gGBGy6Oy.js";import{_ as a}from"./FSSpan-C-67PSUF.js";import{F as s}from"./FSTile-CRjjG7r7.js";import{F}from"./FSCol-DiPaTAkA.js";import{_ as I}from"./FSRow-BXWANU1p.js";import{u as b}from"./useBreakpoints-DEKJD3yG.js";import{a as T,b as V}from"./properties-Qw-O9fbT.js";import{_ as v}from"./FSCard-CHBr1EHn.js";import"./preload-helper-Dp1pzeXC.js";import"./FSImageUI-C4OUSJN6.js";import"./FSLoader-BTkQBooF.js";import"./useColors-B_RR8NxV.js";import"./css-BShYoEb2.js";import"./color-B0QKD4bL.js";import"./elevation-B8Ao1zoo.js";import"./VImg-Gu8ZvylG.js";import"./rounded-COCIalTU.js";import"./transition-CNQ9Vglj.js";import"./index-CBT8kLnQ.js";import"./useImages-DNnGH9DP.js";import"./composableFactory-CwtsEmWU.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BebDCnCr.js";import"./useSlots-o1z9LVjW.js";import"./FSCheckbox-Cq08HnBr.js";import"./FSIcon-DohsfEt7.js";import"./VIcon-GTk-gYnb.js";import"./size-NJfOwu-k.js";import"./useRules-u74hfuQ2.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-H3vzT63d.js";import"./VSelectionControl-CvhkjUWg.js";import"./density-C8-U44e3.js";import"./index-ImEa95Qn.js";import"./VLabel-LUv6YQrx.js";import"./VInput-L9ZyA0n9.js";import"./index-bkX_RLxa.js";import"./FSRouterLink-BNi9GFNO.js";import"./VProgressCircular-CxhHH9LR.js";import"./intersectionObserver-BeJaePnW.js";const $=N({name:"FSUserTileUI",components:{FSImage:_,FSSpan:a,FSTile:s,FSCol:F,FSRow:I},props:{imageId:{type:String,required:!1,default:null},width:{type:[Array,String,Number],required:!1,default:()=>[352,336]},firstName:{type:String,required:!0},lastName:{type:String,required:!0},email:{type:String,required:!0},phoneNumber:{type:String,required:!1,default:null},modelValue:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{isMobileSized:l}=b(),i=u(()=>e.imageId?l.value?90:100:0),d=u(()=>e.imageId?`calc(100% - ${i.value}px - 24px)`:"100%");return{props:e,imageSize:i,infoWidth:d}}});function q(e,l,i,d,C,D){return g(),f(s,y({width:e.props.width,modelValue:e.props.modelValue},e.$attrs),{default:r(()=>[t(I,{wrap:!1,gap:"24px",height:"fill",align:"center-left"},{default:r(()=>[t(F,{width:e.infoWidth},{default:r(()=>[t(a,{font:"text-button"},{default:r(()=>[p(n(`${e.props.firstName} ${e.props.lastName}`),1)]),_:1}),t(a,{font:"text-overline"},{default:r(()=>[p(n(e.props.email),1)]),_:1}),t(a,{font:"text-overline"},{default:r(()=>[p(n(e.props.phoneNumber),1)]),_:1})]),_:1},8,["width"]),e.props.imageId?(g(),f(_,{key:0,imageId:e.props.imageId,width:e.imageSize},null,8,["imageId","width"])):U("",!0)]),_:1})]),_:1},16,["width","modelValue"])}const m=w($,[["render",q]]),Ie={title:"Shared/Components/Tiles/User",component:m,tags:["autodocs"],argTypes:{...V([s,v],m),...T(m)}},o={args:{firstName:"John",lastName:"Doe",email:"john.doe@example.com"},render:e=>({components:{FSUserTileUI:m},setup(){return{args:e}},template:`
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
