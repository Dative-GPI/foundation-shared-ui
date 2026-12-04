import{ad as u,c as d,ae as c,af as S,m as F,al as f,am as A}from"./iframe-DGrE3sco.js";import{F as y}from"./FSAutocompleteField-BBCAKGMK.js";import{g as m,A as p}from"./chartsTools-C-Iw3NhI.js";import{g as b}from"./enumTools-BEsapygt.js";import{F as v}from"./FSCol-B4lut_Yk.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSearchField-Gs5Bsysy.js";import"./FSTextField-BMvfRZ8P.js";import"./FSBaseField-D_dO2cBO.js";import"./FSSpan-C9ZQ8dZv.js";import"./useBreakpoints-ShZ6aliv.js";import"./useSlots-C5a0tuM-.js";import"./FSRow-Ccnaq1UN.js";import"./css-Bz4_iJT-.js";import"./useColors-aktergZq.js";import"./FSButton-CtM9feb2.js";import"./FSRouterLink-BA5iOh5w.js";import"./FSText-DPNvdYH1.js";import"./FSIcon-CR-ALsl0.js";import"./VIcon-B6Rfdn3W.js";import"./color-DsfGJZ6Z.js";import"./size-DTposuRR.js";import"./FSCard-BNvHxZT9.js";import"./VProgressCircular-DMX7k46v.js";import"./intersectionObserver-R5_4huu0.js";import"./useRules-C5gkZ8R5.js";import"./VTextField-YwKa6Hf1.js";import"./VField-wPiBzKt3.js";import"./index-CWwdxThY.js";import"./transition-lEJicoeG.js";import"./VLabel-DEzKMAP_.js";import"./VInput-CmJbNFlQ.js";import"./density-DyGLdfAA.js";import"./loader-C9-5g6D5.js";import"./VProgressLinear-C-aZ_95_.js";import"./anchor-DhP_U-tY.js";import"./rounded-D6dLEKrX.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DUeChZyb.js";import"./forwardRefs-C-GTDzx5.js";import"./index-CWr6aFMC.js";import"./FSDialogMenu-DTBUaer_.js";import"./VDialog-DtImvBTD.js";import"./VOverlay-Cnb4h0O1.js";import"./lazy-DWM--laN.js";import"./router-_AjY-pdN.js";import"./scopeId-Daeg8USE.js";import"./dialog-transition-DayDqd7v.js";import"./FSSlideGroup-4ok6jlZD.js";import"./FSButtonNextIcon-DNnEGI8p.js";import"./VSlideGroup-BCMsx4se.js";import"./group-nORMLEI4.js";import"./VSlideGroupItem-BvmhvPWw.js";import"./FSToggleSet-CmbH95c0.js";import"./FSWrapGroup-BxqswMh2.js";import"./FSCheckbox-CgqEEmTd.js";import"./VCheckboxBtn-BYMn3TcE.js";import"./VSelectionControl-C6Fjdpdq.js";import"./index-BzPQW7Tv.js";import"./FSFadeOut-jZUJ09kn.js";import"./FSLoader-ofnKdx29.js";import"./elevation-B7lIuU2x.js";import"./FSRadio-Bt4hkpco.js";import"./VSelect-D0yZjIPx.js";import"./VList-vGoe1JmS.js";import"./border-blijoKr6.js";import"./variant-Bl43epWL.js";import"./VImg-DHf39lJ6.js";import"./VDivider-BeWeXihX.js";import"./VMenu-CxaS74po.js";import"./filter-DZjedC0t.js";import"./applications-WAjZkOx7.js";const C=u({components:{FSAutocompleteField:y},props:{modelValue:{type:Number,required:!1},label:{type:String,required:!1},allowedAggregation:{type:Array,required:!1,default:null}},emits:["update:modelValue"],setup(o){return{aggregationTypeItems:d(()=>o.allowedAggregation!=null?o.allowedAggregation.map(e=>({id:e,label:m(e)})):b(p).filter(e=>e.value!=p.None).map(e=>({id:e.value,label:m(e.value)})))}}});function V(o,t,e,$,k,T){const s=f("FSAutocompleteField");return A(),S(s,F({label:o.label??o.$tr("autocomplete.aggregation.label","Aggregation"),items:o.aggregationTypeItems,modelValue:o.modelValue,"onUpdate:modelValue":t[0]||(t[0]=g=>o.$emit("update:modelValue",g))},o.$attrs),null,16,["label","items","modelValue"])}const l=c(C,[["render",V]]),Mo={title:"Shared/Components/Selects/AggregationSelector",component:l,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},r={args:{args:{value:null}},render:o=>({components:{FSAggregationSelector:l,FSCol:v},props:Object.keys(o),setup(){return{...o}},template:`
    <FSCol>
      <FSAggregationSelector
        v-model="args.value"
      />
    </FSCol>`})},Qo=["Variations"];var i,a,n;r.parameters={...r.parameters,docs:{...(i=r.parameters)==null?void 0:i.docs,source:{originalSource:`{
  args: {
    args: {
      value: null,
    }
  },
  render: (args) => ({
    components: { FSAggregationSelector, FSCol },
    props: Object.keys(args),
    setup() {
      return { ...args };
    },
    template: \`
    <FSCol>
      <FSAggregationSelector
        v-model="args.value"
      />
    </FSCol>\`
  })
}`,...(n=(a=r.parameters)==null?void 0:a.docs)==null?void 0:n.source}}};export{r as Variations,Qo as __namedExportsOrder,Mo as default};
