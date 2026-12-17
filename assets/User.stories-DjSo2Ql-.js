import{af as N,c as u,ak as w,al as f,an as r,m as y,ar as g,b as t,as as p,at as n,aq as U}from"./iframe-B2tmmtrZ.js";import{_}from"./FSImage-C5W0vTT8.js";import{_ as a}from"./FSSpan-TFmrMckI.js";import{F as s}from"./FSTile-BNHT3MDw.js";import{F}from"./FSCol-BZAyVGY5.js";import{_ as I}from"./FSRow-D6vQm9fv.js";import{u as b}from"./useBreakpoints-BgKkZEs2.js";import{a as T,b as V}from"./properties-BMq2UD_t.js";import{_ as q}from"./FSCard-DYwToATe.js";import"./preload-helper-Dp1pzeXC.js";import"./FSImageUI-DiODbibW.js";import"./FSLoader-BXQ5aJwA.js";import"./useColors-CjOonG2V.js";import"./css-CxUcJr3i.js";import"./color-e2DXD-Yc.js";import"./elevation-DWJKMoZ7.js";import"./VImg-Dvfij_oL.js";import"./rounded-B7yX6N47.js";import"./transition-DaW3Ir8g.js";import"./index-C2k4QwqR.js";import"./useImages-BqPF1--l.js";import"./composableFactory-63nSY6qm.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DaMCK_pC.js";import"./useSlots-DjUAJY28.js";import"./FSCheckbox-x2EOW7iB.js";import"./FSIcon-NesiT0Qb.js";import"./VIcon-CL07pHB2.js";import"./size-IRir-LdZ.js";import"./useRules-0auqTLxy.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-BjqlMOF8.js";import"./VSelectionControl-DGtVOC7r.js";import"./density-B3qsT9f1.js";import"./index-D_wKekIb.js";import"./VLabel-Bp3pqAvw.js";import"./VInput-BF5cV1lj.js";import"./index-D3lThSxs.js";import"./FSRouterLink-DeouOJ8A.js";import"./VProgressCircular-B96aqRDH.js";import"./intersectionObserver-BrlPWFk0.js";const v=N({name:"FSUserTileUI",components:{FSImage:_,FSSpan:a,FSTile:s,FSCol:F,FSRow:I},props:{imageId:{type:String,required:!1,default:null},width:{type:[Array,String,Number],required:!1,default:()=>[352,336]},firstName:{type:String,required:!0},lastName:{type:String,required:!0},email:{type:String,required:!0},phoneNumber:{type:String,required:!1,default:null},modelValue:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{isMobileSized:l}=b(),i=u(()=>e.imageId?l.value?90:100:0),d=u(()=>e.imageId?`calc(100% - ${i.value}px - 24px)`:"100%");return{props:e,imageSize:i,infoWidth:d}}});function $(e,l,i,d,C,k){return g(),f(s,y({width:e.props.width,modelValue:e.props.modelValue},e.$attrs),{default:r(()=>[t(I,{wrap:!1,gap:"24px",height:"fill",align:"center-left"},{default:r(()=>[t(F,{width:e.infoWidth},{default:r(()=>[t(a,{font:"text-button"},{default:r(()=>[p(n(`${e.props.firstName} ${e.props.lastName}`),1)]),_:1}),t(a,{font:"text-overline"},{default:r(()=>[p(n(e.props.email),1)]),_:1}),t(a,{font:"text-overline"},{default:r(()=>[p(n(e.props.phoneNumber),1)]),_:1})]),_:1},8,["width"]),e.props.imageId?(g(),f(_,{key:0,imageId:e.props.imageId,width:e.imageSize},null,8,["imageId","width"])):U("",!0)]),_:1})]),_:1},16,["width","modelValue"])}const m=w(v,[["render",$]]),Ie={title:"Shared/Components/Tiles/User",component:m,tags:["autodocs"],argTypes:{...V([s,q],m),...T(m)}},o={args:{firstName:"John",lastName:"Doe",email:"john.doe@example.com"},render:e=>({components:{FSUserTileUI:m},setup(){return{args:e}},template:`
    <FSUserTileUI
      v-model="args.modelValue"
      v-bind="args"
    />`})},Ne=["Default"];var c,S,h;o.parameters={...o.parameters,docs:{...(c=o.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com"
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
