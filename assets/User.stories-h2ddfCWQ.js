import{aa as _,c as d,ag as w,ah as u,aj as r,m as U,an as f,ao as g,b as t,ap as p,aq as n,am as b}from"./iframe-DlyuLlRf.js";import{F as V}from"./FSImage-CIjApbRI.js";import{_ as a}from"./FSSpan-DCcJhXII.js";import{F}from"./FSTile-D1hlQUaP.js";import{F as I}from"./FSCol-CyS6Xbs4.js";import{F as N}from"./FSRow-Bf0_rEGm.js";import{u as v}from"./useBreakpoints-Bo7Vz9Lm.js";import{a as q,b as C}from"./properties-Qw-O9fbT.js";import{F as $}from"./FSCard-d-UG1ugV.js";import"./preload-helper-Dp1pzeXC.js";import"./FSImageUI-ClS-Pgwn.js";import"./FSLoader-C-W6Bz2o.js";import"./useColors-DM2uc4hv.js";import"./css-b9clbzqz.js";import"./color-Cc7hPuSA.js";import"./elevation-JLz0Qlkt.js";import"./VImg-BZ0w_P65.js";import"./rounded-D8D6MXVY.js";import"./transition-DHy3m992.js";import"./index-9C63Hyvt.js";import"./useImages-CfY4_wou.js";import"./composableFactory-BQZCttSA.js";import"./base-CmdGny12.js";import"./useAppAuthToken-ycIj4La3.js";import"./useSlots-BcMWqHgk.js";import"./FSCheckbox-CBr7kngP.js";import"./FSIcon-CkifHRCh.js";import"./VIcon-8GWb4HvZ.js";import"./size-BRtepytB.js";import"./useRules-YyaAnVFL.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-CMBtrcwJ.js";import"./VSelectionControl-D97FYtT4.js";import"./density-CYCKSToe.js";import"./index-udpLoWau.js";import"./VLabel-CHLyZ6U8.js";import"./VInput-DalkDNMl.js";import"./index-USpEXbTj.js";import"./FSRouterLink-EjJeIo1b.js";import"./VProgressCircular-CiEv4GLy.js";import"./intersectionObserver-CUWXNr_f.js";const D=_({name:"FSUserTileUI",components:{FSImage:V,FSSpan:a,FSTile:F,FSCol:I,FSRow:N},props:{imageId:{type:String,required:!1,default:null},width:{type:[Array,String,Number],required:!1,default:()=>[352,336]},firstName:{type:String,required:!0},lastName:{type:String,required:!0},email:{type:String,required:!0},phoneNumber:{type:String,required:!1,default:null},modelValue:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{isMobileSized:s}=v(),i=d(()=>e.imageId?s.value?90:100:0),l=d(()=>e.imageId?`calc(100% - ${i.value}px - 24px)`:"100%");return{props:e,imageSize:i,infoWidth:l}}});function k(e,s,i,l,B,j){const y=f("FSImage"),T=f("FSTile");return g(),u(T,U({width:e.props.width,modelValue:e.props.modelValue},e.$attrs),{default:r(()=>[t(N,{wrap:!1,gap:"24px",height:"fill",align:"center-left"},{default:r(()=>[t(I,{width:e.infoWidth},{default:r(()=>[t(a,{font:"text-button"},{default:r(()=>[p(n(`${e.props.firstName} ${e.props.lastName}`),1)]),_:1}),t(a,{font:"text-overline"},{default:r(()=>[p(n(e.props.email),1)]),_:1}),t(a,{font:"text-overline"},{default:r(()=>[p(n(e.props.phoneNumber),1)]),_:1})]),_:1},8,["width"]),e.props.imageId?(g(),u(y,{key:0,imageId:e.props.imageId,width:e.imageSize},null,8,["imageId","width"])):b("",!0)]),_:1})]),_:1},16,["width","modelValue"])}const m=w(D,[["render",k]]),_e={title:"Shared/Components/Tiles/User",component:m,tags:["autodocs"],argTypes:{...C([F,$],m),...q(m)}},o={args:{firstName:"John",lastName:"Doe",email:"john.doe@example.com"},render:e=>({components:{FSUserTileUI:m},setup(){return{args:e}},template:`
    <FSUserTileUI
      v-model="args.modelValue"
      v-bind="args"
    />`})},we=["Default"];var c,S,h;o.parameters={...o.parameters,docs:{...(c=o.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
}`,...(h=(S=o.parameters)==null?void 0:S.docs)==null?void 0:h.source}}};export{o as Default,we as __namedExportsOrder,_e as default};
