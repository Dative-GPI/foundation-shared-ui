import{ag as k,V as N,c as s,al as A,am as T,ao as m,as as S,b as n,ar as j,r as M,B as z}from"./iframe-B4pK-IKK.js";import{F as c}from"./FSSelectField-W2QKME_e.js";import{_ as O}from"./FSBaseField-Cjj2sVJl.js";import{_ as C}from"./FSClock-CnDf7wrU.js";import{_ as y}from"./FSRow-DNH4slfy.js";import{u as G}from"./useRules-7d5QhEFm.js";import{a as F,D as u}from"./dates-DFP4a3ym.js";import{g as J}from"./enumTools-BEsapygt.js";import{d as K,a as d}from"./timeRangeTools-BfmzEYEQ.js";import{C as P}from"./useColors-mqfpXsmO.js";import{F as Q}from"./FSCol-BoTXoxNu.js";import{_ as R}from"./FSDivider-YTMX9GiC.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-DtrwfbN6.js";import"./FSCard-Drjh_a42.js";import"./FSRouterLink-MniU8QuP.js";import"./css-DJb9Hz50.js";import"./useBreakpoints-CU-rq_Bp.js";import"./VProgressCircular-Zho1nol-.js";import"./color-CYSonI7u.js";import"./intersectionObserver-DzKo3Atn.js";import"./size-BlSHxfGZ.js";import"./VDialog-B3Kot8Bm.js";import"./VOverlay-CF3ahyCI.js";import"./easing-DY7PVvcf.js";import"./anchor-B_aSHcVB.js";import"./lazy-BUdmyeZg.js";import"./router-BZensKhh.js";import"./scopeId-zPPhnEhB.js";import"./transition-ioqhlhLR.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CaZO3Sjo.js";import"./VDefaultsProvider-D_tJYghF.js";import"./FSSlideGroup-ChLbMr1t.js";import"./FSButtonNextIcon-CFBbKqoA.js";import"./FSButton-CP8xiyWj.js";import"./FSText-BKQzWpfn.js";import"./useSlots-_vXim9Ks.js";import"./useTextFonts-yUQu_fel.js";import"./FSSpan-D__xtPXl.js";import"./FSIcon-fd8zgc1y.js";import"./VIcon-B_ynWHT8.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-U0HgitXK.js";import"./index-nc_5LqLx.js";import"./group-CmkgsT9t.js";import"./VSlideGroupItem-DLI7SCac.js";import"./FSToggleSet-DUkpoVJK.js";import"./FSWrapGroup-DXjpPo5S.js";import"./VInput-ACMQU6yY.js";import"./density-BAC7rnVs.js";import"./FSTextField-giR4Iv0n.js";import"./VTextField-CqCcaAVf.js";import"./VField-Bhtp1Hqd.js";import"./VLabel-DmK8_2Sf.js";import"./loader-AzfzDzS0.js";import"./VProgressLinear-belKh7j7.js";import"./rounded-yrQoEyeS.js";import"./index-Dgu8HksN.js";import"./FSCheckbox-CmqEcEG-.js";import"./VCheckboxBtn-ShPWscRP.js";import"./VSelectionControl-CaqPOOoy.js";import"./index-DSoKD-cV.js";import"./FSFadeOut-_MH2rMvq.js";import"./FSLoader-BLGLkYtk.js";import"./elevation-CNhtlUtL.js";import"./FSRadio-BFMFyEWo.js";import"./VSelect-oM4U-foj.js";import"./VList-CQFztBze.js";import"./border-CHPbctqB.js";import"./variant-_Qgg_40W.js";import"./VImg-DtLkQOZW.js";import"./VMenu-DPx82jNy.js";import"./FSSlider-5Fu6B_ol.js";import"./VSlider-Be9wZ0SL.js";import"./VSliderTrack-o1yg7d_6.js";import"./useDateFormat-DtvuNfe2.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";const X=k({name:"FSTimeRangeField",components:{FSSelectField:c,FSBaseField:O,FSClock:C,FSRow:y},props:{label:{type:String,required:!1,default:null},description:{type:String,required:!1,default:null},modelValue:{type:Object,required:!0},hideHeader:{type:Boolean,required:!1,default:!1},required:{type:Boolean,required:!1,default:!1},rules:{type:Array,required:!1,default:()=>[]},messages:{type:Array,required:!1,default:null},disabled:{type:Boolean,required:!1,default:!1},showVariant:{type:Boolean,required:!1,default:!1},maxWidth:{type:[Array,String,Number],required:!1,default:null}},emits:["update:modelValue"],setup(e,{emit:r}){const{$tr:l}=N(),{validateOn:v,getMessages:D}=G(),g=[{id:F.Local,label:l("ui.common.local","Local")},{id:F.UTC,label:l("ui.common.utc","UTC")}],o=s(()=>J(u).map(t=>({id:t.value,label:K(t.value)}))),a=s(()=>d(e.modelValue,!1)),I=s(()=>a.value?a.value.startHour*60*60*1e3+a.value.startMinute*60*1e3:0),L=s(()=>a.value?a.value.endHour*60*60*1e3+a.value.endMinute*60*1e3:0),W=s(()=>e.messages??D(e.modelValue,e.rules));return{props:e,dateTypeItems:g,validateOn:v,daysItems:o,ColorEnum:P,startTime:I,realTime:a,messages:W,DateType:F,endTime:L,onChangeHourStart:t=>{const i=t?Math.floor(t/36e5):0,H=t?Math.floor(t%(3600*1e3)/(60*1e3)):0,b={startDay:a.value.startDay,startHour:i,startMinute:H,endDay:a.value.endDay,endHour:a.value.endHour,endMinute:a.value.endMinute,variant:a.value.variant},h=d(b,!0);r("update:modelValue",h)},onChangeDayStart:t=>{if(t===u.AllDays)r("update:modelValue",{startDay:t,startHour:e.modelValue.startHour,startMinute:e.modelValue.startMinute,endDay:t,endHour:e.modelValue.endHour,endMinute:e.modelValue.endMinute,variant:e.modelValue.variant});else{const i=d({startDay:t,startHour:a.value.startHour,startMinute:a.value.startMinute,endDay:e.modelValue.endDay===u.AllDays?t:a.value.endDay,endHour:a.value.endHour,endMinute:a.value.endMinute,variant:a.value.variant},!0);r("update:modelValue",i)}},onChangeHourEnd:t=>{const i=t?Math.floor(t/36e5):0,H=t?Math.floor(t%(3600*1e3)/(60*1e3)):0;if(a.value){const b={startDay:a.value.startDay,startHour:a.value.startHour,startMinute:a.value.startMinute,endDay:a.value.endDay,endHour:i,endMinute:H,variant:a.value.variant},h=d(b,!0);r("update:modelValue",h)}},onUpdateVariant:t=>{const i=d({startDay:a.value.startDay,startHour:a.value.startHour,startMinute:a.value.startMinute,endDay:a.value.endDay,endHour:a.value.endHour,endMinute:a.value.endMinute,variant:t},!0);r("update:modelValue",i)},onChangeDayEnd:t=>{if(t===u.AllDays){r("update:modelValue",{startDay:t,startHour:e.modelValue.startHour,startMinute:e.modelValue.startMinute,endDay:t,endHour:e.modelValue.endHour,endMinute:e.modelValue.endMinute,variant:e.modelValue.variant});return}else{const i=d({startDay:e.modelValue.startDay===u.AllDays?t:a.value.startDay,startHour:a.value.startHour,startMinute:a.value.startMinute,endDay:t,endHour:a.value.endHour,endMinute:a.value.endMinute,variant:a.value.variant},!0);r("update:modelValue",i)}}}}});function Y(e,r,l,v,D,g){return S(),T(O,{description:e.props.description,hideHeader:e.props.hideHeader,required:e.props.required,disabled:e.props.disabled,label:e.props.label,messages:e.messages,maxWidth:e.props.maxWidth},{default:m(()=>[n(y,null,{default:m(()=>{var o;return[n(y,{wrap:!1},{default:m(()=>{var a;return[n(c,{validationValue:e.props.modelValue,disabled:e.props.disabled,validateOn:e.validateOn,rules:e.props.rules,items:e.daysItems,hideHeader:!0,clearable:!1,modelValue:((a=e.realTime)==null?void 0:a.startDay)??0,"onUpdate:modelValue":e.onChangeDayStart},null,8,["validationValue","disabled","validateOn","rules","items","modelValue","onUpdate:modelValue"]),n(C,{disabled:e.props.disabled,color:e.ColorEnum.Light,slider:!1,modelValue:e.startTime,"onUpdate:modelValue":e.onChangeHourStart},null,8,["disabled","color","modelValue","onUpdate:modelValue"])]}),_:1}),n(y,{wrap:!1},{default:m(()=>{var a;return[n(c,{disabled:e.props.disabled,items:e.daysItems,hideHeader:!0,clearable:!1,modelValue:((a=e.realTime)==null?void 0:a.endDay)??0,"onUpdate:modelValue":e.onChangeDayEnd},null,8,["disabled","items","modelValue","onUpdate:modelValue"]),n(C,{disabled:e.props.disabled,color:e.ColorEnum.Light,slider:!1,modelValue:e.endTime,"onUpdate:modelValue":e.onChangeHourEnd},null,8,["disabled","color","modelValue","onUpdate:modelValue"])]}),_:1}),e.props.showVariant?(S(),T(c,{key:0,width:"hug",label:e.$tr("ui.common.type","Type"),items:e.dateTypeItems,hideHeader:!0,clearable:!1,modelValue:((o=e.props.modelValue)==null?void 0:o.variant)??e.DateType.Local,"onUpdate:modelValue":e.onUpdateVariant},null,8,["label","items","modelValue","onUpdate:modelValue"])):j("",!0)]}),_:1})]),_:1},8,["description","hideHeader","required","disabled","label","messages","maxWidth"])}const V=A(X,[["render",Y]]),Z=k({name:"TimeRangeFieldVariations",setup(){const e=M({startDay:0,startHour:22,startMinute:0,endDay:0,endHour:0,endMinute:0,variant:2}),r=M({startDay:0,startHour:0,startMinute:0,endDay:0,endHour:0,endMinute:0,variant:1}),l=M({startDay:1,startHour:1,startMinute:0,endDay:2,endHour:2,endMinute:0,variant:1});return{value0:e,value1:r,value2:l}}});function _(e,r,l,v,D,g){return S(),T(Q,null,{default:m(()=>[n(V,{label:e.$tr("ui.examples.time-range","Time Range"),showVariant:!0,modelValue:e.value0,"onUpdate:modelValue":r[0]||(r[0]=o=>e.value0=o)},null,8,["label","modelValue"]),n(R),n(V,{label:e.$tr("ui.examples.required-time-range-with-description","Required time Range, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,modelValue:e.value1,"onUpdate:modelValue":r[1]||(r[1]=o=>e.value1=o)},null,8,["label","description","modelValue"]),n(R),n(V,{label:e.$tr("ui.examples.disabled-time-range-with-description","Disabled time Range, with description"),description:e.$tr("ui.examples.description","description"),disabled:!0,modelValue:e.value2,"onUpdate:modelValue":r[2]||(r[2]=o=>e.value2=o)},null,8,["label","description","modelValue"])]),_:1})}const x=A(Z,[["render",_]]),ee=`<template>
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
