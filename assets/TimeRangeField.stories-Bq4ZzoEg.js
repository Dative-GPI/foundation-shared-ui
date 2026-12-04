import{af as q,a4 as U,c as s,ag as E,ah as S,aj as p,an as H,ao as C,b as l,am as k}from"./iframe-Mi2eNX2m.js";import{F as B}from"./FSSelectField-I0zNTr4X.js";import{F as O}from"./FSBaseField-hVnOEn1q.js";import{F as A}from"./FSClock-kBKXXsAm.js";import{F as v}from"./FSRow-DwHOXwQy.js";import{u as I}from"./useRules-C18I3UL8.js";import{a as h,D as u}from"./dates-DFP4a3ym.js";import{g as L}from"./enumTools-BEsapygt.js";import{d as j,a as i}from"./timeRangeTools-D5MqrIGl.js";import{C as W}from"./useColors-ID7wYEyi.js";import{F as N}from"./FSCol-BOD_w1bJ.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-15kfPiBA.js";import"./FSCard-Bi3yHnRH.js";import"./FSRouterLink-rgKTqnzA.js";import"./css-CPtEQI-m.js";import"./useBreakpoints-C_woxSra.js";import"./VProgressCircular-BxvNHW1P.js";import"./color-D0eHgHfR.js";import"./intersectionObserver-CjPH3Pov.js";import"./size-Me_OVGVz.js";import"./VDialog-C6ZvKHkL.js";import"./VOverlay-IHTCszhz.js";import"./easing-DY7PVvcf.js";import"./anchor-q-uUiDsq.js";import"./lazy-CkC6JbMR.js";import"./router-BfjfGIyX.js";import"./scopeId-BBUTI6pF.js";import"./transition-Bz-WQG0V.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DVzKEBXs.js";import"./VDefaultsProvider-D61k8P8W.js";import"./FSSlideGroup-CbOkHVP7.js";import"./FSButtonNextIcon-CECgl4fe.js";import"./FSButton-AWxWEMZe.js";import"./FSText-nAnQandJ.js";import"./useSlots-SJVUhN_d.js";import"./FSSpan-BB0fkNzc.js";import"./FSIcon-y6WkFsx5.js";import"./VIcon-CALWg0qU.js";import"./VSlideGroup-Ojf8MK3G.js";import"./index-DzpMdIL-.js";import"./group-1Segt5IE.js";import"./VSlideGroupItem-De83fOls.js";import"./FSToggleSet-B153jJ9I.js";import"./FSWrapGroup-oKRmQDal.js";import"./VInput-FfklJrH8.js";import"./density-DwCNQOys.js";import"./FSTextField-D4hvv6fX.js";import"./VTextField--2PEycw0.js";import"./VField-J2ehurFp.js";import"./VLabel-USvNaPl3.js";import"./loader-hGVh0Fuq.js";import"./VProgressLinear-CG-KPv0d.js";import"./rounded-SLYbuqW-.js";import"./index-KutvwFBR.js";import"./FSCheckbox-DJYKeBtY.js";import"./VCheckboxBtn-BghAVlKL.js";import"./VSelectionControl-BpvRzSPh.js";import"./index-Ds3Rk0Uz.js";import"./FSFadeOut-BFFTSpvg.js";import"./FSLoader-Bh-xRumn.js";import"./elevation-DkMsEqSF.js";import"./FSRadio-HWrygArH.js";import"./VSelect-DGzIuHYC.js";import"./VList-DOtVLmS1.js";import"./border-DYxzXx1r.js";import"./variant-C74Ubfkk.js";import"./VImg-B6n46JUy.js";import"./VDivider-CIUYZiS9.js";import"./VMenu-BxHhIivw.js";import"./FSSlider-Dy4etdRv.js";import"./VSlider-DdISUctl.js";import"./VSliderTrack-DQgCm5k9.js";import"./useDateFormat-0wJUjE-G.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";const z=q({name:"FSTimeRangeField",components:{FSSelectField:B,FSBaseField:O,FSClock:A,FSRow:v},props:{label:{type:String,required:!1,default:null},description:{type:String,required:!1,default:null},modelValue:{type:Object,required:!0,default:null},hideHeader:{type:Boolean,required:!1,default:!1},required:{type:Boolean,required:!1,default:!1},rules:{type:Array,required:!1,default:()=>[]},messages:{type:Array,required:!1,default:null},disabled:{type:Boolean,required:!1,default:!1},showVariant:{type:Boolean,required:!1,default:!1},maxWidth:{type:[Array,String,Number],required:!1,default:null}},emits:["update:modelValue"],setup(e,{emit:n}){const{$tr:c}=U(),{validateOn:b,getMessages:M}=I(),F=[{id:h.Local,label:c("ui.common.local","Local")},{id:h.UTC,label:c("ui.common.utc","UTC")}],d=s(()=>L(u).map(t=>({id:t.value,label:j(t.value)}))),a=s(()=>i(e.modelValue,!1)),g=s(()=>a.value?a.value.startHour*60*60*1e3+a.value.startMinute*60*1e3:0),m=s(()=>a.value?a.value.endHour*60*60*1e3+a.value.endMinute*60*1e3:0),o=s(()=>e.messages??M(e.modelValue,e.rules));return{dateTypeItems:F,validateOn:b,daysItems:d,ColorEnum:W,startTime:g,realTime:a,messages:o,DateType:h,endTime:m,onChangeHourStart:t=>{const r=t?Math.floor(t/36e5):0,f=t?Math.floor(t%(3600*1e3)/(60*1e3)):0,V={startDay:a.value.startDay,startHour:r,startMinute:f,endDay:a.value.endDay,endHour:a.value.endHour,endMinute:a.value.endMinute,variant:a.value.variant},D=i(V,!0);n("update:modelValue",D)},onChangeDayStart:t=>{if(t===u.AllDays)n("update:modelValue",{startDay:t,startHour:e.modelValue.startHour,startMinute:e.modelValue.startMinute,endDay:t,endHour:e.modelValue.endHour,endMinute:e.modelValue.endMinute,variant:e.modelValue.variant});else{const r=i({startDay:t,startHour:a.value.startHour,startMinute:a.value.startMinute,endDay:e.modelValue.endDay==u.AllDays?t:a.value.endDay,endHour:a.value.endHour,endMinute:a.value.endMinute,variant:a.value.variant},!0);n("update:modelValue",r)}},onChangeHourEnd:t=>{const r=t?Math.floor(t/36e5):0,f=t?Math.floor(t%(3600*1e3)/(60*1e3)):0;if(a.value){const V={startDay:a.value.startDay,startHour:a.value.startHour,startMinute:a.value.startMinute,endDay:a.value.endDay,endHour:r,endMinute:f,variant:a.value.variant},D=i(V,!0);n("update:modelValue",D)}},onUpdateVariant:t=>{const r=i({startDay:a.value.startDay,startHour:a.value.startHour,startMinute:a.value.startMinute,endDay:a.value.endDay,endHour:a.value.endHour,endMinute:a.value.endMinute,variant:t},!0);n("update:modelValue",r)},onChangeDayEnd:t=>{if(t===u.AllDays){n("update:modelValue",{startDay:t,startHour:e.modelValue.startHour,startMinute:e.modelValue.startMinute,endDay:t,endHour:e.modelValue.endHour,endMinute:e.modelValue.endMinute,variant:e.modelValue.variant});return}else{const r=i({startDay:e.modelValue.startDay==u.AllDays?t:a.value.startDay,startHour:a.value.startHour,startMinute:a.value.startMinute,endDay:t,endHour:a.value.endHour,endMinute:a.value.endMinute,variant:a.value.variant},!0);n("update:modelValue",r)}}}}});function G(e,n,c,b,M,F){const d=H("FSSelectField"),a=H("FSClock"),g=H("FSBaseField");return C(),S(g,{description:e.$props.description,hideHeader:e.$props.hideHeader,required:e.$props.required,disabled:e.$props.disabled,label:e.$props.label,messages:e.messages,maxWidth:e.$props.maxWidth},{default:p(()=>[l(v,null,{default:p(()=>{var m;return[l(v,{wrap:!1},{default:p(()=>{var o;return[l(d,{validationValue:e.$props.modelValue,disabled:e.$props.disabled,validateOn:e.validateOn,rules:e.$props.rules,items:e.daysItems,hideHeader:!0,clearable:!1,modelValue:((o=e.realTime)==null?void 0:o.startDay)??0,"onUpdate:modelValue":e.onChangeDayStart},null,8,["validationValue","disabled","validateOn","rules","items","modelValue","onUpdate:modelValue"]),l(a,{disabled:e.$props.disabled,color:e.ColorEnum.Light,slider:!1,modelValue:e.startTime,"onUpdate:modelValue":e.onChangeHourStart},null,8,["disabled","color","modelValue","onUpdate:modelValue"])]}),_:1}),l(v,{wrap:!1},{default:p(()=>{var o;return[l(d,{disabled:e.$props.disabled,items:e.daysItems,hideHeader:!0,clearable:!1,modelValue:((o=e.realTime)==null?void 0:o.endDay)??0,"onUpdate:modelValue":e.onChangeDayEnd},null,8,["disabled","items","modelValue","onUpdate:modelValue"]),l(a,{disabled:e.$props.disabled,color:e.ColorEnum.Light,slider:!1,modelValue:e.endTime,"onUpdate:modelValue":e.onChangeHourEnd},null,8,["disabled","color","modelValue","onUpdate:modelValue"])]}),_:1}),e.$props.showVariant?(C(),S(d,{key:0,width:"hug",label:e.$tr("ui.common.type","Type"),items:e.dateTypeItems,hideHeader:!0,clearable:!1,modelValue:((m=e.modelValue)==null?void 0:m.variant)??e.DateType.Local,"onUpdate:modelValue":e.onUpdateVariant},null,8,["label","items","modelValue","onUpdate:modelValue"])):k("",!0)]}),_:1})]),_:1},8,["description","hideHeader","required","disabled","label","messages","maxWidth"])}const $=E(z,[["render",G]]),Ha={title:"Shared/Components/Input fields/TimeRangeField",component:$,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},y={args:{args:{value0:{startDay:0,startHour:22,startMinute:0,endDay:0,endHour:0,endMinute:0,variant:2},value1:{startDay:0,startHour:0,startMinute:0,endDay:0,endHour:0,endMinute:0,variant:1},value2:{startDay:1,startHour:1,startMinute:0,endDay:2,endHour:2,endMinute:0,variant:1}}},render:e=>({components:{FSTimeRangeField:$,FSCol:N},props:Object.keys(e),setup(){return{...e}},template:`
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
    </FSCol>`})},ha=["Variations"];var T,R,w;y.parameters={...y.parameters,docs:{...(T=y.parameters)==null?void 0:T.docs,source:{originalSource:`{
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
}`,...(w=(R=y.parameters)==null?void 0:R.docs)==null?void 0:w.source}}};export{y as Variations,ha as __namedExportsOrder,Ha as default};
