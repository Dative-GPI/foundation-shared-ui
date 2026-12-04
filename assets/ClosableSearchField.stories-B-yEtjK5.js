import{a as S,b as C}from"./properties-Qw-O9fbT.js";import{F}from"./FSCol-BkhUY45U.js";import g from"./FSTextField-DLxNFMCw.js";import{F as d}from"./FSSearchField-BfwWL2AK.js";import{af as b,ag as V,ah as h,ai as I,ay as y,m as k,an as v,ao as O,aj as $,at as q,au as B,av as P}from"./iframe-BA4YvDXV.js";import"./css-Dv8y04Ht.js";import"./useBreakpoints-uE1swXB9.js";import"./FSBaseField-9KDtNB4R.js";import"./FSSpan-C8ID-C0D.js";import"./useSlots-DGj2SLml.js";import"./FSRow-CXpG3h5N.js";import"./useColors-Qw2_e5NM.js";import"./FSButton-Dr79wryi.js";import"./FSRouterLink-CSHEO-RV.js";import"./FSText-vlW3Hdvx.js";import"./FSIcon-BAj-WuY7.js";import"./VIcon-DI4mIUoj.js";import"./color-CtvvVvxy.js";import"./size-ChtvE9TN.js";import"./FSCard-6ZmDQv0w.js";import"./VProgressCircular-BHSwQN8w.js";import"./intersectionObserver-DXqyntog.js";import"./useRules-KhHjjM_C.js";import"./VTextField-CtxAJ1i6.js";import"./VField-5SsD88Un.js";import"./index-TAvX5UWw.js";import"./transition-9__N8JpF.js";import"./VLabel-zolNNKkz.js";import"./VInput-AALbDZC4.js";import"./density-DK8SSnBf.js";import"./loader-DprC_eDj.js";import"./VProgressLinear-DB33WBoE.js";import"./anchor-CMOPXtNZ.js";import"./rounded-D1GhDbXm.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-BnwK4LrK.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Cef_DBAF.js";import"./preload-helper-Dp1pzeXC.js";const _=b({name:"FSClosableSearchField",components:{FSSearchField:d},props:{closable:{type:Boolean,required:!1,default:!0},unfocusOnClose:{type:Boolean,required:!1,default:!0},clearOnClose:{type:Boolean,required:!1,default:!0},modelValue:{type:String,required:!1,default:null},appendInnerIcon:{type:String,required:!1,default:"mdi-close"}},emits:["update:modelValue","close"],setup(e,{emit:o}){return{props:e,onCloseClicked:t=>{var n;e.closable&&(e.unfocusOnClose&&(t.preventDefault(),t.stopPropagation(),(n=document.activeElement)==null||n.blur()),e.clearOnClose&&o("update:modelValue",null),o("close"))}}}});function j(e,o,u,t,n,E){const c=v("FSSearchField");return O(),h(c,k({modelValue:e.props.modelValue,appendInnerIcon:e.props.closable?e.props.appendInnerIcon:null,clearable:!1,"onClick:appendInner":e.onCloseClicked,"onUpdate:modelValue":o[0]||(o[0]=l=>e.$emit("update:modelValue",l))},e.$attrs),I({_:2},[y(e.$slots,(l,s)=>({name:s,fn:$(f=>[q(e.$slots,s,B(P(f)))])}))]),1040,["modelValue","appendInnerIcon","onClick:appendInner"])}const a=V(_,[["render",j]]),be={title:"Shared/Components/Input fields/ClosableSearchField",component:a,tags:["autodocs"],argTypes:{...C([g,d],a),...S(a)}},r={args:{},render:e=>({components:{FSClosableSearchField:a,FSCol:F},props:Object.keys(e),setup(){return{args:e}},template:`
    <FSCol>
      <FSClosableSearchField
        v-model="args.modelValue"
        v-bind="args"
      />
    </FSCol>`})},Ve=["Variations"];var p,i,m;r.parameters={...r.parameters,docs:{...(p=r.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
  },
  render: (args) => ({
    components: { FSClosableSearchField, FSCol },
    props: Object.keys(args),
    setup() {
      return { args };
    },
    template: \`
    <FSCol>
      <FSClosableSearchField
        v-model="args.modelValue"
        v-bind="args"
      />
    </FSCol>\`
  })
}`,...(m=(i=r.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{r as Variations,Ve as __namedExportsOrder,be as default};
