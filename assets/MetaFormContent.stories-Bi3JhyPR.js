import{a as A}from"./properties-BMq2UD_t.js";import{ah as F,am as M,an as s,ap as r,at as l,ar as u,F as y,aB as f,b as c,au as _,av as x}from"./iframe-QyqT_2C4.js";import{_ as C}from"./FSText-D3E8ajF9.js";import{_ as S}from"./FSMetaField-C9akrPde.js";import{F as g}from"./FSCol-DMOCFiX8.js";import{_ as L}from"./FSRow-xJ-qW8-Z.js";import{P as o}from"./customProperties-DqkON8hk.js";import"./preload-helper-Dp1pzeXC.js";import"./useColors-ZRmFGePm.js";import"./useSlots-DXyfLvAW.js";import"./useTextFonts-BI8h0ufG.js";import"./useBreakpoints-DNvbRGDk.js";import"./FSDateTimeField-o8bnR970.js";import"./FSDialogMenu-Ddivi6QP.js";import"./FSCard-DScNKM0y.js";import"./FSRouterLink-5sxPwtsQ.js";import"./css-1aRicoCy.js";import"./VProgressCircular-BqwXfPEn.js";import"./color-D9QnzjdJ.js";import"./intersectionObserver-1kdTzm0k.js";import"./size-DIT7cU7l.js";import"./VDialog-BjoJluIG.js";import"./VOverlay-DccJRVLm.js";import"./easing-DY7PVvcf.js";import"./anchor-Dyu46PMu.js";import"./lazy-C1D2Du4o.js";import"./router-4a0_ZTME.js";import"./scopeId-y_gqY-u-.js";import"./transition-CjAUwc8X.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-D20JI_Hb.js";import"./VDefaultsProvider-ChHn_CqX.js";import"./FSForm-Dh_rjLEa.js";import"./VInput-CcJGcy18.js";import"./VIcon-BxpqLi_P.js";import"./index-BJpyORQ1.js";import"./density-Dcin4X7K.js";import"./FSBaseField-CAiNz-mM.js";import"./FSSpan-xQAFXdYG.js";import"./useRules-DQKIhHe6.js";import"./FSTextField-BjafCj9E.js";import"./FSButton-YORmWKyJ.js";import"./FSIcon-DWFB6_mQ.js";import"./attrs-MHE5gvkP.js";import"./VTextField--V5ci55K.js";import"./VField-D5hl694r.js";import"./VLabel-ByE3ndDs.js";import"./loader-BOFz_yvj.js";import"./VProgressLinear-D_a9G1P8.js";import"./rounded-DV--YyXZ.js";import"./index-7uazTp-I.js";import"./FSCalendar-BcFBo0qh.js";import"./FSSelectField-CdwTEbqX.js";import"./FSSlideGroup-CN6hvplC.js";import"./FSButtonNextIcon-Dq2GLU8_.js";import"./VSlideGroup-CLlwZa_P.js";import"./group-Cl8bIyWd.js";import"./VSlideGroupItem-BPC892Vd.js";import"./FSToggleSet-C2104QPA.js";import"./FSWrapGroup-IlkWhtVJ.js";import"./FSCheckbox-C4Hglay9.js";import"./VCheckboxBtn-CHR46XIO.js";import"./VSelectionControl-Bz32RH_k.js";import"./index-BTb9hcEt.js";import"./FSFadeOut-DspUgE_n.js";import"./FSLoader-DsjCr_XA.js";import"./elevation-BoErLJ_a.js";import"./FSRadio-CUa_SBQR.js";import"./VSelect-C1J3GYlS.js";import"./VList-BoHtmriz.js";import"./border-CWBXqozT.js";import"./variant-DnV325QX.js";import"./VImg-fqzqBs6j.js";import"./VMenu-BMC8dCZK.js";import"./useDateFormat-D2ofqUhJ.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-DGYxQv9e.js";import"./VBtn-BKA0HRFs.js";import"./position-BaCKu1Px.js";import"./FSWindow-CLawmpEh.js";import"./VWindowItem-DIMIn98H.js";import"./FSClock-zFT-xg10.js";import"./FSSlider-Dx-IYCQA.js";import"./VSlider-C6NFSRDC.js";import"./VSliderTrack-J4E32usV.js";import"./FSMenu-C42rPyRc.js";import"./useConfirmEdit-BOivMZZv.js";import"./FSNumberField-D1kynqJP.js";import"./props-CkbQL5BV.js";import"./useCompositeValue-RJwDVFlA.js";import"./FSIconField-DUYai-tQ.js";import"./FSSwitch-CtLEr6vF.js";const P=F({name:"FSMetaFormContent",components:{FSMetaField:S,FSText:C},props:{customProperties:{type:[Object],required:!0},modelValue:{type:Object,required:!0},disabled:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const p=e.customProperties.reduce((a,t)=>(a[t.categoryLabel]===void 0&&(a[t.categoryLabel]=[]),a[t.categoryLabel].push(t),a),{});return{props:e,categories:p}}});function v(e,p,a,t,D,z){return l(),s(g,{gap:24},{default:r(()=>[(l(!0),u(y,null,f(e.categories,(h,m)=>(l(),s(g,{key:m,gap:16},{default:r(()=>[c(L,null,{default:r(()=>[c(C,{font:"text-h3"},{default:r(()=>[_(x(m),1)]),_:2},1024)]),_:2},1024),(l(!0),u(y,null,f(h,(i,w)=>(l(),s(S,{customProperty:i,disabled:e.props.disabled,key:w,modelValue:e.props.modelValue[i.code],"onUpdate:modelValue":T=>e.$emit("update:modelValue",{...e.modelValue,[i.code]:T})},null,8,["customProperty","disabled","modelValue","onUpdate:modelValue"]))),128))]),_:2},1024))),128))]),_:1})}const d=M(P,[["render",v]]),ho={title:"Core/Components/CustomProperties/MetaFormContent",component:d,tags:["autodocs"],argTypes:{...A(d)}},n={args:{customProperties:[{id:"1",label:"Selector",code:"selector",categoryLabel:"Category1",index:0,entity:1,dataType:o.String,readOnlyCore:!1,readOnlyAdmin:!1,defaultValue:"",history:!1,historySize:0,colorful:!1,colorMap:[],useOnlyAllowedValues:!0,allowedValues:{1:"value1",2:"value 2",3:"value 3","key without value":""}},{id:"2",label:"Number",code:"number",categoryLabel:"Category1",index:0,entity:1,dataType:o.Number,readOnlyCore:!1,readOnlyAdmin:!1,defaultValue:"",history:!1,historySize:0,colorful:!1,colorMap:[],useOnlyAllowedValues:!1,allowedValues:{}},{id:"3",label:"Boolean",code:"bool",categoryLabel:"Category1",index:0,entity:1,dataType:o.Boolean,readOnlyCore:!1,readOnlyAdmin:!1,defaultValue:"",history:!1,historySize:0,colorful:!1,colorMap:[],useOnlyAllowedValues:!1,allowedValues:{}},{id:"4",label:"String",code:"string",categoryLabel:"Category2",index:0,entity:1,dataType:o.String,readOnlyCore:!1,readOnlyAdmin:!1,defaultValue:"",history:!1,historySize:0,colorful:!1,colorMap:[],useOnlyAllowedValues:!1,allowedValues:{}},{id:"5",label:"Date",code:"date",categoryLabel:"Category2",index:0,entity:1,dataType:o.DateTime,readOnlyCore:!1,readOnlyAdmin:!1,defaultValue:"",history:!1,historySize:0,colorful:!1,colorMap:[],useOnlyAllowedValues:!1,allowedValues:{}},{id:"6",label:"Icon",code:"icon",categoryLabel:"Category3",index:0,entity:1,dataType:o.Icon,readOnlyCore:!1,readOnlyAdmin:!1,defaultValue:"",history:!1,historySize:0,colorful:!1,colorMap:[],useOnlyAllowedValues:!1,allowedValues:{}}],modelValue:{string:"test"}},render:e=>({components:{FSMetaFormContent:d},setup(){return{args:e}},template:`
    <FSMetaFormContent
      v-model="args.modelValue"
      v-bind="args"
    />`})},wo=["Default"];var V,b,O;n.parameters={...n.parameters,docs:{...(V=n.parameters)==null?void 0:V.docs,source:{originalSource:`{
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
}`,...(O=(b=n.parameters)==null?void 0:b.docs)==null?void 0:O.source}}};export{n as Default,wo as __namedExportsOrder,ho as default};
