import{af as k,U as N,c as s,ak as A,al as T,an as m,ar as S,b as n,aq as j,r as M,B as z}from"./iframe-B2tmmtrZ.js";import{F as c}from"./FSSelectField-BRFjzhKp.js";import{_ as O}from"./FSBaseField-53jy7ulj.js";import{_ as C}from"./FSClock-B8wU33Yp.js";import{_ as y}from"./FSRow-D6vQm9fv.js";import{u as G}from"./useRules-0auqTLxy.js";import{a as F,D as u}from"./dates-DFP4a3ym.js";import{g as J}from"./enumTools-BEsapygt.js";import{d as K,a as d}from"./timeRangeTools-CDH0K7eO.js";import{C as P}from"./useColors-CjOonG2V.js";import{F as Q}from"./FSCol-BZAyVGY5.js";import{_ as R}from"./FSDivider-N1Ycm3Ts.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-gPUH6344.js";import"./FSCard-DYwToATe.js";import"./FSRouterLink-DeouOJ8A.js";import"./css-CxUcJr3i.js";import"./useBreakpoints-BgKkZEs2.js";import"./VProgressCircular-B96aqRDH.js";import"./color-e2DXD-Yc.js";import"./intersectionObserver-BrlPWFk0.js";import"./size-IRir-LdZ.js";import"./VDialog-gSNJpmi2.js";import"./VOverlay-DYOTNFiG.js";import"./easing-DY7PVvcf.js";import"./anchor-Bog-mXrk.js";import"./lazy-D97vqFh2.js";import"./router-C8Wtp_U4.js";import"./scopeId-DYV3gx-_.js";import"./transition-DaW3Ir8g.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CKqoqeWT.js";import"./VDefaultsProvider-BhzperQm.js";import"./FSSlideGroup-BTJPcOjB.js";import"./FSButtonNextIcon-CDmmtWzf.js";import"./FSButton-D42lPUoY.js";import"./FSText-CKBDuNBO.js";import"./useSlots-DjUAJY28.js";import"./FSSpan-TFmrMckI.js";import"./FSIcon-NesiT0Qb.js";import"./VIcon-CL07pHB2.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-CNkDJRUT.js";import"./index-D3lThSxs.js";import"./group-B7j21ldN.js";import"./VSlideGroupItem-C9jrYm6-.js";import"./FSToggleSet-1LyIk_HQ.js";import"./FSWrapGroup-C2X7-Gdq.js";import"./VInput-BF5cV1lj.js";import"./density-B3qsT9f1.js";import"./FSTextField-BBgF_lrl.js";import"./VTextField-B3aleaPU.js";import"./VField-DbBXeuEM.js";import"./VLabel-Bp3pqAvw.js";import"./loader-SqxN3W3c.js";import"./VProgressLinear-D3TGtgUr.js";import"./rounded-B7yX6N47.js";import"./index-C2k4QwqR.js";import"./FSCheckbox-x2EOW7iB.js";import"./VCheckboxBtn-BjqlMOF8.js";import"./VSelectionControl-DGtVOC7r.js";import"./index-D_wKekIb.js";import"./FSFadeOut-Di6Qmclo.js";import"./FSLoader-BXQ5aJwA.js";import"./elevation-DWJKMoZ7.js";import"./FSRadio-BxDu2qIZ.js";import"./VSelect-BXOOyg_h.js";import"./VList-DYNuLI4W.js";import"./border-PimBN43Z.js";import"./variant-CO6FEdyG.js";import"./VImg-Dvfij_oL.js";import"./VMenu-CpaOwXbK.js";import"./FSSlider-DQxS0JTq.js";import"./vuetify-CTP8_15k.js";import"./VSlider-DaNhbrWk.js";import"./VSliderTrack-COXmsPgi.js";import"./useDateFormat-W9rAV4fv.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";const X=k({name:"FSTimeRangeField",components:{FSSelectField:c,FSBaseField:O,FSClock:C,FSRow:y},props:{label:{type:String,required:!1,default:null},description:{type:String,required:!1,default:null},modelValue:{type:Object,required:!0},hideHeader:{type:Boolean,required:!1,default:!1},required:{type:Boolean,required:!1,default:!1},rules:{type:Array,required:!1,default:()=>[]},messages:{type:Array,required:!1,default:null},disabled:{type:Boolean,required:!1,default:!1},showVariant:{type:Boolean,required:!1,default:!1},maxWidth:{type:[Array,String,Number],required:!1,default:null}},emits:["update:modelValue"],setup(e,{emit:r}){const{$tr:l}=N(),{validateOn:v,getMessages:D}=G(),g=[{id:F.Local,label:l("ui.common.local","Local")},{id:F.UTC,label:l("ui.common.utc","UTC")}],o=s(()=>J(u).map(t=>({id:t.value,label:K(t.value)}))),a=s(()=>d(e.modelValue,!1)),I=s(()=>a.value?a.value.startHour*60*60*1e3+a.value.startMinute*60*1e3:0),L=s(()=>a.value?a.value.endHour*60*60*1e3+a.value.endMinute*60*1e3:0),W=s(()=>e.messages??D(e.modelValue,e.rules));return{props:e,dateTypeItems:g,validateOn:v,daysItems:o,ColorEnum:P,startTime:I,realTime:a,messages:W,DateType:F,endTime:L,onChangeHourStart:t=>{const i=t?Math.floor(t/36e5):0,H=t?Math.floor(t%(3600*1e3)/(60*1e3)):0,b={startDay:a.value.startDay,startHour:i,startMinute:H,endDay:a.value.endDay,endHour:a.value.endHour,endMinute:a.value.endMinute,variant:a.value.variant},h=d(b,!0);r("update:modelValue",h)},onChangeDayStart:t=>{if(t===u.AllDays)r("update:modelValue",{startDay:t,startHour:e.modelValue.startHour,startMinute:e.modelValue.startMinute,endDay:t,endHour:e.modelValue.endHour,endMinute:e.modelValue.endMinute,variant:e.modelValue.variant});else{const i=d({startDay:t,startHour:a.value.startHour,startMinute:a.value.startMinute,endDay:e.modelValue.endDay===u.AllDays?t:a.value.endDay,endHour:a.value.endHour,endMinute:a.value.endMinute,variant:a.value.variant},!0);r("update:modelValue",i)}},onChangeHourEnd:t=>{const i=t?Math.floor(t/36e5):0,H=t?Math.floor(t%(3600*1e3)/(60*1e3)):0;if(a.value){const b={startDay:a.value.startDay,startHour:a.value.startHour,startMinute:a.value.startMinute,endDay:a.value.endDay,endHour:i,endMinute:H,variant:a.value.variant},h=d(b,!0);r("update:modelValue",h)}},onUpdateVariant:t=>{const i=d({startDay:a.value.startDay,startHour:a.value.startHour,startMinute:a.value.startMinute,endDay:a.value.endDay,endHour:a.value.endHour,endMinute:a.value.endMinute,variant:t},!0);r("update:modelValue",i)},onChangeDayEnd:t=>{if(t===u.AllDays){r("update:modelValue",{startDay:t,startHour:e.modelValue.startHour,startMinute:e.modelValue.startMinute,endDay:t,endHour:e.modelValue.endHour,endMinute:e.modelValue.endMinute,variant:e.modelValue.variant});return}else{const i=d({startDay:e.modelValue.startDay===u.AllDays?t:a.value.startDay,startHour:a.value.startHour,startMinute:a.value.startMinute,endDay:t,endHour:a.value.endHour,endMinute:a.value.endMinute,variant:a.value.variant},!0);r("update:modelValue",i)}}}}});function Y(e,r,l,v,D,g){return S(),T(O,{description:e.props.description,hideHeader:e.props.hideHeader,required:e.props.required,disabled:e.props.disabled,label:e.props.label,messages:e.messages,maxWidth:e.props.maxWidth},{default:m(()=>[n(y,null,{default:m(()=>{var o;return[n(y,{wrap:!1},{default:m(()=>{var a;return[n(c,{validationValue:e.props.modelValue,disabled:e.props.disabled,validateOn:e.validateOn,rules:e.props.rules,items:e.daysItems,hideHeader:!0,clearable:!1,modelValue:((a=e.realTime)==null?void 0:a.startDay)??0,"onUpdate:modelValue":e.onChangeDayStart},null,8,["validationValue","disabled","validateOn","rules","items","modelValue","onUpdate:modelValue"]),n(C,{disabled:e.props.disabled,color:e.ColorEnum.Light,slider:!1,modelValue:e.startTime,"onUpdate:modelValue":e.onChangeHourStart},null,8,["disabled","color","modelValue","onUpdate:modelValue"])]}),_:1}),n(y,{wrap:!1},{default:m(()=>{var a;return[n(c,{disabled:e.props.disabled,items:e.daysItems,hideHeader:!0,clearable:!1,modelValue:((a=e.realTime)==null?void 0:a.endDay)??0,"onUpdate:modelValue":e.onChangeDayEnd},null,8,["disabled","items","modelValue","onUpdate:modelValue"]),n(C,{disabled:e.props.disabled,color:e.ColorEnum.Light,slider:!1,modelValue:e.endTime,"onUpdate:modelValue":e.onChangeHourEnd},null,8,["disabled","color","modelValue","onUpdate:modelValue"])]}),_:1}),e.props.showVariant?(S(),T(c,{key:0,width:"hug",label:e.$tr("ui.common.type","Type"),items:e.dateTypeItems,hideHeader:!0,clearable:!1,modelValue:((o=e.props.modelValue)==null?void 0:o.variant)??e.DateType.Local,"onUpdate:modelValue":e.onUpdateVariant},null,8,["label","items","modelValue","onUpdate:modelValue"])):j("",!0)]}),_:1})]),_:1},8,["description","hideHeader","required","disabled","label","messages","maxWidth"])}const V=A(X,[["render",Y]]),Z=k({name:"TimeRangeFieldVariations",setup(){const e=M({startDay:0,startHour:22,startMinute:0,endDay:0,endHour:0,endMinute:0,variant:2}),r=M({startDay:0,startHour:0,startMinute:0,endDay:0,endHour:0,endMinute:0,variant:1}),l=M({startDay:1,startHour:1,startMinute:0,endDay:2,endHour:2,endMinute:0,variant:1});return{value0:e,value1:r,value2:l}}});function _(e,r,l,v,D,g){return S(),T(Q,null,{default:m(()=>[n(V,{label:e.$tr("ui.examples.time-range","Time Range"),showVariant:!0,modelValue:e.value0,"onUpdate:modelValue":r[0]||(r[0]=o=>e.value0=o)},null,8,["label","modelValue"]),n(R),n(V,{label:e.$tr("ui.examples.required-time-range-with-description","Required time Range, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,modelValue:e.value1,"onUpdate:modelValue":r[1]||(r[1]=o=>e.value1=o)},null,8,["label","description","modelValue"]),n(R),n(V,{label:e.$tr("ui.examples.disabled-time-range-with-description","Disabled time Range, with description"),description:e.$tr("ui.examples.description","description"),disabled:!0,modelValue:e.value2,"onUpdate:modelValue":r[2]||(r[2]=o=>e.value2=o)},null,8,["label","description","modelValue"])]),_:1})}const x=A(Z,[["render",_]]),ee=`<template>
  <FSCol>
    <FSTimeRangeField
      :label="$tr('ui.examples.time-range', 'Time Range')"
      :showVariant="true"
      v-model="value0"
    />
    <FSDivider />
    <FSTimeRangeField
      :label="$tr('ui.examples.required-time-range-with-description', 'Required time Range, with description')"
      :description="$tr('ui.examples.description-for-this-field', 'Description for this field')"
      :required="true"
      v-model="value1"
    />
    <FSDivider />
    <FSTimeRangeField
      :label="$tr('ui.examples.disabled-time-range-with-description', 'Disabled time Range, with description')"
      :description="$tr('ui.examples.description', 'description')"
      :disabled="true"
      v-model="value2"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "TimeRangeFieldVariations",
  setup() {
    const value0 = ref({
      startDay: 0,
      startHour: 22,
      startMinute: 0,
      endDay: 0,
      endHour: 0,
      endMinute: 0,
      variant: 2
    });
    const value1 = ref({
      startDay: 0,
      startHour: 0,
      startMinute: 0,
      endDay: 0,
      endHour: 0,
      endMinute: 0,
      variant: 1
    });
    const value2 = ref({
      startDay: 1,
      startHour: 1,
      startMinute: 0,
      endDay: 2,
      endHour: 2,
      endMinute: 0,
      variant: 1
    });

    return {
      value0,
      value1,
      value2
    };
  }
});
<\/script>
`,Ua={title:"Shared/Components/Input fields/TimeRangeField",component:V,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},p={args:{label:"Time range",showVariant:!0,modelValue:{startDay:0,startHour:22,startMinute:0,endDay:0,endHour:6,endMinute:0,variant:2}}},f={render:()=>z(x),parameters:{controls:{disable:!0},docs:{source:{code:ee}}}},Ea=["Default","Variations"];var w,$,q;p.parameters={...p.parameters,docs:{...(w=p.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    label: "Time range",
    showVariant: true,
    modelValue: {
      startDay: 0,
      startHour: 22,
      startMinute: 0,
      endDay: 0,
      endHour: 6,
      endMinute: 0,
      variant: 2
    }
  }
}`,...(q=($=p.parameters)==null?void 0:$.docs)==null?void 0:q.source}}};var U,E,B;f.parameters={...f.parameters,docs:{...(U=f.parameters)==null?void 0:U.docs,source:{originalSource:`{
  render: () => h(TimeRangeFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TimeRangeFieldVariationsSource } } }
}`,...(B=(E=f.parameters)==null?void 0:E.docs)==null?void 0:B.source}}};export{p as Default,f as Variations,Ea as __namedExportsOrder,Ua as default};
