import{ag as N,c as u,ah as w,ai as f,ak as r,m as y,ao as g,b as t,ap as p,aq as n,an as U}from"./iframe-DbScePhi.js";import{_}from"./FSImage-DAO3kzso.js";import{_ as a}from"./FSSpan-BessVZtE.js";import{F as s}from"./FSTile-CGg4UyhI.js";import{F}from"./FSCol-CKZq2EvR.js";import{_ as I}from"./FSRow-KxCttluq.js";import{u as b}from"./useBreakpoints-CRuIxWVI.js";import{a as T,b as V}from"./properties-Bh9z9y1n.js";import{_ as q}from"./FSCard-BBWKVJLI.js";import"./preload-helper-Dp1pzeXC.js";import"./FSImageUI-DiCEZ5-F.js";import"./FSLoader-CwWJAzCZ.js";import"./useColors-DZetX1di.js";import"./css-DFC7C-8P.js";import"./color-C3mQ4Jzq.js";import"./elevation-BrfciMWJ.js";import"./VImg-DyQAr-SV.js";import"./rounded-lfFEd5Ga.js";import"./transition-DsZ9EWaT.js";import"./index-BZ2Mj75K.js";import"./useImages-QOcaEGA-.js";import"./composableFactory-P9GjfhWc.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BZFx7vc7.js";import"./useSlots-B0rU1NU8.js";import"./FSCheckbox-BSVS-zvf.js";import"./FSIcon-wxqPtTHy.js";import"./VIcon-De6Wyq1X.js";import"./size-Dkp-BpgF.js";import"./useRules-Cw6e8bKE.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-CN8MxMVC.js";import"./VSelectionControl-C1HjXDoT.js";import"./density-DMBPOIZc.js";import"./index-loGY-G00.js";import"./VLabel-DrK9rMMS.js";import"./VInput-DVgxgI8E.js";import"./index-BdAzZl9u.js";import"./FSRouterLink-TpoWe-yy.js";import"./VProgressCircular-CAc1zZbz.js";import"./intersectionObserver-ze4CBjuC.js";const v=N({name:"FSUserTileUI",components:{FSImage:_,FSSpan:a,FSTile:s,FSCol:F,FSRow:I},props:{imageId:{type:String,required:!1,default:null},width:{type:[Array,String,Number],required:!1,default:()=>[352,336]},firstName:{type:String,required:!0},lastName:{type:String,required:!0},email:{type:String,required:!0},phoneNumber:{type:String,required:!1,default:null},modelValue:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{isMobileSized:l}=b(),m=u(()=>e.imageId?l.value?90:100:0),d=u(()=>e.imageId?`calc(100% - ${m.value}px - 24px)`:"100%");return{props:e,imageSize:m,infoWidth:d}}});function $(e,l,m,d,C,k){return g(),f(s,y({width:e.props.width,modelValue:e.props.modelValue},e.$attrs),{default:r(()=>[t(I,{wrap:!1,gap:"24px",height:"fill",align:"center-left"},{default:r(()=>[t(F,{width:e.infoWidth},{default:r(()=>[t(a,{font:"text-button"},{default:r(()=>[p(n(`${e.props.firstName} ${e.props.lastName}`),1)]),_:1}),t(a,{font:"text-overline"},{default:r(()=>[p(n(e.props.email),1)]),_:1}),t(a,{font:"text-overline"},{default:r(()=>[p(n(e.props.phoneNumber),1)]),_:1})]),_:1},8,["width"]),e.props.imageId?(g(),f(_,{key:0,imageId:e.props.imageId,width:e.imageSize},null,8,["imageId","width"])):U("",!0)]),_:1})]),_:1},16,["width","modelValue"])}const i=w(v,[["render",$]]),Ie={title:"Shared/Components/Tiles/User",component:i,tags:["autodocs"],argTypes:{...V([s,q],i),...T(i)}},o={args:{firstName:"John",lastName:"Doe",email:"john.doe@example.com"},render:e=>({components:{FSUserTileUI:i},setup(){return{args:e}},template:`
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
