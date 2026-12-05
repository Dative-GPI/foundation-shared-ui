import{a as T}from"./properties-Qw-O9fbT.js";import{aa as A,af as M,ag as s,ai as r,am as t,ak as u,F as y,au as f,b as c,an as _,ao as x}from"./iframe-ppFgzJ8E.js";import{_ as O}from"./FSText-DkBOd410.js";import{_ as S}from"./FSMetaField-DN9FQhWI.js";import{F as g}from"./FSCol-DCWHRCug.js";import{_ as L}from"./FSRow-Bpg41V8x.js";import{P as o}from"./customProperties-DqkON8hk.js";import"./preload-helper-Dp1pzeXC.js";import"./useColors-D7kjvMUA.js";import"./useBreakpoints-B_r3QWd7.js";import"./useSlots-BTEAcmOX.js";import"./FSDateTimeField-vjtnHl5_.js";import"./FSDialogMenu-66Ykp1c-.js";import"./FSCard-Dl9topPq.js";import"./FSRouterLink-BtdQPii8.js";import"./css-ByeDdacI.js";import"./VProgressCircular-Cf6KGA9m.js";import"./color-DqIjgtG9.js";import"./intersectionObserver-jaWODp6l.js";import"./size-CHQVpzsu.js";import"./VDialog-GFAC0mWb.js";import"./VOverlay-BhoTeQWk.js";import"./easing-DY7PVvcf.js";import"./anchor-sqiP4xta.js";import"./lazy-pdCrHzM5.js";import"./router-Dz17XxTY.js";import"./scopeId-DY9F8mgM.js";import"./transition-D2-Y7a0H.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DWWGX-4Y.js";import"./VDefaultsProvider-CXuLbqar.js";import"./FSTextField-Bf3Wpsgd.js";import"./FSBaseField-p4otrOET.js";import"./FSSpan-625qdm_i.js";import"./FSButton-1w0FEPc7.js";import"./FSIcon-DepzVkr4.js";import"./VIcon-D_8kZPtG.js";import"./attrs-MHE5gvkP.js";import"./useRules-DEqXviGL.js";import"./VTextField-CUKzQZlX.js";import"./VField-Bvf6H-ad.js";import"./index-Dn5VVAVP.js";import"./VLabel-XtXR-qQO.js";import"./VInput-DjaPfJEa.js";import"./density-CUsFU21N.js";import"./loader-CFs4RR7k.js";import"./VProgressLinear-BBGIhbOm.js";import"./rounded-CLFqG-lF.js";import"./index-tCUyo4De.js";import"./FSCalendar-9KqW9vX2.js";import"./FSSelectField-B3S3iDDw.js";import"./FSSlideGroup-BuO7IA2l.js";import"./FSButtonNextIcon-Cg-brLbu.js";import"./VSlideGroup-EuKzLccE.js";import"./group-DPMxKbdl.js";import"./VSlideGroupItem-CBFj4-Ir.js";import"./FSToggleSet-l29Attvp.js";import"./FSWrapGroup-CPUKj4eU.js";import"./FSCheckbox-CCBI43xJ.js";import"./VCheckboxBtn-DtyNkNJt.js";import"./VSelectionControl-BTYeWk_v.js";import"./index-B5RYUIZG.js";import"./FSFadeOut-C4fP6hv8.js";import"./FSLoader-iWozeFrY.js";import"./elevation-CCrZPlNS.js";import"./FSRadio-zYNY0KHy.js";import"./VSelect-BXeU9TWR.js";import"./VList-Cu69hH46.js";import"./border-BckHgNlX.js";import"./variant-Do_C3kP5.js";import"./VImg-BEsNtKHl.js";import"./VMenu-DQXN8VRn.js";import"./useDateFormat-7Iq2_L9Y.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-DKGXVElc.js";import"./VBtn-BumHsgx7.js";import"./position-D00iF9WQ.js";import"./FSWindow-CPmMz1CP.js";import"./VWindowItem-CmXrT2_I.js";import"./FSClock-CilotWcu.js";import"./FSSlider-Bkw3d99c.js";import"./VSlider-wvCTzX4f.js";import"./VSliderTrack-BNcq4HMN.js";import"./FSMenu-q2KFdqrn.js";import"./FSNumberField-DO31EerK.js";import"./FSIconField-RWfrz99O.js";import"./FSSwitch-BCoaaf-g.js";const P=A({name:"FSMetaFormContent",components:{FSMetaField:S,FSText:O},props:{customProperties:{type:[Object],required:!0},modelValue:{type:Object,required:!0},disabled:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const p=e.customProperties.reduce((a,l)=>(a[l.categoryLabel]===void 0&&(a[l.categoryLabel]=[]),a[l.categoryLabel].push(l),a),{});return{props:e,categories:p}}});function D(e,p,a,l,v,z){return t(),s(g,{gap:24},{default:r(()=>[(t(!0),u(y,null,f(e.categories,(h,m)=>(t(),s(g,{key:m,gap:16},{default:r(()=>[c(L,null,{default:r(()=>[c(O,{font:"text-h3"},{default:r(()=>[_(x(m),1)]),_:2},1024)]),_:2},1024),(t(!0),u(y,null,f(h,(i,w)=>(t(),s(S,{customProperty:i,disabled:e.props.disabled,key:w,modelValue:e.props.modelValue[i.code],"onUpdate:modelValue":F=>e.$emit("update:modelValue",{...e.modelValue,[i.code]:F})},null,8,["customProperty","disabled","modelValue","onUpdate:modelValue"]))),128))]),_:2},1024))),128))]),_:1})}const d=M(P,[["render",D]]),Vo={title:"Core/Components/CustomProperties/MetaFormContent",component:d,tags:["autodocs"],argTypes:{...T(d)}},n={args:{customProperties:[{id:"1",label:"Selector",code:"selector",categoryLabel:"Category1",index:0,entity:1,dataType:o.String,readOnlyCore:!1,readOnlyAdmin:!1,defaultValue:"",history:!1,historySize:0,colorful:!1,colorMap:[],useOnlyAllowedValues:!0,allowedValues:{1:"value1",2:"value 2",3:"value 3","key without value":""}},{id:"2",label:"Number",code:"number",categoryLabel:"Category1",index:0,entity:1,dataType:o.Number,readOnlyCore:!1,readOnlyAdmin:!1,defaultValue:"",history:!1,historySize:0,colorful:!1,colorMap:[],useOnlyAllowedValues:!1,allowedValues:{}},{id:"3",label:"Boolean",code:"bool",categoryLabel:"Category1",index:0,entity:1,dataType:o.Boolean,readOnlyCore:!1,readOnlyAdmin:!1,defaultValue:"",history:!1,historySize:0,colorful:!1,colorMap:[],useOnlyAllowedValues:!1,allowedValues:{}},{id:"4",label:"String",code:"string",categoryLabel:"Category2",index:0,entity:1,dataType:o.String,readOnlyCore:!1,readOnlyAdmin:!1,defaultValue:"",history:!1,historySize:0,colorful:!1,colorMap:[],useOnlyAllowedValues:!1,allowedValues:{}},{id:"5",label:"Date",code:"date",categoryLabel:"Category2",index:0,entity:1,dataType:o.DateTime,readOnlyCore:!1,readOnlyAdmin:!1,defaultValue:"",history:!1,historySize:0,colorful:!1,colorMap:[],useOnlyAllowedValues:!1,allowedValues:{}},{id:"6",label:"Icon",code:"icon",categoryLabel:"Category3",index:0,entity:1,dataType:o.Icon,readOnlyCore:!1,readOnlyAdmin:!1,defaultValue:"",history:!1,historySize:0,colorful:!1,colorMap:[],useOnlyAllowedValues:!1,allowedValues:{}}],modelValue:{string:"test"}},render:e=>({components:{FSMetaFormContent:d},setup(){return{args:e}},template:`
    <FSCol>
      <FSMetaFormContent
        v-model="args.modelValue"
        v-bind="args"
      />
    </FSCol>`})},bo=["Default"];var V,b,C;n.parameters={...n.parameters,docs:{...(V=n.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    customProperties: [{
      id: "1",
      label: "Selector",
      code: "selector",
      categoryLabel: "Category1",
      index: 0,
      entity: 1,
      dataType: PropertyDataType.String,
      readOnlyCore: false,
      readOnlyAdmin: false,
      defaultValue: "",
      history: false,
      historySize: 0,
      colorful: false,
      colorMap: [],
      useOnlyAllowedValues: true,
      allowedValues: { ["1"]: "value1", ["2"]: "value 2", ["3"]: "value 3", ["key without value"]: "" }
    }, {
      id: "2",
      label: "Number",
      code: "number",
      categoryLabel: "Category1",
      index: 0,
      entity: 1,
      dataType: PropertyDataType.Number,
      readOnlyCore: false,
      readOnlyAdmin: false,
      defaultValue: "",
      history: false,
      historySize: 0,
      colorful: false,
      colorMap: [],
      useOnlyAllowedValues: false,
      allowedValues: {}
    }, {
      id: "3",
      label: "Boolean",
      code: "bool",
      categoryLabel: "Category1",
      index: 0,
      entity: 1,
      dataType: PropertyDataType.Boolean,
      readOnlyCore: false,
      readOnlyAdmin: false,
      defaultValue: "",
      history: false,
      historySize: 0,
      colorful: false,
      colorMap: [],
      useOnlyAllowedValues: false,
      allowedValues: {}
    }, {
      id: "4",
      label: "String",
      code: "string",
      categoryLabel: "Category2",
      index: 0,
      entity: 1,
      dataType: PropertyDataType.String,
      readOnlyCore: false,
      readOnlyAdmin: false,
      defaultValue: "",
      history: false,
      historySize: 0,
      colorful: false,
      colorMap: [],
      useOnlyAllowedValues: false,
      allowedValues: {}
    }, {
      id: "5",
      label: "Date",
      code: "date",
      categoryLabel: "Category2",
      index: 0,
      entity: 1,
      dataType: PropertyDataType.DateTime,
      readOnlyCore: false,
      readOnlyAdmin: false,
      defaultValue: "",
      history: false,
      historySize: 0,
      colorful: false,
      colorMap: [],
      useOnlyAllowedValues: false,
      allowedValues: {}
    }, {
      id: "6",
      label: "Icon",
      code: "icon",
      categoryLabel: "Category3",
      index: 0,
      entity: 1,
      dataType: PropertyDataType.Icon,
      readOnlyCore: false,
      readOnlyAdmin: false,
      defaultValue: "",
      history: false,
      historySize: 0,
      colorful: false,
      colorMap: [],
      useOnlyAllowedValues: false,
      allowedValues: {}
    }],
    modelValue: { string: "test" }
  },
  render: (args) => ({
    components: { FSMetaFormContent },
    setup() {
      return { args };
    },
    template: \`
    <FSCol>
      <FSMetaFormContent
        v-model="args.modelValue"
        v-bind="args"
      />
    </FSCol>\`
  })
}`,...(C=(b=n.parameters)==null?void 0:b.docs)==null?void 0:C.source}}};export{n as Default,bo as __namedExportsOrder,Vo as default};
