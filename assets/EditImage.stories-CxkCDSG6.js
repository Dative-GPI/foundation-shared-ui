import{ah as g,c,am as h,an as I,m as f,at as E,s as S}from"./iframe-Bg2LHfbk.js";import{_ as V}from"./FSButton-IOjgFtgv.js";import{F as t}from"./FSEditImageUI-CWOU7Bt1.js";import{u as _,a as b}from"./useImages-BocUr17x.js";import{u as F}from"./useAppAuthToken-BMTakxF3.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRouterLink-K3jD-Apa.js";import"./FSText-BrIEZV9y.js";import"./useColors-D9zcCcLj.js";import"./useSlots-BY5ciB7c.js";import"./useTextFonts-s_LcCzLB.js";import"./useBreakpoints-BxP3qh29.js";import"./FSSpan-CHn65PXH.js";import"./FSIcon-DgVXcX6T.js";import"./css-FmQSOGkq.js";import"./VIcon-Cyg6lLFJ.js";import"./color-DBZ401Qc.js";import"./size-BcjBLUuf.js";import"./FSCard-BnBuM8J3.js";import"./FSRow-BXcZH9Yg.js";import"./VProgressCircular-CX-ksFPS.js";import"./intersectionObserver-CfzksODW.js";import"./FSCol-B-fQlsqm.js";import"./attrs-MHE5gvkP.js";import"./FSButtonRemoveMini-ESKlHidO.js";import"./useFiles-NsUqlv24.js";import"./base-CmdGny12.js";import"./FSCardPlaceholder-DWG8ULq9.js";import"./FSImageUI-PZV8llbU.js";import"./FSLoader-BsUUol5X.js";import"./elevation-xB319f6L.js";import"./VImg-B8O2Rfkt.js";import"./rounded-uxzZ7CDI.js";import"./transition-C5t6RN5C.js";import"./index-CeMmhNdC.js";import"./composableFactory-CO8lbYrC.js";const U=g({name:"FSEditImage",components:{FSEditImageUI:t},props:{imageId:{type:String,required:!1,default:null}},emits:["update:imageId"],setup(e){const{get:a,entity:o}=_(),{authToken:n}=F(),i=c(()=>e.imageId?b(e.imageId,n.value):null);return{image:o,source:i,onError:()=>{e.imageId&&(console.error("Error loading image",e.imageId),a(e.imageId))}}}});function v(e,a,o,n,i,l){return E(),I(t,f({source:e.source,blurHash:e.image,onError:e.onError,"onUpdate:source":a[0]||(a[0]=u=>e.$emit("update:imageId",u))},e.$attrs),null,16,["source","blurHash","onError"])}const p=h(U,[["render",v]]);S();const{action:w}=__STORYBOOK_MODULE_ACTIONS__,se={title:"Shared/Components/EditImage/EditImage",component:p,parameters:{docs:{description:{component:"EditImage will fetch the image from Foundation API by asking the gateway."}}},subcomponents:{FSEditImageUI:t},tags:["autodocs"],argTypes:{variant:{control:"select",options:["standard","full"]},"onUpdate:modelValue":{action:"update:modelValue"}}},r={args:{imageId:"1",modelValue:null,height:96,width:96,label:"Edit Image",variant:"standard",hideHeader:!1,required:!1,"onUpdate:modelValue":w("onUpdate:modelValue")},render:e=>({components:{FSEditImage:p,FSButton:V},props:Object.keys(e),setup(){return{args:e}},template:`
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
