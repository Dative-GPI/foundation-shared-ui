import{a as f,b as S}from"./properties-Qw-O9fbT.js";import{F as s}from"./FSTranslateField-Bd-BkKE1.js";import{aa as y,af as c,ak as B,b as C,ag as $,al as w,F,am as n}from"./iframe-DCShB-YT.js";import"./FSDialogSubmit-apGw_DTA.js";import"./FSFadeOut-mPGfDtM9.js";import"./useBreakpoints-SI6kURv0.js";import"./useColors-DV2JO-RJ.js";import"./css-B95V08Qz.js";import"./FSButton-CXvVxdTp.js";import"./FSRouterLink-BwOfIvKL.js";import"./FSText-BhZEvkyh.js";import"./useSlots-BCTY6I8h.js";import"./FSSpan-BmIWtC-4.js";import"./FSIcon-BMPa4YUc.js";import"./VIcon-DENSUaUO.js";import"./color-D-eh9wYE.js";import"./size-BeVhU3ol.js";import"./FSCard-BX1Lphlb.js";import"./FSRow-BRUz8C5e.js";import"./VProgressCircular-Cge7DoVz.js";import"./intersectionObserver-BEsCRQVN.js";import"./FSCol-CW9w_jFJ.js";import"./attrs-MHE5gvkP.js";import"./FSDialog-BXBnqtj1.js";import"./VDialog-Dc4bXxUx.js";import"./VOverlay-G62JdHKg.js";import"./easing-DY7PVvcf.js";import"./anchor-B8Qnrq2Q.js";import"./lazy-CVTjXEbE.js";import"./router-zEdBB9lq.js";import"./scopeId-8_ulc5q_.js";import"./transition-zT-vWVdu.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-Db6f4Ci_.js";import"./VDefaultsProvider-CJEuOC_M.js";import"./FSTextField-3PvWni6A.js";import"./FSBaseField-BPTLlCSs.js";import"./useRules-Dxh9h8F9.js";import"./VTextField-CG-V1ahL.js";import"./VField-DSjFWGHl.js";import"./index-BWWq-r2K.js";import"./VLabel-UyGS8-Mo.js";import"./VInput-wklDkECJ.js";import"./density-SMNsfjKz.js";import"./loader-BhzQ4rl6.js";import"./VProgressLinear-XX5CdX_K.js";import"./rounded-D7XKqZwP.js";import"./index-UiRQittj.js";import"./preload-helper-Dp1pzeXC.js";const T=y({name:"FSBaseTitleConfiguration",components:{FSTranslateField:s},props:{title:{type:String,required:!1},subtitle:{type:String,required:!1},translations:{type:Array,required:!1},showSubtitle:{type:Boolean,required:!1,default:!0}},emits:["update:title","update:subtitle","update:translations"],setup(t){return{props:t}}});function V(t,e,k,W,q,v){return n(),B(F,null,[C(s,{property:"title",label:t.$tr("ui.common.title","Title"),modelValue:t.props.title,maxWidth:null,translations:t.props.translations,"onUpdate:modelValue":e[0]||(e[0]=o=>t.$emit("update:title",o)),"onUpdate:translations":e[1]||(e[1]=o=>t.$emit("update:translations",o))},null,8,["label","modelValue","translations"]),t.props.showSubtitle?(n(),$(s,{key:0,property:"subtitle",maxWidth:null,label:t.$tr("ui.widget.subtitle","Subtitle"),modelValue:t.props.subtitle,"onUpdate:modelValue":e[2]||(e[2]=o=>t.$emit("update:subtitle",o)),"onUpdate:translations":e[3]||(e[3]=o=>t.$emit("update:translations",o))},null,8,["label","modelValue"])):w("",!0)],64)}const a=c(T,[["render",V]]),Vt={title:"Core/Components/WidgetConfigurations/BaseTitleConfiguration",component:a,tags:["autodocs"],argTypes:{...S([s],a),...f(a)}},b={render:t=>({components:{FSBaseTitleConfiguration:a},setup(){return{args:t}},template:`
      <FSBaseTitleConfiguration
        v-model:title="args.title"
        v-model:subtitle="args.subtitle"
        v-model:translations="args.translations"
        v-bind="args"
      />
    `})},r={...b,args:{title:"My widget",subtitle:"A short description",translations:[]}},i={...b,args:{title:"My widget",translations:[],showSubtitle:!1}},kt=["Default","WithoutSubtitle"];var p,l,m;r.parameters={...r.parameters,docs:{...(p=r.parameters)==null?void 0:p.docs,source:{originalSource:`{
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
}`,...(g=(d=i.parameters)==null?void 0:d.docs)==null?void 0:g.source}}};export{r as Default,i as WithoutSubtitle,kt as __namedExportsOrder,Vt as default};
