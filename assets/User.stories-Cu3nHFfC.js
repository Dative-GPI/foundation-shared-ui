import{aa as N,c as u,af as w,ag as f,ai as r,m as y,am as g,b as t,an as p,ao as n,al as U}from"./iframe-B8YepOro.js";import{_}from"./FSImage-D4GxVPZV.js";import{_ as a}from"./FSSpan-CziVWfZl.js";import{F as s}from"./FSTile-DGNr_2M8.js";import{F}from"./FSCol-BvyOe-yP.js";import{_ as I}from"./FSRow-CiLrY2wG.js";import{u as b}from"./useBreakpoints-XKpBvjrG.js";import{a as T,b as V}from"./properties-Qw-O9fbT.js";import{_ as v}from"./FSCard-CLFG7mfo.js";import"./preload-helper-Dp1pzeXC.js";import"./FSImageUI-DyWYtM1m.js";import"./FSLoader-XUGGupGj.js";import"./useColors-B6TlYfGH.js";import"./css-BnW3eQ5r.js";import"./color-CUj4VDfd.js";import"./elevation-BvmG6Eal.js";import"./VImg-BaDURwT1.js";import"./rounded-CmagqhO7.js";import"./transition-ConSulZV.js";import"./index-8DiCeQLw.js";import"./useImages-D6l6JiJW.js";import"./composableFactory-CXBO47zd.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BxE0vmaX.js";import"./useSlots-CRV3_pPB.js";import"./FSCheckbox-BcPMfl2P.js";import"./FSIcon-DKZEoRu2.js";import"./VIcon-D-RiFyjn.js";import"./size-CamllrmH.js";import"./useRules-BufYHsl4.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-y5RZWRNz.js";import"./VSelectionControl-NXY81Iaz.js";import"./density--4t82qc_.js";import"./index-DMotR1rk.js";import"./VLabel-DfuMeJEv.js";import"./VInput-CI6pL4Fs.js";import"./index-D66PGx9_.js";import"./FSRouterLink-DGi3i_jk.js";import"./VProgressCircular-DlpKDaJe.js";import"./intersectionObserver-A8LIiICj.js";const $=N({name:"FSUserTileUI",components:{FSImage:_,FSSpan:a,FSTile:s,FSCol:F,FSRow:I},props:{imageId:{type:String,required:!1,default:null},width:{type:[Array,String,Number],required:!1,default:()=>[352,336]},firstName:{type:String,required:!0},lastName:{type:String,required:!0},email:{type:String,required:!0},phoneNumber:{type:String,required:!1,default:null},modelValue:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{isMobileSized:l}=b(),i=u(()=>e.imageId?l.value?90:100:0),d=u(()=>e.imageId?`calc(100% - ${i.value}px - 24px)`:"100%");return{props:e,imageSize:i,infoWidth:d}}});function q(e,l,i,d,C,D){return g(),f(s,y({width:e.props.width,modelValue:e.props.modelValue},e.$attrs),{default:r(()=>[t(I,{wrap:!1,gap:"24px",height:"fill",align:"center-left"},{default:r(()=>[t(F,{width:e.infoWidth},{default:r(()=>[t(a,{font:"text-button"},{default:r(()=>[p(n(`${e.props.firstName} ${e.props.lastName}`),1)]),_:1}),t(a,{font:"text-overline"},{default:r(()=>[p(n(e.props.email),1)]),_:1}),t(a,{font:"text-overline"},{default:r(()=>[p(n(e.props.phoneNumber),1)]),_:1})]),_:1},8,["width"]),e.props.imageId?(g(),f(_,{key:0,imageId:e.props.imageId,width:e.imageSize},null,8,["imageId","width"])):U("",!0)]),_:1})]),_:1},16,["width","modelValue"])}const m=w($,[["render",q]]),Ie={title:"Shared/Components/Tiles/User",component:m,tags:["autodocs"],argTypes:{...V([s,v],m),...T(m)}},o={args:{firstName:"John",lastName:"Doe",email:"john.doe@example.com"},render:e=>({components:{FSUserTileUI:m},setup(){return{args:e}},template:`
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
