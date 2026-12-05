import{aa as g,c,af as h,ag as I,m as f,am as E,a7 as S}from"./iframe-KZFTAGMf.js";import{_ as V}from"./FSButton-CMhSTukt.js";import{F as t}from"./FSEditImageUI-BTMkLOmz.js";import{u as _,a as b}from"./useImages-cSsvCamv.js";import{u as F}from"./useAppAuthToken-D7fHdGhs.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRouterLink--h6V-zAw.js";import"./FSText-Ca9jLGbY.js";import"./useColors-C8eBSsqS.js";import"./useBreakpoints-7nK3XIqQ.js";import"./useSlots-qGqrcwWi.js";import"./FSSpan-CIM7kD4T.js";import"./FSIcon-BLA9u7Nx.js";import"./css-CVvFac3y.js";import"./VIcon-Bwb25Jjs.js";import"./color-DmKNYxq8.js";import"./size-B6BMzTEx.js";import"./FSCard-LqSVA9TF.js";import"./FSRow-DVcnl2k7.js";import"./VProgressCircular-29htHq2y.js";import"./intersectionObserver-syuOUpaR.js";import"./FSCol-CzZjqlUv.js";import"./attrs-MHE5gvkP.js";import"./FSButtonRemoveMini-CQcXUYjF.js";import"./useFiles-BnsGoeUK.js";import"./base-CmdGny12.js";import"./FSCardPlaceholder-uIs8s2fp.js";import"./FSImageUI-33TAhBdL.js";import"./FSLoader-DhPVywrd.js";import"./elevation-CnLPtxZh.js";import"./VImg-4Iou7Fyq.js";import"./rounded-Cr2z7dM5.js";import"./transition-C2AracA3.js";import"./index-D7lp_nxB.js";import"./composableFactory-DbKIpVTR.js";const U=g({name:"FSEditImage",components:{FSEditImageUI:t},props:{imageId:{type:String,required:!1,default:null}},emits:["update:imageId"],setup(e){const{get:a,entity:o}=_(),{authToken:n}=F(),i=c(()=>e.imageId?b(e.imageId,n.value):null);return{image:o,source:i,onError:()=>{e.imageId&&(console.error("Error loading image",e.imageId),a(e.imageId))}}}});function v(e,a,o,n,i,l){return E(),I(t,f({source:e.source,blurHash:e.image,onError:e.onError,"onUpdate:source":a[0]||(a[0]=u=>e.$emit("update:imageId",u))},e.$attrs),null,16,["source","blurHash","onError"])}const p=h(U,[["render",v]]);S();const{action:w}=__STORYBOOK_MODULE_ACTIONS__,de={title:"Shared/Components/EditImage/EditImage",component:p,parameters:{docs:{description:{component:"EditImage will fetch the image from Foundation API by asking the gateway."}}},subcomponents:{FSEditImageUI:t},tags:["autodocs"],argTypes:{variant:{control:"select",options:["standard","full"]},"onUpdate:modelValue":{action:"update:modelValue"}}},r={args:{imageId:"1",modelValue:null,height:96,width:96,label:"Edit Image",variant:"standard",hideHeader:!1,required:!1,"onUpdate:modelValue":w("onUpdate:modelValue")},render:e=>({components:{FSEditImage:p,FSButton:V},props:Object.keys(e),setup(){return{args:e}},template:`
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
