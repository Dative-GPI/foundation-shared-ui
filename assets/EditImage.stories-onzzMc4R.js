import{aa as c,c as I,ag as h,ah as f,m as E,an as S,ao as V,a7 as F}from"./iframe-BaLUPea1.js";import{F as U}from"./FSButton-4CHE5SBg.js";import{F as s}from"./FSEditImageUI-BwfW_l9R.js";import{u as _,a as b}from"./useImages-BAwD4oDa.js";import{u as v}from"./useAppAuthToken-DaYE9mXo.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRouterLink-5eAAfS-F.js";import"./FSText-D9E-gXV9.js";import"./useColors-DQuKylj3.js";import"./useBreakpoints-mHBqkfQZ.js";import"./useSlots-PshumQhB.js";import"./FSSpan-BXGPCEyL.js";import"./FSIcon-DaXlGfLM.js";import"./css-C8MPQhzd.js";import"./VIcon-Cf7iXit6.js";import"./color-Dswuju6C.js";import"./size-xPJcOEsw.js";import"./FSCard-DghSOp7A.js";import"./FSRow-DEtD5hfe.js";import"./VProgressCircular-D_dJsYjM.js";import"./intersectionObserver-Ccqvfd_E.js";import"./FSCol-dFQJg_tX.js";import"./attrs-MHE5gvkP.js";import"./FSButtonRemoveMini-B8TNWwqV.js";import"./useFiles-CM4OD746.js";import"./base-CmdGny12.js";import"./FSCardPlaceholder-BGm9qejJ.js";import"./FSImageUI-ve9H5vtU.js";import"./FSLoader-BCE0Ug7E.js";import"./elevation-C_ATaTfY.js";import"./VImg-CDlrZXeL.js";import"./rounded-BmqS52hG.js";import"./transition-BGx4dyRK.js";import"./index-5jHbMU5G.js";import"./composableFactory-BGKFFg4n.js";const w=c({name:"FSEditImage",components:{FSEditImageUI:s},props:{imageId:{type:String,required:!1,default:null}},emits:["update:imageId"],setup(e){const{get:a,entity:t}=_(),{authToken:o}=v(),n=I(()=>e.imageId?b(e.imageId,o.value):null);return{image:t,source:n,onError:()=>{e.imageId&&(console.error("Error loading image",e.imageId),a(e.imageId))}}}});function H(e,a,t,o,n,l){const g=S("FSEditImageUI");return V(),f(g,E({source:e.source,blurHash:e.image,onError:e.onError,"onUpdate:source":a[0]||(a[0]=u=>e.$emit("update:imageId",u))},e.$attrs),null,16,["source","blurHash","onError"])}const p=h(w,[["render",H]]);F();const{action:O}=__STORYBOOK_MODULE_ACTIONS__,pe={title:"Shared/Components/EditImage/EditImage",component:p,parameters:{docs:{description:{component:"EditImage will fetch the image from Foundation API by asking the gateway."}}},subcomponents:{FSEditImageUI:s},tags:["autodocs"],argTypes:{variant:{control:"select",options:["standard","full"]},"onUpdate:modelValue":{action:"update:modelValue"}}},r={args:{imageId:"1",modelValue:null,height:96,width:96,label:"Edit Image",variant:"standard",hideHeader:!1,required:!1,"onUpdate:modelValue":O("onUpdate:modelValue")},render:e=>({components:{FSEditImage:p,FSButton:U},props:Object.keys(e),setup(){return{args:e}},template:`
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
      />`})},le=["Default"];var i,m,d;r.parameters={...r.parameters,docs:{...(i=r.parameters)==null?void 0:i.docs,source:{originalSource:`{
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
}`,...(d=(m=r.parameters)==null?void 0:m.docs)==null?void 0:d.source}}};export{r as Default,le as __namedExportsOrder,pe as default};
