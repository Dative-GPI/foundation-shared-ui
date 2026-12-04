import{aa as y,c as u,ag as w,ah as f,aj as r,m as U,an as g,b as t,ao as p,ap as s,am as b}from"./iframe-D8phHAxG.js";import{F}from"./FSImage-Cksxr9_k.js";import{_ as a}from"./FSSpan-5deBeXaD.js";import{F as n}from"./FSTile-v4On63MG.js";import{F as N}from"./FSCol-BbYZQNrG.js";import{F as I}from"./FSRow-DNEYkt72.js";import{u as T}from"./useBreakpoints-8x5inhSQ.js";import{a as V,b as v}from"./properties-Qw-O9fbT.js";import{F as _}from"./FSCard-D6zrEzCn.js";import"./preload-helper-Dp1pzeXC.js";import"./FSImageUI-FAFw-rp7.js";import"./FSLoader-lKGC1SNL.js";import"./useColors-DVdtQ7FF.js";import"./css-6AmbDtvG.js";import"./color-B7y0ijVh.js";import"./elevation-HIVNgnQq.js";import"./VImg-D-mh1uH4.js";import"./rounded-ClCisKvx.js";import"./transition-zBH6gLA1.js";import"./index-C-jEX435.js";import"./useImages-Cz2ykX5M.js";import"./composableFactory-CmxYIqxe.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BOlK338C.js";import"./useSlots-BbVg3zx4.js";import"./FSCheckbox-B1rqAk5J.js";import"./FSIcon-CZJwt2jm.js";import"./VIcon-CVN2DWbN.js";import"./size-uXDBcgdp.js";import"./useRules-CfCmZpMj.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-S_5wUNet.js";import"./VSelectionControl-BGj84Yk7.js";import"./density-D6dIbi6y.js";import"./index-Deb6ziTb.js";import"./VLabel-De0wznIc.js";import"./VInput-CqaP9v1g.js";import"./index-DjGoTPr7.js";import"./FSRouterLink-BSVYE6Pe.js";import"./VProgressCircular-BFtFwPSB.js";import"./intersectionObserver-BzXSzSP9.js";const $=y({name:"FSUserTileUI",components:{FSImage:F,FSSpan:a,FSTile:n,FSCol:N,FSRow:I},props:{imageId:{type:String,required:!1,default:null},width:{type:[Array,String,Number],required:!1,default:()=>[352,336]},firstName:{type:String,required:!0},lastName:{type:String,required:!0},email:{type:String,required:!0},phoneNumber:{type:String,required:!1,default:null},modelValue:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{isMobileSized:l}=T(),m=u(()=>e.imageId?l.value?90:100:0),d=u(()=>e.imageId?`calc(100% - ${m.value}px - 24px)`:"100%");return{props:e,imageSize:m,infoWidth:d}}});function q(e,l,m,d,C,D){return g(),f(n,U({width:e.props.width,modelValue:e.props.modelValue},e.$attrs),{default:r(()=>[t(I,{wrap:!1,gap:"24px",height:"fill",align:"center-left"},{default:r(()=>[t(N,{width:e.infoWidth},{default:r(()=>[t(a,{font:"text-button"},{default:r(()=>[p(s(`${e.props.firstName} ${e.props.lastName}`),1)]),_:1}),t(a,{font:"text-overline"},{default:r(()=>[p(s(e.props.email),1)]),_:1}),t(a,{font:"text-overline"},{default:r(()=>[p(s(e.props.phoneNumber),1)]),_:1})]),_:1},8,["width"]),e.props.imageId?(g(),f(F,{key:0,imageId:e.props.imageId,width:e.imageSize},null,8,["imageId","width"])):b("",!0)]),_:1})]),_:1},16,["width","modelValue"])}const i=w($,[["render",q]]),Ie={title:"Shared/Components/Tiles/User",component:i,tags:["autodocs"],argTypes:{...v([n,_],i),...V(i)}},o={args:{firstName:"John",lastName:"Doe",email:"john.doe@example.com"},render:e=>({components:{FSUserTileUI:i},setup(){return{args:e}},template:`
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
