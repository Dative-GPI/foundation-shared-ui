import{ag as g,c,ah as h,ai as I,m as f,ao as E,a9 as S}from"./iframe-oAv8dEFM.js";import{_ as V}from"./FSButton-DaV9d4P0.js";import{F as t}from"./FSEditImageUI-CqqBMsuE.js";import{u as _,a as b}from"./useImages-JIkmuVwF.js";import{u as F}from"./useAppAuthToken-CjrUKUQo.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRouterLink-CI9owGAj.js";import"./FSText-t5kZgSLR.js";import"./useColors-eGSZYKOI.js";import"./useBreakpoints-6lQKgfvh.js";import"./useSlots-ouNS1fsA.js";import"./FSSpan-CYzsXPBG.js";import"./FSIcon-BK3rZzTK.js";import"./css-igWhbTIH.js";import"./VIcon-BJBJIl9v.js";import"./color-LjPVRfow.js";import"./size-U9D4Kv4N.js";import"./FSCard-T9mqilgC.js";import"./FSRow-CRUcO92-.js";import"./VProgressCircular-DNtaXojr.js";import"./intersectionObserver-BX5KGs6d.js";import"./FSCol-Fo5HCwXK.js";import"./attrs-MHE5gvkP.js";import"./FSButtonRemoveMini-D4efBb-M.js";import"./useFiles-BrUy9uf8.js";import"./base-CmdGny12.js";import"./FSCardPlaceholder-CC60QXlY.js";import"./FSImageUI-0YnwpsQx.js";import"./FSLoader-B8gu8hjI.js";import"./elevation-BULy9RU2.js";import"./VImg-C-KWeV-r.js";import"./rounded-BiragKcv.js";import"./transition-COAzpLhB.js";import"./index-BOvjl7Xe.js";import"./composableFactory-Db6-qJ2Z.js";const U=g({name:"FSEditImage",components:{FSEditImageUI:t},props:{imageId:{type:String,required:!1,default:null}},emits:["update:imageId"],setup(e){const{get:a,entity:o}=_(),{authToken:n}=F(),i=c(()=>e.imageId?b(e.imageId,n.value):null);return{image:o,source:i,onError:()=>{e.imageId&&(console.error("Error loading image",e.imageId),a(e.imageId))}}}});function v(e,a,o,n,i,l){return E(),I(t,f({source:e.source,blurHash:e.image,onError:e.onError,"onUpdate:source":a[0]||(a[0]=u=>e.$emit("update:imageId",u))},e.$attrs),null,16,["source","blurHash","onError"])}const p=h(U,[["render",v]]);S();const{action:w}=__STORYBOOK_MODULE_ACTIONS__,de={title:"Shared/Components/EditImage/EditImage",component:p,parameters:{docs:{description:{component:"EditImage will fetch the image from Foundation API by asking the gateway."}}},subcomponents:{FSEditImageUI:t},tags:["autodocs"],argTypes:{variant:{control:"select",options:["standard","full"]},"onUpdate:modelValue":{action:"update:modelValue"}}},r={args:{imageId:"1",modelValue:null,height:96,width:96,label:"Edit Image",variant:"standard",hideHeader:!1,required:!1,"onUpdate:modelValue":w("onUpdate:modelValue")},render:e=>({components:{FSEditImage:p,FSButton:V},props:Object.keys(e),setup(){return{args:e}},template:`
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
