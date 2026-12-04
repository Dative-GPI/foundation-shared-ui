import{a as S,b as C}from"./properties-Qw-O9fbT.js";import{F}from"./FSCol-BisTvxip.js";import g from"./FSTextField-CyO0HPs8.js";import{F as d}from"./FSSearchField-DkJO4_rF.js";import{ad as b,ae as V,af as h,ag as y,aw as I,m as $,al as k,am as v,ah as O,ar as q,as as B,at as T}from"./iframe-Bns9NQvz.js";import"./css-BndYlxap.js";import"./useBreakpoints-CjVfPaIT.js";import"./FSBaseField-CR5JCyEZ.js";import"./FSSpan-BnfpebKd.js";import"./useSlots-CBaAnHrY.js";import"./FSRow-BXtkxrak.js";import"./useColors-DMslDC7c.js";import"./FSButton-Cxf3xCJ4.js";import"./FSRouterLink--Gzry7sP.js";import"./FSText-BTB6CV5U.js";import"./FSIcon-BvPbSLLd.js";import"./VIcon-Ctw1uxON.js";import"./color-CsOgBmzK.js";import"./size-BQfbS-ay.js";import"./FSCard-56BXbROH.js";import"./VProgressCircular-qEQFvE5y.js";import"./intersectionObserver-BY0nEVbd.js";import"./useRules-DOLDUG5s.js";import"./VTextField-1IaMFE0y.js";import"./VField-umRrF5jY.js";import"./index-7Dv9tkVR.js";import"./transition-C8IOkPaZ.js";import"./VLabel-CkDZnaC1.js";import"./VInput-COJnSzAm.js";import"./density-Ck3Cgj2J.js";import"./loader-VtoTlu5j.js";import"./VProgressLinear-BPrzk_ow.js";import"./anchor-DRO528L2.js";import"./rounded-DRXG9ws9.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-WoZXdPOe.js";import"./forwardRefs-C-GTDzx5.js";import"./index-D-xfs-_K.js";import"./preload-helper-Dp1pzeXC.js";const P=b({name:"FSClosableSearchField",components:{FSSearchField:d},props:{closable:{type:Boolean,required:!1,default:!0},unfocusOnClose:{type:Boolean,required:!1,default:!0},clearOnClose:{type:Boolean,required:!1,default:!0},modelValue:{type:String,required:!1,default:null},appendInnerIcon:{type:String,required:!1,default:"mdi-close"}},emits:["update:modelValue","close"],setup(e,{emit:o}){return{onCloseClicked:t=>{var n;e.closable&&(e.unfocusOnClose&&(t.preventDefault(),t.stopPropagation(),(n=document.activeElement)==null||n.blur()),e.clearOnClose&&o("update:modelValue",null),o("close"))}}}});function _(e,o,u,t,n,E){const c=k("FSSearchField");return v(),h(c,$({modelValue:e.$props.modelValue,appendInnerIcon:e.$props.closable?e.$props.appendInnerIcon:null,clearable:!1,"onClick:appendInner":e.onCloseClicked,"onUpdate:modelValue":o[0]||(o[0]=l=>e.$emit("update:modelValue",l))},e.$attrs),y({_:2},[I(e.$slots,(l,s)=>({name:s,fn:O(f=>[q(e.$slots,s,B(T(f)))])}))]),1040,["modelValue","appendInnerIcon","onClick:appendInner"])}const a=V(P,[["render",_]]),be={title:"Shared/Components/Input fields/ClosableSearchField",component:a,tags:["autodocs"],argTypes:{...C([g,d],a),...S(a)}},r={args:{},render:(e,{argTypes:o})=>({components:{FSClosableSearchField:a,FSCol:F},props:Object.keys(o),setup(){return{args:e}},template:`
    <FSCol>
      <FSClosableSearchField
        v-model="args.modelValue"
        v-bind="args"
      />
    </FSCol>`})},Ve=["Variations"];var p,i,m;r.parameters={...r.parameters,docs:{...(p=r.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
  },
  render: (args, { argTypes }) => ({
    components: { FSClosableSearchField, FSCol },
    props: Object.keys(argTypes),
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
