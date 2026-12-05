import{a7 as u}from"./iframe-BZxavCRf.js";import e from"./FSTimeStepField-C5XsCDCX.js";import{a as c}from"./properties-Qw-O9fbT.js";import{c as d}from"./vueWarnings-BBIv7q9l.js";import"./preload-helper-Dp1pzeXC.js";import"./FSNumberField-nnvTD0qP.js";import"./FSTextField-B51kAfcL.js";import"./FSBaseField-B5nHxDqw.js";import"./FSSpan-BCBhT3KO.js";import"./useBreakpoints-Tne4Lq1B.js";import"./useSlots-DsjYBm-Z.js";import"./FSCol-CUsSAbns.js";import"./css-E5CjE1ac.js";import"./FSRow-CY84yEQi.js";import"./useColors-BLLxtA7t.js";import"./FSButton-DNCgQfvQ.js";import"./FSRouterLink-CI7iuyml.js";import"./FSText-BAeVnxsh.js";import"./FSIcon-BcAJg67h.js";import"./VIcon-BI2tm2Vi.js";import"./color-C9_cIWFp.js";import"./size-NRX1d6RP.js";import"./FSCard--bR-FrhF.js";import"./VProgressCircular-DTs9W1xD.js";import"./intersectionObserver-CbNC3_ba.js";import"./attrs-MHE5gvkP.js";import"./useRules-CFsXxy-b.js";import"./VTextField-ft1gneHh.js";import"./VField-Wz_zi0mc.js";import"./index-CiE2Z3PH.js";import"./transition-xNGgt7aB.js";import"./VLabel-QUihaUxW.js";import"./VInput-JVfkYZK0.js";import"./density-D5kwS2sX.js";import"./loader-BU0nveR8.js";import"./VProgressLinear-CIv1xKnS.js";import"./anchor-DdgIBpXv.js";import"./rounded-DOIC99Ya.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-p0CLmfWl.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BBa1aQ21.js";import"./FSSelectField-6yl7WzLm.js";import"./FSDialogMenu-C2XmKTzX.js";import"./VDialog-DocYzSXN.js";import"./VOverlay-CSi2ILXg.js";import"./lazy-ZE2MeIL8.js";import"./router-CHQ2X4T-.js";import"./scopeId-Dc0iMhT3.js";import"./dialog-transition-DwrF_5fr.js";import"./FSSlideGroup-o7j4Tdow.js";import"./FSButtonNextIcon-Cof5fOtm.js";import"./VSlideGroup-YBkeJ-PR.js";import"./group-CKOpnvAN.js";import"./VSlideGroupItem-BMLU8lN8.js";import"./FSToggleSet-BlXt0Eik.js";import"./FSWrapGroup-dZNNEWqR.js";import"./FSCheckbox-D2V0bl9_.js";import"./VCheckboxBtn-BqF07Qjm.js";import"./VSelectionControl-BflILHjd.js";import"./index-BcEGx48X.js";import"./FSFadeOut-CbXTwfjp.js";import"./FSLoader-CMqd1ENa.js";import"./elevation-M7cRaBQE.js";import"./FSRadio-TcRgkeZY.js";import"./VSelect-Bv4pQjRI.js";import"./VList-D6YVGQ1J.js";import"./border-Cp85zVvy.js";import"./variant-CmLOZOkn.js";import"./VImg-CaiQLn-k.js";import"./VMenu-CDh8AnSm.js";import"./time-lfDLY22d.js";import"./times-CqUFey1a.js";u();const{expect:g}=__STORYBOOK_MODULE_TEST__,Ir={title:"Shared/Components/Input fields/TimeStepField",component:e,tags:["autodocs"],argTypes:{...c(e),rules:{control:{type:"select"}}}},r={args:{modelValue:{unit:4,value:1}},render:l=>({components:{FSTimeStepField:e},setup(){return{args:l}},template:`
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
