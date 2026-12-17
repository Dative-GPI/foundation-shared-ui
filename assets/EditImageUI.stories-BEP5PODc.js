import{s as h}from"./iframe-CHdT1Dsh.js";import{F as n}from"./FSEditImageUI-BE9YxEkO.js";import{_ as d}from"./FSButton-DE2717xg.js";import"./preload-helper-Dp1pzeXC.js";import"./FSButtonRemoveMini-Bl4pK-jx.js";import"./useFiles-CeauNDXk.js";import"./useAppAuthToken-C2N_n-UB.js";import"./FSRouterLink-5wM8jwoh.js";import"./base-CmdGny12.js";import"./useColors-DcO9tLdB.js";import"./attrs-MHE5gvkP.js";import"./FSCardPlaceholder-l3VDs1ZC.js";import"./FSCard-DR1Ecsgv.js";import"./FSRow-C4Mzg3R8.js";import"./css-D4F6Be9X.js";import"./useBreakpoints-DPNULOQ8.js";import"./VProgressCircular-Dg1_B1gU.js";import"./color-DRFkTEW5.js";import"./intersectionObserver-BeJ1z5HJ.js";import"./size-BDsGud4c.js";import"./FSIcon-CVpC2YIh.js";import"./VIcon-B6j4Vz2Z.js";import"./FSText-jkujOz3O.js";import"./useSlots-C9B7MCtF.js";import"./useTextFonts-CWMYelCo.js";import"./FSImageUI-BHkqOv6Q.js";import"./FSLoader-DV8SqFEO.js";import"./elevation-CjaLGctB.js";import"./VImg-yNZvnhdu.js";import"./rounded-CgkkBhiK.js";import"./transition-DigiY9AW.js";import"./index-BK0plS3N.js";import"./FSSpan-DOgtGiXg.js";import"./FSCol-TykoByYv.js";h();const{action:a}=__STORYBOOK_MODULE_ACTIONS__,z={title:"Shared/Components/EditImage/EditImageUI",component:n,tags:["autodocs"],argTypes:{variant:{control:"select",options:["standard","full"]},"onUpdate:modelValue":{action:"update:modelValue"},"onUpdate:source":{action:"update:source"}}},U="/9j/4AAQSkZJRgABAgEASABIAAD/2wBDAAEBAQECBAUGAQEBAQIFBgUBAQECBAUGBQEBAgIFCAgGAQIDBQYKCgcCAwUGCAoLCQQGBwgKDAwKBwkJCQsKCgn/2wBDAQEBAQEBAgQHAQEBAgQFBgEBAQIDBgkBAQIDBQcJAQICBQYICQIEBQYICgsFBQgKCgwKBgYICgsMCgUFBgcJCgn/wAARCAAeAB4DASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD+9eiivx2/4KieP/27vh5apqn7Pn7Tvwl8GeH5NQ8O/BSD4S6z4W+1y2WoePfH9jYvcN4l/tWDIsxe+aE+xDO3bvGdw1Mz9iaK8W+A3hL44aLYeX+0F8ZfC3x18QeY93/wnOj6P/ZsX9iSKu2P+xBe3nNuQ2W+0/Nn7oxz7TQIK+QP24P2Z9X+LOhx2GieKdN8Hzpqnh/4wtrF1GzrLZfD/wCIlhfNEIoyDnUorIxg5wpbJBAwfr+igYUUUUCA/9k=",r={args:{source:null,modelValue:U,height:96,width:96,label:"Edit Image",variant:"standard",hideHeader:!1,required:!1,"onUpdate:modelValue":a("onUpdate:modelValue"),"onUpdate:source":a("onUpdate:source")},render:e=>({components:{FSEditImageUI:n,FSButton:d},props:Object.keys(e),setup(){return{args:e}},template:`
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
