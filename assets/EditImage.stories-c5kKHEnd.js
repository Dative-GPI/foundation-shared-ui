import{aa as g,c,af as h,ag as I,m as f,am as E,a7 as S}from"./iframe-BEjr9Jrn.js";import{_ as V}from"./FSButton-Et_c61wd.js";import{F as t}from"./FSEditImageUI-nTn3RQuB.js";import{u as _,a as b}from"./useImages-DbH4yEpM.js";import{u as F}from"./useAppAuthToken-ut9LZDA3.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRouterLink-BHz7LGRE.js";import"./FSText-Dbmnhgod.js";import"./useColors-DF2cp--9.js";import"./useBreakpoints-B1Speyhg.js";import"./useSlots-CjlgMs9k.js";import"./FSSpan-bth_NFrE.js";import"./FSIcon-CsSYTmlT.js";import"./css-9XU4WNqn.js";import"./VIcon-C5DkFJ4b.js";import"./color-DkzM4BZK.js";import"./size-BgQefr7L.js";import"./FSCard-BqR5Ikmn.js";import"./FSRow-CidnvX9G.js";import"./VProgressCircular-CjyVkpo2.js";import"./intersectionObserver-ChXYUXMg.js";import"./FSCol-MXFGcN6y.js";import"./attrs-MHE5gvkP.js";import"./FSButtonRemoveMini-D1o3-CaA.js";import"./useFiles-CudlzgVe.js";import"./base-CmdGny12.js";import"./FSCardPlaceholder-DclUQAhE.js";import"./FSImageUI-CDE9tAFa.js";import"./FSLoader-DWQaxJ45.js";import"./elevation-EwNqkIlJ.js";import"./VImg-5iBLpJQd.js";import"./rounded-kbkWuFJ2.js";import"./transition-D5tC_p1s.js";import"./index-IKzGsZbb.js";import"./composableFactory-C0v9t0oI.js";const U=g({name:"FSEditImage",components:{FSEditImageUI:t},props:{imageId:{type:String,required:!1,default:null}},emits:["update:imageId"],setup(e){const{get:a,entity:o}=_(),{authToken:n}=F(),i=c(()=>e.imageId?b(e.imageId,n.value):null);return{image:o,source:i,onError:()=>{e.imageId&&(console.error("Error loading image",e.imageId),a(e.imageId))}}}});function v(e,a,o,n,i,l){return E(),I(t,f({source:e.source,blurHash:e.image,onError:e.onError,"onUpdate:source":a[0]||(a[0]=u=>e.$emit("update:imageId",u))},e.$attrs),null,16,["source","blurHash","onError"])}const p=h(U,[["render",v]]);S();const{action:w}=__STORYBOOK_MODULE_ACTIONS__,de={title:"Shared/Components/EditImage/EditImage",component:p,parameters:{docs:{description:{component:"EditImage will fetch the image from Foundation API by asking the gateway."}}},subcomponents:{FSEditImageUI:t},tags:["autodocs"],argTypes:{variant:{control:"select",options:["standard","full"]},"onUpdate:modelValue":{action:"update:modelValue"}}},r={args:{imageId:"1",modelValue:null,height:96,width:96,label:"Edit Image",variant:"standard",hideHeader:!1,required:!1,"onUpdate:modelValue":w("onUpdate:modelValue")},render:e=>({components:{FSEditImage:p,FSButton:V},props:Object.keys(e),setup(){return{args:e}},template:`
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
