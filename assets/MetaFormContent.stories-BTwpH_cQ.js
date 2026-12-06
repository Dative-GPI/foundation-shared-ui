import{a as A}from"./properties-Bh9z9y1n.js";import{ag as F,ah as M,ai as s,ak as r,ao as l,am as u,F as y,aw as f,b as c,ap as _,aq as x}from"./iframe-CkC45jAy.js";import{_ as C}from"./FSText-DmbNpsZA.js";import{_ as S}from"./FSMetaField-CM93ODu5.js";import{F as g}from"./FSCol-DTldi-Hq.js";import{_ as L}from"./FSRow-CfxGF3lD.js";import{P as o}from"./customProperties-DqkON8hk.js";import"./preload-helper-Dp1pzeXC.js";import"./useColors-BPnqWDtq.js";import"./useBreakpoints-CkGckYhj.js";import"./useSlots-CKYINoUb.js";import"./FSDateTimeField-BEkzIml3.js";import"./FSDialogMenu-B8Rx70PO.js";import"./FSCard-DPrAgtxq.js";import"./FSRouterLink-DdMVO48O.js";import"./css-CzU187de.js";import"./VProgressCircular-By3910Lh.js";import"./color-CeUo9Cvb.js";import"./intersectionObserver-B0Nx4cg7.js";import"./size-Dpp-Nah2.js";import"./VDialog-WjMW5I7w.js";import"./VOverlay-BUBVTt7-.js";import"./easing-DY7PVvcf.js";import"./anchor-tFamw4V2.js";import"./lazy-B7DjjUrR.js";import"./router-CQxsOXnD.js";import"./scopeId-3nkrrvQP.js";import"./transition-BAHyRWKk.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C-2l8wz5.js";import"./VDefaultsProvider-BMQtpPZn.js";import"./FSForm-TblrW0Cd.js";import"./VInput-CJPu8h-W.js";import"./VIcon-CdtM-kKo.js";import"./index-BP3LWmJf.js";import"./density-D_Y6eBsA.js";import"./FSBaseField-CoM_WPvN.js";import"./FSSpan-DWR0FWec.js";import"./useRules-BXgbV_Io.js";import"./FSTextField-Bu1jQwms.js";import"./FSButton-2cbrHP3b.js";import"./FSIcon-B99MOAiC.js";import"./attrs-MHE5gvkP.js";import"./VTextField-BBwFQ8Gz.js";import"./VField-Ba_y-uGj.js";import"./VLabel-BxoJ80u_.js";import"./loader-Cwv3c3T7.js";import"./VProgressLinear-Bf389hLX.js";import"./rounded-C57XKifA.js";import"./index-eEZOnZF6.js";import"./FSCalendar-CFfrd8LG.js";import"./FSSelectField-BJFJOvxT.js";import"./FSSlideGroup-C7vwuNjw.js";import"./FSButtonNextIcon-BT3hKNRR.js";import"./VSlideGroup-bvzmESIM.js";import"./group-Ccn3b0dJ.js";import"./VSlideGroupItem-CpTUKd2a.js";import"./FSToggleSet-6B5bup07.js";import"./FSWrapGroup-Ccx_h4Fg.js";import"./FSCheckbox-C6AEqwzG.js";import"./VCheckboxBtn-CtxEOnNx.js";import"./VSelectionControl-BhqIkav0.js";import"./index-B_wRhrLL.js";import"./FSFadeOut-GmNMJsYw.js";import"./FSLoader-B1eMTG5o.js";import"./elevation-Bxu9WcxU.js";import"./FSRadio-CKKcTzzK.js";import"./VSelect-B0XHBCym.js";import"./VList-CyfPbjDy.js";import"./border-SOpmvUX3.js";import"./variant-Bdbixva5.js";import"./VImg-B0nrH3ec.js";import"./VMenu-DOjS2EKI.js";import"./useDateFormat-Dn2o_tjC.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-DLlrzC0O.js";import"./VBtn-BtAEmVpa.js";import"./position-BrqkQ36v.js";import"./FSWindow-BsbpJ_Aj.js";import"./VWindowItem-DB6Cu5Mx.js";import"./FSClock-CiWHNtJn.js";import"./FSSlider-Zdvqxy3-.js";import"./VSlider-CbcYA7tz.js";import"./VSliderTrack-BVDLh88A.js";import"./FSMenu-Dg6wbJjK.js";import"./useConfirmEdit-1N5_7JVr.js";import"./FSNumberField-BeZpBbjm.js";import"./props-CkbQL5BV.js";import"./useCompositeValue-CT5Ox4X_.js";import"./FSIconField-BqNfXZvU.js";import"./FSSwitch-CuOIr8vg.js";const P=F({name:"FSMetaFormContent",components:{FSMetaField:S,FSText:C},props:{customProperties:{type:[Object],required:!0},modelValue:{type:Object,required:!0},disabled:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const p=e.customProperties.reduce((a,t)=>(a[t.categoryLabel]===void 0&&(a[t.categoryLabel]=[]),a[t.categoryLabel].push(t),a),{});return{props:e,categories:p}}});function D(e,p,a,t,v,z){return l(),s(g,{gap:24},{default:r(()=>[(l(!0),u(y,null,f(e.categories,(h,m)=>(l(),s(g,{key:m,gap:16},{default:r(()=>[c(L,null,{default:r(()=>[c(C,{font:"text-h3"},{default:r(()=>[_(x(m),1)]),_:2},1024)]),_:2},1024),(l(!0),u(y,null,f(h,(i,w)=>(l(),s(S,{customProperty:i,disabled:e.props.disabled,key:w,modelValue:e.props.modelValue[i.code],"onUpdate:modelValue":T=>e.$emit("update:modelValue",{...e.modelValue,[i.code]:T})},null,8,["customProperty","disabled","modelValue","onUpdate:modelValue"]))),128))]),_:2},1024))),128))]),_:1})}const d=M(P,[["render",D]]),So={title:"Core/Components/CustomProperties/MetaFormContent",component:d,tags:["autodocs"],argTypes:{...A(d)}},n={args:{customProperties:[{id:"1",label:"Selector",code:"selector",categoryLabel:"Category1",index:0,entity:1,dataType:o.String,readOnlyCore:!1,readOnlyAdmin:!1,defaultValue:"",history:!1,historySize:0,colorful:!1,colorMap:[],useOnlyAllowedValues:!0,allowedValues:{1:"value1",2:"value 2",3:"value 3","key without value":""}},{id:"2",label:"Number",code:"number",categoryLabel:"Category1",index:0,entity:1,dataType:o.Number,readOnlyCore:!1,readOnlyAdmin:!1,defaultValue:"",history:!1,historySize:0,colorful:!1,colorMap:[],useOnlyAllowedValues:!1,allowedValues:{}},{id:"3",label:"Boolean",code:"bool",categoryLabel:"Category1",index:0,entity:1,dataType:o.Boolean,readOnlyCore:!1,readOnlyAdmin:!1,defaultValue:"",history:!1,historySize:0,colorful:!1,colorMap:[],useOnlyAllowedValues:!1,allowedValues:{}},{id:"4",label:"String",code:"string",categoryLabel:"Category2",index:0,entity:1,dataType:o.String,readOnlyCore:!1,readOnlyAdmin:!1,defaultValue:"",history:!1,historySize:0,colorful:!1,colorMap:[],useOnlyAllowedValues:!1,allowedValues:{}},{id:"5",label:"Date",code:"date",categoryLabel:"Category2",index:0,entity:1,dataType:o.DateTime,readOnlyCore:!1,readOnlyAdmin:!1,defaultValue:"",history:!1,historySize:0,colorful:!1,colorMap:[],useOnlyAllowedValues:!1,allowedValues:{}},{id:"6",label:"Icon",code:"icon",categoryLabel:"Category3",index:0,entity:1,dataType:o.Icon,readOnlyCore:!1,readOnlyAdmin:!1,defaultValue:"",history:!1,historySize:0,colorful:!1,colorMap:[],useOnlyAllowedValues:!1,allowedValues:{}}],modelValue:{string:"test"}},render:e=>({components:{FSMetaFormContent:d},setup(){return{args:e}},template:`
    <FSMetaFormContent
      v-model="args.modelValue"
      v-bind="args"
    />`})},ho=["Default"];var V,b,O;n.parameters={...n.parameters,docs:{...(V=n.parameters)==null?void 0:V.docs,source:{originalSource:`{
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
    <FSMetaFormContent
      v-model="args.modelValue"
      v-bind="args"
    />\`
  })
}`,...(O=(b=n.parameters)==null?void 0:b.docs)==null?void 0:O.source}}};export{n as Default,ho as __namedExportsOrder,So as default};
