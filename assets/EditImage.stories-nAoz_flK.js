import{ag as g,c,al as h,am as I,m as f,as as E,s as S}from"./iframe-B4pK-IKK.js";import{_ as V}from"./FSButton-CP8xiyWj.js";import{F as t}from"./FSEditImageUI-Cf4zsbhP.js";import{u as _,a as b}from"./useImages-hdLVlWpQ.js";import{u as F}from"./useAppAuthToken-BSTltWay.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRouterLink-MniU8QuP.js";import"./FSText-BKQzWpfn.js";import"./useColors-mqfpXsmO.js";import"./useSlots-_vXim9Ks.js";import"./useTextFonts-yUQu_fel.js";import"./useBreakpoints-CU-rq_Bp.js";import"./FSSpan-D__xtPXl.js";import"./FSIcon-fd8zgc1y.js";import"./css-DJb9Hz50.js";import"./VIcon-B_ynWHT8.js";import"./color-CYSonI7u.js";import"./size-BlSHxfGZ.js";import"./FSCard-Drjh_a42.js";import"./FSRow-DNH4slfy.js";import"./VProgressCircular-Zho1nol-.js";import"./intersectionObserver-DzKo3Atn.js";import"./FSCol-BoTXoxNu.js";import"./attrs-MHE5gvkP.js";import"./FSButtonRemoveMini-Dl1gUGVl.js";import"./useFiles-CAAZGPmR.js";import"./base-CmdGny12.js";import"./FSCardPlaceholder-Bh4mdKK_.js";import"./FSImageUI-DFYXbpAC.js";import"./FSLoader-BLGLkYtk.js";import"./elevation-CNhtlUtL.js";import"./VImg-DtLkQOZW.js";import"./rounded-yrQoEyeS.js";import"./transition-ioqhlhLR.js";import"./index-Dgu8HksN.js";import"./composableFactory-D4rEFOey.js";const U=g({name:"FSEditImage",components:{FSEditImageUI:t},props:{imageId:{type:String,required:!1,default:null}},emits:["update:imageId"],setup(e){const{get:a,entity:o}=_(),{authToken:n}=F(),i=c(()=>e.imageId?b(e.imageId,n.value):null);return{image:o,source:i,onError:()=>{e.imageId&&(console.error("Error loading image",e.imageId),a(e.imageId))}}}});function v(e,a,o,n,i,l){return E(),I(t,f({source:e.source,blurHash:e.image,onError:e.onError,"onUpdate:source":a[0]||(a[0]=u=>e.$emit("update:imageId",u))},e.$attrs),null,16,["source","blurHash","onError"])}const p=h(U,[["render",v]]);S();const{action:w}=__STORYBOOK_MODULE_ACTIONS__,se={title:"Shared/Components/EditImage/EditImage",component:p,parameters:{docs:{description:{component:"EditImage will fetch the image from Foundation API by asking the gateway."}}},subcomponents:{FSEditImageUI:t},tags:["autodocs"],argTypes:{variant:{control:"select",options:["standard","full"]},"onUpdate:modelValue":{action:"update:modelValue"}}},r={args:{imageId:"1",modelValue:null,height:96,width:96,label:"Edit Image",variant:"standard",hideHeader:!1,required:!1,"onUpdate:modelValue":w("onUpdate:modelValue")},render:e=>({components:{FSEditImage:p,FSButton:V},props:Object.keys(e),setup(){return{args:e}},template:`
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
      />`})},pe=["Default"];var m,d,s;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    imageId: "1",
    modelValue: null,
    height: 96,
    width: 96,
    label: "Edit Image",
    variant: "standard",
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
}`,...(s=(d=r.parameters)==null?void 0:d.docs)==null?void 0:s.source}}};export{r as Default,pe as __namedExportsOrder,se as default};
