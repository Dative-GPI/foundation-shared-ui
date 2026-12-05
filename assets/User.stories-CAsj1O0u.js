import{ag as N,c as u,ah as w,ai as f,ak as r,m as y,ao as g,b as t,ap as p,aq as n,an as U}from"./iframe-NOOuIVJP.js";import{_}from"./FSImage-DyMRlqQX.js";import{_ as a}from"./FSSpan-D97HOzGb.js";import{F as s}from"./FSTile-45hhgRqR.js";import{F}from"./FSCol-DTvp4F8g.js";import{_ as I}from"./FSRow-CSBPuudd.js";import{u as b}from"./useBreakpoints-CfpCe0NK.js";import{a as T,b as V}from"./properties-Bh9z9y1n.js";import{_ as q}from"./FSCard-GHn5GFDo.js";import"./preload-helper-Dp1pzeXC.js";import"./FSImageUI-BvaDbFas.js";import"./FSLoader-DzclIPYn.js";import"./useColors-C6HoPENk.js";import"./css-D9NnPETD.js";import"./color-DOKUdgvp.js";import"./elevation-BvLzn9hC.js";import"./VImg-cYISC_l7.js";import"./rounded-qLpUP04I.js";import"./transition-CbLADWSe.js";import"./index-Cf2gz_yp.js";import"./useImages-DzqCkxsC.js";import"./composableFactory-CEV_0DGi.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CisiTwJd.js";import"./useSlots-CU67mdLL.js";import"./FSCheckbox-CYgt_ITW.js";import"./FSIcon-DFcSGj-g.js";import"./VIcon-C3YxqTUP.js";import"./size-Ct91e7g0.js";import"./useRules-D4-NOEXG.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-CXzYbwna.js";import"./VSelectionControl-Dg_MAgmr.js";import"./density-Df1sjp5q.js";import"./index-IJo9QhLB.js";import"./VLabel-DJLauuIs.js";import"./VInput-BxhlSq6N.js";import"./index-BS_pflUw.js";import"./FSRouterLink-DTf7F-eB.js";import"./VProgressCircular-DqV_n_Pr.js";import"./intersectionObserver-B0YJ_XsX.js";const v=N({name:"FSUserTileUI",components:{FSImage:_,FSSpan:a,FSTile:s,FSCol:F,FSRow:I},props:{imageId:{type:String,required:!1,default:null},width:{type:[Array,String,Number],required:!1,default:()=>[352,336]},firstName:{type:String,required:!0},lastName:{type:String,required:!0},email:{type:String,required:!0},phoneNumber:{type:String,required:!1,default:null},modelValue:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{isMobileSized:l}=b(),m=u(()=>e.imageId?l.value?90:100:0),d=u(()=>e.imageId?`calc(100% - ${m.value}px - 24px)`:"100%");return{props:e,imageSize:m,infoWidth:d}}});function $(e,l,m,d,C,k){return g(),f(s,y({width:e.props.width,modelValue:e.props.modelValue},e.$attrs),{default:r(()=>[t(I,{wrap:!1,gap:"24px",height:"fill",align:"center-left"},{default:r(()=>[t(F,{width:e.infoWidth},{default:r(()=>[t(a,{font:"text-button"},{default:r(()=>[p(n(`${e.props.firstName} ${e.props.lastName}`),1)]),_:1}),t(a,{font:"text-overline"},{default:r(()=>[p(n(e.props.email),1)]),_:1}),t(a,{font:"text-overline"},{default:r(()=>[p(n(e.props.phoneNumber),1)]),_:1})]),_:1},8,["width"]),e.props.imageId?(g(),f(_,{key:0,imageId:e.props.imageId,width:e.imageSize},null,8,["imageId","width"])):U("",!0)]),_:1})]),_:1},16,["width","modelValue"])}const i=w(v,[["render",$]]),Ie={title:"Shared/Components/Tiles/User",component:i,tags:["autodocs"],argTypes:{...V([s,q],i),...T(i)}},o={args:{firstName:"John",lastName:"Doe",email:"john.doe@example.com"},render:e=>({components:{FSUserTileUI:i},setup(){return{args:e}},template:`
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
