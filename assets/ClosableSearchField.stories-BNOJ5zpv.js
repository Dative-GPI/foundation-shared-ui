import{a as f,b as S}from"./properties-BMq2UD_t.js";import{F as C}from"./FSCol-DMOCFiX8.js";import{F}from"./FSTextField-BjafCj9E.js";import{_ as l}from"./FSSearchField-BqdP2IoP.js";import{ah as b,am as g,an as V,ao as I,aB as h,m as y,at as k,ap as O,ay as $,az as v,aA as B}from"./iframe-QyqT_2C4.js";import"./css-1aRicoCy.js";import"./useBreakpoints-DNvbRGDk.js";import"./FSBaseField-CAiNz-mM.js";import"./FSSpan-xQAFXdYG.js";import"./useSlots-DXyfLvAW.js";import"./useTextFonts-BI8h0ufG.js";import"./FSRow-xJ-qW8-Z.js";import"./useRules-DQKIhHe6.js";import"./useColors-ZRmFGePm.js";import"./VInput-CcJGcy18.js";import"./VIcon-BxpqLi_P.js";import"./color-D9QnzjdJ.js";import"./size-DIT7cU7l.js";import"./index-BJpyORQ1.js";import"./transition-CjAUwc8X.js";import"./density-Dcin4X7K.js";import"./FSButton-YORmWKyJ.js";import"./FSRouterLink-5sxPwtsQ.js";import"./FSText-D3E8ajF9.js";import"./FSIcon-DWFB6_mQ.js";import"./FSCard-DScNKM0y.js";import"./VProgressCircular-BqwXfPEn.js";import"./intersectionObserver-1kdTzm0k.js";import"./attrs-MHE5gvkP.js";import"./VTextField--V5ci55K.js";import"./VField-D5hl694r.js";import"./VLabel-ByE3ndDs.js";import"./loader-BOFz_yvj.js";import"./VProgressLinear-D_a9G1P8.js";import"./anchor-Dyu46PMu.js";import"./rounded-DV--YyXZ.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-ChHn_CqX.js";import"./forwardRefs-C-GTDzx5.js";import"./index-7uazTp-I.js";import"./props-CkbQL5BV.js";import"./preload-helper-Dp1pzeXC.js";const q=b({name:"FSClosableSearchField",components:{FSSearchField:l},props:{closable:{type:Boolean,required:!1,default:!0},unfocusOnClose:{type:Boolean,required:!1,default:!0},clearOnClose:{type:Boolean,required:!1,default:!0},modelValue:{type:String,required:!1,default:null},appendInnerIcon:{type:String,required:!1,default:"mdi-close"}},emits:["update:modelValue","close"],setup(e,{emit:o}){return{props:e,onCloseClicked:t=>{var n;e.closable&&(e.unfocusOnClose&&(t.preventDefault(),t.stopPropagation(),(n=document.activeElement)==null||n.blur()),e.clearOnClose&&o("update:modelValue",null),o("close"))}}}});function _(e,o,u,t,n,P){return k(),V(l,y({modelValue:e.props.modelValue,appendInnerIcon:e.props.closable?e.props.appendInnerIcon:null,clearable:!1,"onClick:appendInner":e.onCloseClicked,"onUpdate:modelValue":o[0]||(o[0]=s=>e.$emit("update:modelValue",s))},e.$attrs),I({_:2},[h(e.$slots,(s,p)=>({name:p,fn:O(c=>[$(e.$slots,p,v(B(c)))])}))]),1040,["modelValue","appendInnerIcon","onClick:appendInner"])}const a=g(q,[["render",_]]),Ve={title:"Shared/Components/Input fields/ClosableSearchField",component:a,tags:["autodocs"],argTypes:{...S([F,l],a),...f(a)}},r={args:{},render:e=>({components:{FSClosableSearchField:a,FSCol:C},props:Object.keys(e),setup(){return{args:e}},template:`
    <FSCol>
      <FSClosableSearchField
        v-model="args.modelValue"
        v-bind="args"
      />
    </FSCol>`})},Ie=["Variations"];var i,m,d;r.parameters={...r.parameters,docs:{...(i=r.parameters)==null?void 0:i.docs,source:{originalSource:`{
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
}`,...(d=(m=r.parameters)==null?void 0:m.docs)==null?void 0:d.source}}};export{r as Variations,Ie as __namedExportsOrder,Ve as default};
