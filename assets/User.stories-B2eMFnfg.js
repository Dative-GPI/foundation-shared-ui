import{ad as T,c as d,ae as _,af as u,ah as r,m as w,al as f,am as g,b as t,an as p,ao as n,ak as U}from"./iframe-DGrE3sco.js";import{F as b}from"./FSImage-BgUtvRc0.js";import{_ as a}from"./FSSpan-C9ZQ8dZv.js";import{F}from"./FSTile-CW1_cCT1.js";import{F as $}from"./FSCol-B4lut_Yk.js";import{F as I}from"./FSRow-Ccnaq1UN.js";import{u as V}from"./useBreakpoints-ShZ6aliv.js";import{a as v,b as C}from"./properties-Qw-O9fbT.js";import{F as q}from"./FSCard-BNvHxZT9.js";import"./preload-helper-Dp1pzeXC.js";import"./FSImageUI-rzHXHdpm.js";import"./FSLoader-ofnKdx29.js";import"./useColors-aktergZq.js";import"./css-Bz4_iJT-.js";import"./color-DsfGJZ6Z.js";import"./elevation-B7lIuU2x.js";import"./VImg-DHf39lJ6.js";import"./rounded-D6dLEKrX.js";import"./transition-lEJicoeG.js";import"./index-CWr6aFMC.js";import"./useImages-NJ5T1qis.js";import"./composableFactory-B8Qo0fHg.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CTciF7P2.js";import"./useSlots-C5a0tuM-.js";import"./FSCheckbox-CgqEEmTd.js";import"./FSIcon-CR-ALsl0.js";import"./VIcon-B6Rfdn3W.js";import"./size-DTposuRR.js";import"./useRules-C5gkZ8R5.js";import"./VCheckboxBtn-BYMn3TcE.js";import"./VSelectionControl-C6Fjdpdq.js";import"./density-DyGLdfAA.js";import"./index-BzPQW7Tv.js";import"./VLabel-DEzKMAP_.js";import"./VInput-CmJbNFlQ.js";import"./index-CWwdxThY.js";import"./FSRouterLink-BA5iOh5w.js";import"./VProgressCircular-DMX7k46v.js";import"./intersectionObserver-R5_4huu0.js";const k=T({name:"FSUserTileUI",components:{FSImage:b,FSSpan:a,FSTile:F,FSCol:$,FSRow:I},props:{imageId:{type:String,required:!1,default:null},width:{type:[Array,String,Number],required:!1,default:()=>[352,336]},firstName:{type:String,required:!0},lastName:{type:String,required:!0},email:{type:String,required:!0},phoneNumber:{type:String,required:!1,default:null},modelValue:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{isMobileSized:s}=V(),i=d(()=>e.imageId?s.value?90:100:0),l=d(()=>e.imageId?`calc(100% - ${i.value}px - 24px)`:"100%");return{imageSize:i,infoWidth:l}}});function D(e,s,i,l,B,x){const N=f("FSImage"),y=f("FSTile");return g(),u(y,w({width:e.$props.width,modelValue:e.$props.modelValue},e.$attrs),{default:r(()=>[t(I,{wrap:!1,gap:"24px",height:"fill",align:"center-left"},{default:r(()=>[t($,{width:e.infoWidth},{default:r(()=>[t(a,{font:"text-button"},{default:r(()=>[p(n(`${e.$props.firstName} ${e.$props.lastName}`),1)]),_:1}),t(a,{font:"text-overline"},{default:r(()=>[p(n(e.$props.email),1)]),_:1}),t(a,{font:"text-overline"},{default:r(()=>[p(n(e.$props.phoneNumber),1)]),_:1})]),_:1},8,["width"]),e.$props.imageId?(g(),u(N,{key:0,imageId:e.$props.imageId,width:e.imageSize},null,8,["imageId","width"])):U("",!0)]),_:1})]),_:1},16,["width","modelValue"])}const m=_(k,[["render",D]]),ye={title:"Shared/Components/Tiles/User",component:m,tags:["autodocs"],argTypes:{...C([F,q],m),...v(m)}},o={args:{firstName:"John",lastName:"Doe",email:"john.doe@example.com"},render:e=>({components:{FSUserTileUI:m},setup(){return{args:e}},template:`
    <FSUserTileUI
      v-model="args.modelValue"
      v-bind="args"
    />`})},Te=["Default"];var c,S,h;o.parameters={...o.parameters,docs:{...(c=o.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
}`,...(h=(S=o.parameters)==null?void 0:S.docs)==null?void 0:h.source}}};export{o as Default,Te as __namedExportsOrder,ye as default};
