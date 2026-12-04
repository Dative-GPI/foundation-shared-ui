import{ad as u,c as d,ae as c,af as S,m as F,al as f,am as A}from"./iframe-BA_5j3Yx.js";import{F as y}from"./FSAutocompleteField-DsvAthjB.js";import{g as p,A as m}from"./chartsTools-B_-uilRN.js";import{g as b}from"./enumTools-BEsapygt.js";import{F as v}from"./FSCol-DsQBcOF1.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSearchField-Bth37n9l.js";import"./FSTextField-CfNRjohq.js";import"./FSBaseField-BqsZ3yfA.js";import"./FSSpan-B4FaiMu-.js";import"./useBreakpoints-D9vy3l3Y.js";import"./useSlots-198ZAz2t.js";import"./FSRow-DXg4tkDj.js";import"./css-BG3pk8St.js";import"./useColors-DoMEMiiA.js";import"./FSButton-KNHNJCt6.js";import"./FSRouterLink-BYy7ekAH.js";import"./FSText-D7oq31NB.js";import"./FSIcon-VHWSg40z.js";import"./VIcon-cOSes0AN.js";import"./color-D0naL10Y.js";import"./size-CIMC8sfB.js";import"./FSCard-lj7OQw6v.js";import"./VProgressCircular-C_aG1KR6.js";import"./intersectionObserver-BPbDnlb2.js";import"./useRules-ilGMijOd.js";import"./VTextField-9mVyUoo_.js";import"./VField-D-JQiGZd.js";import"./index-BKzF_qPE.js";import"./transition-D8CuXEPr.js";import"./VLabel-ClZrJ-dm.js";import"./VInput-PIBurckS.js";import"./density-CwoznOpw.js";import"./loader-N-DgLuGw.js";import"./VProgressLinear-5SaN0y5Y.js";import"./anchor-BH1qGRT6.js";import"./rounded-FgSGa9rN.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-B9PItuzT.js";import"./forwardRefs-C-GTDzx5.js";import"./index-B8NMjeEA.js";import"./FSDialogMenu-BgQ2Rglg.js";import"./VDialog-C4B9kc5o.js";import"./VOverlay-CRZbzWX5.js";import"./lazy-ChmA0NFJ.js";import"./router-DZE3r695.js";import"./scopeId-DoDtofjg.js";import"./dialog-transition-DRNlfdWm.js";import"./FSSlideGroup-COLyeAiC.js";import"./FSButtonNextIcon-CtpdBpVC.js";import"./VSlideGroup-BLW3G-H1.js";import"./group-DfpjW3zB.js";import"./VSlideGroupItem-LwcG536P.js";import"./FSToggleSet-CrmvYCAB.js";import"./FSWrapGroup-VVMRxZQ6.js";import"./FSCheckbox-f3s3G2KI.js";import"./VCheckboxBtn-CMcM03Ph.js";import"./VSelectionControl-0IHuryyM.js";import"./index-CMzvHKHp.js";import"./FSFadeOut-D_aY6XOv.js";import"./FSLoader-B5BUhDEP.js";import"./elevation-ElXkXt10.js";import"./FSRadio-gHQ-ylu4.js";import"./VSelect-6cULGaKs.js";import"./VList-BtsohZTT.js";import"./border-ehC9FR05.js";import"./variant-D0RrrqNC.js";import"./VImg-NchEJ6yF.js";import"./VDivider-B8gh4fHe.js";import"./VMenu-uGQ08lLr.js";import"./filter-DiBv2Dzq.js";import"./applications-WAjZkOx7.js";const C=u({components:{FSAutocompleteField:y},props:{modelValue:{type:Number,required:!1},label:{type:String,required:!1},allowedAggregation:{type:Array,required:!1,default:null}},emits:["update:modelValue"],setup(o){return{aggregationTypeItems:d(()=>o.allowedAggregation!=null?o.allowedAggregation.map(e=>({id:e,label:p(e)})):b(m).filter(e=>e.value!=m.None).map(e=>({id:e.value,label:p(e.value)})))}}});function V(o,r,e,T,$,k){const s=f("FSAutocompleteField");return A(),S(s,F({label:o.label??o.$tr("autocomplete.aggregation.label","Aggregation"),items:o.aggregationTypeItems,modelValue:o.modelValue,"onUpdate:modelValue":r[0]||(r[0]=g=>o.$emit("update:modelValue",g))},o.$attrs),null,16,["label","items","modelValue"])}const l=c(C,[["render",V]]),Mo={title:"Shared/Components/Selects/AggregationSelector",component:l,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},t={args:{args:{value:null}},render:(o,{argTypes:r})=>({components:{FSAggregationSelector:l,FSCol:v},props:Object.keys(r),setup(){return{...o}},template:`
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
