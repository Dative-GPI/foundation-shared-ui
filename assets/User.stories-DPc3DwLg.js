import{aa as N,c as u,af as w,ag as f,ai as r,m as y,am as g,b as t,an as p,ao as n,al as U}from"./iframe-ppFgzJ8E.js";import{_}from"./FSImage-BYIU6o3J.js";import{_ as a}from"./FSSpan-625qdm_i.js";import{F as s}from"./FSTile-Bh-X4yMz.js";import{F}from"./FSCol-DCWHRCug.js";import{_ as I}from"./FSRow-Bpg41V8x.js";import{u as b}from"./useBreakpoints-B_r3QWd7.js";import{a as T,b as V}from"./properties-Qw-O9fbT.js";import{_ as v}from"./FSCard-Dl9topPq.js";import"./preload-helper-Dp1pzeXC.js";import"./FSImageUI-BFY6g4J_.js";import"./FSLoader-iWozeFrY.js";import"./useColors-D7kjvMUA.js";import"./css-ByeDdacI.js";import"./color-DqIjgtG9.js";import"./elevation-CCrZPlNS.js";import"./VImg-BEsNtKHl.js";import"./rounded-CLFqG-lF.js";import"./transition-D2-Y7a0H.js";import"./index-tCUyo4De.js";import"./useImages-Bit_wbEp.js";import"./composableFactory-Ev4AdjbI.js";import"./base-CmdGny12.js";import"./useAppAuthToken-Bzeu1ZjG.js";import"./useSlots-BTEAcmOX.js";import"./FSCheckbox-CCBI43xJ.js";import"./FSIcon-DepzVkr4.js";import"./VIcon-D_8kZPtG.js";import"./size-CHQVpzsu.js";import"./useRules-DEqXviGL.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-DtyNkNJt.js";import"./VSelectionControl-BTYeWk_v.js";import"./density-CUsFU21N.js";import"./index-B5RYUIZG.js";import"./VLabel-XtXR-qQO.js";import"./VInput-DjaPfJEa.js";import"./index-Dn5VVAVP.js";import"./FSRouterLink-BtdQPii8.js";import"./VProgressCircular-Cf6KGA9m.js";import"./intersectionObserver-jaWODp6l.js";const $=N({name:"FSUserTileUI",components:{FSImage:_,FSSpan:a,FSTile:s,FSCol:F,FSRow:I},props:{imageId:{type:String,required:!1,default:null},width:{type:[Array,String,Number],required:!1,default:()=>[352,336]},firstName:{type:String,required:!0},lastName:{type:String,required:!0},email:{type:String,required:!0},phoneNumber:{type:String,required:!1,default:null},modelValue:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{isMobileSized:l}=b(),i=u(()=>e.imageId?l.value?90:100:0),d=u(()=>e.imageId?`calc(100% - ${i.value}px - 24px)`:"100%");return{props:e,imageSize:i,infoWidth:d}}});function q(e,l,i,d,C,D){return g(),f(s,y({width:e.props.width,modelValue:e.props.modelValue},e.$attrs),{default:r(()=>[t(I,{wrap:!1,gap:"24px",height:"fill",align:"center-left"},{default:r(()=>[t(F,{width:e.infoWidth},{default:r(()=>[t(a,{font:"text-button"},{default:r(()=>[p(n(`${e.props.firstName} ${e.props.lastName}`),1)]),_:1}),t(a,{font:"text-overline"},{default:r(()=>[p(n(e.props.email),1)]),_:1}),t(a,{font:"text-overline"},{default:r(()=>[p(n(e.props.phoneNumber),1)]),_:1})]),_:1},8,["width"]),e.props.imageId?(g(),f(_,{key:0,imageId:e.props.imageId,width:e.imageSize},null,8,["imageId","width"])):U("",!0)]),_:1})]),_:1},16,["width","modelValue"])}const m=w($,[["render",q]]),Ie={title:"Shared/Components/Tiles/User",component:m,tags:["autodocs"],argTypes:{...V([s,v],m),...T(m)}},o={args:{firstName:"John",lastName:"Doe",email:"john.doe@example.com"},render:e=>({components:{FSUserTileUI:m},setup(){return{args:e}},template:`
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
