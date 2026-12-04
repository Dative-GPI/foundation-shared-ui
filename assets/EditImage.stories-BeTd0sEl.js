import{af as c,c as I,ag as h,ah as f,m as E,an as S,ao as V,a7 as F}from"./iframe-Mi2eNX2m.js";import{F as U}from"./FSButton-AWxWEMZe.js";import{F as s}from"./FSEditImageUI-C0nUm7Du.js";import{u as _,a as b}from"./useImages-Dg9_lXRg.js";import{u as v}from"./useAppAuthToken-DCeUWmCy.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRouterLink-rgKTqnzA.js";import"./FSText-nAnQandJ.js";import"./useColors-ID7wYEyi.js";import"./useBreakpoints-C_woxSra.js";import"./useSlots-SJVUhN_d.js";import"./FSSpan-BB0fkNzc.js";import"./FSIcon-y6WkFsx5.js";import"./css-CPtEQI-m.js";import"./VIcon-CALWg0qU.js";import"./color-D0eHgHfR.js";import"./size-Me_OVGVz.js";import"./FSCard-Bi3yHnRH.js";import"./FSRow-DwHOXwQy.js";import"./VProgressCircular-BxvNHW1P.js";import"./intersectionObserver-CjPH3Pov.js";import"./FSCol-BOD_w1bJ.js";import"./FSButtonFileMini-B316rCzd.js";import"./useFiles-VIJ9j0xk.js";import"./base-CmdGny12.js";import"./FSCardPlaceholder-Cw0lR7JS.js";import"./FSImageUI-Qppxf8Be.js";import"./FSLoader-Bh-xRumn.js";import"./elevation-DkMsEqSF.js";import"./VImg-B6n46JUy.js";import"./rounded-SLYbuqW-.js";import"./transition-Bz-WQG0V.js";import"./index-KutvwFBR.js";import"./composableFactory-BBkt5JTg.js";const w=c({name:"FSEditImage",components:{FSEditImageUI:s},props:{imageId:{type:String,required:!1,default:null}},emits:["update:imageId"],setup(e){const{get:a,entity:t}=_(),{authToken:o}=v(),n=I(()=>e.imageId?b(e.imageId,o.value):null);return{image:t,source:n,onError:()=>{e.imageId&&(console.error("Error loading image",e.imageId),a(e.imageId))}}}});function H(e,a,t,o,n,l){const g=S("FSEditImageUI");return V(),f(g,E({source:e.source,blurHash:e.image,onError:e.onError,"onUpdate:source":a[0]||(a[0]=u=>e.$emit("update:imageId",u))},e.$attrs),null,16,["source","blurHash","onError"])}const p=h(w,[["render",H]]);F();const{action:O}=__STORYBOOK_MODULE_ACTIONS__,se={title:"Shared/Components/EditImage/EditImage",component:p,parameters:{docs:{description:{component:"EditImage will fetch the image from Foundation API by asking the gateway."}}},subcomponents:{FSEditImageUI:s},tags:["autodocs"],argTypes:{variant:{control:"select",options:["standard","full"]},"onUpdate:modelValue":{action:"update:modelValue"}}},r={args:{imageId:"1",modelValue:null,height:96,width:96,label:"Edit Image",variant:"standard",hideHeader:!1,required:!1,"onUpdate:modelValue":O("onUpdate:modelValue")},render:e=>({components:{FSEditImage:p,FSButton:U},props:Object.keys(e),setup(){return{args:e}},template:`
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
      />`})},pe=["Default"];var i,m,d;r.parameters={...r.parameters,docs:{...(i=r.parameters)==null?void 0:i.docs,source:{originalSource:`{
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
}`,...(d=(m=r.parameters)==null?void 0:m.docs)==null?void 0:d.source}}};export{r as Default,pe as __namedExportsOrder,se as default};
