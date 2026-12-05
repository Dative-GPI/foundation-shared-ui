import{aa as N,c as u,af as w,ag as f,ai as r,m as y,am as g,b as t,an as p,ao as n,al as U}from"./iframe-DCShB-YT.js";import{_}from"./FSImage-DKqE3YO1.js";import{_ as a}from"./FSSpan-BmIWtC-4.js";import{F as s}from"./FSTile-CxS5eceN.js";import{F}from"./FSCol-CW9w_jFJ.js";import{_ as I}from"./FSRow-BRUz8C5e.js";import{u as b}from"./useBreakpoints-SI6kURv0.js";import{a as T,b as V}from"./properties-Qw-O9fbT.js";import{_ as v}from"./FSCard-BX1Lphlb.js";import"./preload-helper-Dp1pzeXC.js";import"./FSImageUI-DE1Mp9-d.js";import"./FSLoader-DqBrYnTa.js";import"./useColors-DV2JO-RJ.js";import"./css-B95V08Qz.js";import"./color-D-eh9wYE.js";import"./elevation-cW7DwKlx.js";import"./VImg-n3OB9Ox1.js";import"./rounded-D7XKqZwP.js";import"./transition-zT-vWVdu.js";import"./index-UiRQittj.js";import"./useImages-Dx0E8Del.js";import"./composableFactory-Xnzj5c_Y.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CQwMK_B1.js";import"./useSlots-BCTY6I8h.js";import"./FSCheckbox-CZgBZNn_.js";import"./FSIcon-BMPa4YUc.js";import"./VIcon-DENSUaUO.js";import"./size-BeVhU3ol.js";import"./useRules-Dxh9h8F9.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-DRt2q_tW.js";import"./VSelectionControl-DcqPXNMY.js";import"./density-SMNsfjKz.js";import"./index-B_6q26Ko.js";import"./VLabel-UyGS8-Mo.js";import"./VInput-wklDkECJ.js";import"./index-BWWq-r2K.js";import"./FSRouterLink-BwOfIvKL.js";import"./VProgressCircular-Cge7DoVz.js";import"./intersectionObserver-BEsCRQVN.js";const $=N({name:"FSUserTileUI",components:{FSImage:_,FSSpan:a,FSTile:s,FSCol:F,FSRow:I},props:{imageId:{type:String,required:!1,default:null},width:{type:[Array,String,Number],required:!1,default:()=>[352,336]},firstName:{type:String,required:!0},lastName:{type:String,required:!0},email:{type:String,required:!0},phoneNumber:{type:String,required:!1,default:null},modelValue:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{isMobileSized:l}=b(),i=u(()=>e.imageId?l.value?90:100:0),d=u(()=>e.imageId?`calc(100% - ${i.value}px - 24px)`:"100%");return{props:e,imageSize:i,infoWidth:d}}});function q(e,l,i,d,C,D){return g(),f(s,y({width:e.props.width,modelValue:e.props.modelValue},e.$attrs),{default:r(()=>[t(I,{wrap:!1,gap:"24px",height:"fill",align:"center-left"},{default:r(()=>[t(F,{width:e.infoWidth},{default:r(()=>[t(a,{font:"text-button"},{default:r(()=>[p(n(`${e.props.firstName} ${e.props.lastName}`),1)]),_:1}),t(a,{font:"text-overline"},{default:r(()=>[p(n(e.props.email),1)]),_:1}),t(a,{font:"text-overline"},{default:r(()=>[p(n(e.props.phoneNumber),1)]),_:1})]),_:1},8,["width"]),e.props.imageId?(g(),f(_,{key:0,imageId:e.props.imageId,width:e.imageSize},null,8,["imageId","width"])):U("",!0)]),_:1})]),_:1},16,["width","modelValue"])}const m=w($,[["render",q]]),Ie={title:"Shared/Components/Tiles/User",component:m,tags:["autodocs"],argTypes:{...V([s,v],m),...T(m)}},o={args:{firstName:"John",lastName:"Doe",email:"john.doe@example.com"},render:e=>({components:{FSUserTileUI:m},setup(){return{args:e}},template:`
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
