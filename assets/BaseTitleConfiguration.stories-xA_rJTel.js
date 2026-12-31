import{a as f,b as S}from"./properties-BMq2UD_t.js";import{F as s}from"./FSTranslateField-DBwKyS-1.js";import{ah as y,am as c,ar as B,b as C,an as $,as as w,F,at as n}from"./iframe-Bg2LHfbk.js";import"./FSTextField-BzW_7zut.js";import"./FSBaseField-Dmhu1o2Y.js";import"./FSSpan-CHn65PXH.js";import"./useSlots-BY5ciB7c.js";import"./useTextFonts-s_LcCzLB.js";import"./useBreakpoints-BxP3qh29.js";import"./FSCol-B-fQlsqm.js";import"./css-FmQSOGkq.js";import"./FSRow-BXcZH9Yg.js";import"./useRules-CuMqfMco.js";import"./useColors-D9zcCcLj.js";import"./VInput-Aamkoi3v.js";import"./VIcon-Cyg6lLFJ.js";import"./color-DBZ401Qc.js";import"./size-BcjBLUuf.js";import"./index-BL6Fe43C.js";import"./transition-C5t6RN5C.js";import"./density-DbeSM5FU.js";import"./FSButton-IOjgFtgv.js";import"./FSRouterLink-K3jD-Apa.js";import"./FSText-BrIEZV9y.js";import"./FSIcon-DgVXcX6T.js";import"./FSCard-BnBuM8J3.js";import"./VProgressCircular-CX-ksFPS.js";import"./intersectionObserver-CfzksODW.js";import"./attrs-MHE5gvkP.js";import"./VTextField-DG1HdYMr.js";import"./VField-BRM9DguZ.js";import"./VLabel-Bf3QwykE.js";import"./loader-DlUsJnP1.js";import"./VProgressLinear-C0UuMv6j.js";import"./anchor-DE1dbtGr.js";import"./rounded-uxzZ7CDI.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-CdMpZFiy.js";import"./forwardRefs-C-GTDzx5.js";import"./index-CeMmhNdC.js";import"./FSDialogSubmit-37HDLdkX.js";import"./FSFadeOut-D4dDLL3V.js";import"./FSDialog-C8chxlPe.js";import"./VDialog-s5PH2yIz.js";import"./VOverlay-DA8SJlpx.js";import"./lazy-BkR7gRkd.js";import"./router-D1oVUHuh.js";import"./scopeId-DrXc3xPE.js";import"./dialog-transition-CyPpdojl.js";import"./useConfirmEdit-Cvw6vQDZ.js";import"./props-CkbQL5BV.js";import"./preload-helper-Dp1pzeXC.js";const T=y({name:"FSBaseTitleConfiguration",components:{FSTranslateField:s},props:{title:{type:String,required:!1},subtitle:{type:String,required:!1},translations:{type:Array,required:!1},showSubtitle:{type:Boolean,required:!1,default:!0}},emits:["update:title","update:subtitle","update:translations"],setup(t){return{props:t}}});function V(t,e,W,h,k,q){return n(),B(F,null,[C(s,{property:"title",label:t.$tr("ui.common.title","Title"),modelValue:t.props.title,maxWidth:null,translations:t.props.translations,"onUpdate:modelValue":e[0]||(e[0]=o=>t.$emit("update:title",o)),"onUpdate:translations":e[1]||(e[1]=o=>t.$emit("update:translations",o))},null,8,["label","modelValue","translations"]),t.props.showSubtitle?(n(),$(s,{key:0,property:"subtitle",maxWidth:null,label:t.$tr("ui.widget.subtitle","Subtitle"),modelValue:t.props.subtitle,"onUpdate:modelValue":e[2]||(e[2]=o=>t.$emit("update:subtitle",o)),"onUpdate:translations":e[3]||(e[3]=o=>t.$emit("update:translations",o))},null,8,["label","modelValue"])):w("",!0)],64)}const a=c(T,[["render",V]]),kt={title:"Core/Components/WidgetConfigurations/BaseTitleConfiguration",component:a,tags:["autodocs"],argTypes:{...S([s],a),...f(a)}},b={render:t=>({components:{FSBaseTitleConfiguration:a},setup(){return{args:t}},template:`
      <FSBaseTitleConfiguration
        v-model:title="args.title"
        v-model:subtitle="args.subtitle"
        v-model:translations="args.translations"
        v-bind="args"
      />
    `})},r={...b,args:{title:"My widget",subtitle:"A short description",translations:[]}},i={...b,args:{title:"My widget",translations:[],showSubtitle:!1}},qt=["Default","WithoutSubtitle"];var p,l,m;r.parameters={...r.parameters,docs:{...(p=r.parameters)==null?void 0:p.docs,source:{originalSource:`{
  ...BaseStory,
  args: {
    title: "My widget",
    subtitle: "A short description",
    translations: [],
  },
}`,...(m=(l=r.parameters)==null?void 0:l.docs)==null?void 0:m.source}}};var u,d,g;i.parameters={...i.parameters,docs:{...(u=i.parameters)==null?void 0:u.docs,source:{originalSource:`{
  ...BaseStory,
  args: {
    title: "My widget",
    translations: [],
    showSubtitle: false,
  },
}`,...(g=(d=i.parameters)==null?void 0:d.docs)==null?void 0:g.source}}};export{r as Default,i as WithoutSubtitle,qt as __namedExportsOrder,kt as default};
