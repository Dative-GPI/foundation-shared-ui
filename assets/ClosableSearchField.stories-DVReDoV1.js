import{a as f,b as C}from"./properties-BMq2UD_t.js";import{F as S}from"./FSCol-SFln5q6S.js";import{F}from"./FSTextField-CCN-qLav.js";import{F as l}from"./FSSearchField-I55_4ZuF.js";import{ap as b,aw as g,ax as I,ay as V,aL as y,m as k,aD as h,az as O,aI as $,aJ as v,aK as q}from"./iframe-DE0PSNpF.js";import"./css-Vx_gdQ6_.js";import"./useBreakpoints-C6_F8sBy.js";import"./FSBaseField-C0jsUpQy.js";import"./FSSpan-Dc3tA2yx.js";import"./useSlots-8z78zF_U.js";import"./useTextFonts-UiDDq2-4.js";import"./FSRow-4-fufKzE.js";import"./useRules-BZhNjTTp.js";import"./useColors-Fl1lmcuN.js";import"./VInput-BsWhr38M.js";import"./VIcon-BtfoQ3Lm.js";import"./color-CSCN9iko.js";import"./size-_Zvqg3hZ.js";import"./index-MUeCrDeF.js";import"./transition-CCN_XYGc.js";import"./density-D8tUBPLx.js";import"./FSButton-C8y4Fd45.js";import"./FSRouterLink-peYKLZ9L.js";import"./FSText-BHJjQfdE.js";import"./FSIcon-D691SAmY.js";import"./FSCard-DTGX-Qok.js";import"./VProgressCircular-CfHOzanm.js";import"./intersectionObserver-DXovxQU9.js";import"./attrs-MHE5gvkP.js";import"./VTextField-B2EGZlaI.js";import"./VField-B7J62Tqd.js";import"./VLabel-B2mtnjlP.js";import"./loader-aoK7dGbT.js";import"./VProgressLinear-Bu19yu2l.js";import"./location-BbSjO5nV.js";import"./anchor-BSGtnJlr.js";import"./rounded-DdyJDo-i.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-CU2E4UAU.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BgljU0R7.js";import"./props-CkbQL5BV.js";import"./preload-helper-Dp1pzeXC.js";const B=b({name:"FSClosableSearchField",components:{FSSearchField:l},props:{closable:{type:Boolean,required:!1,default:!0},unfocusOnClose:{type:Boolean,required:!1,default:!0},clearOnClose:{type:Boolean,required:!1,default:!0},modelValue:{type:String,required:!1,default:null},appendInnerIcon:{type:String,required:!1,default:"mdi-close"}},emits:["update:modelValue","close"],setup(e,{emit:o}){return{props:e,onCloseClicked:t=>{var n;e.closable&&(e.unfocusOnClose&&(t.preventDefault(),t.stopPropagation(),(n=document.activeElement)==null||n.blur()),e.clearOnClose&&o("update:modelValue",null),o("close"))}}}});function P(e,o,u,t,n,E){return h(),I(l,k({modelValue:e.props.modelValue,appendInnerIcon:e.props.closable?e.props.appendInnerIcon:null,clearable:!1,"onClick:appendInner":e.onCloseClicked,"onUpdate:modelValue":o[0]||(o[0]=s=>e.$emit("update:modelValue",s))},e.$attrs),V({_:2},[y(e.$slots,(s,p)=>({name:p,fn:O(c=>[$(e.$slots,p,v(q(c)))])}))]),1040,["modelValue","appendInnerIcon","onClick:appendInner"])}const a=g(B,[["render",P]]),Ve={title:"Shared/Components/Input fields/ClosableSearchField",component:a,tags:["autodocs"],argTypes:{...C([F,l],a),...f(a)}},r={args:{},render:e=>({components:{FSClosableSearchField:a,FSCol:S},props:Object.keys(e),setup(){return{args:e}},template:`
    <FSCol>
      <FSClosableSearchField
        v-model="args.modelValue"
        v-bind="args"
      />
    </FSCol>`})},ye=["Variations"];var i,m,d;r.parameters={...r.parameters,docs:{...(i=r.parameters)==null?void 0:i.docs,source:{originalSource:`{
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
}`,...(d=(m=r.parameters)==null?void 0:m.docs)==null?void 0:d.source}}};export{r as Variations,ye as __namedExportsOrder,Ve as default};
