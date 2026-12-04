import{a as f,b as C}from"./properties-Qw-O9fbT.js";import{F}from"./FSCol-CBBt1YBe.js";import g from"./FSTextField-D3vmmlPh.js";import{F as d}from"./FSSearchField-lme8CPHi.js";import{aa as b,ag as V,ah as h,ai as I,ay as y,m as k,an as v,ao as O,aj as $,at as q,au as B,av as P}from"./iframe-o7GgpNdu.js";import"./css-A97KoUEy.js";import"./useBreakpoints-6tUIJjJR.js";import"./FSBaseField-CStME5XA.js";import"./FSSpan-Cp8O4g9-.js";import"./useSlots-CjW_5Cz9.js";import"./FSRow-DM2IM-Hj.js";import"./useColors-BNi1wxOe.js";import"./FSButton-CLru_L5p.js";import"./FSRouterLink-BG_A7DIL.js";import"./FSText-D0dKs_t9.js";import"./FSIcon-isME0-an.js";import"./VIcon-D02Iicnb.js";import"./color-DDM4Y9pa.js";import"./size-DhAKDz45.js";import"./FSCard-Ddd0yIaT.js";import"./VProgressCircular-CtxYPqn-.js";import"./intersectionObserver-DX81dqJW.js";import"./attrs-MHE5gvkP.js";import"./useRules-CGVwkWbl.js";import"./VTextField-t15LRDsE.js";import"./VField-DONdCVzH.js";import"./index-gJ20pEED.js";import"./transition-D10ufFqv.js";import"./VLabel-DAzXnBvd.js";import"./VInput-A5Fv9amJ.js";import"./density-CZHwXjVL.js";import"./loader-BSh9PpMF.js";import"./VProgressLinear-DEDWrNei.js";import"./anchor-CyDNMOHR.js";import"./rounded-Cvb6P2KU.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-5t0ixeJt.js";import"./forwardRefs-C-GTDzx5.js";import"./index-XlQsFLJ6.js";import"./preload-helper-Dp1pzeXC.js";const _=b({name:"FSClosableSearchField",components:{FSSearchField:d},props:{closable:{type:Boolean,required:!1,default:!0},unfocusOnClose:{type:Boolean,required:!1,default:!0},clearOnClose:{type:Boolean,required:!1,default:!0},modelValue:{type:String,required:!1,default:null},appendInnerIcon:{type:String,required:!1,default:"mdi-close"}},emits:["update:modelValue","close"],setup(e,{emit:o}){return{props:e,onCloseClicked:t=>{var n;e.closable&&(e.unfocusOnClose&&(t.preventDefault(),t.stopPropagation(),(n=document.activeElement)==null||n.blur()),e.clearOnClose&&o("update:modelValue",null),o("close"))}}}});function j(e,o,u,t,n,E){const c=v("FSSearchField");return O(),h(c,k({modelValue:e.props.modelValue,appendInnerIcon:e.props.closable?e.props.appendInnerIcon:null,clearable:!1,"onClick:appendInner":e.onCloseClicked,"onUpdate:modelValue":o[0]||(o[0]=l=>e.$emit("update:modelValue",l))},e.$attrs),I({_:2},[y(e.$slots,(l,s)=>({name:s,fn:$(S=>[q(e.$slots,s,B(P(S)))])}))]),1040,["modelValue","appendInnerIcon","onClick:appendInner"])}const a=V(_,[["render",j]]),Ve={title:"Shared/Components/Input fields/ClosableSearchField",component:a,tags:["autodocs"],argTypes:{...C([g,d],a),...f(a)}},r={args:{},render:e=>({components:{FSClosableSearchField:a,FSCol:F},props:Object.keys(e),setup(){return{args:e}},template:`
    <FSCol>
      <FSClosableSearchField
        v-model="args.modelValue"
        v-bind="args"
      />
    </FSCol>`})},he=["Variations"];var p,i,m;r.parameters={...r.parameters,docs:{...(p=r.parameters)==null?void 0:p.docs,source:{originalSource:`{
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
}`,...(m=(i=r.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{r as Variations,he as __namedExportsOrder,Ve as default};
