import{aa as g,c,af as h,ag as I,m as f,am as E,a7 as S}from"./iframe-D66aMssq.js";import{_ as V}from"./FSButton-BqXFFlkY.js";import{F as t}from"./FSEditImageUI-BaVlZMHj.js";import{u as _,a as b}from"./useImages-y8HMu_Lh.js";import{u as F}from"./useAppAuthToken-BnI7kKOi.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRouterLink-CHcsiFxb.js";import"./FSText-DuJMK2v2.js";import"./useColors-CBh8UXXb.js";import"./useBreakpoints-DA4C5BU1.js";import"./useSlots-DYTPHP8z.js";import"./FSSpan-5ne5ewzW.js";import"./FSIcon-BOKikhNu.js";import"./css-CSYD2b8o.js";import"./VIcon-cu7EpKkS.js";import"./color-BGBH_ofn.js";import"./size-CHb9InAl.js";import"./FSCard-BSSNnuQR.js";import"./FSRow-lMkV5MGu.js";import"./VProgressCircular-BtIpFCUL.js";import"./intersectionObserver-DmWHhma8.js";import"./FSCol-ZQsvlvlu.js";import"./attrs-MHE5gvkP.js";import"./FSButtonRemoveMini-CdOzr0eh.js";import"./useFiles-CBWomb6G.js";import"./base-CmdGny12.js";import"./FSCardPlaceholder-swXn2Vvo.js";import"./FSImageUI-CNTvPstp.js";import"./FSLoader-Di3FCchD.js";import"./elevation-CVupcpGk.js";import"./VImg-DuMd95wV.js";import"./rounded-C1bO1qni.js";import"./transition-lGG7H3s-.js";import"./index-B3D3jRU_.js";import"./composableFactory-nP2UYz4D.js";const U=g({name:"FSEditImage",components:{FSEditImageUI:t},props:{imageId:{type:String,required:!1,default:null}},emits:["update:imageId"],setup(e){const{get:a,entity:o}=_(),{authToken:n}=F(),i=c(()=>e.imageId?b(e.imageId,n.value):null);return{image:o,source:i,onError:()=>{e.imageId&&(console.error("Error loading image",e.imageId),a(e.imageId))}}}});function v(e,a,o,n,i,l){return E(),I(t,f({source:e.source,blurHash:e.image,onError:e.onError,"onUpdate:source":a[0]||(a[0]=u=>e.$emit("update:imageId",u))},e.$attrs),null,16,["source","blurHash","onError"])}const p=h(U,[["render",v]]);S();const{action:w}=__STORYBOOK_MODULE_ACTIONS__,de={title:"Shared/Components/EditImage/EditImage",component:p,parameters:{docs:{description:{component:"EditImage will fetch the image from Foundation API by asking the gateway."}}},subcomponents:{FSEditImageUI:t},tags:["autodocs"],argTypes:{variant:{control:"select",options:["standard","full"]},"onUpdate:modelValue":{action:"update:modelValue"}}},r={args:{imageId:"1",modelValue:null,height:96,width:96,label:"Edit Image",variant:"standard",hideHeader:!1,required:!1,"onUpdate:modelValue":w("onUpdate:modelValue")},render:e=>({components:{FSEditImage:p,FSButton:V},props:Object.keys(e),setup(){return{args:e}},template:`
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
