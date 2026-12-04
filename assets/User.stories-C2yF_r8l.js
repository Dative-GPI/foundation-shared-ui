import{aa as y,c as u,ag as w,ah as f,aj as r,m as U,an as g,b as t,ao as p,ap as s,am as b}from"./iframe-B-aTjdgU.js";import{F}from"./FSImage-Cp34fl0m.js";import{_ as a}from"./FSSpan-C0hD_rtU.js";import{F as n}from"./FSTile-CHSlCXv8.js";import{F as N}from"./FSCol-CbFaK-Y1.js";import{F as I}from"./FSRow-CA_gLnG8.js";import{u as T}from"./useBreakpoints-BUlwDCMl.js";import{a as V,b as v}from"./properties-Qw-O9fbT.js";import{F as _}from"./FSCard-BZg6SCzt.js";import"./preload-helper-Dp1pzeXC.js";import"./FSImageUI-BG-m5gxK.js";import"./FSLoader-DZ-LUQqf.js";import"./useColors-CjhsT2PJ.js";import"./css-B_AZAk4r.js";import"./color-CmU1hPGL.js";import"./elevation-CvGBrAyr.js";import"./VImg-PXy5QiD8.js";import"./rounded-Da_MCWre.js";import"./transition-6b1RHmDX.js";import"./index-X_8bFy3h.js";import"./useImages-CfGbAlVp.js";import"./composableFactory-Cvrq7u9E.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DBUnenEz.js";import"./useSlots-BVnWFlln.js";import"./FSCheckbox-DFocgNdJ.js";import"./FSIcon-kYxhQpBa.js";import"./VIcon-pB5lRje4.js";import"./size-DBAVtyfh.js";import"./useRules-JJhMymbD.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-DpcavDsw.js";import"./VSelectionControl-DDcQOR_-.js";import"./density-CdvoM63E.js";import"./index-CE-Aj58t.js";import"./VLabel-B-9cqiXH.js";import"./VInput-D4_Ml9uG.js";import"./index-DFnmWODV.js";import"./FSRouterLink-qMGg9vPi.js";import"./VProgressCircular-BVXw5LOz.js";import"./intersectionObserver-DeAXVn_K.js";const $=y({name:"FSUserTileUI",components:{FSImage:F,FSSpan:a,FSTile:n,FSCol:N,FSRow:I},props:{imageId:{type:String,required:!1,default:null},width:{type:[Array,String,Number],required:!1,default:()=>[352,336]},firstName:{type:String,required:!0},lastName:{type:String,required:!0},email:{type:String,required:!0},phoneNumber:{type:String,required:!1,default:null},modelValue:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{isMobileSized:l}=T(),m=u(()=>e.imageId?l.value?90:100:0),d=u(()=>e.imageId?`calc(100% - ${m.value}px - 24px)`:"100%");return{props:e,imageSize:m,infoWidth:d}}});function q(e,l,m,d,C,D){return g(),f(n,U({width:e.props.width,modelValue:e.props.modelValue},e.$attrs),{default:r(()=>[t(I,{wrap:!1,gap:"24px",height:"fill",align:"center-left"},{default:r(()=>[t(N,{width:e.infoWidth},{default:r(()=>[t(a,{font:"text-button"},{default:r(()=>[p(s(`${e.props.firstName} ${e.props.lastName}`),1)]),_:1}),t(a,{font:"text-overline"},{default:r(()=>[p(s(e.props.email),1)]),_:1}),t(a,{font:"text-overline"},{default:r(()=>[p(s(e.props.phoneNumber),1)]),_:1})]),_:1},8,["width"]),e.props.imageId?(g(),f(F,{key:0,imageId:e.props.imageId,width:e.imageSize},null,8,["imageId","width"])):b("",!0)]),_:1})]),_:1},16,["width","modelValue"])}const i=w($,[["render",q]]),Ie={title:"Shared/Components/Tiles/User",component:i,tags:["autodocs"],argTypes:{...v([n,_],i),...V(i)}},o={args:{firstName:"John",lastName:"Doe",email:"john.doe@example.com"},render:e=>({components:{FSUserTileUI:i},setup(){return{args:e}},template:`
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
