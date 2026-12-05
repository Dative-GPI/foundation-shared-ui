import{a as T}from"./properties-Qw-O9fbT.js";import{aa as A,af as M,ag as s,ai as r,am as t,ak as u,F as y,au as f,b as c,an as _,ao as x}from"./iframe-BZxavCRf.js";import{_ as O}from"./FSText-BAeVnxsh.js";import{_ as S}from"./FSMetaField-JLeQ4nYv.js";import{F as g}from"./FSCol-CUsSAbns.js";import{_ as L}from"./FSRow-CY84yEQi.js";import{P as o}from"./customProperties-DqkON8hk.js";import"./preload-helper-Dp1pzeXC.js";import"./useColors-BLLxtA7t.js";import"./useBreakpoints-Tne4Lq1B.js";import"./useSlots-DsjYBm-Z.js";import"./FSDateTimeField-BlZSLrL0.js";import"./FSDialogMenu-C2XmKTzX.js";import"./FSCard--bR-FrhF.js";import"./FSRouterLink-CI7iuyml.js";import"./css-E5CjE1ac.js";import"./VProgressCircular-DTs9W1xD.js";import"./color-C9_cIWFp.js";import"./intersectionObserver-CbNC3_ba.js";import"./size-NRX1d6RP.js";import"./VDialog-DocYzSXN.js";import"./VOverlay-CSi2ILXg.js";import"./easing-DY7PVvcf.js";import"./anchor-DdgIBpXv.js";import"./lazy-ZE2MeIL8.js";import"./router-CHQ2X4T-.js";import"./scopeId-Dc0iMhT3.js";import"./transition-xNGgt7aB.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DwrF_5fr.js";import"./VDefaultsProvider-p0CLmfWl.js";import"./FSTextField-B51kAfcL.js";import"./FSBaseField-B5nHxDqw.js";import"./FSSpan-BCBhT3KO.js";import"./FSButton-DNCgQfvQ.js";import"./FSIcon-BcAJg67h.js";import"./VIcon-BI2tm2Vi.js";import"./attrs-MHE5gvkP.js";import"./useRules-CFsXxy-b.js";import"./VTextField-ft1gneHh.js";import"./VField-Wz_zi0mc.js";import"./index-CiE2Z3PH.js";import"./VLabel-QUihaUxW.js";import"./VInput-JVfkYZK0.js";import"./density-D5kwS2sX.js";import"./loader-BU0nveR8.js";import"./VProgressLinear-CIv1xKnS.js";import"./rounded-DOIC99Ya.js";import"./index-BBa1aQ21.js";import"./FSCalendar-o2OWRsHs.js";import"./FSSelectField-6yl7WzLm.js";import"./FSSlideGroup-o7j4Tdow.js";import"./FSButtonNextIcon-Cof5fOtm.js";import"./VSlideGroup-YBkeJ-PR.js";import"./group-CKOpnvAN.js";import"./VSlideGroupItem-BMLU8lN8.js";import"./FSToggleSet-BlXt0Eik.js";import"./FSWrapGroup-dZNNEWqR.js";import"./FSCheckbox-D2V0bl9_.js";import"./VCheckboxBtn-BqF07Qjm.js";import"./VSelectionControl-BflILHjd.js";import"./index-BcEGx48X.js";import"./FSFadeOut-CbXTwfjp.js";import"./FSLoader-CMqd1ENa.js";import"./elevation-M7cRaBQE.js";import"./FSRadio-TcRgkeZY.js";import"./VSelect-Bv4pQjRI.js";import"./VList-D6YVGQ1J.js";import"./border-Cp85zVvy.js";import"./variant-CmLOZOkn.js";import"./VImg-CaiQLn-k.js";import"./VMenu-CDh8AnSm.js";import"./useDateFormat-DM76L96c.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-CzhItKUR.js";import"./VBtn-oByymuGr.js";import"./position-Cl-R8QNS.js";import"./FSWindow-CTwWZxZR.js";import"./VWindowItem-DofuLa7G.js";import"./FSClock-Ds85dAxd.js";import"./FSSlider-DobJ_Gcl.js";import"./VSlider-DoPwrGrY.js";import"./VSliderTrack--vpjl3jf.js";import"./FSMenu-BWwXYh2L.js";import"./FSNumberField-nnvTD0qP.js";import"./FSIconField-FH3G1dYK.js";import"./FSSwitch-CcHxDLps.js";const P=A({name:"FSMetaFormContent",components:{FSMetaField:S,FSText:O},props:{customProperties:{type:[Object],required:!0},modelValue:{type:Object,required:!0},disabled:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const p=e.customProperties.reduce((a,l)=>(a[l.categoryLabel]===void 0&&(a[l.categoryLabel]=[]),a[l.categoryLabel].push(l),a),{});return{props:e,categories:p}}});function D(e,p,a,l,v,z){return t(),s(g,{gap:24},{default:r(()=>[(t(!0),u(y,null,f(e.categories,(h,m)=>(t(),s(g,{key:m,gap:16},{default:r(()=>[c(L,null,{default:r(()=>[c(O,{font:"text-h3"},{default:r(()=>[_(x(m),1)]),_:2},1024)]),_:2},1024),(t(!0),u(y,null,f(h,(i,w)=>(t(),s(S,{customProperty:i,disabled:e.props.disabled,key:w,modelValue:e.props.modelValue[i.code],"onUpdate:modelValue":F=>e.$emit("update:modelValue",{...e.modelValue,[i.code]:F})},null,8,["customProperty","disabled","modelValue","onUpdate:modelValue"]))),128))]),_:2},1024))),128))]),_:1})}const d=M(P,[["render",D]]),Vo={title:"Core/Components/CustomProperties/MetaFormContent",component:d,tags:["autodocs"],argTypes:{...T(d)}},n={args:{customProperties:[{id:"1",label:"Selector",code:"selector",categoryLabel:"Category1",index:0,entity:1,dataType:o.String,readOnlyCore:!1,readOnlyAdmin:!1,defaultValue:"",history:!1,historySize:0,colorful:!1,colorMap:[],useOnlyAllowedValues:!0,allowedValues:{1:"value1",2:"value 2",3:"value 3","key without value":""}},{id:"2",label:"Number",code:"number",categoryLabel:"Category1",index:0,entity:1,dataType:o.Number,readOnlyCore:!1,readOnlyAdmin:!1,defaultValue:"",history:!1,historySize:0,colorful:!1,colorMap:[],useOnlyAllowedValues:!1,allowedValues:{}},{id:"3",label:"Boolean",code:"bool",categoryLabel:"Category1",index:0,entity:1,dataType:o.Boolean,readOnlyCore:!1,readOnlyAdmin:!1,defaultValue:"",history:!1,historySize:0,colorful:!1,colorMap:[],useOnlyAllowedValues:!1,allowedValues:{}},{id:"4",label:"String",code:"string",categoryLabel:"Category2",index:0,entity:1,dataType:o.String,readOnlyCore:!1,readOnlyAdmin:!1,defaultValue:"",history:!1,historySize:0,colorful:!1,colorMap:[],useOnlyAllowedValues:!1,allowedValues:{}},{id:"5",label:"Date",code:"date",categoryLabel:"Category2",index:0,entity:1,dataType:o.DateTime,readOnlyCore:!1,readOnlyAdmin:!1,defaultValue:"",history:!1,historySize:0,colorful:!1,colorMap:[],useOnlyAllowedValues:!1,allowedValues:{}},{id:"6",label:"Icon",code:"icon",categoryLabel:"Category3",index:0,entity:1,dataType:o.Icon,readOnlyCore:!1,readOnlyAdmin:!1,defaultValue:"",history:!1,historySize:0,colorful:!1,colorMap:[],useOnlyAllowedValues:!1,allowedValues:{}}],modelValue:{string:"test"}},render:e=>({components:{FSMetaFormContent:d},setup(){return{args:e}},template:`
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
