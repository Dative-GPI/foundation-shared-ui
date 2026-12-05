import{a as f,b as C}from"./properties-Qw-O9fbT.js";import{F as S}from"./FSCol-DyMOPWAa.js";import F from"./FSTextField-X-ox9_qP.js";import{F as l}from"./FSSearchField-DK3xaeV0.js";import{aa as g,af as b,ag as V,ah as I,au as h,m as k,am as y,ai as O,ar as $,as as v,at as q}from"./iframe-DRYd8-rE.js";import"./css-DLqjJy08.js";import"./useBreakpoints-BMjyCyED.js";import"./FSBaseField-4PjvRxbN.js";import"./FSSpan-Dih4vwh9.js";import"./useSlots-C-JOfHb7.js";import"./FSRow-C30c82we.js";import"./useColors-DLwV41R9.js";import"./FSButton-DI7BRigq.js";import"./FSRouterLink-uYsjdOmH.js";import"./FSText-2XczAiWf.js";import"./FSIcon-CKa2dZht.js";import"./VIcon-FY4CLpxi.js";import"./color-CwN6KGm-.js";import"./size-CUGKKYUk.js";import"./FSCard-schC8JFg.js";import"./VProgressCircular-CzDIcpQs.js";import"./intersectionObserver-tlzbhX34.js";import"./attrs-MHE5gvkP.js";import"./useRules-DrjSgQ7q.js";import"./VTextField-CgLU4UZq.js";import"./VField-BP07NVnM.js";import"./index-ClOxyLka.js";import"./transition-BDc_bc7I.js";import"./VLabel-DHBCZRLN.js";import"./VInput-BfctrBtS.js";import"./density--IXOrkWl.js";import"./loader-cFGsCbZ9.js";import"./VProgressLinear-BGK88qyr.js";import"./anchor-DcLjiaPz.js";import"./rounded-D4gONot-.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DcXUL0P7.js";import"./forwardRefs-C-GTDzx5.js";import"./index-DVw7Hg4U.js";import"./preload-helper-Dp1pzeXC.js";const B=g({name:"FSClosableSearchField",components:{FSSearchField:l},props:{closable:{type:Boolean,required:!1,default:!0},unfocusOnClose:{type:Boolean,required:!1,default:!0},clearOnClose:{type:Boolean,required:!1,default:!0},modelValue:{type:String,required:!1,default:null},appendInnerIcon:{type:String,required:!1,default:"mdi-close"}},emits:["update:modelValue","close"],setup(e,{emit:o}){return{props:e,onCloseClicked:t=>{var n;e.closable&&(e.unfocusOnClose&&(t.preventDefault(),t.stopPropagation(),(n=document.activeElement)==null||n.blur()),e.clearOnClose&&o("update:modelValue",null),o("close"))}}}});function P(e,o,u,t,n,E){return y(),V(l,k({modelValue:e.props.modelValue,appendInnerIcon:e.props.closable?e.props.appendInnerIcon:null,clearable:!1,"onClick:appendInner":e.onCloseClicked,"onUpdate:modelValue":o[0]||(o[0]=s=>e.$emit("update:modelValue",s))},e.$attrs),I({_:2},[h(e.$slots,(s,p)=>({name:p,fn:O(c=>[$(e.$slots,p,v(q(c)))])}))]),1040,["modelValue","appendInnerIcon","onClick:appendInner"])}const a=b(B,[["render",P]]),ge={title:"Shared/Components/Input fields/ClosableSearchField",component:a,tags:["autodocs"],argTypes:{...C([F,l],a),...f(a)}},r={args:{},render:e=>({components:{FSClosableSearchField:a,FSCol:S},props:Object.keys(e),setup(){return{args:e}},template:`
    <FSCol>
      <FSClosableSearchField
        v-model="args.modelValue"
        v-bind="args"
      />
    </FSCol>`})},be=["Variations"];var i,m,d;r.parameters={...r.parameters,docs:{...(i=r.parameters)==null?void 0:i.docs,source:{originalSource:`{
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
}`,...(d=(m=r.parameters)==null?void 0:m.docs)==null?void 0:d.source}}};export{r as Variations,be as __namedExportsOrder,ge as default};
