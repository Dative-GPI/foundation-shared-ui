import{aa as y,c as u,ag as w,ah as f,aj as r,m as U,an as g,b as t,ao as p,ap as s,am as b}from"./iframe-Cj2ttLEu.js";import{F}from"./FSImage-mX7pKVD8.js";import{_ as a}from"./FSSpan-DOE4Ga_2.js";import{F as n}from"./FSTile-B4YIWYrw.js";import{F as N}from"./FSCol-DHHZv121.js";import{F as I}from"./FSRow-BSlmTsCq.js";import{u as T}from"./useBreakpoints-AKP3XcxB.js";import{a as V,b as v}from"./properties-Qw-O9fbT.js";import{F as _}from"./FSCard-CxEDYwGB.js";import"./preload-helper-Dp1pzeXC.js";import"./FSImageUI-DmaRjYyo.js";import"./FSLoader-B_kONFug.js";import"./useColors-nOdo2XZ2.js";import"./css-DsfpuPmX.js";import"./color-Bv9JFTUI.js";import"./elevation-DFd_OhsK.js";import"./VImg-CY5Q6A1W.js";import"./rounded-v9l-in7i.js";import"./transition-CN7hegjx.js";import"./index-BbGajGbl.js";import"./useImages-BGG_Z_GW.js";import"./composableFactory-DT0jZi-t.js";import"./base-CmdGny12.js";import"./useAppAuthToken-Cigt_R1y.js";import"./useSlots-BCLRn2H4.js";import"./FSCheckbox-k4OsyMXy.js";import"./FSIcon-BBsQHmYN.js";import"./VIcon-CWaX5SSm.js";import"./size-Bbp2depq.js";import"./useRules-BLoUbczm.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-DdyRYrFv.js";import"./VSelectionControl-ZxFsSXB6.js";import"./density-Dm6Mlz-a.js";import"./index-BUVokY3D.js";import"./VLabel-Cf7YjJ7N.js";import"./VInput-BkF0QTdO.js";import"./index-CrqLqI5l.js";import"./FSRouterLink-BFYwQFcw.js";import"./VProgressCircular-Dhcfg2kl.js";import"./intersectionObserver-Dj6ccKpx.js";const $=y({name:"FSUserTileUI",components:{FSImage:F,FSSpan:a,FSTile:n,FSCol:N,FSRow:I},props:{imageId:{type:String,required:!1,default:null},width:{type:[Array,String,Number],required:!1,default:()=>[352,336]},firstName:{type:String,required:!0},lastName:{type:String,required:!0},email:{type:String,required:!0},phoneNumber:{type:String,required:!1,default:null},modelValue:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{isMobileSized:l}=T(),m=u(()=>e.imageId?l.value?90:100:0),d=u(()=>e.imageId?`calc(100% - ${m.value}px - 24px)`:"100%");return{props:e,imageSize:m,infoWidth:d}}});function q(e,l,m,d,C,D){return g(),f(n,U({width:e.props.width,modelValue:e.props.modelValue},e.$attrs),{default:r(()=>[t(I,{wrap:!1,gap:"24px",height:"fill",align:"center-left"},{default:r(()=>[t(N,{width:e.infoWidth},{default:r(()=>[t(a,{font:"text-button"},{default:r(()=>[p(s(`${e.props.firstName} ${e.props.lastName}`),1)]),_:1}),t(a,{font:"text-overline"},{default:r(()=>[p(s(e.props.email),1)]),_:1}),t(a,{font:"text-overline"},{default:r(()=>[p(s(e.props.phoneNumber),1)]),_:1})]),_:1},8,["width"]),e.props.imageId?(g(),f(F,{key:0,imageId:e.props.imageId,width:e.imageSize},null,8,["imageId","width"])):b("",!0)]),_:1})]),_:1},16,["width","modelValue"])}const i=w($,[["render",q]]),Ie={title:"Shared/Components/Tiles/User",component:i,tags:["autodocs"],argTypes:{...v([n,_],i),...V(i)}},o={args:{firstName:"John",lastName:"Doe",email:"john.doe@example.com"},render:e=>({components:{FSUserTileUI:i},setup(){return{args:e}},template:`
    <FSUserTileUI
      v-model="args.modelValue"
      v-bind="args"
    />`})},ye=["Default"];var c,S,h;o.parameters={...o.parameters,docs:{...(c=o.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
}`,...(h=(S=o.parameters)==null?void 0:S.docs)==null?void 0:h.source}}};export{o as Default,ye as __namedExportsOrder,Ie as default};
