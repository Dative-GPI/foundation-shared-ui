import{ag as N,c as u,al as w,am as f,ao as r,m as y,as as g,b as t,at as p,au as n,ar as U}from"./iframe-CkBeCRg1.js";import{_}from"./FSImage-aOXe8exT.js";import{_ as a}from"./FSSpan-DBfiF-xO.js";import{F as s}from"./FSTile-DdDCeKXQ.js";import{F}from"./FSCol-DuxGvjN4.js";import{_ as I}from"./FSRow-pvQOH7xM.js";import{u as b}from"./useBreakpoints-BTX2vj2k.js";import{a as T,b as V}from"./properties-BMq2UD_t.js";import{_ as v}from"./FSCard-B4zJhfCb.js";import"./preload-helper-Dp1pzeXC.js";import"./FSImageUI-Dblg55ql.js";import"./FSLoader-KN3S_Lf-.js";import"./useColors-DXDGzb1e.js";import"./css-BsKJOKfv.js";import"./color-Ct6aOhJY.js";import"./elevation-CKTqC80q.js";import"./VImg-iqPmkQz6.js";import"./rounded-5pa_Yr3u.js";import"./transition-DIJeF4Y_.js";import"./index-Dc-Krd6_.js";import"./useImages-DC15DTlR.js";import"./composableFactory-Cf8i2qw1.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CaGxWAHu.js";import"./useSlots-BabiXxuS.js";import"./useTextFonts-JIGyrvfD.js";import"./FSCheckbox-C3rMB51p.js";import"./FSIcon-rdcTBtW6.js";import"./VIcon-Ctu31ROp.js";import"./size-DKGPRplY.js";import"./useRules-C3IZK6GJ.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-C-uPAjlR.js";import"./VSelectionControl-kxhMmzbM.js";import"./density-CmXovJGs.js";import"./index-CnZgQ0jw.js";import"./VLabel-fAt9ms3k.js";import"./VInput-CStiaVpG.js";import"./index-CDns08Hh.js";import"./FSRouterLink-CsvEWju6.js";import"./VProgressCircular-BU66BvjH.js";import"./intersectionObserver-CbgPjvW6.js";const $=N({name:"FSUserTileUI",components:{FSImage:_,FSSpan:a,FSTile:s,FSCol:F,FSRow:I},props:{imageId:{type:String,required:!1,default:null},width:{type:[Array,String,Number],required:!1,default:()=>[352,336]},firstName:{type:String,required:!0},lastName:{type:String,required:!0},email:{type:String,required:!0},phoneNumber:{type:String,required:!1,default:null},modelValue:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{isMobileSized:l}=b(),i=u(()=>e.imageId?l.value?90:100:0),d=u(()=>e.imageId?`calc(100% - ${i.value}px - 24px)`:"100%");return{props:e,imageSize:i,infoWidth:d}}});function q(e,l,i,d,C,D){return g(),f(s,y({width:e.props.width,modelValue:e.props.modelValue},e.$attrs),{default:r(()=>[t(I,{wrap:!1,gap:"24px",height:"fill",align:"center-left"},{default:r(()=>[t(F,{width:e.infoWidth},{default:r(()=>[t(a,{font:"text-button"},{default:r(()=>[p(n(`${e.props.firstName} ${e.props.lastName}`),1)]),_:1}),t(a,{font:"text-overline"},{default:r(()=>[p(n(e.props.email),1)]),_:1}),t(a,{font:"text-overline"},{default:r(()=>[p(n(e.props.phoneNumber),1)]),_:1})]),_:1},8,["width"]),e.props.imageId?(g(),f(_,{key:0,imageId:e.props.imageId,width:e.imageSize},null,8,["imageId","width"])):U("",!0)]),_:1})]),_:1},16,["width","modelValue"])}const m=w($,[["render",q]]),Ne={title:"Shared/Components/Tiles/User",component:m,tags:["autodocs"],argTypes:{...V([s,v],m),...T(m)}},o={args:{firstName:"John",lastName:"Doe",email:"john.doe@example.com"},render:e=>({components:{FSUserTileUI:m},setup(){return{args:e}},template:`
    <FSUserTileUI
      v-model="args.modelValue"
      v-bind="args"
    />`})},we=["Default"];var c,S,h;o.parameters={...o.parameters,docs:{...(c=o.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
}`,...(h=(S=o.parameters)==null?void 0:S.docs)==null?void 0:h.source}}};export{o as Default,we as __namedExportsOrder,Ne as default};
