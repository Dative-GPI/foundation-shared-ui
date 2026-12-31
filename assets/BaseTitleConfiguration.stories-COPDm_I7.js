import{a as f,b as S}from"./properties-BMq2UD_t.js";import{F as s}from"./FSTranslateField-BiQq4E-v.js";import{ah as y,am as c,ar as B,b as C,an as $,as as w,F,at as n}from"./iframe-t61Uw_wq.js";import"./FSTextField-Chtw2UzX.js";import"./FSBaseField-DASBNasu.js";import"./FSSpan-USu0kJ9F.js";import"./useSlots-BDyDb83v.js";import"./useTextFonts-DIJATcgw.js";import"./useBreakpoints-DEqbQhD1.js";import"./FSCol-Cd028VgW.js";import"./css-BSHvCbFd.js";import"./FSRow-COLt22nu.js";import"./useRules-DlGsDjNf.js";import"./useColors-CDZmJYrK.js";import"./VInput-DKV57nUl.js";import"./VIcon-DVtzRvqD.js";import"./color-DRizlGtg.js";import"./size-lrvAa6yI.js";import"./index-DlWtMRhC.js";import"./transition-BL3NSQLF.js";import"./density-CJGqlnF4.js";import"./FSButton-CuKpbHj0.js";import"./FSRouterLink-DfAU4slr.js";import"./FSText-nVm17Fai.js";import"./FSIcon-CIeoubGq.js";import"./FSCard-XBZ6n8AG.js";import"./VProgressCircular-BXss7C5q.js";import"./intersectionObserver-Bn79pqEF.js";import"./attrs-MHE5gvkP.js";import"./VTextField-Bw1vqHYz.js";import"./VField-BfbaBJ6V.js";import"./VLabel-i9L2j_qj.js";import"./loader-3Y0HeGI9.js";import"./VProgressLinear-6tes4scm.js";import"./anchor-CTQBcaU-.js";import"./rounded-XVC80URW.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-ByhRhdAi.js";import"./forwardRefs-C-GTDzx5.js";import"./index-r4WpFvsW.js";import"./FSDialogSubmit-rDCEsJpb.js";import"./FSFadeOut-BdgjL3bs.js";import"./FSDialog-CAPIwmsP.js";import"./VDialog-CdXtXzxm.js";import"./VOverlay-D2rmqGIU.js";import"./lazy-D6dWcwXf.js";import"./router-BjiUc8M1.js";import"./scopeId-DqZI3lHs.js";import"./dialog-transition-Cy5oGBWX.js";import"./useConfirmEdit-C4pmD471.js";import"./props-CkbQL5BV.js";import"./preload-helper-Dp1pzeXC.js";const T=y({name:"FSBaseTitleConfiguration",components:{FSTranslateField:s},props:{title:{type:String,required:!1},subtitle:{type:String,required:!1},translations:{type:Array,required:!1},showSubtitle:{type:Boolean,required:!1,default:!0}},emits:["update:title","update:subtitle","update:translations"],setup(t){return{props:t}}});function V(t,e,W,h,k,q){return n(),B(F,null,[C(s,{property:"title",label:t.$tr("ui.common.title","Title"),modelValue:t.props.title,maxWidth:null,translations:t.props.translations,"onUpdate:modelValue":e[0]||(e[0]=o=>t.$emit("update:title",o)),"onUpdate:translations":e[1]||(e[1]=o=>t.$emit("update:translations",o))},null,8,["label","modelValue","translations"]),t.props.showSubtitle?(n(),$(s,{key:0,property:"subtitle",maxWidth:null,label:t.$tr("ui.widget.subtitle","Subtitle"),modelValue:t.props.subtitle,"onUpdate:modelValue":e[2]||(e[2]=o=>t.$emit("update:subtitle",o)),"onUpdate:translations":e[3]||(e[3]=o=>t.$emit("update:translations",o))},null,8,["label","modelValue"])):w("",!0)],64)}const a=c(T,[["render",V]]),kt={title:"Core/Components/WidgetConfigurations/BaseTitleConfiguration",component:a,tags:["autodocs"],argTypes:{...S([s],a),...f(a)}},b={render:t=>({components:{FSBaseTitleConfiguration:a},setup(){return{args:t}},template:`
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
