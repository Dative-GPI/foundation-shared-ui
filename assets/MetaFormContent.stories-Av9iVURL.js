import{a as T}from"./properties-Qw-O9fbT.js";import{aa as A,af as M,ag as s,ai as r,am as t,ak as u,F as y,au as f,b as c,an as _,ao as x}from"./iframe-De564Lvy.js";import{_ as O}from"./FSText-CNxgkCgG.js";import{_ as S}from"./FSMetaField-DhoZ_yXS.js";import{F as g}from"./FSCol-DWYCFRJ_.js";import{_ as L}from"./FSRow-Bc1yQcyV.js";import{P as o}from"./customProperties-DqkON8hk.js";import"./preload-helper-Dp1pzeXC.js";import"./useColors-BWhAc6hj.js";import"./useBreakpoints-B_yvx5Ag.js";import"./useSlots-BcFBxyLv.js";import"./FSDateTimeField-Vwycsus2.js";import"./FSDialogMenu-CxiZ8j07.js";import"./FSCard-Czht5O4F.js";import"./FSRouterLink-DPG4bpex.js";import"./css-B2gyzWSq.js";import"./VProgressCircular-BLQwFda8.js";import"./color-Dew67lZ5.js";import"./intersectionObserver-CGOawXOz.js";import"./size-DwV3e8PF.js";import"./VDialog-DiK9qHcN.js";import"./VOverlay-CX2SSTzI.js";import"./easing-DY7PVvcf.js";import"./anchor-CCs4m8hj.js";import"./lazy-BzoR2zsH.js";import"./router-h-H0GcNS.js";import"./scopeId-DinhqSzg.js";import"./transition-CF66bC4x.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CxNM7quQ.js";import"./VDefaultsProvider-CykbZMRH.js";import"./FSTextField-BcWANB9A.js";import"./FSBaseField-pEuhmNA0.js";import"./FSSpan-NdrW4Ufv.js";import"./FSButton-g4jUB-bX.js";import"./FSIcon-jJ3SMmGH.js";import"./VIcon-CSI-R79Y.js";import"./attrs-MHE5gvkP.js";import"./useRules-Djw0cvfd.js";import"./VTextField-CV0iuRnu.js";import"./VField-DX4H6ylp.js";import"./index-VQR60qMC.js";import"./VLabel-sK8Ev69S.js";import"./VInput-DewRWV_j.js";import"./density-Bl9AYoQi.js";import"./loader-BzuVwr0b.js";import"./VProgressLinear-Z731IhGj.js";import"./rounded-CAyt5aWE.js";import"./index-3iFR3_JY.js";import"./FSCalendar-BfuLpJRP.js";import"./FSSelectField-Br99Vkbg.js";import"./FSSlideGroup-vr5ut--Z.js";import"./FSButtonNextIcon-BDtBU_0g.js";import"./VSlideGroup-C7jIwNI5.js";import"./group-ChN9oS04.js";import"./VSlideGroupItem-BS6uoQCK.js";import"./FSToggleSet-u0ax1n2o.js";import"./FSWrapGroup-BIfx22VH.js";import"./FSCheckbox-CMJTx6IY.js";import"./VCheckboxBtn-C7Noa2vL.js";import"./VSelectionControl-7yZRjnbi.js";import"./index-CvTcGn1x.js";import"./FSFadeOut-BYwklNOo.js";import"./FSLoader-oAg19riV.js";import"./elevation-CXA75yB2.js";import"./FSRadio-BOhByRU8.js";import"./VSelect-DSUyZTLI.js";import"./VList-Cct5S5Eq.js";import"./border-xqhRW8E0.js";import"./variant-dau4E0HH.js";import"./VImg-CaNpXLnj.js";import"./VMenu-DO-Omwql.js";import"./useDateFormat-GUk6l3a7.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-BmTY_rwV.js";import"./VBtn-CHsOhFQP.js";import"./position-CtsBhOvI.js";import"./FSWindow-DRGhZosd.js";import"./VWindowItem-s89EQne1.js";import"./FSClock-bvNLM3vS.js";import"./FSSlider-BvsRa2jd.js";import"./VSlider-DWlnbi6B.js";import"./VSliderTrack-CtHrDDul.js";import"./FSMenu-CoNazeOS.js";import"./FSNumberField-Bk8iYnDs.js";import"./FSIconField-BgL1pP2M.js";import"./FSSwitch-D-Z2D-4M.js";const P=A({name:"FSMetaFormContent",components:{FSMetaField:S,FSText:O},props:{customProperties:{type:[Object],required:!0},modelValue:{type:Object,required:!0},disabled:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const p=e.customProperties.reduce((a,l)=>(a[l.categoryLabel]===void 0&&(a[l.categoryLabel]=[]),a[l.categoryLabel].push(l),a),{});return{props:e,categories:p}}});function D(e,p,a,l,v,z){return t(),s(g,{gap:24},{default:r(()=>[(t(!0),u(y,null,f(e.categories,(h,m)=>(t(),s(g,{key:m,gap:16},{default:r(()=>[c(L,null,{default:r(()=>[c(O,{font:"text-h3"},{default:r(()=>[_(x(m),1)]),_:2},1024)]),_:2},1024),(t(!0),u(y,null,f(h,(i,w)=>(t(),s(S,{customProperty:i,disabled:e.props.disabled,key:w,modelValue:e.props.modelValue[i.code],"onUpdate:modelValue":F=>e.$emit("update:modelValue",{...e.modelValue,[i.code]:F})},null,8,["customProperty","disabled","modelValue","onUpdate:modelValue"]))),128))]),_:2},1024))),128))]),_:1})}const d=M(P,[["render",D]]),Vo={title:"Core/Components/CustomProperties/MetaFormContent",component:d,tags:["autodocs"],argTypes:{...T(d)}},n={args:{customProperties:[{id:"1",label:"Selector",code:"selector",categoryLabel:"Category1",index:0,entity:1,dataType:o.String,readOnlyCore:!1,readOnlyAdmin:!1,defaultValue:"",history:!1,historySize:0,colorful:!1,colorMap:[],useOnlyAllowedValues:!0,allowedValues:{1:"value1",2:"value 2",3:"value 3","key without value":""}},{id:"2",label:"Number",code:"number",categoryLabel:"Category1",index:0,entity:1,dataType:o.Number,readOnlyCore:!1,readOnlyAdmin:!1,defaultValue:"",history:!1,historySize:0,colorful:!1,colorMap:[],useOnlyAllowedValues:!1,allowedValues:{}},{id:"3",label:"Boolean",code:"bool",categoryLabel:"Category1",index:0,entity:1,dataType:o.Boolean,readOnlyCore:!1,readOnlyAdmin:!1,defaultValue:"",history:!1,historySize:0,colorful:!1,colorMap:[],useOnlyAllowedValues:!1,allowedValues:{}},{id:"4",label:"String",code:"string",categoryLabel:"Category2",index:0,entity:1,dataType:o.String,readOnlyCore:!1,readOnlyAdmin:!1,defaultValue:"",history:!1,historySize:0,colorful:!1,colorMap:[],useOnlyAllowedValues:!1,allowedValues:{}},{id:"5",label:"Date",code:"date",categoryLabel:"Category2",index:0,entity:1,dataType:o.DateTime,readOnlyCore:!1,readOnlyAdmin:!1,defaultValue:"",history:!1,historySize:0,colorful:!1,colorMap:[],useOnlyAllowedValues:!1,allowedValues:{}},{id:"6",label:"Icon",code:"icon",categoryLabel:"Category3",index:0,entity:1,dataType:o.Icon,readOnlyCore:!1,readOnlyAdmin:!1,defaultValue:"",history:!1,historySize:0,colorful:!1,colorMap:[],useOnlyAllowedValues:!1,allowedValues:{}}],modelValue:{string:"test"}},render:e=>({components:{FSMetaFormContent:d},setup(){return{args:e}},template:`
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
