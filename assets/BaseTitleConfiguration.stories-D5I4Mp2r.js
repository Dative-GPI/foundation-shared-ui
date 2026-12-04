import{a as S,b as c}from"./properties-Qw-O9fbT.js";import{F as b}from"./FSTranslateField-D3qGY5aM.js";import{aa as y,ag as F,al as B,b as C,ah as T,am as $,F as w,an as V,ao as n}from"./iframe-DlyuLlRf.js";import"./FSDialogSubmit-C-O6v8KM.js";import"./FSFadeOut-BcG5oJmV.js";import"./useBreakpoints-Bo7Vz9Lm.js";import"./useColors-DM2uc4hv.js";import"./css-b9clbzqz.js";import"./FSButton-BWw-DcjC.js";import"./FSRouterLink-EjJeIo1b.js";import"./FSText-BA6K_Ux5.js";import"./useSlots-BcMWqHgk.js";import"./FSSpan-DCcJhXII.js";import"./FSIcon-CkifHRCh.js";import"./VIcon-8GWb4HvZ.js";import"./color-Cc7hPuSA.js";import"./size-BRtepytB.js";import"./FSCard-d-UG1ugV.js";import"./FSRow-Bf0_rEGm.js";import"./VProgressCircular-CiEv4GLy.js";import"./intersectionObserver-CUWXNr_f.js";import"./FSCol-CyS6Xbs4.js";import"./attrs-MHE5gvkP.js";import"./FSDialog-BzhM9D-K.js";import"./VDialog-xsXXkEup.js";import"./VOverlay-mbKp0k7I.js";import"./easing-DY7PVvcf.js";import"./anchor-CrqI_jVN.js";import"./lazy-BpOh6EEu.js";import"./router-DjysLGqs.js";import"./scopeId-BMP1zl6p.js";import"./transition-DHy3m992.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-2REZvEKu.js";import"./VDefaultsProvider-BDL2LWlN.js";import"./FSTextField-D0PPDsxX.js";import"./FSBaseField-CWq941Es.js";import"./useRules-YyaAnVFL.js";import"./VTextField-BU_cznCm.js";import"./VField-55e6gLBR.js";import"./index-USpEXbTj.js";import"./VLabel-CHLyZ6U8.js";import"./VInput-DalkDNMl.js";import"./density-CYCKSToe.js";import"./loader-Dwzf3dWD.js";import"./VProgressLinear-BUuULMmj.js";import"./rounded-D8D6MXVY.js";import"./index-9C63Hyvt.js";import"./preload-helper-Dp1pzeXC.js";const v=y({name:"FSBaseTitleConfiguration",components:{FSTranslateField:b},props:{title:{type:String,required:!1},subtitle:{type:String,required:!1},translations:{type:Array,required:!1},showSubtitle:{type:Boolean,required:!1,default:!0}},emits:["update:title","update:subtitle","update:translations"],setup(t){return{props:t}}});function W(t,e,h,k,q,A){const s=V("FSTranslateField");return n(),B(w,null,[C(s,{property:"title",label:t.$tr("ui.common.title","Title"),modelValue:t.props.title,maxWidth:null,translations:t.props.translations,"onUpdate:modelValue":e[0]||(e[0]=o=>t.$emit("update:title",o)),"onUpdate:translations":e[1]||(e[1]=o=>t.$emit("update:translations",o))},null,8,["label","modelValue","translations"]),t.props.showSubtitle?(n(),T(s,{key:0,property:"subtitle",maxWidth:null,label:t.$tr("ui.widget.subtitle","Subtitle"),modelValue:t.props.subtitle,"onUpdate:modelValue":e[2]||(e[2]=o=>t.$emit("update:subtitle",o)),"onUpdate:translations":e[3]||(e[3]=o=>t.$emit("update:translations",o))},null,8,["label","modelValue"])):$("",!0)],64)}const a=F(v,[["render",W]]),Wt={title:"Core/Components/WidgetConfigurations/BaseTitleConfiguration",component:a,tags:["autodocs"],argTypes:{...c([b],a),...S(a)}},f={render:t=>({components:{FSBaseTitleConfiguration:a},setup(){return{args:t}},template:`
      <FSBaseTitleConfiguration
        v-model:title="args.title"
        v-model:subtitle="args.subtitle"
        v-model:translations="args.translations"
        v-bind="args"
      />
    `})},r={...f,args:{title:"My widget",subtitle:"A short description",translations:[]}},i={...f,args:{title:"My widget",translations:[],showSubtitle:!1}},ht=["Default","WithoutSubtitle"];var p,l,m;r.parameters={...r.parameters,docs:{...(p=r.parameters)==null?void 0:p.docs,source:{originalSource:`{
  ...BaseStory,
  args: {
    title: 'My widget',
    subtitle: 'A short description',
    translations: [],
  },
}`,...(m=(l=r.parameters)==null?void 0:l.docs)==null?void 0:m.source}}};var u,d,g;i.parameters={...i.parameters,docs:{...(u=i.parameters)==null?void 0:u.docs,source:{originalSource:`{
  ...BaseStory,
  args: {
    title: 'My widget',
    translations: [],
    showSubtitle: false,
  },
}`,...(g=(d=i.parameters)==null?void 0:d.docs)==null?void 0:g.source}}};export{r as Default,i as WithoutSubtitle,ht as __namedExportsOrder,Wt as default};
