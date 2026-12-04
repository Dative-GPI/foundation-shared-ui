import{a as f,b as S}from"./properties-Qw-O9fbT.js";import{F as s}from"./FSTranslateField-Bvn0_RTy.js";import{aa as y,ag as c,al as B,b as C,ah as $,am as w,F,an as n}from"./iframe-B-aTjdgU.js";import"./FSDialogSubmit-D9-8ppWR.js";import"./FSFadeOut-DnPgUn2-.js";import"./useBreakpoints-BUlwDCMl.js";import"./useColors-CjhsT2PJ.js";import"./css-B_AZAk4r.js";import"./FSButton-CnMC0QuD.js";import"./FSRouterLink-qMGg9vPi.js";import"./FSText-C9yQxUsL.js";import"./useSlots-BVnWFlln.js";import"./FSSpan-C0hD_rtU.js";import"./FSIcon-kYxhQpBa.js";import"./VIcon-pB5lRje4.js";import"./color-CmU1hPGL.js";import"./size-DBAVtyfh.js";import"./FSCard-BZg6SCzt.js";import"./FSRow-CA_gLnG8.js";import"./VProgressCircular-BVXw5LOz.js";import"./intersectionObserver-DeAXVn_K.js";import"./FSCol-CbFaK-Y1.js";import"./attrs-MHE5gvkP.js";import"./FSDialog-Bw5cr8YC.js";import"./VDialog-Dd0kOxsW.js";import"./VOverlay-m43Qd8Ie.js";import"./easing-DY7PVvcf.js";import"./anchor-CUFzslut.js";import"./lazy-Ba4sW-ox.js";import"./router-4VCx4_Ap.js";import"./scopeId-yDI1GnDA.js";import"./transition-6b1RHmDX.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CgoHC2GQ.js";import"./VDefaultsProvider-D5yqZOZX.js";import"./FSTextField-CFF1H_s6.js";import"./FSBaseField-DTaVVJzy.js";import"./useRules-JJhMymbD.js";import"./VTextField-C-txpP_I.js";import"./VField-Bf5xefs5.js";import"./index-DFnmWODV.js";import"./VLabel-B-9cqiXH.js";import"./VInput-D4_Ml9uG.js";import"./density-CdvoM63E.js";import"./loader-Da8VCqo0.js";import"./VProgressLinear-DhKv4yer.js";import"./rounded-Da_MCWre.js";import"./index-X_8bFy3h.js";import"./preload-helper-Dp1pzeXC.js";const T=y({name:"FSBaseTitleConfiguration",components:{FSTranslateField:s},props:{title:{type:String,required:!1},subtitle:{type:String,required:!1},translations:{type:Array,required:!1},showSubtitle:{type:Boolean,required:!1,default:!0}},emits:["update:title","update:subtitle","update:translations"],setup(t){return{props:t}}});function V(t,e,W,h,k,q){return n(),B(F,null,[C(s,{property:"title",label:t.$tr("ui.common.title","Title"),modelValue:t.props.title,maxWidth:null,translations:t.props.translations,"onUpdate:modelValue":e[0]||(e[0]=o=>t.$emit("update:title",o)),"onUpdate:translations":e[1]||(e[1]=o=>t.$emit("update:translations",o))},null,8,["label","modelValue","translations"]),t.props.showSubtitle?(n(),$(s,{key:0,property:"subtitle",maxWidth:null,label:t.$tr("ui.widget.subtitle","Subtitle"),modelValue:t.props.subtitle,"onUpdate:modelValue":e[2]||(e[2]=o=>t.$emit("update:subtitle",o)),"onUpdate:translations":e[3]||(e[3]=o=>t.$emit("update:translations",o))},null,8,["label","modelValue"])):w("",!0)],64)}const a=c(T,[["render",V]]),Vt={title:"Core/Components/WidgetConfigurations/BaseTitleConfiguration",component:a,tags:["autodocs"],argTypes:{...S([s],a),...f(a)}},b={render:t=>({components:{FSBaseTitleConfiguration:a},setup(){return{args:t}},template:`
      <FSBaseTitleConfiguration
        v-model:title="args.title"
        v-model:subtitle="args.subtitle"
        v-model:translations="args.translations"
        v-bind="args"
      />
    `})},r={...b,args:{title:"My widget",subtitle:"A short description",translations:[]}},i={...b,args:{title:"My widget",translations:[],showSubtitle:!1}},Wt=["Default","WithoutSubtitle"];var p,l,m;r.parameters={...r.parameters,docs:{...(p=r.parameters)==null?void 0:p.docs,source:{originalSource:`{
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
}`,...(g=(d=i.parameters)==null?void 0:d.docs)==null?void 0:g.source}}};export{r as Default,i as WithoutSubtitle,Wt as __namedExportsOrder,Vt as default};
