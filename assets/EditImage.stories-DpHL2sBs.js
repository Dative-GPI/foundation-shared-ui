import{ai as g,c,an as h,ao as I,m as f,au as E,s as S}from"./iframe-BZsqeLBb.js";import{_ as V}from"./FSButton-2XzYpCLq.js";import{F as t}from"./FSEditImageUI-B9ZTxhJv.js";import{u as _,a as b}from"./useImages-CtnURD3T.js";import{u as F}from"./useAppAuthToken-tkfzcn-n.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRouterLink-CMJTjIuI.js";import"./FSText-DdvOEDfn.js";import"./useColors-DeJ_VLVt.js";import"./useSlots-DHV7VP0K.js";import"./useTextFonts-BkQTNUH_.js";import"./useBreakpoints-Bqv-NghI.js";import"./FSSpan-DTzyEGSz.js";import"./FSIcon-DWZ01_in.js";import"./css-BAeeQ7f6.js";import"./VIcon-Ca1xMDHy.js";import"./color-BCnpn5Lp.js";import"./size-CEsXzqhL.js";import"./FSCard-CncrDUIk.js";import"./FSRow-vPS4VLa_.js";import"./VProgressCircular-D8NyXSEG.js";import"./intersectionObserver-jHE1q2RO.js";import"./FSCol-8MuK0pJp.js";import"./attrs-MHE5gvkP.js";import"./FSButtonRemoveMini-C1ok4gMQ.js";import"./useFiles-KAJ15y5z.js";import"./base-CmdGny12.js";import"./FSCardPlaceholder-rOCDBILu.js";import"./FSImageUI-CuY6qEyF.js";import"./useEagerImages-av7ABuOg.js";import"./FSLoader-BpOhitlN.js";import"./elevation-Bw2bGvmO.js";import"./VImg-BIJCW5vd.js";import"./rounded-CFzkBKl-.js";import"./transition-C0CBrYGi.js";import"./index-CZwCX5d2.js";import"./composableFactory-BIR6QH2K.js";const U=g({name:"FSEditImage",components:{FSEditImageUI:t},props:{imageId:{type:String,required:!1,default:null}},emits:["update:imageId"],setup(e){const{get:a,entity:o}=_(),{authToken:n}=F(),i=c(()=>e.imageId?b(e.imageId,n.value):null);return{image:o,source:i,onError:()=>{e.imageId&&(console.error("Error loading image",e.imageId),a(e.imageId))}}}});function v(e,a,o,n,i,l){return E(),I(t,f({source:e.source,blurHash:e.image,onError:e.onError,"onUpdate:source":a[0]||(a[0]=u=>e.$emit("update:imageId",u))},e.$attrs),null,16,["source","blurHash","onError"])}const p=h(U,[["render",v]]);S();const{action:w}=__STORYBOOK_MODULE_ACTIONS__,pe={title:"Shared/Components/EditImage/EditImage",component:p,parameters:{docs:{description:{component:"EditImage will fetch the image from Foundation API by asking the gateway."}}},subcomponents:{FSEditImageUI:t},tags:["autodocs"],argTypes:{variant:{control:"select",options:["standard","full"]},"onUpdate:modelValue":{action:"update:modelValue"}}},r={args:{imageId:"1",modelValue:null,height:96,width:96,label:"Edit Image",variant:"standard",hideHeader:!1,required:!1,"onUpdate:modelValue":w("onUpdate:modelValue")},render:e=>({components:{FSEditImage:p,FSButton:V},props:Object.keys(e),setup(){return{args:e}},template:`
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
      />`})},le=["Default"];var m,d,s;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
}`,...(s=(d=r.parameters)==null?void 0:d.docs)==null?void 0:s.source}}};export{r as Default,le as __namedExportsOrder,pe as default};
