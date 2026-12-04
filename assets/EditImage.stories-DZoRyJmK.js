import{aa as c,c as I,ag as h,ah as f,m as E,an as S,ao as V,a7 as F}from"./iframe-o7GgpNdu.js";import{F as U}from"./FSButton-CLru_L5p.js";import{F as s}from"./FSEditImageUI-C2SQ5mbh.js";import{u as _,a as b}from"./useImages-B3IHY3zq.js";import{u as v}from"./useAppAuthToken-BloxA9xi.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRouterLink-BG_A7DIL.js";import"./FSText-D0dKs_t9.js";import"./useColors-BNi1wxOe.js";import"./useBreakpoints-6tUIJjJR.js";import"./useSlots-CjW_5Cz9.js";import"./FSSpan-Cp8O4g9-.js";import"./FSIcon-isME0-an.js";import"./css-A97KoUEy.js";import"./VIcon-D02Iicnb.js";import"./color-DDM4Y9pa.js";import"./size-DhAKDz45.js";import"./FSCard-Ddd0yIaT.js";import"./FSRow-DM2IM-Hj.js";import"./VProgressCircular-CtxYPqn-.js";import"./intersectionObserver-DX81dqJW.js";import"./FSCol-CBBt1YBe.js";import"./attrs-MHE5gvkP.js";import"./FSButtonRemoveMini-BC3MHSnV.js";import"./useFiles-D2VYgoag.js";import"./base-CmdGny12.js";import"./FSCardPlaceholder-Dd4yzIlB.js";import"./FSImageUI-DxYBZcFS.js";import"./FSLoader-DdvCd2sP.js";import"./elevation-B_fVqdLU.js";import"./VImg-C3IHoHl8.js";import"./rounded-Cvb6P2KU.js";import"./transition-D10ufFqv.js";import"./index-XlQsFLJ6.js";import"./composableFactory-CJj8kFxG.js";const w=c({name:"FSEditImage",components:{FSEditImageUI:s},props:{imageId:{type:String,required:!1,default:null}},emits:["update:imageId"],setup(e){const{get:a,entity:t}=_(),{authToken:o}=v(),n=I(()=>e.imageId?b(e.imageId,o.value):null);return{image:t,source:n,onError:()=>{e.imageId&&(console.error("Error loading image",e.imageId),a(e.imageId))}}}});function H(e,a,t,o,n,l){const g=S("FSEditImageUI");return V(),f(g,E({source:e.source,blurHash:e.image,onError:e.onError,"onUpdate:source":a[0]||(a[0]=u=>e.$emit("update:imageId",u))},e.$attrs),null,16,["source","blurHash","onError"])}const p=h(w,[["render",H]]);F();const{action:O}=__STORYBOOK_MODULE_ACTIONS__,pe={title:"Shared/Components/EditImage/EditImage",component:p,parameters:{docs:{description:{component:"EditImage will fetch the image from Foundation API by asking the gateway."}}},subcomponents:{FSEditImageUI:s},tags:["autodocs"],argTypes:{variant:{control:"select",options:["standard","full"]},"onUpdate:modelValue":{action:"update:modelValue"}}},r={args:{imageId:"1",modelValue:null,height:96,width:96,label:"Edit Image",variant:"standard",hideHeader:!1,required:!1,"onUpdate:modelValue":O("onUpdate:modelValue")},render:e=>({components:{FSEditImage:p,FSButton:U},props:Object.keys(e),setup(){return{args:e}},template:`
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
