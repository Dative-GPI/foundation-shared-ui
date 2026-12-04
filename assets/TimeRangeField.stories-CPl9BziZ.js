import{aa as U,a4 as E,c as s,ag as k,ah as S,aj as p,an as H,ao as C,b as l,am as B}from"./iframe-o7GgpNdu.js";import{F as O}from"./FSSelectField-B3gvBWP1.js";import{F as A}from"./FSBaseField-CStME5XA.js";import{F as I}from"./FSClock-CsVFh9xU.js";import{F as v}from"./FSRow-DM2IM-Hj.js";import{u as L}from"./useRules-CGVwkWbl.js";import{a as h,D as u}from"./dates-DFP4a3ym.js";import{g as $}from"./enumTools-BEsapygt.js";import{d as j,a as i}from"./timeRangeTools-CzOkUka-.js";import{C as W}from"./useColors-BNi1wxOe.js";import{F as N}from"./FSCol-CBBt1YBe.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-u4kPDm1W.js";import"./FSCard-Ddd0yIaT.js";import"./FSRouterLink-BG_A7DIL.js";import"./css-A97KoUEy.js";import"./useBreakpoints-6tUIJjJR.js";import"./VProgressCircular-CtxYPqn-.js";import"./color-DDM4Y9pa.js";import"./intersectionObserver-DX81dqJW.js";import"./size-DhAKDz45.js";import"./VDialog-BixeFGuK.js";import"./VOverlay-DI2MrZW_.js";import"./easing-DY7PVvcf.js";import"./anchor-CyDNMOHR.js";import"./lazy-CcKdUnD5.js";import"./router-DcfpD76d.js";import"./scopeId-Dii2pI2k.js";import"./transition-D10ufFqv.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-BPKwZFaQ.js";import"./VDefaultsProvider-5t0ixeJt.js";import"./FSSlideGroup-BvUPanh2.js";import"./FSButtonNextIcon-Cbh3apXY.js";import"./FSButton-CLru_L5p.js";import"./FSText-D0dKs_t9.js";import"./useSlots-CjW_5Cz9.js";import"./FSSpan-Cp8O4g9-.js";import"./FSIcon-isME0-an.js";import"./VIcon-D02Iicnb.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-DzDDalKl.js";import"./index-gJ20pEED.js";import"./group-vCi1fCL6.js";import"./VSlideGroupItem-Cazg-bbS.js";import"./FSToggleSet-CIrxWXhC.js";import"./FSWrapGroup-CCpx1n5B.js";import"./VInput-A5Fv9amJ.js";import"./density-CZHwXjVL.js";import"./FSTextField-D3vmmlPh.js";import"./VTextField-t15LRDsE.js";import"./VField-DONdCVzH.js";import"./VLabel-DAzXnBvd.js";import"./loader-BSh9PpMF.js";import"./VProgressLinear-DEDWrNei.js";import"./rounded-Cvb6P2KU.js";import"./index-XlQsFLJ6.js";import"./FSCheckbox-BwrE-0eJ.js";import"./VCheckboxBtn-BtLHiER_.js";import"./VSelectionControl-DO2DSXVc.js";import"./index-2ij-qyu-.js";import"./FSFadeOut-Dc3RHuYd.js";import"./FSLoader-DdvCd2sP.js";import"./elevation-B_fVqdLU.js";import"./FSRadio-D9AFPEDd.js";import"./VSelect-A4swySij.js";import"./VList-qWXOEiH5.js";import"./border-3XQmQahu.js";import"./variant-CODucLhw.js";import"./VImg-C3IHoHl8.js";import"./VDivider-AS6PsRxR.js";import"./VMenu-Dl9OL8OS.js";import"./FSSlider-DjN_bYOC.js";import"./VSlider-DQpkWyr6.js";import"./VSliderTrack-LWSSv53l.js";import"./useDateFormat-DfJ51bRg.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";const z=U({name:"FSTimeRangeField",components:{FSSelectField:O,FSBaseField:A,FSClock:I,FSRow:v},props:{label:{type:String,required:!1,default:null},description:{type:String,required:!1,default:null},modelValue:{type:Object,required:!0,default:null},hideHeader:{type:Boolean,required:!1,default:!1},required:{type:Boolean,required:!1,default:!1},rules:{type:Array,required:!1,default:()=>[]},messages:{type:Array,required:!1,default:null},disabled:{type:Boolean,required:!1,default:!1},showVariant:{type:Boolean,required:!1,default:!1},maxWidth:{type:[Array,String,Number],required:!1,default:null}},emits:["update:modelValue"],setup(e,{emit:n}){const{$tr:c}=E(),{validateOn:b,getMessages:M}=L(),F=[{id:h.Local,label:c("ui.common.local","Local")},{id:h.UTC,label:c("ui.common.utc","UTC")}],d=s(()=>$(u).map(t=>({id:t.value,label:j(t.value)}))),a=s(()=>i(e.modelValue,!1)),g=s(()=>a.value?a.value.startHour*60*60*1e3+a.value.startMinute*60*1e3:0),m=s(()=>a.value?a.value.endHour*60*60*1e3+a.value.endMinute*60*1e3:0),o=s(()=>e.messages??M(e.modelValue,e.rules));return{props:e,dateTypeItems:F,validateOn:b,daysItems:d,ColorEnum:W,startTime:g,realTime:a,messages:o,DateType:h,endTime:m,onChangeHourStart:t=>{const r=t?Math.floor(t/36e5):0,f=t?Math.floor(t%(3600*1e3)/(60*1e3)):0,V={startDay:a.value.startDay,startHour:r,startMinute:f,endDay:a.value.endDay,endHour:a.value.endHour,endMinute:a.value.endMinute,variant:a.value.variant},D=i(V,!0);n("update:modelValue",D)},onChangeDayStart:t=>{if(t===u.AllDays)n("update:modelValue",{startDay:t,startHour:e.modelValue.startHour,startMinute:e.modelValue.startMinute,endDay:t,endHour:e.modelValue.endHour,endMinute:e.modelValue.endMinute,variant:e.modelValue.variant});else{const r=i({startDay:t,startHour:a.value.startHour,startMinute:a.value.startMinute,endDay:e.modelValue.endDay===u.AllDays?t:a.value.endDay,endHour:a.value.endHour,endMinute:a.value.endMinute,variant:a.value.variant},!0);n("update:modelValue",r)}},onChangeHourEnd:t=>{const r=t?Math.floor(t/36e5):0,f=t?Math.floor(t%(3600*1e3)/(60*1e3)):0;if(a.value){const V={startDay:a.value.startDay,startHour:a.value.startHour,startMinute:a.value.startMinute,endDay:a.value.endDay,endHour:r,endMinute:f,variant:a.value.variant},D=i(V,!0);n("update:modelValue",D)}},onUpdateVariant:t=>{const r=i({startDay:a.value.startDay,startHour:a.value.startHour,startMinute:a.value.startMinute,endDay:a.value.endDay,endHour:a.value.endHour,endMinute:a.value.endMinute,variant:t},!0);n("update:modelValue",r)},onChangeDayEnd:t=>{if(t===u.AllDays){n("update:modelValue",{startDay:t,startHour:e.modelValue.startHour,startMinute:e.modelValue.startMinute,endDay:t,endHour:e.modelValue.endHour,endMinute:e.modelValue.endMinute,variant:e.modelValue.variant});return}else{const r=i({startDay:e.modelValue.startDay===u.AllDays?t:a.value.startDay,startHour:a.value.startHour,startMinute:a.value.startMinute,endDay:t,endHour:a.value.endHour,endMinute:a.value.endMinute,variant:a.value.variant},!0);n("update:modelValue",r)}}}}});function G(e,n,c,b,M,F){const d=H("FSSelectField"),a=H("FSClock"),g=H("FSBaseField");return C(),S(g,{description:e.props.description,hideHeader:e.props.hideHeader,required:e.props.required,disabled:e.props.disabled,label:e.props.label,messages:e.messages,maxWidth:e.props.maxWidth},{default:p(()=>[l(v,null,{default:p(()=>{var m;return[l(v,{wrap:!1},{default:p(()=>{var o;return[l(d,{validationValue:e.props.modelValue,disabled:e.props.disabled,validateOn:e.validateOn,rules:e.props.rules,items:e.daysItems,hideHeader:!0,clearable:!1,modelValue:((o=e.realTime)==null?void 0:o.startDay)??0,"onUpdate:modelValue":e.onChangeDayStart},null,8,["validationValue","disabled","validateOn","rules","items","modelValue","onUpdate:modelValue"]),l(a,{disabled:e.props.disabled,color:e.ColorEnum.Light,slider:!1,modelValue:e.startTime,"onUpdate:modelValue":e.onChangeHourStart},null,8,["disabled","color","modelValue","onUpdate:modelValue"])]}),_:1}),l(v,{wrap:!1},{default:p(()=>{var o;return[l(d,{disabled:e.props.disabled,items:e.daysItems,hideHeader:!0,clearable:!1,modelValue:((o=e.realTime)==null?void 0:o.endDay)??0,"onUpdate:modelValue":e.onChangeDayEnd},null,8,["disabled","items","modelValue","onUpdate:modelValue"]),l(a,{disabled:e.props.disabled,color:e.ColorEnum.Light,slider:!1,modelValue:e.endTime,"onUpdate:modelValue":e.onChangeHourEnd},null,8,["disabled","color","modelValue","onUpdate:modelValue"])]}),_:1}),e.props.showVariant?(C(),S(d,{key:0,width:"hug",label:e.$tr("ui.common.type","Type"),items:e.dateTypeItems,hideHeader:!0,clearable:!1,modelValue:((m=e.props.modelValue)==null?void 0:m.variant)??e.DateType.Local,"onUpdate:modelValue":e.onUpdateVariant},null,8,["label","items","modelValue","onUpdate:modelValue"])):B("",!0)]}),_:1})]),_:1},8,["description","hideHeader","required","disabled","label","messages","maxWidth"])}const q=k(z,[["render",G]]),ha={title:"Shared/Components/Input fields/TimeRangeField",component:q,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},y={args:{args:{value0:{startDay:0,startHour:22,startMinute:0,endDay:0,endHour:0,endMinute:0,variant:2},value1:{startDay:0,startHour:0,startMinute:0,endDay:0,endHour:0,endMinute:0,variant:1},value2:{startDay:1,startHour:1,startMinute:0,endDay:2,endHour:2,endMinute:0,variant:1}}},render:e=>({components:{FSTimeRangeField:q,FSCol:N},props:Object.keys(e),setup(){return{...e}},template:`
    <FSCol>
      <FSTimeRangeField
        label="Time Range"
        :modelValue="args.value0"
        :showVariant="true"
        v-model="args.value0"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSTimeRangeField
        label="Required time Range, with description"
        description="Description for this field"
        :required="true"
        v-model="args.value1"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSTimeRangeField
        label="Disabled time Range, with description"
        description="description"
        :disabled="true"
        v-model="args.value2"
      />
    </FSCol>`})},ba=["Variations"];var T,R,w;y.parameters={...y.parameters,docs:{...(T=y.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: {
    args: {
      value0: {
        startDay: 0,
        startHour: 22,
        startMinute: 0,
        endDay: 0,
        endHour: 0,
        endMinute: 0,
        variant: 2
      },
      value1: {
        startDay: 0,
        startHour: 0,
        startMinute: 0,
        endDay: 0,
        endHour: 0,
        endMinute: 0,
        variant: 1
      },
      value2: {
        startDay: 1,
        startHour: 1,
        startMinute: 0,
        endDay: 2,
        endHour: 2,
        endMinute: 0,
        variant: 1
      }
    }
  },
  render: (args) => ({
    components: { FSTimeRangeField, FSCol },
    props: Object.keys(args),
    setup() {
      return { ...args };
    },
    template: \`
    <FSCol>
      <FSTimeRangeField
        label="Time Range"
        :modelValue="args.value0"
        :showVariant="true"
        v-model="args.value0"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSTimeRangeField
        label="Required time Range, with description"
        description="Description for this field"
        :required="true"
        v-model="args.value1"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSTimeRangeField
        label="Disabled time Range, with description"
        description="description"
        :disabled="true"
        v-model="args.value2"
      />
    </FSCol>\`
  })
}`,...(w=(R=y.parameters)==null?void 0:R.docs)==null?void 0:w.source}}};export{y as Variations,ba as __namedExportsOrder,ha as default};
