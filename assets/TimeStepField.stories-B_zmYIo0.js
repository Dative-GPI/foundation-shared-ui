import{a7 as u}from"./iframe-KZFTAGMf.js";import e from"./FSTimeStepField-BYsfy8K8.js";import{a as c}from"./properties-Qw-O9fbT.js";import{c as d}from"./vueWarnings-Dx1-O6k0.js";import"./preload-helper-Dp1pzeXC.js";import"./FSNumberField-Dh6rz1Vt.js";import"./FSTextField-CU3c0uHo.js";import"./FSBaseField-De38zAqj.js";import"./FSSpan-CIM7kD4T.js";import"./useBreakpoints-7nK3XIqQ.js";import"./useSlots-qGqrcwWi.js";import"./FSCol-CzZjqlUv.js";import"./css-CVvFac3y.js";import"./FSRow-DVcnl2k7.js";import"./useColors-C8eBSsqS.js";import"./FSButton-CMhSTukt.js";import"./FSRouterLink--h6V-zAw.js";import"./FSText-Ca9jLGbY.js";import"./FSIcon-BLA9u7Nx.js";import"./VIcon-Bwb25Jjs.js";import"./color-DmKNYxq8.js";import"./size-B6BMzTEx.js";import"./FSCard-LqSVA9TF.js";import"./VProgressCircular-29htHq2y.js";import"./intersectionObserver-syuOUpaR.js";import"./attrs-MHE5gvkP.js";import"./useRules-Bp52OV5s.js";import"./VTextField-CI-TxZ6q.js";import"./VField-D4AzXiEy.js";import"./index-CVbvLUfJ.js";import"./transition-C2AracA3.js";import"./VLabel-CIXHvRK9.js";import"./VInput-CTdXMZc1.js";import"./density-DV2rsm8C.js";import"./loader-BCF-m7Dd.js";import"./VProgressLinear-Caa_JSHX.js";import"./anchor-D_5xqt-F.js";import"./rounded-Cr2z7dM5.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-BXfKN_KU.js";import"./forwardRefs-C-GTDzx5.js";import"./index-D7lp_nxB.js";import"./FSSelectField-DL7QFBeE.js";import"./FSDialogMenu-C6u2qmbn.js";import"./VDialog-C1LRsFjC.js";import"./VOverlay-Dkr046e6.js";import"./lazy-BM0yE3kK.js";import"./router-CKNo5HS_.js";import"./scopeId-DdUs0EoG.js";import"./dialog-transition-DFxnxWDO.js";import"./FSSlideGroup-DAIxHd9P.js";import"./FSButtonNextIcon-CjL6B8DF.js";import"./VSlideGroup-CrRcS0dW.js";import"./group-BkbS6jLU.js";import"./VSlideGroupItem-BCjw-BMt.js";import"./FSToggleSet-Cq4djG_w.js";import"./FSWrapGroup-WpMiwScQ.js";import"./FSCheckbox-DDyIluf4.js";import"./VCheckboxBtn-BGSriAHp.js";import"./VSelectionControl-DYsalvHI.js";import"./index-BPAdyE_c.js";import"./FSFadeOut-BD6t33PG.js";import"./FSLoader-DhPVywrd.js";import"./elevation-CnLPtxZh.js";import"./FSRadio-BKNXvH9G.js";import"./VSelect-Be5VttC5.js";import"./VList-DkWYCSoE.js";import"./border-C461qkgJ.js";import"./variant-DTSXvY1x.js";import"./VImg-4Iou7Fyq.js";import"./VMenu-DuByQwcd.js";import"./time-y2KYP3z8.js";import"./times-CqUFey1a.js";u();const{expect:g}=__STORYBOOK_MODULE_TEST__,Ir={title:"Shared/Components/Input fields/TimeStepField",component:e,tags:["autodocs"],argTypes:{...c(e),rules:{control:{type:"select"}}}},r={args:{modelValue:{unit:4,value:1}},render:l=>({components:{FSTimeStepField:e},setup(){return{args:l}},template:`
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
