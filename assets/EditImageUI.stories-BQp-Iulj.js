import{s as h}from"./iframe-B4pK-IKK.js";import{F as n}from"./FSEditImageUI-Cf4zsbhP.js";import{_ as d}from"./FSButton-CP8xiyWj.js";import"./preload-helper-Dp1pzeXC.js";import"./FSButtonRemoveMini-Dl1gUGVl.js";import"./useFiles-CAAZGPmR.js";import"./useAppAuthToken-BSTltWay.js";import"./FSRouterLink-MniU8QuP.js";import"./base-CmdGny12.js";import"./useColors-mqfpXsmO.js";import"./attrs-MHE5gvkP.js";import"./FSCardPlaceholder-Bh4mdKK_.js";import"./FSCard-Drjh_a42.js";import"./FSRow-DNH4slfy.js";import"./css-DJb9Hz50.js";import"./useBreakpoints-CU-rq_Bp.js";import"./VProgressCircular-Zho1nol-.js";import"./color-CYSonI7u.js";import"./intersectionObserver-DzKo3Atn.js";import"./size-BlSHxfGZ.js";import"./FSIcon-fd8zgc1y.js";import"./VIcon-B_ynWHT8.js";import"./FSText-BKQzWpfn.js";import"./useSlots-_vXim9Ks.js";import"./useTextFonts-yUQu_fel.js";import"./FSImageUI-DFYXbpAC.js";import"./FSLoader-BLGLkYtk.js";import"./elevation-CNhtlUtL.js";import"./VImg-DtLkQOZW.js";import"./rounded-yrQoEyeS.js";import"./transition-ioqhlhLR.js";import"./index-Dgu8HksN.js";import"./FSSpan-D__xtPXl.js";import"./FSCol-BoTXoxNu.js";h();const{action:a}=__STORYBOOK_MODULE_ACTIONS__,z={title:"Shared/Components/EditImage/EditImageUI",component:n,tags:["autodocs"],argTypes:{variant:{control:"select",options:["standard","full"]},"onUpdate:modelValue":{action:"update:modelValue"},"onUpdate:source":{action:"update:source"}}},U="/9j/4AAQSkZJRgABAgEASABIAAD/2wBDAAEBAQECBAUGAQEBAQIFBgUBAQECBAUGBQEBAgIFCAgGAQIDBQYKCgcCAwUGCAoLCQQGBwgKDAwKBwkJCQsKCgn/2wBDAQEBAQEBAgQHAQEBAgQFBgEBAQIDBgkBAQIDBQcJAQICBQYICQIEBQYICgsFBQgKCgwKBgYICgsMCgUFBgcJCgn/wAARCAAeAB4DASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD+9eiivx2/4KieP/27vh5apqn7Pn7Tvwl8GeH5NQ8O/BSD4S6z4W+1y2WoePfH9jYvcN4l/tWDIsxe+aE+xDO3bvGdw1Mz9iaK8W+A3hL44aLYeX+0F8ZfC3x18QeY93/wnOj6P/ZsX9iSKu2P+xBe3nNuQ2W+0/Nn7oxz7TQIK+QP24P2Z9X+LOhx2GieKdN8Hzpqnh/4wtrF1GzrLZfD/wCIlhfNEIoyDnUorIxg5wpbJBAwfr+igYUUUUCA/9k=",r={args:{source:null,modelValue:U,height:96,width:96,label:"Edit Image",variant:"standard",hideHeader:!1,required:!1,"onUpdate:modelValue":a("onUpdate:modelValue"),"onUpdate:source":a("onUpdate:source")},render:e=>({components:{FSEditImageUI:n,FSButton:d},props:Object.keys(e),setup(){return{args:e}},template:`
      <FSEditImageUI 
        v-model:source="args.source"
        :height="args.height"
        :width="args.width"
        :label="args.label"
        :variant="args.variant"
        :hideHeader="args.hideHeader"
        :required="args.required"
        v-model="args.modelValue"
        @update:modelValue="args['onUpdate:modelValue']"
        @update:source="args['onUpdate:source']"
      />`})},t={args:{source:null,modelValue:null,height:280,width:"100%",label:"Edit Image",variant:"full",hideHeader:!1,required:!1,"onUpdate:modelValue":a("onUpdate:modelValue"),"onUpdate:source":a("onUpdate:source")},render:e=>({components:{FSEditImageUI:n,FSButton:d},props:Object.keys(e),setup(){return{args:e}},template:`
      <FSEditImageUI 
        v-model:source="args.source"
        :height="args.height"
        :width="args.width"
        :label="args.label"
        :variant="args.variant"
        :hideHeader="args.hideHeader"
        :required="args.required"
        v-model="args.modelValue"
        @update:modelValue="args['onUpdate:modelValue']"
        @update:source="args['onUpdate:source']"
      />`})},o={args:{source:"https://www.dative-gpi.com/assets/images/illustration-home-opt.jpg",modelValue:null,height:280,width:"300px",label:"Edit Image",variant:"full",hideHeader:!1,required:!1,"onUpdate:modelValue":a("onUpdate:modelValue"),"onUpdate:source":a("onUpdate:source")},render:e=>({components:{FSEditImageUI:n,FSButton:d},props:Object.keys(e),setup(){return{args:e}},template:`
      <FSEditImageUI 
        v-model:source="args.source"
        :height="args.height"
        :width="args.width"
        :label="args.label"
        :variant="args.variant"
        :hideHeader="args.hideHeader"
        :required="args.required"
        v-model="args.modelValue"
        @update:modelValue="args['onUpdate:modelValue']"
        @update:source="args['onUpdate:source']"
      />`})},$=["Default","VariationFull","VariationFullSource"];var s,l,i;r.parameters={...r.parameters,docs:{...(s=r.parameters)==null?void 0:s.docs,source:{originalSource:`{
  args: {
    source: null,
    modelValue: imageTdata,
    height: 96,
    width: 96,
    label: "Edit Image",
    variant: "standard",
    hideHeader: false,
    required: false,
    "onUpdate:modelValue": action("onUpdate:modelValue"),
    "onUpdate:source": action("onUpdate:source"),
  },
  render: (args) => ({
    components: { FSEditImageUI, FSButton },
    props: Object.keys(args),
    setup() {
      return { args };
    },
    template: \`
      <FSEditImageUI 
        v-model:source="args.source"
        :height="args.height"
        :width="args.width"
        :label="args.label"
        :variant="args.variant"
        :hideHeader="args.hideHeader"
        :required="args.required"
        v-model="args.modelValue"
        @update:modelValue="args['onUpdate:modelValue']"
        @update:source="args['onUpdate:source']"
      />\`
  })
}`,...(i=(l=r.parameters)==null?void 0:l.docs)==null?void 0:i.source}}};var u,p,g;t.parameters={...t.parameters,docs:{...(u=t.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    source: null,
    modelValue: null,
    height: 280,
    width: "100%",
    label: "Edit Image",
    variant: "full",
    hideHeader: false,
    required: false,
    "onUpdate:modelValue": action("onUpdate:modelValue"),
    "onUpdate:source": action("onUpdate:source"),
  },
  render: (args) => ({
    components: { FSEditImageUI, FSButton },
    props: Object.keys(args),
    setup() {
      return { args };
    },
    template: \`
      <FSEditImageUI 
        v-model:source="args.source"
        :height="args.height"
        :width="args.width"
        :label="args.label"
        :variant="args.variant"
        :hideHeader="args.hideHeader"
        :required="args.required"
        v-model="args.modelValue"
        @update:modelValue="args['onUpdate:modelValue']"
        @update:source="args['onUpdate:source']"
      />\`
  })
}`,...(g=(p=t.parameters)==null?void 0:p.docs)==null?void 0:g.source}}};var m,c,A;o.parameters={...o.parameters,docs:{...(m=o.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    source: "https://www.dative-gpi.com/assets/images/illustration-home-opt.jpg",
    modelValue: null,
    height: 280,
    width: "300px",
    label: "Edit Image",
    variant: "full",
    hideHeader: false,
    required: false,
    "onUpdate:modelValue": action("onUpdate:modelValue"),
    "onUpdate:source": action("onUpdate:source"),
  },
  render: (args) => ({
    components: { FSEditImageUI, FSButton },
    props: Object.keys(args),
    setup() {
      return { args };
    },
    template: \`
      <FSEditImageUI 
        v-model:source="args.source"
        :height="args.height"
        :width="args.width"
        :label="args.label"
        :variant="args.variant"
        :hideHeader="args.hideHeader"
        :required="args.required"
        v-model="args.modelValue"
        @update:modelValue="args['onUpdate:modelValue']"
        @update:source="args['onUpdate:source']"
      />\`
  })
}`,...(A=(c=o.parameters)==null?void 0:c.docs)==null?void 0:A.source}}};export{r as Default,t as VariationFull,o as VariationFullSource,$ as __namedExportsOrder,z as default};
