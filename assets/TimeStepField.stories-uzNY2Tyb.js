import{a7 as u}from"./iframe-DRYd8-rE.js";import e from"./FSTimeStepField-xdTEUwZ9.js";import{a as c}from"./properties-Qw-O9fbT.js";import{c as d}from"./vueWarnings-CBeJiJEe.js";import"./preload-helper-Dp1pzeXC.js";import"./FSNumberField-D_rWj9FC.js";import"./FSTextField-X-ox9_qP.js";import"./FSBaseField-4PjvRxbN.js";import"./FSSpan-Dih4vwh9.js";import"./useBreakpoints-BMjyCyED.js";import"./useSlots-C-JOfHb7.js";import"./FSCol-DyMOPWAa.js";import"./css-DLqjJy08.js";import"./FSRow-C30c82we.js";import"./useColors-DLwV41R9.js";import"./FSButton-DI7BRigq.js";import"./FSRouterLink-uYsjdOmH.js";import"./FSText-2XczAiWf.js";import"./FSIcon-CKa2dZht.js";import"./VIcon-FY4CLpxi.js";import"./color-CwN6KGm-.js";import"./size-CUGKKYUk.js";import"./FSCard-schC8JFg.js";import"./VProgressCircular-CzDIcpQs.js";import"./intersectionObserver-tlzbhX34.js";import"./attrs-MHE5gvkP.js";import"./useRules-DrjSgQ7q.js";import"./VTextField-CgLU4UZq.js";import"./VField-BP07NVnM.js";import"./index-ClOxyLka.js";import"./transition-BDc_bc7I.js";import"./VLabel-DHBCZRLN.js";import"./VInput-BfctrBtS.js";import"./density--IXOrkWl.js";import"./loader-cFGsCbZ9.js";import"./VProgressLinear-BGK88qyr.js";import"./anchor-DcLjiaPz.js";import"./rounded-D4gONot-.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DcXUL0P7.js";import"./forwardRefs-C-GTDzx5.js";import"./index-DVw7Hg4U.js";import"./FSSelectField-Bt95Gh1P.js";import"./FSDialogMenu-MEi41mfd.js";import"./VDialog-VtSNGK8W.js";import"./VOverlay-BO--9FM4.js";import"./lazy-KHo24J4Z.js";import"./router-B2aUiXPD.js";import"./scopeId-DCjQ1-6a.js";import"./dialog-transition-C8yDg7OQ.js";import"./FSSlideGroup-B-HH0sn2.js";import"./FSButtonNextIcon-BPi617PT.js";import"./VSlideGroup-udGy0Er5.js";import"./group-ChuQJhr4.js";import"./VSlideGroupItem-B8YlDCtU.js";import"./FSToggleSet-DjAGuuxY.js";import"./FSWrapGroup-BlfIOkTh.js";import"./FSCheckbox-6VPDEYJ1.js";import"./VCheckboxBtn-C7jA5Svl.js";import"./VSelectionControl-BcwJhtUB.js";import"./index-DqUDtr7i.js";import"./FSFadeOut-BZKVEkd3.js";import"./FSLoader-X4jPupJm.js";import"./elevation-qSDz8bRc.js";import"./FSRadio-CF0W97tV.js";import"./VSelect-Qf_gdd1z.js";import"./VList-3jtpHTpd.js";import"./border-C3aagDxB.js";import"./variant-ytOc7xQC.js";import"./VImg-CEcwWO9q.js";import"./VMenu-DX0_TvOK.js";import"./time-BEtQLySx.js";import"./times-CqUFey1a.js";u();const{expect:g}=__STORYBOOK_MODULE_TEST__,Ir={title:"Shared/Components/Input fields/TimeStepField",component:e,tags:["autodocs"],argTypes:{...c(e),rules:{control:{type:"select"}}}},r={args:{modelValue:{unit:4,value:1}},render:l=>({components:{FSTimeStepField:e},setup(){return{args:l}},template:`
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
