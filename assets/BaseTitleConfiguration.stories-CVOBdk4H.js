import{a as f,b as S}from"./properties-BMq2UD_t.js";import{F as s}from"./FSTranslateField-5wKxJ0DN.js";import{ag as y,ah as c,am as B,b as C,ai as $,an as w,F,ao as n}from"./iframe-CpDIKE2Z.js";import"./FSTextField-DEzcnsux.js";import"./FSBaseField-BBLEgP6r.js";import"./FSSpan-BxheYAw6.js";import"./useBreakpoints-DKl2tYbW.js";import"./useSlots-DX8zQT0g.js";import"./FSCol-DM-J39u1.js";import"./css-jWT5Crki.js";import"./FSRow-D5S1YHua.js";import"./useRules-Br0PdBxG.js";import"./useColors-XCLOboem.js";import"./VInput-DIv0MFvC.js";import"./VIcon-CmS8jMLd.js";import"./color-BSsA12K0.js";import"./size-Ch-ygs-7.js";import"./index-DKawZ-AP.js";import"./transition-BWXIfkkm.js";import"./density-mEOx1O6m.js";import"./FSButton-BBG0Vx0J.js";import"./FSRouterLink-Dks8Xst3.js";import"./FSText-BYQC3Ic2.js";import"./FSIcon-Cv5b5_mw.js";import"./FSCard-Ds5lcq4K.js";import"./VProgressCircular-C-2cwn3Q.js";import"./intersectionObserver-CXRPiDim.js";import"./attrs-MHE5gvkP.js";import"./VTextField-CsS79HoX.js";import"./VField-DSzqDrD-.js";import"./VLabel-BwzR5_FK.js";import"./loader-Cmx0CaYu.js";import"./VProgressLinear-EAA7Zgcm.js";import"./anchor-uh2kJOsq.js";import"./rounded-Bk_lWwAF.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-LtlPQT8h.js";import"./forwardRefs-C-GTDzx5.js";import"./index-D8nFqSiv.js";import"./FSDialogSubmit-B1SrKju0.js";import"./FSFadeOut-dwHSO3Y1.js";import"./FSDialog-YPhpFPtI.js";import"./VDialog-DVDVuzKx.js";import"./VOverlay-BbSDkhdW.js";import"./lazy-C2Ebb5Qb.js";import"./router-CtJoThph.js";import"./scopeId-DyA9QDIL.js";import"./dialog-transition-asC3KTIY.js";import"./useConfirmEdit-BeYya3at.js";import"./props-CkbQL5BV.js";import"./preload-helper-Dp1pzeXC.js";const T=y({name:"FSBaseTitleConfiguration",components:{FSTranslateField:s},props:{title:{type:String,required:!1},subtitle:{type:String,required:!1},translations:{type:Array,required:!1},showSubtitle:{type:Boolean,required:!1,default:!0}},emits:["update:title","update:subtitle","update:translations"],setup(t){return{props:t}}});function V(t,e,W,h,k,q){return n(),B(F,null,[C(s,{property:"title",label:t.$tr("ui.common.title","Title"),modelValue:t.props.title,maxWidth:null,translations:t.props.translations,"onUpdate:modelValue":e[0]||(e[0]=o=>t.$emit("update:title",o)),"onUpdate:translations":e[1]||(e[1]=o=>t.$emit("update:translations",o))},null,8,["label","modelValue","translations"]),t.props.showSubtitle?(n(),$(s,{key:0,property:"subtitle",maxWidth:null,label:t.$tr("ui.widget.subtitle","Subtitle"),modelValue:t.props.subtitle,"onUpdate:modelValue":e[2]||(e[2]=o=>t.$emit("update:subtitle",o)),"onUpdate:translations":e[3]||(e[3]=o=>t.$emit("update:translations",o))},null,8,["label","modelValue"])):w("",!0)],64)}const a=c(T,[["render",V]]),ht={title:"Core/Components/WidgetConfigurations/BaseTitleConfiguration",component:a,tags:["autodocs"],argTypes:{...S([s],a),...f(a)}},b={render:t=>({components:{FSBaseTitleConfiguration:a},setup(){return{args:t}},template:`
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
}`,...(g=(d=i.parameters)==null?void 0:d.docs)==null?void 0:g.source}}};export{r as Default,i as WithoutSubtitle,kt as __namedExportsOrder,ht as default};
