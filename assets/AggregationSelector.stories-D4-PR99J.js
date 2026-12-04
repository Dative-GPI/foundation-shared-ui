import{aa as u,c as d,ag as c,ah as S,m as F,an as A,ao as f}from"./iframe-DlyuLlRf.js";import{F as y}from"./FSAutocompleteField-B5OvIJqW.js";import{g as m,A as p}from"./chartsTools-aU7aLkca.js";import{g as b}from"./enumTools-BEsapygt.js";import{F as v}from"./FSCol-CyS6Xbs4.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSearchField-LuJfotqm.js";import"./FSTextField-D0PPDsxX.js";import"./FSBaseField-CWq941Es.js";import"./FSSpan-DCcJhXII.js";import"./useBreakpoints-Bo7Vz9Lm.js";import"./useSlots-BcMWqHgk.js";import"./FSRow-Bf0_rEGm.js";import"./css-b9clbzqz.js";import"./useColors-DM2uc4hv.js";import"./FSButton-BWw-DcjC.js";import"./FSRouterLink-EjJeIo1b.js";import"./FSText-BA6K_Ux5.js";import"./FSIcon-CkifHRCh.js";import"./VIcon-8GWb4HvZ.js";import"./color-Cc7hPuSA.js";import"./size-BRtepytB.js";import"./FSCard-d-UG1ugV.js";import"./VProgressCircular-CiEv4GLy.js";import"./intersectionObserver-CUWXNr_f.js";import"./attrs-MHE5gvkP.js";import"./useRules-YyaAnVFL.js";import"./VTextField-BU_cznCm.js";import"./VField-55e6gLBR.js";import"./index-USpEXbTj.js";import"./transition-DHy3m992.js";import"./VLabel-CHLyZ6U8.js";import"./VInput-DalkDNMl.js";import"./density-CYCKSToe.js";import"./loader-Dwzf3dWD.js";import"./VProgressLinear-BUuULMmj.js";import"./anchor-CrqI_jVN.js";import"./rounded-D8D6MXVY.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-BDL2LWlN.js";import"./forwardRefs-C-GTDzx5.js";import"./index-9C63Hyvt.js";import"./FSDialogMenu-H3p2wm6W.js";import"./VDialog-xsXXkEup.js";import"./VOverlay-mbKp0k7I.js";import"./lazy-BpOh6EEu.js";import"./router-DjysLGqs.js";import"./scopeId-BMP1zl6p.js";import"./dialog-transition-2REZvEKu.js";import"./FSSlideGroup-BaZCbQ2G.js";import"./FSButtonNextIcon-BLtSzuAa.js";import"./VSlideGroup-DFlbS9hc.js";import"./group-qwIezQ_B.js";import"./VSlideGroupItem-ZprH5EMo.js";import"./FSToggleSet-CKw7xbTw.js";import"./FSWrapGroup-DnXTQpu8.js";import"./FSCheckbox-CBr7kngP.js";import"./VCheckboxBtn-CMBtrcwJ.js";import"./VSelectionControl-D97FYtT4.js";import"./index-udpLoWau.js";import"./FSFadeOut-BcG5oJmV.js";import"./FSLoader-C-W6Bz2o.js";import"./elevation-JLz0Qlkt.js";import"./FSRadio-M98W3yTN.js";import"./VSelect-CemEdwwD.js";import"./VList-CvKz0kz8.js";import"./border-B-xsIC4j.js";import"./variant-grU4c8dR.js";import"./VImg-BZ0w_P65.js";import"./VDivider-D-C-M01s.js";import"./VMenu-BUYag6TQ.js";import"./filter-B0AExuV_.js";import"./applications-WAjZkOx7.js";const C=u({name:"FSAggregationSelector",components:{FSAutocompleteField:y},props:{modelValue:{type:Number,required:!1},label:{type:String,required:!1},allowedAggregation:{type:Array,required:!1,default:null}},emits:["update:modelValue"],setup(o){return{aggregationTypeItems:d(()=>o.allowedAggregation!=null?o.allowedAggregation.map(e=>({id:e,label:m(e)})):b(p).filter(e=>e.value!==p.None).map(e=>({id:e.value,label:m(e.value)})))}}});function V(o,t,e,$,k,T){const s=A("FSAutocompleteField");return f(),S(s,F({label:o.label??o.$tr("autocomplete.aggregation.label","Aggregation"),items:o.aggregationTypeItems,modelValue:o.modelValue,"onUpdate:modelValue":t[0]||(t[0]=g=>o.$emit("update:modelValue",g))},o.$attrs),null,16,["label","items","modelValue"])}const l=c(C,[["render",V]]),Qo={title:"Shared/Components/Selects/AggregationSelector",component:l,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},r={args:{args:{value:null}},render:o=>({components:{FSAggregationSelector:l,FSCol:v},props:Object.keys(o),setup(){return{...o}},template:`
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
