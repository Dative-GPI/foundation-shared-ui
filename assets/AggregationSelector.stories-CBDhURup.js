import{aa as u,c as d,ag as c,ah as S,m as F,an as A,ao as f}from"./iframe-BaLUPea1.js";import{F as y}from"./FSAutocompleteField-BRktaRfS.js";import{g as m,A as p}from"./chartsTools-DBZgVQ4X.js";import{g as b}from"./enumTools-BEsapygt.js";import{F as v}from"./FSCol-dFQJg_tX.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSearchField-tpedk0Tb.js";import"./FSTextField-IaYCJNe9.js";import"./FSBaseField-B3auIiMI.js";import"./FSSpan-BXGPCEyL.js";import"./useBreakpoints-mHBqkfQZ.js";import"./useSlots-PshumQhB.js";import"./FSRow-DEtD5hfe.js";import"./css-C8MPQhzd.js";import"./useColors-DQuKylj3.js";import"./FSButton-4CHE5SBg.js";import"./FSRouterLink-5eAAfS-F.js";import"./FSText-D9E-gXV9.js";import"./FSIcon-DaXlGfLM.js";import"./VIcon-Cf7iXit6.js";import"./color-Dswuju6C.js";import"./size-xPJcOEsw.js";import"./FSCard-DghSOp7A.js";import"./VProgressCircular-D_dJsYjM.js";import"./intersectionObserver-Ccqvfd_E.js";import"./attrs-MHE5gvkP.js";import"./useRules-CcH8zU3k.js";import"./VTextField-BVtiWYy0.js";import"./VField-DOXuyL5n.js";import"./index-Bvdor4wQ.js";import"./transition-BGx4dyRK.js";import"./VLabel-BPHFbvxB.js";import"./VInput-DT7spkfJ.js";import"./density-BO_3Fu6Z.js";import"./loader-CS1ocUGi.js";import"./VProgressLinear-0pMsV59u.js";import"./anchor-B2pFNVeY.js";import"./rounded-BmqS52hG.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-hogOzKZg.js";import"./forwardRefs-C-GTDzx5.js";import"./index-5jHbMU5G.js";import"./FSDialogMenu-D0CMFxGE.js";import"./VDialog-DJ-nbMSG.js";import"./VOverlay-DrH2TwTu.js";import"./lazy-B9IDCka2.js";import"./router-CpU6c2kN.js";import"./scopeId-BOjS5wsO.js";import"./dialog-transition-yHqngvFA.js";import"./FSSlideGroup-Hp1I-UdC.js";import"./FSButtonNextIcon-C76xqR1E.js";import"./VSlideGroup-BvBP9dxP.js";import"./group-DY1Hs-_W.js";import"./VSlideGroupItem-BP2USI_k.js";import"./FSToggleSet-DPE67ExO.js";import"./FSWrapGroup-JYrtVcLu.js";import"./FSCheckbox-xRO4DLnd.js";import"./VCheckboxBtn-WI-wAUQo.js";import"./VSelectionControl-DVbBdQYJ.js";import"./index-DQw4OJGR.js";import"./FSFadeOut-CmsJ6mTA.js";import"./FSLoader-BCE0Ug7E.js";import"./elevation-C_ATaTfY.js";import"./FSRadio-j6SnXYAZ.js";import"./VSelect-BP5XsrlR.js";import"./VList-4MCYppF9.js";import"./border-C5_7ChDw.js";import"./variant-DrXXqKVK.js";import"./VImg-CDlrZXeL.js";import"./VDivider-Dhg9JtTj.js";import"./VMenu-sZm-xXtX.js";import"./filter-DK5O-fj_.js";import"./applications-WAjZkOx7.js";const C=u({name:"FSAggregationSelector",components:{FSAutocompleteField:y},props:{modelValue:{type:Number,required:!1},label:{type:String,required:!1},allowedAggregation:{type:Array,required:!1,default:null}},emits:["update:modelValue"],setup(o){return{aggregationTypeItems:d(()=>o.allowedAggregation!=null?o.allowedAggregation.map(e=>({id:e,label:m(e)})):b(p).filter(e=>e.value!==p.None).map(e=>({id:e.value,label:m(e.value)})))}}});function V(o,t,e,$,k,T){const s=A("FSAutocompleteField");return f(),S(s,F({label:o.label??o.$tr("autocomplete.aggregation.label","Aggregation"),items:o.aggregationTypeItems,modelValue:o.modelValue,"onUpdate:modelValue":t[0]||(t[0]=g=>o.$emit("update:modelValue",g))},o.$attrs),null,16,["label","items","modelValue"])}const l=c(C,[["render",V]]),Qo={title:"Shared/Components/Selects/AggregationSelector",component:l,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},r={args:{args:{value:null}},render:o=>({components:{FSAggregationSelector:l,FSCol:v},props:Object.keys(o),setup(){return{...o}},template:`
    <FSCol>
      <FSAggregationSelector
        v-model="args.value"
      />
    </FSCol>`})},Ro=["Variations"];var i,a,n;r.parameters={...r.parameters,docs:{...(i=r.parameters)==null?void 0:i.docs,source:{originalSource:`{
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
}`,...(n=(a=r.parameters)==null?void 0:a.docs)==null?void 0:n.source}}};export{r as Variations,Ro as __namedExportsOrder,Qo as default};
