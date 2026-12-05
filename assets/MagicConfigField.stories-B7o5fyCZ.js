import{aa as T,c as m,af as C,ag as p,ai as n,am as g,M as h,al as V,b as o}from"./iframe-De564Lvy.js";import{_ as c}from"./FSButtonRemoveIcon-DmC5MZgo.js";import{_ as F}from"./FSButtonAddIcon-iGc3es3P.js";import{F as D}from"./FSTranslateField-B6z-7yrD.js";import{_ as r}from"./FSRow-Bc1yQcyV.js";import{M as l,u as w}from"./useMagicFieldProvider-BHtVrt3z.js";import{A as M,T as N,a as k,I,D as P,b as q,N as $}from"./rules-DgFuT5C1.js";import{F as R}from"./FSCol-DWYCFRJ_.js";import"./preload-helper-Dp1pzeXC.js";import"./FSButton-g4jUB-bX.js";import"./FSRouterLink-DPG4bpex.js";import"./FSText-CNxgkCgG.js";import"./useColors-BWhAc6hj.js";import"./useBreakpoints-B_yvx5Ag.js";import"./useSlots-BcFBxyLv.js";import"./FSSpan-NdrW4Ufv.js";import"./FSIcon-jJ3SMmGH.js";import"./css-B2gyzWSq.js";import"./VIcon-CSI-R79Y.js";import"./color-Dew67lZ5.js";import"./size-DwV3e8PF.js";import"./FSCard-Czht5O4F.js";import"./VProgressCircular-BLQwFda8.js";import"./intersectionObserver-CGOawXOz.js";import"./attrs-MHE5gvkP.js";import"./FSDialogSubmit-Dmuz0-C8.js";import"./FSFadeOut-BYwklNOo.js";import"./FSDialog-T2BjSFTg.js";import"./VDialog-DiK9qHcN.js";import"./VOverlay-CX2SSTzI.js";import"./easing-DY7PVvcf.js";import"./anchor-CCs4m8hj.js";import"./lazy-BzoR2zsH.js";import"./router-h-H0GcNS.js";import"./scopeId-DinhqSzg.js";import"./transition-CF66bC4x.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CxNM7quQ.js";import"./VDefaultsProvider-CykbZMRH.js";import"./FSTextField-BcWANB9A.js";import"./FSBaseField-pEuhmNA0.js";import"./useRules-Djw0cvfd.js";import"./VTextField-CV0iuRnu.js";import"./VField-DX4H6ylp.js";import"./index-VQR60qMC.js";import"./VLabel-sK8Ev69S.js";import"./VInput-DewRWV_j.js";import"./density-Bl9AYoQi.js";import"./loader-BzuVwr0b.js";import"./VProgressLinear-Z731IhGj.js";import"./rounded-CAyt5aWE.js";import"./index-3iFR3_JY.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-D8lxsBDK.js";import"./times-CqUFey1a.js";import"./useDateFormat-GUk6l3a7.js";import"./startOfDay-C4pDH4rb.js";const x=T({name:"FSMagicConfigField",components:{FSButtonRemoveIcon:c,FSTranslateField:D,FSButtonAddIcon:F,FSRow:r},props:{type:{type:Number,required:!1,default:l.TextField},labelDefault:{type:String,required:!1,default:null},modelValue:{type:String,required:!1,default:null},translations:{type:Array,required:!1,default:()=>[]},disabled:{type:Boolean,required:!1,default:!1}},emits:["click:remove","click:add","update:modelValue","update:labelDefault","update:translations"],setup(e,{emit:a}){const{get:s}=w(),d=m(()=>{switch(e.type){case l.NumberField:return[$.required()];case l.TextField:return[q.required()];case l.DateTimeField:return[P.required()];case l.IconField:return[I.required()];case l.TimeField:return[k.required()];case l.TimeStepField:return[N.required()];case l.PlotPerField:return[M.required()]}return[]}),u=m(()=>{if(!e.modelValue)return null;switch(e.type){case l.NumberField:case l.DateTimeField:case l.TimeField:return isNaN(parseFloat(e.modelValue))?null:parseFloat(e.modelValue);case l.Switch:return e.modelValue==="true";case l.TimeStepField:return JSON.parse(e.modelValue);case l.PlotPerField:return JSON.parse(e.modelValue);default:return e.modelValue}});return{props:e,MagicFieldType:l,valueToInput:u,rules:d,inputToValue:t=>{switch(t||a("update:modelValue",null),e.type){case l.NumberField:case l.Switch:case l.DateTimeField:case l.TimeField:a("update:modelValue",t.toString());break;case l.TimeStepField:a("update:modelValue",JSON.stringify(t));break;case l.PlotPerField:a("update:modelValue",JSON.stringify(t));break;default:a("update:modelValue",t);break}},get:s}}});function B(e,a,s,d,u,S){return g(),p(r,{class:"fs-magic-config-field"},{default:n(()=>[e.props.type?(g(),p(h(e.get(e.props.type)),{key:0,class:"fs-magic-config-field-value",label:e.$tr("ui.common.value","Value"),disabled:e.props.disabled,required:!0,rules:e.rules,modelValue:e.valueToInput,"onUpdate:modelValue":e.inputToValue},null,8,["label","disabled","rules","modelValue","onUpdate:modelValue"])):V("",!0),o(r,{gap:"24px"},{default:n(()=>[o(D,{label:e.$tr("entity.common.label","Label"),disabled:e.props.disabled,modelValue:e.props.labelDefault,translations:e.props.translations,"onUpdate:modelValue":a[0]||(a[0]=t=>e.$emit("update:labelDefault",t)),"onUpdate:translations":a[1]||(a[1]=t=>e.$emit("update:translations",t))},null,8,["label","disabled","modelValue","translations"]),o(r,{class:"fs-magic-config-field-actions",width:"hug",wrap:!1},{default:n(()=>[o(c,{onClick:a[2]||(a[2]=t=>e.$emit("click:remove"))}),o(F,{onClick:a[3]||(a[3]=t=>e.$emit("click:add"))})]),_:1})]),_:1})]),_:1})}const y=C(x,[["render",B]]),je={title:"Core/Components/Input fields/MagicConfigField",component:y,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},i={args:{args:{labelDefault1:"NumberField",translations1:[],value1:"",labelDefault2:"Switch",translations2:[],value2:"",labelDefault3:"TextField",translations3:[],value3:"",labelDefault4:"DateTimeField",translations4:[],value4:"",labelDefault5:"IconField",translations5:[],value5:"",labelDefault6:"TimeField",translations6:[],value6:"",labelDefault7:"TimeStepField",translations7:[],value7:"",labelDefault8:"PlotPerField",value8:'{"plotPer":3,"groupingId":null}',translations8:[]}},render:e=>({components:{FSMagicConfigField:y,FSCol:R},props:Object.keys(e),setup(){return{...e}},template:`
    <FSCol>
      <FSMagicConfigField
        label="Number field"
        :type="1"
        v-model:translations="args.translations1"
        v-model:labelDefault="args.labelDefault1"
        v-model="args.value1"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSMagicConfigField
        label="Switch"
        :type="2"
        v-model:translations="args.translations2"
        v-model:labelDefault="args.labelDefault2"
        v-model="args.value2"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSMagicConfigField
        label="Text field"
        :type="3"
        v-model:translations="args.translations3"
        v-model:labelDefault="args.labelDefault3"
        v-model="args.value3"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSMagicConfigField
        label="Date time field"
        :type="4"
        v-model:translations="args.translations4"
        v-model:labelDefault="args.labelDefault4"
        v-model="args.value4"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSMagicConfigField
        label="Icon field"
        :type="5"
        v-model:translations="args.translations5"
        v-model:labelDefault="args.labelDefault5"
        v-model="args.value5"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSMagicConfigField
        label="Time field"
        :type="6"
        v-model:translations="args.translations6"
        v-model:labelDefault="args.labelDefault6"
        v-model="args.value6"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSMagicConfigField
        label="Time step field"
        :type="7"
        v-model:translations="args.translations7"
        v-model:labelDefault="args.labelDefault7"
        v-model="args.value7"
      />
      <FSMagicConfigField
        label="Plot per field"
        :type="8"
        v-model:translations="args.translations8"
        v-model:labelDefault="args.labelDefault8"
        v-model="args.value8"
      />
    </FSCol>`})},Ee=["Variations"];var f,b,v;i.parameters={...i.parameters,docs:{...(f=i.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    args: {
      labelDefault1: "NumberField",
      translations1: [],
      value1: "",
      labelDefault2: "Switch",
      translations2: [],
      value2: "",
      labelDefault3: "TextField",
      translations3: [],
      value3: "",
      labelDefault4: "DateTimeField",
      translations4: [],
      value4: "",
      labelDefault5: "IconField",
      translations5: [],
      value5: "",
      labelDefault6: "TimeField",
      translations6: [],
      value6: "",
      labelDefault7: "TimeStepField",
      translations7: [],
      value7: "",
      labelDefault8: "PlotPerField",
      value8: "{\\"plotPer\\":3,\\"groupingId\\":null}",
      translations8: []
    }
  },
  render: (args) => ({
    components: { FSMagicConfigField, FSCol },
    props: Object.keys(args),
    setup() {
      return { ...args };
    },
    template: \`
    <FSCol>
      <FSMagicConfigField
        label="Number field"
        :type="1"
        v-model:translations="args.translations1"
        v-model:labelDefault="args.labelDefault1"
        v-model="args.value1"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSMagicConfigField
        label="Switch"
        :type="2"
        v-model:translations="args.translations2"
        v-model:labelDefault="args.labelDefault2"
        v-model="args.value2"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSMagicConfigField
        label="Text field"
        :type="3"
        v-model:translations="args.translations3"
        v-model:labelDefault="args.labelDefault3"
        v-model="args.value3"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSMagicConfigField
        label="Date time field"
        :type="4"
        v-model:translations="args.translations4"
        v-model:labelDefault="args.labelDefault4"
        v-model="args.value4"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSMagicConfigField
        label="Icon field"
        :type="5"
        v-model:translations="args.translations5"
        v-model:labelDefault="args.labelDefault5"
        v-model="args.value5"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSMagicConfigField
        label="Time field"
        :type="6"
        v-model:translations="args.translations6"
        v-model:labelDefault="args.labelDefault6"
        v-model="args.value6"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSMagicConfigField
        label="Time step field"
        :type="7"
        v-model:translations="args.translations7"
        v-model:labelDefault="args.labelDefault7"
        v-model="args.value7"
      />
      <FSMagicConfigField
        label="Plot per field"
        :type="8"
        v-model:translations="args.translations8"
        v-model:labelDefault="args.labelDefault8"
        v-model="args.value8"
      />
    </FSCol>\`
  })
}`,...(v=(b=i.parameters)==null?void 0:b.docs)==null?void 0:v.source}}};export{i as Variations,Ee as __namedExportsOrder,je as default};
