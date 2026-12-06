import{a as f,b as S}from"./properties-Bh9z9y1n.js";import{F as s}from"./FSTranslateField-BwL-IN-e.js";import{ag as y,ah as c,am as B,b as C,ai as $,an as w,F,ao as n}from"./iframe-BH4-ANPI.js";import"./FSTextField-B_RoYreF.js";import"./FSBaseField-PjyyTPcu.js";import"./FSSpan-BL9yI-eD.js";import"./useBreakpoints-C_4cc6EY.js";import"./useSlots-DXLDqfrS.js";import"./FSCol-DN5hATBE.js";import"./css-veo0I_SR.js";import"./FSRow-CYsqV3ei.js";import"./useRules-BvF8CjO6.js";import"./useColors-b9iW5NUu.js";import"./VInput-CPA_bpAY.js";import"./VIcon-0QF0XkUq.js";import"./color-CVWm3h_d.js";import"./size-BHwM4Oob.js";import"./index-B-Qutnfi.js";import"./transition-DVqul4Lb.js";import"./density-ByJsg2Df.js";import"./FSButton-DJyeefwW.js";import"./FSRouterLink-E2Jh4vVX.js";import"./FSText-D6D59gb_.js";import"./FSIcon-BychSWsL.js";import"./FSCard-BXDuTvED.js";import"./VProgressCircular-C61OlY_a.js";import"./intersectionObserver-DaRZEz1_.js";import"./attrs-MHE5gvkP.js";import"./VTextField-BKmxq8Su.js";import"./VField-CLgoD6OQ.js";import"./VLabel-B2MRPALN.js";import"./loader-DjrS8I41.js";import"./VProgressLinear-BCLY0ADM.js";import"./anchor-kKhaUkDv.js";import"./rounded-Bn7wwJ26.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DbarXfNY.js";import"./forwardRefs-C-GTDzx5.js";import"./index-TzuLTxkm.js";import"./FSDialogSubmit-C2R5IlRx.js";import"./FSFadeOut-D8HC-V5G.js";import"./FSDialog-DEISz9x2.js";import"./VDialog-lDljvBb2.js";import"./VOverlay-CzAD_2-G.js";import"./lazy-Bvwr_vlf.js";import"./router-DMfhxDrR.js";import"./scopeId-Bet7CSwW.js";import"./dialog-transition-7o-_ky7u.js";import"./useConfirmEdit-DeJtSJka.js";import"./props-CkbQL5BV.js";import"./preload-helper-Dp1pzeXC.js";const T=y({name:"FSBaseTitleConfiguration",components:{FSTranslateField:s},props:{title:{type:String,required:!1},subtitle:{type:String,required:!1},translations:{type:Array,required:!1},showSubtitle:{type:Boolean,required:!1,default:!0}},emits:["update:title","update:subtitle","update:translations"],setup(t){return{props:t}}});function V(t,e,W,h,k,q){return n(),B(F,null,[C(s,{property:"title",label:t.$tr("ui.common.title","Title"),modelValue:t.props.title,maxWidth:null,translations:t.props.translations,"onUpdate:modelValue":e[0]||(e[0]=o=>t.$emit("update:title",o)),"onUpdate:translations":e[1]||(e[1]=o=>t.$emit("update:translations",o))},null,8,["label","modelValue","translations"]),t.props.showSubtitle?(n(),$(s,{key:0,property:"subtitle",maxWidth:null,label:t.$tr("ui.widget.subtitle","Subtitle"),modelValue:t.props.subtitle,"onUpdate:modelValue":e[2]||(e[2]=o=>t.$emit("update:subtitle",o)),"onUpdate:translations":e[3]||(e[3]=o=>t.$emit("update:translations",o))},null,8,["label","modelValue"])):w("",!0)],64)}const a=c(T,[["render",V]]),ht={title:"Core/Components/WidgetConfigurations/BaseTitleConfiguration",component:a,tags:["autodocs"],argTypes:{...S([s],a),...f(a)}},b={render:t=>({components:{FSBaseTitleConfiguration:a},setup(){return{args:t}},template:`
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
