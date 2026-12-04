import{ad as T,c as d,ae as _,af as u,ah as r,m as w,al as f,am as g,b as t,an as p,ao as n,ak as U}from"./iframe-BA_5j3Yx.js";import{F as b}from"./FSImage-DxHm_23s.js";import{_ as a}from"./FSSpan-B4FaiMu-.js";import{F}from"./FSTile-BhscJEnC.js";import{F as $}from"./FSCol-DsQBcOF1.js";import{F as I}from"./FSRow-DXg4tkDj.js";import{u as V}from"./useBreakpoints-D9vy3l3Y.js";import{a as v,b as C}from"./properties-Qw-O9fbT.js";import{F as q}from"./FSCard-lj7OQw6v.js";import"./preload-helper-Dp1pzeXC.js";import"./FSImageUI-DgYYMmJh.js";import"./FSLoader-B5BUhDEP.js";import"./useColors-DoMEMiiA.js";import"./css-BG3pk8St.js";import"./color-D0naL10Y.js";import"./elevation-ElXkXt10.js";import"./VImg-NchEJ6yF.js";import"./rounded-FgSGa9rN.js";import"./transition-D8CuXEPr.js";import"./index-B8NMjeEA.js";import"./useImages-aekmuIAw.js";import"./composableFactory-dL1w0j3x.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BVH0TQsE.js";import"./useSlots-198ZAz2t.js";import"./FSCheckbox-f3s3G2KI.js";import"./FSIcon-VHWSg40z.js";import"./VIcon-cOSes0AN.js";import"./size-CIMC8sfB.js";import"./useRules-ilGMijOd.js";import"./VCheckboxBtn-CMcM03Ph.js";import"./VSelectionControl-0IHuryyM.js";import"./density-CwoznOpw.js";import"./index-CMzvHKHp.js";import"./VLabel-ClZrJ-dm.js";import"./VInput-PIBurckS.js";import"./index-BKzF_qPE.js";import"./FSRouterLink-BYy7ekAH.js";import"./VProgressCircular-C_aG1KR6.js";import"./intersectionObserver-BPbDnlb2.js";const k=T({name:"FSUserTileUI",components:{FSImage:b,FSSpan:a,FSTile:F,FSCol:$,FSRow:I},props:{imageId:{type:String,required:!1,default:null},width:{type:[Array,String,Number],required:!1,default:()=>[352,336]},firstName:{type:String,required:!0},lastName:{type:String,required:!0},email:{type:String,required:!0},phoneNumber:{type:String,required:!1,default:null},modelValue:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{isMobileSized:s}=V(),i=d(()=>e.imageId?s.value?90:100:0),l=d(()=>e.imageId?`calc(100% - ${i.value}px - 24px)`:"100%");return{imageSize:i,infoWidth:l}}});function D(e,s,i,l,B,x){const N=f("FSImage"),y=f("FSTile");return g(),u(y,w({width:e.$props.width,modelValue:e.$props.modelValue},e.$attrs),{default:r(()=>[t(I,{wrap:!1,gap:"24px",height:"fill",align:"center-left"},{default:r(()=>[t($,{width:e.infoWidth},{default:r(()=>[t(a,{font:"text-button"},{default:r(()=>[p(n(`${e.$props.firstName} ${e.$props.lastName}`),1)]),_:1}),t(a,{font:"text-overline"},{default:r(()=>[p(n(e.$props.email),1)]),_:1}),t(a,{font:"text-overline"},{default:r(()=>[p(n(e.$props.phoneNumber),1)]),_:1})]),_:1},8,["width"]),e.$props.imageId?(g(),u(N,{key:0,imageId:e.$props.imageId,width:e.imageSize},null,8,["imageId","width"])):U("",!0)]),_:1})]),_:1},16,["width","modelValue"])}const m=_(k,[["render",D]]),ye={title:"Shared/Components/Tiles/User",component:m,tags:["autodocs"],argTypes:{...C([F,q],m),...v(m)}},o={args:{firstName:"John",lastName:"Doe",email:"john.doe@example.com"},render:e=>({components:{FSUserTileUI:m},setup(){return{args:e}},template:`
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
