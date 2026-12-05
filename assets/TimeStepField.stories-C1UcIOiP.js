import{a9 as u}from"./iframe-gJb_tfno.js";import e from"./FSTimeStepField-B3OZvuac.js";import{a as c}from"./properties-Qw-O9fbT.js";import{c as d}from"./vueWarnings-Dse8rJ68.js";import"./preload-helper-Dp1pzeXC.js";import"./FSNumberField-t0p1WPbP.js";import"./FSTextField-DHo1n3FT.js";import"./FSBaseField-BlPpywY8.js";import"./FSSpan-aX1ONj3t.js";import"./useBreakpoints-DqD-EefS.js";import"./useSlots-CBOFDV7Z.js";import"./FSCol-CRfJNEao.js";import"./css-SmRiKhXQ.js";import"./FSRow-INmIKFdh.js";import"./useColors-Vs2IEe9j.js";import"./FSButton-DnvorPLM.js";import"./FSRouterLink-CFF_QY12.js";import"./FSText-BnJiFy9S.js";import"./FSIcon-B3gFqD9v.js";import"./VIcon-C4B1HlwY.js";import"./color-BISg-wJ0.js";import"./size-DClJ0Y2o.js";import"./FSCard-BptRxQKu.js";import"./VProgressCircular-Cb6PuPBj.js";import"./intersectionObserver-84nt5_EF.js";import"./attrs-MHE5gvkP.js";import"./useRules-x0QjY4Q1.js";import"./VTextField-CE881Uh_.js";import"./VField-XEOCs5z3.js";import"./index-CDgzm9bu.js";import"./transition-Cn4y-kzG.js";import"./VLabel-Csx90f7h.js";import"./VInput-wAcnv9jX.js";import"./density-idTtANSd.js";import"./loader-BQgnoBI3.js";import"./VProgressLinear-BO9FluKC.js";import"./anchor-CHd9m5zH.js";import"./rounded-NYfqmRVi.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-Cc9yRZlY.js";import"./forwardRefs-C-GTDzx5.js";import"./index-B3ZgTeAF.js";import"./FSSelectField-DNfRbvv8.js";import"./FSDialogMenu-DFPBTODd.js";import"./VDialog-t7DSUz_g.js";import"./VOverlay-DUC-m3jl.js";import"./lazy-D0lTZLJY.js";import"./router-Dmv4gmX-.js";import"./scopeId-UCw_jipm.js";import"./dialog-transition-CKExEw-m.js";import"./FSSlideGroup-CRdCUwSj.js";import"./FSButtonNextIcon-kUhkKSYP.js";import"./VSlideGroup-hB7nw8oN.js";import"./group-BiQ6MY7f.js";import"./VSlideGroupItem-u7UAX1Sr.js";import"./FSToggleSet-U4wfjBcB.js";import"./FSWrapGroup-BzSQum7h.js";import"./FSCheckbox-DIpcimJN.js";import"./VCheckboxBtn-BO0NagNC.js";import"./VSelectionControl-Cny4pj_Z.js";import"./index-CDlFKbNm.js";import"./FSFadeOut-Ry7pW9yW.js";import"./FSLoader-DKJYbotu.js";import"./elevation-BemG7pDp.js";import"./FSRadio-CoWa8G-T.js";import"./VSelect-Bqz1altz.js";import"./VList-CRT9m3Bg.js";import"./border-CAV1mT-d.js";import"./variant-NANEeSka.js";import"./VImg-C135ON4i.js";import"./VMenu-C7fjdsCe.js";import"./time-CeG25Mfe.js";import"./times-CqUFey1a.js";u();const{expect:g}=__STORYBOOK_MODULE_TEST__,Ir={title:"Shared/Components/Input fields/TimeStepField",component:e,tags:["autodocs"],argTypes:{...c(e),rules:{control:{type:"select"}}}},r={args:{modelValue:{unit:4,value:1}},render:l=>({components:{FSTimeStepField:e},setup(){return{args:l}},template:`
    <FSTimeStepField
      v-model="args.modelValue"
      v-bind="args"
    />`})};let o;const t={args:{label:"Time step",modelValue:null},beforeEach:()=>(o=d(),o.restore),play:async()=>{await g(o.messages()).toEqual([])}},Kr=["Default","Empty"];var m,p,i;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args : {
    modelValue: { unit: 4, value: 1 }
  },
  render: (args) => ({
    components: { FSTimeStepField },
    setup() {
      return { args };
    },
    template: \`
    <FSTimeStepField
      v-model="args.modelValue"
      v-bind="args"
    />\`
  })
}`,...(i=(p=r.parameters)==null?void 0:p.docs)==null?void 0:i.source}}};var a,n,s;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
  args: {
    label: "Time step",
    modelValue: null
  },
  beforeEach: () => {
    emptyWarnings = captureVueWarnings();
    return emptyWarnings.restore;
  },
  play: async () => {
    await expect(emptyWarnings.messages()).toEqual([]);
  }
}`,...(s=(n=t.parameters)==null?void 0:n.docs)==null?void 0:s.source}}};export{r as Default,t as Empty,Kr as __namedExportsOrder,Ir as default};
