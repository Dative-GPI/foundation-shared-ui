import{a as f,b as C}from"./properties-Qw-O9fbT.js";import{F as S}from"./FSCol-ZQsvlvlu.js";import F from"./FSTextField-DKepci-n.js";import{F as l}from"./FSSearchField-CjXnGfmm.js";import{aa as g,af as b,ag as V,ah as I,au as h,m as k,am as y,ai as O,ar as $,as as v,at as q}from"./iframe-D66aMssq.js";import"./css-CSYD2b8o.js";import"./useBreakpoints-DA4C5BU1.js";import"./FSBaseField-Db74vm8i.js";import"./FSSpan-5ne5ewzW.js";import"./useSlots-DYTPHP8z.js";import"./FSRow-lMkV5MGu.js";import"./useColors-CBh8UXXb.js";import"./FSButton-BqXFFlkY.js";import"./FSRouterLink-CHcsiFxb.js";import"./FSText-DuJMK2v2.js";import"./FSIcon-BOKikhNu.js";import"./VIcon-cu7EpKkS.js";import"./color-BGBH_ofn.js";import"./size-CHb9InAl.js";import"./FSCard-BSSNnuQR.js";import"./VProgressCircular-BtIpFCUL.js";import"./intersectionObserver-DmWHhma8.js";import"./attrs-MHE5gvkP.js";import"./useRules-DNolPdez.js";import"./VTextField-DkYL3zpV.js";import"./VField-CZfr1xHe.js";import"./index-BWRjBuYh.js";import"./transition-lGG7H3s-.js";import"./VLabel-9o3cZGzS.js";import"./VInput-D9j8lXs_.js";import"./density-Dpw5K7Y6.js";import"./loader-4QB1KYlc.js";import"./VProgressLinear-CKyyX948.js";import"./anchor-3Q5UAXgw.js";import"./rounded-C1bO1qni.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-D0ZmUwM9.js";import"./forwardRefs-C-GTDzx5.js";import"./index-B3D3jRU_.js";import"./preload-helper-Dp1pzeXC.js";const B=g({name:"FSClosableSearchField",components:{FSSearchField:l},props:{closable:{type:Boolean,required:!1,default:!0},unfocusOnClose:{type:Boolean,required:!1,default:!0},clearOnClose:{type:Boolean,required:!1,default:!0},modelValue:{type:String,required:!1,default:null},appendInnerIcon:{type:String,required:!1,default:"mdi-close"}},emits:["update:modelValue","close"],setup(e,{emit:o}){return{props:e,onCloseClicked:t=>{var n;e.closable&&(e.unfocusOnClose&&(t.preventDefault(),t.stopPropagation(),(n=document.activeElement)==null||n.blur()),e.clearOnClose&&o("update:modelValue",null),o("close"))}}}});function P(e,o,u,t,n,E){return y(),V(l,k({modelValue:e.props.modelValue,appendInnerIcon:e.props.closable?e.props.appendInnerIcon:null,clearable:!1,"onClick:appendInner":e.onCloseClicked,"onUpdate:modelValue":o[0]||(o[0]=s=>e.$emit("update:modelValue",s))},e.$attrs),I({_:2},[h(e.$slots,(s,p)=>({name:p,fn:O(c=>[$(e.$slots,p,v(q(c)))])}))]),1040,["modelValue","appendInnerIcon","onClick:appendInner"])}const a=b(B,[["render",P]]),ge={title:"Shared/Components/Input fields/ClosableSearchField",component:a,tags:["autodocs"],argTypes:{...C([F,l],a),...f(a)}},r={args:{},render:e=>({components:{FSClosableSearchField:a,FSCol:S},props:Object.keys(e),setup(){return{args:e}},template:`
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
