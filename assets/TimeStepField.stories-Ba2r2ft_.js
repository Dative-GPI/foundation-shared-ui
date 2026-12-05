import{a7 as u}from"./iframe-DCShB-YT.js";import e from"./FSTimeStepField-DdLBa--B.js";import{a as c}from"./properties-Qw-O9fbT.js";import{c as d}from"./vueWarnings-BAcwuay_.js";import"./preload-helper-Dp1pzeXC.js";import"./FSNumberField-CA5prRSz.js";import"./FSTextField-3PvWni6A.js";import"./FSBaseField-BPTLlCSs.js";import"./FSSpan-BmIWtC-4.js";import"./useBreakpoints-SI6kURv0.js";import"./useSlots-BCTY6I8h.js";import"./FSCol-CW9w_jFJ.js";import"./css-B95V08Qz.js";import"./FSRow-BRUz8C5e.js";import"./useColors-DV2JO-RJ.js";import"./FSButton-CXvVxdTp.js";import"./FSRouterLink-BwOfIvKL.js";import"./FSText-BhZEvkyh.js";import"./FSIcon-BMPa4YUc.js";import"./VIcon-DENSUaUO.js";import"./color-D-eh9wYE.js";import"./size-BeVhU3ol.js";import"./FSCard-BX1Lphlb.js";import"./VProgressCircular-Cge7DoVz.js";import"./intersectionObserver-BEsCRQVN.js";import"./attrs-MHE5gvkP.js";import"./useRules-Dxh9h8F9.js";import"./VTextField-CG-V1ahL.js";import"./VField-DSjFWGHl.js";import"./index-BWWq-r2K.js";import"./transition-zT-vWVdu.js";import"./VLabel-UyGS8-Mo.js";import"./VInput-wklDkECJ.js";import"./density-SMNsfjKz.js";import"./loader-BhzQ4rl6.js";import"./VProgressLinear-XX5CdX_K.js";import"./anchor-B8Qnrq2Q.js";import"./rounded-D7XKqZwP.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-CJEuOC_M.js";import"./forwardRefs-C-GTDzx5.js";import"./index-UiRQittj.js";import"./FSSelectField-M3S5bxmn.js";import"./FSDialogMenu-C725ksaX.js";import"./VDialog-Dc4bXxUx.js";import"./VOverlay-G62JdHKg.js";import"./lazy-CVTjXEbE.js";import"./router-zEdBB9lq.js";import"./scopeId-8_ulc5q_.js";import"./dialog-transition-Db6f4Ci_.js";import"./FSSlideGroup-CCCJcvGX.js";import"./FSButtonNextIcon-aqL0Zoso.js";import"./VSlideGroup-BowKuZQZ.js";import"./group-D7Bet1N3.js";import"./VSlideGroupItem-DFcWIViM.js";import"./FSToggleSet-DznGkzbJ.js";import"./FSWrapGroup-Bia2GT6y.js";import"./FSCheckbox-CZgBZNn_.js";import"./VCheckboxBtn-DRt2q_tW.js";import"./VSelectionControl-DcqPXNMY.js";import"./index-B_6q26Ko.js";import"./FSFadeOut-mPGfDtM9.js";import"./FSLoader-DqBrYnTa.js";import"./elevation-cW7DwKlx.js";import"./FSRadio-Dx1f-x0q.js";import"./VSelect-BCcziGiK.js";import"./VList-BRiyuE7r.js";import"./border-BFSXOvKu.js";import"./variant-B2FcwuGG.js";import"./VImg-n3OB9Ox1.js";import"./VMenu-BOQh3k5G.js";import"./time-DMiHJE_k.js";import"./times-CqUFey1a.js";u();const{expect:g}=__STORYBOOK_MODULE_TEST__,Ir={title:"Shared/Components/Input fields/TimeStepField",component:e,tags:["autodocs"],argTypes:{...c(e),rules:{control:{type:"select"}}}},r={args:{modelValue:{unit:4,value:1}},render:l=>({components:{FSTimeStepField:e},setup(){return{args:l}},template:`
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
