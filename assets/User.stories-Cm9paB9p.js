import{ad as T,c as d,ae as _,af as u,ah as r,m as w,al as f,am as g,b as t,an as p,ao as n,ak as U}from"./iframe-DXtIDDGi.js";import{F as b}from"./FSImage-CAkssBKK.js";import{_ as a}from"./FSSpan-Bp9Bjgpc.js";import{F}from"./FSTile-jSQqY7e2.js";import{F as $}from"./FSCol-Xbj7V-5e.js";import{F as I}from"./FSRow-BXvpFw5b.js";import{u as V}from"./useBreakpoints-NU2m1vFX.js";import{a as v,b as C}from"./properties-Qw-O9fbT.js";import{F as q}from"./FSCard-C4Y7iaLs.js";import"./preload-helper-Dp1pzeXC.js";import"./FSImageUI-C_gZhTtO.js";import"./FSLoader-BTXtLmr3.js";import"./useColors-DbidNPa-.js";import"./css-J5INed-7.js";import"./color-CiZNKEHW.js";import"./elevation-BvyDh-WW.js";import"./VImg-D62Dk3q8.js";import"./rounded-CS5t-qw8.js";import"./transition-9tt8Ko_E.js";import"./index-Cb9y5HRs.js";import"./useImages-NPpbNHzx.js";import"./composableFactory-BFCuaLUG.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BVY363Lb.js";import"./useSlots-DAYNJ7Da.js";import"./FSCheckbox-B9B1ZIkD.js";import"./FSIcon-DgFNltrl.js";import"./VIcon-CWz0YBAd.js";import"./size-BYy0uziP.js";import"./useRules-A47m6nC8.js";import"./VCheckboxBtn-C0FTrVqY.js";import"./VSelectionControl-ByepaX_0.js";import"./density-DjRrwrpK.js";import"./index-Dphu82nd.js";import"./VLabel-rvESlPiW.js";import"./VInput-B-gvObcH.js";import"./index-KqrmgjWc.js";import"./FSRouterLink-CJmS8FXl.js";import"./VProgressCircular-C78jtxRu.js";import"./intersectionObserver-DE_1t0jw.js";const k=T({name:"FSUserTileUI",components:{FSImage:b,FSSpan:a,FSTile:F,FSCol:$,FSRow:I},props:{imageId:{type:String,required:!1,default:null},width:{type:[Array,String,Number],required:!1,default:()=>[352,336]},firstName:{type:String,required:!0},lastName:{type:String,required:!0},email:{type:String,required:!0},phoneNumber:{type:String,required:!1,default:null},modelValue:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{isMobileSized:s}=V(),i=d(()=>e.imageId?s.value?90:100:0),l=d(()=>e.imageId?`calc(100% - ${i.value}px - 24px)`:"100%");return{imageSize:i,infoWidth:l}}});function D(e,s,i,l,B,x){const N=f("FSImage"),y=f("FSTile");return g(),u(y,w({width:e.$props.width,modelValue:e.$props.modelValue},e.$attrs),{default:r(()=>[t(I,{wrap:!1,gap:"24px",height:"fill",align:"center-left"},{default:r(()=>[t($,{width:e.infoWidth},{default:r(()=>[t(a,{font:"text-button"},{default:r(()=>[p(n(`${e.$props.firstName} ${e.$props.lastName}`),1)]),_:1}),t(a,{font:"text-overline"},{default:r(()=>[p(n(e.$props.email),1)]),_:1}),t(a,{font:"text-overline"},{default:r(()=>[p(n(e.$props.phoneNumber),1)]),_:1})]),_:1},8,["width"]),e.$props.imageId?(g(),u(N,{key:0,imageId:e.$props.imageId,width:e.imageSize},null,8,["imageId","width"])):U("",!0)]),_:1})]),_:1},16,["width","modelValue"])}const m=_(k,[["render",D]]),ye={title:"Shared/Components/Tiles/User",component:m,tags:["autodocs"],argTypes:{...C([F,q],m),...v(m)}},o={args:{firstName:"John",lastName:"Doe",email:"john.doe@example.com"},render:e=>({components:{FSUserTileUI:m},setup(){return{args:e}},template:`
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
