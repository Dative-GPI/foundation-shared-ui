import{ag as g,c,ah as h,ai as I,m as f,ao as E,s as S}from"./iframe-BH4-ANPI.js";import{_ as V}from"./FSButton-DJyeefwW.js";import{F as t}from"./FSEditImageUI-BtBJTrG1.js";import{u as _,a as b}from"./useImages-D2UVarp7.js";import{u as F}from"./useAppAuthToken-Bzl0hGiK.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRouterLink-E2Jh4vVX.js";import"./FSText-D6D59gb_.js";import"./useColors-b9iW5NUu.js";import"./useBreakpoints-C_4cc6EY.js";import"./useSlots-DXLDqfrS.js";import"./FSSpan-BL9yI-eD.js";import"./FSIcon-BychSWsL.js";import"./css-veo0I_SR.js";import"./VIcon-0QF0XkUq.js";import"./color-CVWm3h_d.js";import"./size-BHwM4Oob.js";import"./FSCard-BXDuTvED.js";import"./FSRow-CYsqV3ei.js";import"./VProgressCircular-C61OlY_a.js";import"./intersectionObserver-DaRZEz1_.js";import"./FSCol-DN5hATBE.js";import"./attrs-MHE5gvkP.js";import"./FSButtonRemoveMini-DtGwN2Kf.js";import"./useFiles-BB_ko4hu.js";import"./base-CmdGny12.js";import"./FSCardPlaceholder-DtOMsrRd.js";import"./FSImageUI-B_TMEzHp.js";import"./FSLoader-DQw6XwiG.js";import"./elevation-D74fCQWm.js";import"./VImg-CLc_QuuD.js";import"./rounded-Bn7wwJ26.js";import"./transition-DVqul4Lb.js";import"./index-TzuLTxkm.js";import"./composableFactory-C-_zaoeK.js";const U=g({name:"FSEditImage",components:{FSEditImageUI:t},props:{imageId:{type:String,required:!1,default:null}},emits:["update:imageId"],setup(e){const{get:a,entity:o}=_(),{authToken:n}=F(),i=c(()=>e.imageId?b(e.imageId,n.value):null);return{image:o,source:i,onError:()=>{e.imageId&&(console.error("Error loading image",e.imageId),a(e.imageId))}}}});function v(e,a,o,n,i,l){return E(),I(t,f({source:e.source,blurHash:e.image,onError:e.onError,"onUpdate:source":a[0]||(a[0]=u=>e.$emit("update:imageId",u))},e.$attrs),null,16,["source","blurHash","onError"])}const p=h(U,[["render",v]]);S();const{action:w}=__STORYBOOK_MODULE_ACTIONS__,de={title:"Shared/Components/EditImage/EditImage",component:p,parameters:{docs:{description:{component:"EditImage will fetch the image from Foundation API by asking the gateway."}}},subcomponents:{FSEditImageUI:t},tags:["autodocs"],argTypes:{variant:{control:"select",options:["standard","full"]},"onUpdate:modelValue":{action:"update:modelValue"}}},r={args:{imageId:"1",modelValue:null,height:96,width:96,label:"Edit Image",variant:"standard",hideHeader:!1,required:!1,"onUpdate:modelValue":w("onUpdate:modelValue")},render:e=>({components:{FSEditImage:p,FSButton:V},props:Object.keys(e),setup(){return{args:e}},template:`
      <FSEditImage 
        :imageId="args.imageId"
        :height="args.height"
        :width="args.width"
        :label="args.label"
        :variant="args.variant"
        :hideHeader="args.hideHeader"
        :required="args.required"
        v-model="args.modelValue"
        @update:modelValue="args['onUpdate:modelValue']"
      />`})},se=["Default"];var m,d,s;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    imageId: "1",
    modelValue: null,
    height: 96,
    width: 96,
    label: 'Edit Image',
    variant: 'standard',
    hideHeader: false,
    required: false,
    "onUpdate:modelValue": action("onUpdate:modelValue")
  },
  render: (args) => ({
    components: { FSEditImage, FSButton },
    props: Object.keys(args),
    setup() {
      return { args };
    },
    template: \`
      <FSEditImage 
        :imageId="args.imageId"
        :height="args.height"
        :width="args.width"
        :label="args.label"
        :variant="args.variant"
        :hideHeader="args.hideHeader"
        :required="args.required"
        v-model="args.modelValue"
        @update:modelValue="args['onUpdate:modelValue']"
      />\`
  })
}`,...(s=(d=r.parameters)==null?void 0:d.docs)==null?void 0:s.source}}};export{r as Default,se as __namedExportsOrder,de as default};
