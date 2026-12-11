import{ac as k,U as N,c as s,ah as A,ai as T,ak as m,ao as S,b as n,an as j,r as M,B as z}from"./iframe-CZvzSczF.js";import{F as c}from"./FSSelectField-CmvKSsRO.js";import{_ as O}from"./FSBaseField-DIOmbNTi.js";import{_ as C}from"./FSClock-DE23pvt7.js";import{_ as y}from"./FSRow-BiHuUjTd.js";import{u as G}from"./useRules-BpTpQiaU.js";import{a as F,D as u}from"./dates-DFP4a3ym.js";import{g as J}from"./enumTools-BEsapygt.js";import{d as K,a as d}from"./timeRangeTools-D0mA7Nvy.js";import{C as P}from"./useColors-DzcpmsPr.js";import{F as Q}from"./FSCol-CLCV9I-L.js";import{_ as R}from"./FSDivider-DbhsKkiC.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-CViPUcNY.js";import"./FSCard-DnwUEORs.js";import"./FSRouterLink-BnqjnATq.js";import"./css-Cv83MFiy.js";import"./useBreakpoints-BcnbFaOV.js";import"./VProgressCircular-D893EAKF.js";import"./color-GuHiTvfA.js";import"./intersectionObserver-DO2P_26e.js";import"./size-C6G_bHus.js";import"./VDialog-BcslSSwD.js";import"./VOverlay-BX4pko_g.js";import"./easing-DY7PVvcf.js";import"./anchor-Bk8QdqYZ.js";import"./lazy-sZCbLjvk.js";import"./router-Ds44hXap.js";import"./scopeId-DpJUrhj3.js";import"./transition-DUqF5qpf.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CWOoxflm.js";import"./VDefaultsProvider-CL09IEWS.js";import"./FSSlideGroup-u5aTOqLa.js";import"./FSButtonNextIcon-Cw96oM8x.js";import"./FSButton-gCJcwfeu.js";import"./FSText-B-7ceX49.js";import"./useSlots-BZcqdxTB.js";import"./FSSpan-DFQUkiZb.js";import"./FSIcon-ohhqx6-S.js";import"./VIcon-5EbARBDh.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-BYECd1WJ.js";import"./index-mr02Il3N.js";import"./group-DlhtRY7A.js";import"./VSlideGroupItem-D0WTiW--.js";import"./FSToggleSet-C6yTfCE-.js";import"./FSWrapGroup-C5aR7yHC.js";import"./VInput-BmH2EQHT.js";import"./density-EQCME-3w.js";import"./FSTextField-C2_GoINw.js";import"./VTextField-DurapDlO.js";import"./VField-B4539H_r.js";import"./VLabel-C5WE9YmI.js";import"./loader-hjFOKNTU.js";import"./VProgressLinear-LS8nH6tp.js";import"./rounded-DFOzOPj2.js";import"./index-Bfo5ZDnN.js";import"./FSCheckbox-5t9XETxu.js";import"./VCheckboxBtn-AKq8aaIf.js";import"./VSelectionControl-BzhLmjmj.js";import"./index-BCbvzlH2.js";import"./FSFadeOut-C99ml-C2.js";import"./FSLoader-D0ChSUP8.js";import"./elevation-BYBJa_Vl.js";import"./FSRadio-tdQrG-9Q.js";import"./VSelect-Bg8fPIUz.js";import"./VList-CMDr74ac.js";import"./border-D4EBdGBo.js";import"./variant-BeoxDPGN.js";import"./VImg-COb_6i_p.js";import"./VMenu-CbGVBOPp.js";import"./FSSlider-COFVwz0D.js";import"./vuetify-CTP8_15k.js";import"./VSlider-Ct8NRMmo.js";import"./VSliderTrack-DVwS7NRX.js";import"./useDateFormat-CZAhWFb-.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";const X=k({name:"FSTimeRangeField",components:{FSSelectField:c,FSBaseField:O,FSClock:C,FSRow:y},props:{label:{type:String,required:!1,default:null},description:{type:String,required:!1,default:null},modelValue:{type:Object,required:!0},hideHeader:{type:Boolean,required:!1,default:!1},required:{type:Boolean,required:!1,default:!1},rules:{type:Array,required:!1,default:()=>[]},messages:{type:Array,required:!1,default:null},disabled:{type:Boolean,required:!1,default:!1},showVariant:{type:Boolean,required:!1,default:!1},maxWidth:{type:[Array,String,Number],required:!1,default:null}},emits:["update:modelValue"],setup(e,{emit:r}){const{$tr:l}=N(),{validateOn:v,getMessages:D}=G(),g=[{id:F.Local,label:l("ui.common.local","Local")},{id:F.UTC,label:l("ui.common.utc","UTC")}],o=s(()=>J(u).map(t=>({id:t.value,label:K(t.value)}))),a=s(()=>d(e.modelValue,!1)),I=s(()=>a.value?a.value.startHour*60*60*1e3+a.value.startMinute*60*1e3:0),L=s(()=>a.value?a.value.endHour*60*60*1e3+a.value.endMinute*60*1e3:0),W=s(()=>e.messages??D(e.modelValue,e.rules));return{props:e,dateTypeItems:g,validateOn:v,daysItems:o,ColorEnum:P,startTime:I,realTime:a,messages:W,DateType:F,endTime:L,onChangeHourStart:t=>{const i=t?Math.floor(t/36e5):0,H=t?Math.floor(t%(3600*1e3)/(60*1e3)):0,h={startDay:a.value.startDay,startHour:i,startMinute:H,endDay:a.value.endDay,endHour:a.value.endHour,endMinute:a.value.endMinute,variant:a.value.variant},b=d(h,!0);r("update:modelValue",b)},onChangeDayStart:t=>{if(t===u.AllDays)r("update:modelValue",{startDay:t,startHour:e.modelValue.startHour,startMinute:e.modelValue.startMinute,endDay:t,endHour:e.modelValue.endHour,endMinute:e.modelValue.endMinute,variant:e.modelValue.variant});else{const i=d({startDay:t,startHour:a.value.startHour,startMinute:a.value.startMinute,endDay:e.modelValue.endDay===u.AllDays?t:a.value.endDay,endHour:a.value.endHour,endMinute:a.value.endMinute,variant:a.value.variant},!0);r("update:modelValue",i)}},onChangeHourEnd:t=>{const i=t?Math.floor(t/36e5):0,H=t?Math.floor(t%(3600*1e3)/(60*1e3)):0;if(a.value){const h={startDay:a.value.startDay,startHour:a.value.startHour,startMinute:a.value.startMinute,endDay:a.value.endDay,endHour:i,endMinute:H,variant:a.value.variant},b=d(h,!0);r("update:modelValue",b)}},onUpdateVariant:t=>{const i=d({startDay:a.value.startDay,startHour:a.value.startHour,startMinute:a.value.startMinute,endDay:a.value.endDay,endHour:a.value.endHour,endMinute:a.value.endMinute,variant:t},!0);r("update:modelValue",i)},onChangeDayEnd:t=>{if(t===u.AllDays){r("update:modelValue",{startDay:t,startHour:e.modelValue.startHour,startMinute:e.modelValue.startMinute,endDay:t,endHour:e.modelValue.endHour,endMinute:e.modelValue.endMinute,variant:e.modelValue.variant});return}else{const i=d({startDay:e.modelValue.startDay===u.AllDays?t:a.value.startDay,startHour:a.value.startHour,startMinute:a.value.startMinute,endDay:t,endHour:a.value.endHour,endMinute:a.value.endMinute,variant:a.value.variant},!0);r("update:modelValue",i)}}}}});function Y(e,r,l,v,D,g){return S(),T(O,{description:e.props.description,hideHeader:e.props.hideHeader,required:e.props.required,disabled:e.props.disabled,label:e.props.label,messages:e.messages,maxWidth:e.props.maxWidth},{default:m(()=>[n(y,null,{default:m(()=>{var o;return[n(y,{wrap:!1},{default:m(()=>{var a;return[n(c,{validationValue:e.props.modelValue,disabled:e.props.disabled,validateOn:e.validateOn,rules:e.props.rules,items:e.daysItems,hideHeader:!0,clearable:!1,modelValue:((a=e.realTime)==null?void 0:a.startDay)??0,"onUpdate:modelValue":e.onChangeDayStart},null,8,["validationValue","disabled","validateOn","rules","items","modelValue","onUpdate:modelValue"]),n(C,{disabled:e.props.disabled,color:e.ColorEnum.Light,slider:!1,modelValue:e.startTime,"onUpdate:modelValue":e.onChangeHourStart},null,8,["disabled","color","modelValue","onUpdate:modelValue"])]}),_:1}),n(y,{wrap:!1},{default:m(()=>{var a;return[n(c,{disabled:e.props.disabled,items:e.daysItems,hideHeader:!0,clearable:!1,modelValue:((a=e.realTime)==null?void 0:a.endDay)??0,"onUpdate:modelValue":e.onChangeDayEnd},null,8,["disabled","items","modelValue","onUpdate:modelValue"]),n(C,{disabled:e.props.disabled,color:e.ColorEnum.Light,slider:!1,modelValue:e.endTime,"onUpdate:modelValue":e.onChangeHourEnd},null,8,["disabled","color","modelValue","onUpdate:modelValue"])]}),_:1}),e.props.showVariant?(S(),T(c,{key:0,width:"hug",label:e.$tr("ui.common.type","Type"),items:e.dateTypeItems,hideHeader:!0,clearable:!1,modelValue:((o=e.props.modelValue)==null?void 0:o.variant)??e.DateType.Local,"onUpdate:modelValue":e.onUpdateVariant},null,8,["label","items","modelValue","onUpdate:modelValue"])):j("",!0)]}),_:1})]),_:1},8,["description","hideHeader","required","disabled","label","messages","maxWidth"])}const V=A(X,[["render",Y]]),Z=k({name:"TimeRangeFieldVariations",setup(){const e=M({startDay:0,startHour:22,startMinute:0,endDay:0,endHour:0,endMinute:0,variant:2}),r=M({startDay:0,startHour:0,startMinute:0,endDay:0,endHour:0,endMinute:0,variant:1}),l=M({startDay:1,startHour:1,startMinute:0,endDay:2,endHour:2,endMinute:0,variant:1});return{value0:e,value1:r,value2:l}}});function _(e,r,l,v,D,g){return S(),T(Q,null,{default:m(()=>[n(V,{label:e.$tr("ui.examples.time-range","Time Range"),showVariant:!0,modelValue:e.value0,"onUpdate:modelValue":r[0]||(r[0]=o=>e.value0=o)},null,8,["label","modelValue"]),n(R),n(V,{label:e.$tr("ui.examples.required-time-range-with-description","Required time Range, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,modelValue:e.value1,"onUpdate:modelValue":r[1]||(r[1]=o=>e.value1=o)},null,8,["label","description","modelValue"]),n(R),n(V,{label:e.$tr("ui.examples.disabled-time-range-with-description","Disabled time Range, with description"),description:e.$tr("ui.examples.description","description"),disabled:!0,modelValue:e.value2,"onUpdate:modelValue":r[2]||(r[2]=o=>e.value2=o)},null,8,["label","description","modelValue"])]),_:1})}const x=A(Z,[["render",_]]),ee=`<template>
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
