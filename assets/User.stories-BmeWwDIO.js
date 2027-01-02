import{ai as N,c as u,an as w,ao as f,aq as r,m as y,au as g,b as t,av as p,aw as n,at as U}from"./iframe-BZsqeLBb.js";import{_}from"./FSImage-DBzHUe-e.js";import{_ as a}from"./FSSpan-DTzyEGSz.js";import{F as s}from"./FSTile-CrSdrGDx.js";import{F}from"./FSCol-8MuK0pJp.js";import{_ as I}from"./FSRow-vPS4VLa_.js";import{u as b}from"./useBreakpoints-Bqv-NghI.js";import{a as T,b as V}from"./properties-BMq2UD_t.js";import{_ as v}from"./FSCard-CncrDUIk.js";import"./preload-helper-Dp1pzeXC.js";import"./FSImageUI-CuY6qEyF.js";import"./useEagerImages-av7ABuOg.js";import"./FSLoader-BpOhitlN.js";import"./useColors-DeJ_VLVt.js";import"./css-BAeeQ7f6.js";import"./color-BCnpn5Lp.js";import"./elevation-Bw2bGvmO.js";import"./VImg-BIJCW5vd.js";import"./rounded-CFzkBKl-.js";import"./transition-C0CBrYGi.js";import"./index-CZwCX5d2.js";import"./useImages-CtnURD3T.js";import"./composableFactory-BIR6QH2K.js";import"./base-CmdGny12.js";import"./useAppAuthToken-tkfzcn-n.js";import"./useSlots-DHV7VP0K.js";import"./useTextFonts-BkQTNUH_.js";import"./FSCheckbox-DMLQo9QW.js";import"./FSIcon-DWZ01_in.js";import"./VIcon-Ca1xMDHy.js";import"./size-CEsXzqhL.js";import"./useRules-plm0XYDq.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-deBcOVCS.js";import"./VSelectionControl-Dch71dLt.js";import"./density-C-i1mD14.js";import"./index-vtpbm-lE.js";import"./VLabel-C_FSsjRk.js";import"./VInput-BjY9aN0e.js";import"./index-CcIoK1Hz.js";import"./FSRouterLink-CMJTjIuI.js";import"./VProgressCircular-D8NyXSEG.js";import"./intersectionObserver-jHE1q2RO.js";const q=N({name:"FSUserTileUI",components:{FSImage:_,FSSpan:a,FSTile:s,FSCol:F,FSRow:I},props:{imageId:{type:String,required:!1,default:null},width:{type:[Array,String,Number],required:!1,default:()=>[352,336]},firstName:{type:String,required:!0},lastName:{type:String,required:!0},email:{type:String,required:!0},phoneNumber:{type:String,required:!1,default:null},modelValue:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{isMobileSized:l}=b(),m=u(()=>e.imageId?l.value?90:100:0),d=u(()=>e.imageId?`calc(100% - ${m.value}px - 24px)`:"100%");return{props:e,imageSize:m,infoWidth:d}}});function $(e,l,m,d,C,D){return g(),f(s,y({width:e.props.width,modelValue:e.props.modelValue},e.$attrs),{default:r(()=>[t(I,{wrap:!1,gap:"24px",height:"fill",align:"center-left"},{default:r(()=>[t(F,{width:e.infoWidth},{default:r(()=>[t(a,{font:"text-button"},{default:r(()=>[p(n(`${e.props.firstName} ${e.props.lastName}`),1)]),_:1}),t(a,{font:"text-overline"},{default:r(()=>[p(n(e.props.email),1)]),_:1}),t(a,{font:"text-overline"},{default:r(()=>[p(n(e.props.phoneNumber),1)]),_:1})]),_:1},8,["width"]),e.props.imageId?(g(),f(_,{key:0,imageId:e.props.imageId,width:e.imageSize},null,8,["imageId","width"])):U("",!0)]),_:1})]),_:1},16,["width","modelValue"])}const i=w(q,[["render",$]]),we={title:"Shared/Components/Tiles/User",component:i,tags:["autodocs"],argTypes:{...V([s,v],i),...T(i)}},o={args:{firstName:"John",lastName:"Doe",email:"john.doe@example.com"},render:e=>({components:{FSUserTileUI:i},setup(){return{args:e}},template:`
    <FSUserTileUI
      v-model="args.modelValue"
      v-bind="args"
    />`})},ye=["Default"];var c,S,h;o.parameters={...o.parameters,docs:{...(c=o.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
}`,...(h=(S=o.parameters)==null?void 0:S.docs)==null?void 0:h.source}}};export{o as Default,ye as __namedExportsOrder,we as default};
