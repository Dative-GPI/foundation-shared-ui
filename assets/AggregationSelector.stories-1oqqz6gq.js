import{ad as u,c as d,ae as c,af as S,m as F,al as f,am as A}from"./iframe-Bns9NQvz.js";import{F as y}from"./FSAutocompleteField-WbGSKc25.js";import{g as p,A as m}from"./chartsTools-BEhVfuRt.js";import{g as b}from"./enumTools-BEsapygt.js";import{F as v}from"./FSCol-BisTvxip.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSearchField-DkJO4_rF.js";import"./FSTextField-CyO0HPs8.js";import"./FSBaseField-CR5JCyEZ.js";import"./FSSpan-BnfpebKd.js";import"./useBreakpoints-CjVfPaIT.js";import"./useSlots-CBaAnHrY.js";import"./FSRow-BXtkxrak.js";import"./css-BndYlxap.js";import"./useColors-DMslDC7c.js";import"./FSButton-Cxf3xCJ4.js";import"./FSRouterLink--Gzry7sP.js";import"./FSText-BTB6CV5U.js";import"./FSIcon-BvPbSLLd.js";import"./VIcon-Ctw1uxON.js";import"./color-CsOgBmzK.js";import"./size-BQfbS-ay.js";import"./FSCard-56BXbROH.js";import"./VProgressCircular-qEQFvE5y.js";import"./intersectionObserver-BY0nEVbd.js";import"./useRules-DOLDUG5s.js";import"./VTextField-1IaMFE0y.js";import"./VField-umRrF5jY.js";import"./index-7Dv9tkVR.js";import"./transition-C8IOkPaZ.js";import"./VLabel-CkDZnaC1.js";import"./VInput-COJnSzAm.js";import"./density-Ck3Cgj2J.js";import"./loader-VtoTlu5j.js";import"./VProgressLinear-BPrzk_ow.js";import"./anchor-DRO528L2.js";import"./rounded-DRXG9ws9.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-WoZXdPOe.js";import"./forwardRefs-C-GTDzx5.js";import"./index-D-xfs-_K.js";import"./FSDialogMenu-BEHqxeXN.js";import"./VDialog-DbGyFCi4.js";import"./VOverlay-BnYE_mqJ.js";import"./lazy-Bqch8qpe.js";import"./router-0hoWCn6U.js";import"./scopeId-CjhUNWqp.js";import"./dialog-transition-DdGZtZ0M.js";import"./FSSlideGroup-56Hk-Ipe.js";import"./FSButtonNextIcon-uaq-YbQ5.js";import"./VSlideGroup-DbLMVU2T.js";import"./group-BB8kWo1e.js";import"./VSlideGroupItem-Dyy2fxwu.js";import"./FSToggleSet-DBDHPobp.js";import"./FSWrapGroup-DBa4qSd2.js";import"./FSCheckbox-DD0P6lia.js";import"./VCheckboxBtn-CgsYi_hl.js";import"./VSelectionControl-CWX15DCV.js";import"./index-CkJBgXCJ.js";import"./FSFadeOut-C3ICZZWc.js";import"./FSLoader-BpePMl0Q.js";import"./elevation--aePn05g.js";import"./FSRadio-yuyi4_hj.js";import"./VSelect-BmOAxEBd.js";import"./VList-DkBFUun_.js";import"./border-Dyg7DZSZ.js";import"./variant-BDAFCXz4.js";import"./VImg-d5paW-Z_.js";import"./VDivider-BIVBcdtM.js";import"./VMenu-CNL8KkVA.js";import"./filter-9UjPSEHs.js";import"./applications-WAjZkOx7.js";const C=u({components:{FSAutocompleteField:y},props:{modelValue:{type:Number,required:!1},label:{type:String,required:!1},allowedAggregation:{type:Array,required:!1,default:null}},emits:["update:modelValue"],setup(o){return{aggregationTypeItems:d(()=>o.allowedAggregation!=null?o.allowedAggregation.map(e=>({id:e,label:p(e)})):b(m).filter(e=>e.value!=m.None).map(e=>({id:e.value,label:p(e.value)})))}}});function V(o,r,e,T,$,k){const s=f("FSAutocompleteField");return A(),S(s,F({label:o.label??o.$tr("autocomplete.aggregation.label","Aggregation"),items:o.aggregationTypeItems,modelValue:o.modelValue,"onUpdate:modelValue":r[0]||(r[0]=g=>o.$emit("update:modelValue",g))},o.$attrs),null,16,["label","items","modelValue"])}const l=c(C,[["render",V]]),Mo={title:"Shared/Components/Selects/AggregationSelector",component:l,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},t={args:{args:{value:null}},render:(o,{argTypes:r})=>({components:{FSAggregationSelector:l,FSCol:v},props:Object.keys(r),setup(){return{...o}},template:`
    <FSCol>
      <FSAggregationSelector
        v-model="args.value"
      />
    </FSCol>`})},Qo=["Variations"];var i,a,n;t.parameters={...t.parameters,docs:{...(i=t.parameters)==null?void 0:i.docs,source:{originalSource:`{
  args: {
    args: {
      value: null,
    }
  },
  render: (args, { argTypes }) => ({
    components: { FSAggregationSelector, FSCol },
    props: Object.keys(argTypes),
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
}`,...(n=(a=t.parameters)==null?void 0:a.docs)==null?void 0:n.source}}};export{t as Variations,Qo as __namedExportsOrder,Mo as default};
