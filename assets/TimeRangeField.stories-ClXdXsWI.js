import{ah as k,V as N,c as s,am as A,an as T,ap as m,at as S,b as n,as as j,r as M,B as z}from"./iframe-t61Uw_wq.js";import{F as c}from"./FSSelectField-mxlFfx5S.js";import{_ as O}from"./FSBaseField-DASBNasu.js";import{_ as C}from"./FSClock-C3-n0IhZ.js";import{_ as y}from"./FSRow-COLt22nu.js";import{u as G}from"./useRules-DlGsDjNf.js";import{a as F,D as u}from"./dates-DFP4a3ym.js";import{g as J}from"./enumTools-BEsapygt.js";import{d as K,a as d}from"./timeRangeTools-DAA6cAaZ.js";import{C as P}from"./useColors-CDZmJYrK.js";import{F as Q}from"./FSCol-Cd028VgW.js";import{_ as R}from"./FSDivider-Di3KAhkh.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-DPrPbqCI.js";import"./FSCard-XBZ6n8AG.js";import"./FSRouterLink-DfAU4slr.js";import"./css-BSHvCbFd.js";import"./useBreakpoints-DEqbQhD1.js";import"./VProgressCircular-BXss7C5q.js";import"./color-DRizlGtg.js";import"./intersectionObserver-Bn79pqEF.js";import"./size-lrvAa6yI.js";import"./VDialog-CdXtXzxm.js";import"./VOverlay-D2rmqGIU.js";import"./easing-DY7PVvcf.js";import"./anchor-CTQBcaU-.js";import"./lazy-D6dWcwXf.js";import"./router-BjiUc8M1.js";import"./scopeId-DqZI3lHs.js";import"./transition-BL3NSQLF.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-Cy5oGBWX.js";import"./VDefaultsProvider-ByhRhdAi.js";import"./FSSlideGroup-CkLQ8SWJ.js";import"./FSButtonNextIcon-D6KIHzEd.js";import"./FSButton-CuKpbHj0.js";import"./FSText-nVm17Fai.js";import"./useSlots-BDyDb83v.js";import"./useTextFonts-DIJATcgw.js";import"./FSSpan-USu0kJ9F.js";import"./FSIcon-CIeoubGq.js";import"./VIcon-DVtzRvqD.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-rQ0DyBH6.js";import"./index-DlWtMRhC.js";import"./group-BwPnzogi.js";import"./VSlideGroupItem-OlFGuZuL.js";import"./FSToggleSet-CnzMR7h4.js";import"./FSWrapGroup-6_kgpUWQ.js";import"./VInput-DKV57nUl.js";import"./density-CJGqlnF4.js";import"./FSTextField-Chtw2UzX.js";import"./VTextField-Bw1vqHYz.js";import"./VField-BfbaBJ6V.js";import"./VLabel-i9L2j_qj.js";import"./loader-3Y0HeGI9.js";import"./VProgressLinear-6tes4scm.js";import"./rounded-XVC80URW.js";import"./index-r4WpFvsW.js";import"./FSCheckbox-MPdFe-gI.js";import"./VCheckboxBtn-4I_1B30u.js";import"./VSelectionControl-D1W_uZvc.js";import"./index-KQFaR_ET.js";import"./FSFadeOut-BdgjL3bs.js";import"./FSLoader-CASZ-SRY.js";import"./elevation-COjrnQjq.js";import"./FSRadio-CVplYC6Z.js";import"./VSelect-Bgff_SNk.js";import"./VList-BzD1KLdY.js";import"./border-DdhkMj8F.js";import"./variant-CG48M_xs.js";import"./VImg-Bc5hCEoO.js";import"./VMenu-B65fJ57W.js";import"./FSSlider-BlgNHx4Z.js";import"./VSlider-BV43k5G3.js";import"./VSliderTrack-t9FyPqX_.js";import"./useDateFormat-gZuJcQ7F.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";const X=k({name:"FSTimeRangeField",components:{FSSelectField:c,FSBaseField:O,FSClock:C,FSRow:y},props:{label:{type:String,required:!1,default:null},description:{type:String,required:!1,default:null},modelValue:{type:Object,required:!0},hideHeader:{type:Boolean,required:!1,default:!1},required:{type:Boolean,required:!1,default:!1},rules:{type:Array,required:!1,default:()=>[]},messages:{type:Array,required:!1,default:null},disabled:{type:Boolean,required:!1,default:!1},showVariant:{type:Boolean,required:!1,default:!1},maxWidth:{type:[Array,String,Number],required:!1,default:null}},emits:["update:modelValue"],setup(e,{emit:r}){const{$tr:l}=N(),{validateOn:v,getMessages:D}=G(),g=[{id:F.Local,label:l("ui.common.local","Local")},{id:F.UTC,label:l("ui.common.utc","UTC")}],o=s(()=>J(u).map(t=>({id:t.value,label:K(t.value)}))),a=s(()=>d(e.modelValue,!1)),I=s(()=>a.value?a.value.startHour*60*60*1e3+a.value.startMinute*60*1e3:0),L=s(()=>a.value?a.value.endHour*60*60*1e3+a.value.endMinute*60*1e3:0),W=s(()=>e.messages??D(e.modelValue,e.rules));return{props:e,dateTypeItems:g,validateOn:v,daysItems:o,ColorEnum:P,startTime:I,realTime:a,messages:W,DateType:F,endTime:L,onChangeHourStart:t=>{const i=t?Math.floor(t/36e5):0,H=t?Math.floor(t%(3600*1e3)/(60*1e3)):0,h={startDay:a.value.startDay,startHour:i,startMinute:H,endDay:a.value.endDay,endHour:a.value.endHour,endMinute:a.value.endMinute,variant:a.value.variant},b=d(h,!0);r("update:modelValue",b)},onChangeDayStart:t=>{if(t===u.AllDays)r("update:modelValue",{startDay:t,startHour:e.modelValue.startHour,startMinute:e.modelValue.startMinute,endDay:t,endHour:e.modelValue.endHour,endMinute:e.modelValue.endMinute,variant:e.modelValue.variant});else{const i=d({startDay:t,startHour:a.value.startHour,startMinute:a.value.startMinute,endDay:e.modelValue.endDay===u.AllDays?t:a.value.endDay,endHour:a.value.endHour,endMinute:a.value.endMinute,variant:a.value.variant},!0);r("update:modelValue",i)}},onChangeHourEnd:t=>{const i=t?Math.floor(t/36e5):0,H=t?Math.floor(t%(3600*1e3)/(60*1e3)):0;if(a.value){const h={startDay:a.value.startDay,startHour:a.value.startHour,startMinute:a.value.startMinute,endDay:a.value.endDay,endHour:i,endMinute:H,variant:a.value.variant},b=d(h,!0);r("update:modelValue",b)}},onUpdateVariant:t=>{const i=d({startDay:a.value.startDay,startHour:a.value.startHour,startMinute:a.value.startMinute,endDay:a.value.endDay,endHour:a.value.endHour,endMinute:a.value.endMinute,variant:t},!0);r("update:modelValue",i)},onChangeDayEnd:t=>{if(t===u.AllDays){r("update:modelValue",{startDay:t,startHour:e.modelValue.startHour,startMinute:e.modelValue.startMinute,endDay:t,endHour:e.modelValue.endHour,endMinute:e.modelValue.endMinute,variant:e.modelValue.variant});return}else{const i=d({startDay:e.modelValue.startDay===u.AllDays?t:a.value.startDay,startHour:a.value.startHour,startMinute:a.value.startMinute,endDay:t,endHour:a.value.endHour,endMinute:a.value.endMinute,variant:a.value.variant},!0);r("update:modelValue",i)}}}}});function Y(e,r,l,v,D,g){return S(),T(O,{description:e.props.description,hideHeader:e.props.hideHeader,required:e.props.required,disabled:e.props.disabled,label:e.props.label,messages:e.messages,maxWidth:e.props.maxWidth},{default:m(()=>[n(y,null,{default:m(()=>{var o;return[n(y,{wrap:!1},{default:m(()=>{var a;return[n(c,{validationValue:e.props.modelValue,disabled:e.props.disabled,validateOn:e.validateOn,rules:e.props.rules,items:e.daysItems,hideHeader:!0,clearable:!1,modelValue:((a=e.realTime)==null?void 0:a.startDay)??0,"onUpdate:modelValue":e.onChangeDayStart},null,8,["validationValue","disabled","validateOn","rules","items","modelValue","onUpdate:modelValue"]),n(C,{disabled:e.props.disabled,color:e.ColorEnum.Light,slider:!1,modelValue:e.startTime,"onUpdate:modelValue":e.onChangeHourStart},null,8,["disabled","color","modelValue","onUpdate:modelValue"])]}),_:1}),n(y,{wrap:!1},{default:m(()=>{var a;return[n(c,{disabled:e.props.disabled,items:e.daysItems,hideHeader:!0,clearable:!1,modelValue:((a=e.realTime)==null?void 0:a.endDay)??0,"onUpdate:modelValue":e.onChangeDayEnd},null,8,["disabled","items","modelValue","onUpdate:modelValue"]),n(C,{disabled:e.props.disabled,color:e.ColorEnum.Light,slider:!1,modelValue:e.endTime,"onUpdate:modelValue":e.onChangeHourEnd},null,8,["disabled","color","modelValue","onUpdate:modelValue"])]}),_:1}),e.props.showVariant?(S(),T(c,{key:0,width:"hug",label:e.$tr("ui.common.type","Type"),items:e.dateTypeItems,hideHeader:!0,clearable:!1,modelValue:((o=e.props.modelValue)==null?void 0:o.variant)??e.DateType.Local,"onUpdate:modelValue":e.onUpdateVariant},null,8,["label","items","modelValue","onUpdate:modelValue"])):j("",!0)]}),_:1})]),_:1},8,["description","hideHeader","required","disabled","label","messages","maxWidth"])}const V=A(X,[["render",Y]]),Z=k({name:"TimeRangeFieldVariations",setup(){const e=M({startDay:0,startHour:22,startMinute:0,endDay:0,endHour:0,endMinute:0,variant:2}),r=M({startDay:0,startHour:0,startMinute:0,endDay:0,endHour:0,endMinute:0,variant:1}),l=M({startDay:1,startHour:1,startMinute:0,endDay:2,endHour:2,endMinute:0,variant:1});return{value0:e,value1:r,value2:l}}});function _(e,r,l,v,D,g){return S(),T(Q,null,{default:m(()=>[n(V,{label:e.$tr("ui.examples.time-range","Time Range"),showVariant:!0,modelValue:e.value0,"onUpdate:modelValue":r[0]||(r[0]=o=>e.value0=o)},null,8,["label","modelValue"]),n(R),n(V,{label:e.$tr("ui.examples.required-time-range-with-description","Required time Range, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,modelValue:e.value1,"onUpdate:modelValue":r[1]||(r[1]=o=>e.value1=o)},null,8,["label","description","modelValue"]),n(R),n(V,{label:e.$tr("ui.examples.disabled-time-range-with-description","Disabled time Range, with description"),description:e.$tr("ui.examples.description","description"),disabled:!0,modelValue:e.value2,"onUpdate:modelValue":r[2]||(r[2]=o=>e.value2=o)},null,8,["label","description","modelValue"])]),_:1})}const x=A(Z,[["render",_]]),ee=`<template>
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
