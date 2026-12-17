import{a as T}from"./properties-BMq2UD_t.js";import{ag as F,al as M,am as s,ao as r,as as l,aq as u,F as y,aA as f,b as c,at as _,au as x}from"./iframe-CHdT1Dsh.js";import{_ as C}from"./FSText-jkujOz3O.js";import{_ as S}from"./FSMetaField-C-ZRR9hy.js";import{F as g}from"./FSCol-TykoByYv.js";import{_ as L}from"./FSRow-C4Mzg3R8.js";import{P as o}from"./customProperties-DqkON8hk.js";import"./preload-helper-Dp1pzeXC.js";import"./useColors-DcO9tLdB.js";import"./useSlots-C9B7MCtF.js";import"./useTextFonts-CWMYelCo.js";import"./useBreakpoints-DPNULOQ8.js";import"./FSDateTimeField-DAybiBbv.js";import"./FSDialogMenu-BHCNP743.js";import"./FSCard-DR1Ecsgv.js";import"./FSRouterLink-5wM8jwoh.js";import"./css-D4F6Be9X.js";import"./VProgressCircular-Dg1_B1gU.js";import"./color-DRFkTEW5.js";import"./intersectionObserver-BeJ1z5HJ.js";import"./size-BDsGud4c.js";import"./VDialog-Dcwh8kk_.js";import"./VOverlay-vdqufRfq.js";import"./easing-DY7PVvcf.js";import"./anchor-B4n-pRPM.js";import"./lazy-DjLRdmY-.js";import"./router-BJ_66DnL.js";import"./scopeId-Bzd1ySwb.js";import"./transition-DigiY9AW.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CIn-DG6_.js";import"./VDefaultsProvider-Ddjv852W.js";import"./FSForm-PocPT40Q.js";import"./VInput-mSPIOScr.js";import"./VIcon-B6j4Vz2Z.js";import"./index-CBbud8R4.js";import"./density-nJawhpsL.js";import"./FSBaseField-BiUOwbOl.js";import"./FSSpan-DOgtGiXg.js";import"./useRules-BvobiXJL.js";import"./FSTextField-BMT2L2o3.js";import"./FSButton-DE2717xg.js";import"./FSIcon-CVpC2YIh.js";import"./attrs-MHE5gvkP.js";import"./VTextField-CjpJLxZ7.js";import"./VField-Dc79OTNM.js";import"./VLabel-Cv-ZJtce.js";import"./loader-DZ3h9BHh.js";import"./VProgressLinear-BeudnimG.js";import"./rounded-CgkkBhiK.js";import"./index-BK0plS3N.js";import"./FSCalendar-Ce6u1A0i.js";import"./vuetify-CTP8_15k.js";import"./FSSelectField-BOh6OSVh.js";import"./FSSlideGroup-DdW0G3s5.js";import"./FSButtonNextIcon-C1m9zoxz.js";import"./VSlideGroup-DnKj0cO9.js";import"./group-BLl2H1a5.js";import"./VSlideGroupItem-ClF-3XfQ.js";import"./FSToggleSet-B1k-Lysj.js";import"./FSWrapGroup-DyMG4Rgn.js";import"./FSCheckbox--TL5otHD.js";import"./VCheckboxBtn-mMMLpdfE.js";import"./VSelectionControl-CShT1_dL.js";import"./index-YDQUipiA.js";import"./FSFadeOut-CmTR45D5.js";import"./FSLoader-DV8SqFEO.js";import"./elevation-CjaLGctB.js";import"./FSRadio-EnvGNsmy.js";import"./VSelect-BpH0aFN0.js";import"./VList-D899alZ5.js";import"./border-dd7fQwHN.js";import"./variant-CusdPm6l.js";import"./VImg-yNZvnhdu.js";import"./VMenu-BjTgnYuc.js";import"./useDateFormat-CVEh4H_O.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-bGCPjpjx.js";import"./VBtn-fB5XO2VI.js";import"./position-C1zCGCsn.js";import"./FSWindow-D2KWeF0u.js";import"./VWindowItem-zLCqYokc.js";import"./FSClock-Bwd7-h5q.js";import"./FSSlider-DpckkH9e.js";import"./VSlider-DfYqgVn-.js";import"./VSliderTrack-DpFgfuhr.js";import"./FSMenu-B840i9KW.js";import"./useConfirmEdit-Bb4Fl9bM.js";import"./FSNumberField-C763Vk72.js";import"./props-CkbQL5BV.js";import"./useCompositeValue-lDDKX1GV.js";import"./FSIconField-C1j7tjw3.js";import"./FSSwitch-CSpSCQPd.js";const P=F({name:"FSMetaFormContent",components:{FSMetaField:S,FSText:C},props:{customProperties:{type:[Object],required:!0},modelValue:{type:Object,required:!0},disabled:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const p=e.customProperties.reduce((a,t)=>(a[t.categoryLabel]===void 0&&(a[t.categoryLabel]=[]),a[t.categoryLabel].push(t),a),{});return{props:e,categories:p}}});function D(e,p,a,t,v,z){return l(),s(g,{gap:24},{default:r(()=>[(l(!0),u(y,null,f(e.categories,(h,m)=>(l(),s(g,{key:m,gap:16},{default:r(()=>[c(L,null,{default:r(()=>[c(C,{font:"text-h3"},{default:r(()=>[_(x(m),1)]),_:2},1024)]),_:2},1024),(l(!0),u(y,null,f(h,(i,w)=>(l(),s(S,{customProperty:i,disabled:e.props.disabled,key:w,modelValue:e.props.modelValue[i.code],"onUpdate:modelValue":A=>e.$emit("update:modelValue",{...e.modelValue,[i.code]:A})},null,8,["customProperty","disabled","modelValue","onUpdate:modelValue"]))),128))]),_:2},1024))),128))]),_:1})}const d=M(P,[["render",D]]),wo={title:"Core/Components/CustomProperties/MetaFormContent",component:d,tags:["autodocs"],argTypes:{...T(d)}},n={args:{customProperties:[{id:"1",label:"Selector",code:"selector",categoryLabel:"Category1",index:0,entity:1,dataType:o.String,readOnlyCore:!1,readOnlyAdmin:!1,defaultValue:"",history:!1,historySize:0,colorful:!1,colorMap:[],useOnlyAllowedValues:!0,allowedValues:{1:"value1",2:"value 2",3:"value 3","key without value":""}},{id:"2",label:"Number",code:"number",categoryLabel:"Category1",index:0,entity:1,dataType:o.Number,readOnlyCore:!1,readOnlyAdmin:!1,defaultValue:"",history:!1,historySize:0,colorful:!1,colorMap:[],useOnlyAllowedValues:!1,allowedValues:{}},{id:"3",label:"Boolean",code:"bool",categoryLabel:"Category1",index:0,entity:1,dataType:o.Boolean,readOnlyCore:!1,readOnlyAdmin:!1,defaultValue:"",history:!1,historySize:0,colorful:!1,colorMap:[],useOnlyAllowedValues:!1,allowedValues:{}},{id:"4",label:"String",code:"string",categoryLabel:"Category2",index:0,entity:1,dataType:o.String,readOnlyCore:!1,readOnlyAdmin:!1,defaultValue:"",history:!1,historySize:0,colorful:!1,colorMap:[],useOnlyAllowedValues:!1,allowedValues:{}},{id:"5",label:"Date",code:"date",categoryLabel:"Category2",index:0,entity:1,dataType:o.DateTime,readOnlyCore:!1,readOnlyAdmin:!1,defaultValue:"",history:!1,historySize:0,colorful:!1,colorMap:[],useOnlyAllowedValues:!1,allowedValues:{}},{id:"6",label:"Icon",code:"icon",categoryLabel:"Category3",index:0,entity:1,dataType:o.Icon,readOnlyCore:!1,readOnlyAdmin:!1,defaultValue:"",history:!1,historySize:0,colorful:!1,colorMap:[],useOnlyAllowedValues:!1,allowedValues:{}}],modelValue:{string:"test"}},render:e=>({components:{FSMetaFormContent:d},setup(){return{args:e}},template:`
    <FSMetaFormContent
      v-model="args.modelValue"
      v-bind="args"
    />`})},Ao=["Default"];var V,b,O;n.parameters={...n.parameters,docs:{...(V=n.parameters)==null?void 0:V.docs,source:{originalSource:`{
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
}`,...(O=(b=n.parameters)==null?void 0:b.docs)==null?void 0:O.source}}};export{n as Default,Ao as __namedExportsOrder,wo as default};
