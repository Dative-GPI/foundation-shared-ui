import{a as f,b as C}from"./properties-Qw-O9fbT.js";import{F}from"./FSCol-CyS6Xbs4.js";import g from"./FSTextField-D0PPDsxX.js";import{F as d}from"./FSSearchField-LuJfotqm.js";import{aa as b,ag as V,ah as h,ai as I,ay as y,m as k,an as v,ao as O,aj as $,at as q,au as B,av as P}from"./iframe-DlyuLlRf.js";import"./css-b9clbzqz.js";import"./useBreakpoints-Bo7Vz9Lm.js";import"./FSBaseField-CWq941Es.js";import"./FSSpan-DCcJhXII.js";import"./useSlots-BcMWqHgk.js";import"./FSRow-Bf0_rEGm.js";import"./useColors-DM2uc4hv.js";import"./FSButton-BWw-DcjC.js";import"./FSRouterLink-EjJeIo1b.js";import"./FSText-BA6K_Ux5.js";import"./FSIcon-CkifHRCh.js";import"./VIcon-8GWb4HvZ.js";import"./color-Cc7hPuSA.js";import"./size-BRtepytB.js";import"./FSCard-d-UG1ugV.js";import"./VProgressCircular-CiEv4GLy.js";import"./intersectionObserver-CUWXNr_f.js";import"./attrs-MHE5gvkP.js";import"./useRules-YyaAnVFL.js";import"./VTextField-BU_cznCm.js";import"./VField-55e6gLBR.js";import"./index-USpEXbTj.js";import"./transition-DHy3m992.js";import"./VLabel-CHLyZ6U8.js";import"./VInput-DalkDNMl.js";import"./density-CYCKSToe.js";import"./loader-Dwzf3dWD.js";import"./VProgressLinear-BUuULMmj.js";import"./anchor-CrqI_jVN.js";import"./rounded-D8D6MXVY.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-BDL2LWlN.js";import"./forwardRefs-C-GTDzx5.js";import"./index-9C63Hyvt.js";import"./preload-helper-Dp1pzeXC.js";const _=b({name:"FSClosableSearchField",components:{FSSearchField:d},props:{closable:{type:Boolean,required:!1,default:!0},unfocusOnClose:{type:Boolean,required:!1,default:!0},clearOnClose:{type:Boolean,required:!1,default:!0},modelValue:{type:String,required:!1,default:null},appendInnerIcon:{type:String,required:!1,default:"mdi-close"}},emits:["update:modelValue","close"],setup(e,{emit:o}){return{props:e,onCloseClicked:t=>{var n;e.closable&&(e.unfocusOnClose&&(t.preventDefault(),t.stopPropagation(),(n=document.activeElement)==null||n.blur()),e.clearOnClose&&o("update:modelValue",null),o("close"))}}}});function j(e,o,u,t,n,E){const c=v("FSSearchField");return O(),h(c,k({modelValue:e.props.modelValue,appendInnerIcon:e.props.closable?e.props.appendInnerIcon:null,clearable:!1,"onClick:appendInner":e.onCloseClicked,"onUpdate:modelValue":o[0]||(o[0]=l=>e.$emit("update:modelValue",l))},e.$attrs),I({_:2},[y(e.$slots,(l,s)=>({name:s,fn:$(S=>[q(e.$slots,s,B(P(S)))])}))]),1040,["modelValue","appendInnerIcon","onClick:appendInner"])}const a=V(_,[["render",j]]),Ve={title:"Shared/Components/Input fields/ClosableSearchField",component:a,tags:["autodocs"],argTypes:{...C([g,d],a),...f(a)}},r={args:{},render:e=>({components:{FSClosableSearchField:a,FSCol:F},props:Object.keys(e),setup(){return{args:e}},template:`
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
