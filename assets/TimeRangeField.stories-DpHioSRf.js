import{ad as q,a3 as U,c as s,ae as E,af as S,ah as p,al as H,am as C,b as l,ak as k}from"./iframe-DXtIDDGi.js";import{F as B}from"./FSSelectField-CznRtfGL.js";import{F as O}from"./FSBaseField-CicpQd_5.js";import{F as A}from"./FSClock-CzZDO8Up.js";import{F as v}from"./FSRow-BXvpFw5b.js";import{u as I}from"./useRules-A47m6nC8.js";import{a as h,D as u}from"./dates-DFP4a3ym.js";import{g as L}from"./enumTools-BEsapygt.js";import{d as W,a as i}from"./timeRangeTools-DkZsIGkJ.js";import{C as j}from"./useColors-DbidNPa-.js";import{F as N}from"./FSCol-Xbj7V-5e.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-DKbIWEV3.js";import"./FSCard-C4Y7iaLs.js";import"./FSRouterLink-CJmS8FXl.js";import"./css-J5INed-7.js";import"./useBreakpoints-NU2m1vFX.js";import"./VProgressCircular-C78jtxRu.js";import"./color-CiZNKEHW.js";import"./intersectionObserver-DE_1t0jw.js";import"./size-BYy0uziP.js";import"./VDialog-ICFWMGEV.js";import"./VOverlay-DX98QLj3.js";import"./easing-DY7PVvcf.js";import"./anchor-DI7QqZxQ.js";import"./lazy-B4swKXLK.js";import"./router-CtsEK4aj.js";import"./scopeId-DehnU50u.js";import"./transition-9tt8Ko_E.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DtvWpDVb.js";import"./VDefaultsProvider-DH5p6Q02.js";import"./FSSlideGroup-BPOte5xP.js";import"./FSButtonNextIcon-BF_SISD9.js";import"./FSButton-k88LjDrh.js";import"./FSText-CvrXZ9l8.js";import"./useSlots-DAYNJ7Da.js";import"./FSSpan-Bp9Bjgpc.js";import"./FSIcon-DgFNltrl.js";import"./VIcon-CWz0YBAd.js";import"./VSlideGroup-D9-qW5T3.js";import"./index-KqrmgjWc.js";import"./group-CNg0JH4X.js";import"./VSlideGroupItem-CsKMfk6q.js";import"./FSToggleSet-Caj-GfYO.js";import"./FSWrapGroup-BeRpXehG.js";import"./VInput-B-gvObcH.js";import"./density-DjRrwrpK.js";import"./FSTextField-ucnxP3l7.js";import"./VTextField-Dn2cPFL2.js";import"./VField-D0HKL7t8.js";import"./VLabel-rvESlPiW.js";import"./loader-B4YLcC0o.js";import"./VProgressLinear-gGu_iJU0.js";import"./rounded-CS5t-qw8.js";import"./index-Cb9y5HRs.js";import"./FSCheckbox-B9B1ZIkD.js";import"./VCheckboxBtn-C0FTrVqY.js";import"./VSelectionControl-ByepaX_0.js";import"./index-Dphu82nd.js";import"./FSFadeOut-Ch8GedMV.js";import"./FSLoader-BTXtLmr3.js";import"./elevation-BvyDh-WW.js";import"./FSRadio-BIuu5fZv.js";import"./VSelect-DM1zgbBq.js";import"./VList-BngKTfiz.js";import"./border-BfjkqN4K.js";import"./variant-CHfqLUYb.js";import"./VImg-D62Dk3q8.js";import"./VDivider-2ctvbiWL.js";import"./VMenu-CSooX7s1.js";import"./FSSlider-Cc7ObNkN.js";import"./VSlider-BaNdcp4F.js";import"./VSliderTrack-BsNuFHJ1.js";import"./useDateFormat-TEzOQ1Eo.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";const z=q({name:"FSTimeRangeField",components:{FSSelectField:B,FSBaseField:O,FSClock:A,FSRow:v},props:{label:{type:String,required:!1,default:null},description:{type:String,required:!1,default:null},modelValue:{type:Object,required:!0,default:null},hideHeader:{type:Boolean,required:!1,default:!1},required:{type:Boolean,required:!1,default:!1},rules:{type:Array,required:!1,default:()=>[]},messages:{type:Array,required:!1,default:null},disabled:{type:Boolean,required:!1,default:!1},showVariant:{type:Boolean,required:!1,default:!1},maxWidth:{type:[Array,String,Number],required:!1,default:null}},emits:["update:modelValue"],setup(e,{emit:r}){const{$tr:c}=U(),{validateOn:b,getMessages:M}=I(),F=[{id:h.Local,label:c("ui.common.local","Local")},{id:h.UTC,label:c("ui.common.utc","UTC")}],d=s(()=>L(u).map(t=>({id:t.value,label:W(t.value)}))),a=s(()=>i(e.modelValue,!1)),g=s(()=>a.value?a.value.startHour*60*60*1e3+a.value.startMinute*60*1e3:0),m=s(()=>a.value?a.value.endHour*60*60*1e3+a.value.endMinute*60*1e3:0),o=s(()=>e.messages??M(e.modelValue,e.rules));return{dateTypeItems:F,validateOn:b,daysItems:d,ColorEnum:j,startTime:g,realTime:a,messages:o,DateType:h,endTime:m,onChangeHourStart:t=>{const n=t?Math.floor(t/36e5):0,f=t?Math.floor(t%(3600*1e3)/(60*1e3)):0,V={startDay:a.value.startDay,startHour:n,startMinute:f,endDay:a.value.endDay,endHour:a.value.endHour,endMinute:a.value.endMinute,variant:a.value.variant},D=i(V,!0);r("update:modelValue",D)},onChangeDayStart:t=>{if(t===u.AllDays)r("update:modelValue",{startDay:t,startHour:e.modelValue.startHour,startMinute:e.modelValue.startMinute,endDay:t,endHour:e.modelValue.endHour,endMinute:e.modelValue.endMinute,variant:e.modelValue.variant});else{const n=i({startDay:t,startHour:a.value.startHour,startMinute:a.value.startMinute,endDay:e.modelValue.endDay==u.AllDays?t:a.value.endDay,endHour:a.value.endHour,endMinute:a.value.endMinute,variant:a.value.variant},!0);r("update:modelValue",n)}},onChangeHourEnd:t=>{const n=t?Math.floor(t/36e5):0,f=t?Math.floor(t%(3600*1e3)/(60*1e3)):0;if(a.value){const V={startDay:a.value.startDay,startHour:a.value.startHour,startMinute:a.value.startMinute,endDay:a.value.endDay,endHour:n,endMinute:f,variant:a.value.variant},D=i(V,!0);r("update:modelValue",D)}},onUpdateVariant:t=>{const n=i({startDay:a.value.startDay,startHour:a.value.startHour,startMinute:a.value.startMinute,endDay:a.value.endDay,endHour:a.value.endHour,endMinute:a.value.endMinute,variant:t},!0);r("update:modelValue",n)},onChangeDayEnd:t=>{if(t===u.AllDays){r("update:modelValue",{startDay:t,startHour:e.modelValue.startHour,startMinute:e.modelValue.startMinute,endDay:t,endHour:e.modelValue.endHour,endMinute:e.modelValue.endMinute,variant:e.modelValue.variant});return}else{const n=i({startDay:e.modelValue.startDay==u.AllDays?t:a.value.startDay,startHour:a.value.startHour,startMinute:a.value.startMinute,endDay:t,endHour:a.value.endHour,endMinute:a.value.endMinute,variant:a.value.variant},!0);r("update:modelValue",n)}}}}});function G(e,r,c,b,M,F){const d=H("FSSelectField"),a=H("FSClock"),g=H("FSBaseField");return C(),S(g,{description:e.$props.description,hideHeader:e.$props.hideHeader,required:e.$props.required,disabled:e.$props.disabled,label:e.$props.label,messages:e.messages,maxWidth:e.$props.maxWidth},{default:p(()=>[l(v,null,{default:p(()=>{var m;return[l(v,{wrap:!1},{default:p(()=>{var o;return[l(d,{validationValue:e.$props.modelValue,disabled:e.$props.disabled,validateOn:e.validateOn,rules:e.$props.rules,items:e.daysItems,hideHeader:!0,clearable:!1,modelValue:((o=e.realTime)==null?void 0:o.startDay)??0,"onUpdate:modelValue":e.onChangeDayStart},null,8,["validationValue","disabled","validateOn","rules","items","modelValue","onUpdate:modelValue"]),l(a,{disabled:e.$props.disabled,color:e.ColorEnum.Light,slider:!1,modelValue:e.startTime,"onUpdate:modelValue":e.onChangeHourStart},null,8,["disabled","color","modelValue","onUpdate:modelValue"])]}),_:1}),l(v,{wrap:!1},{default:p(()=>{var o;return[l(d,{disabled:e.$props.disabled,items:e.daysItems,hideHeader:!0,clearable:!1,modelValue:((o=e.realTime)==null?void 0:o.endDay)??0,"onUpdate:modelValue":e.onChangeDayEnd},null,8,["disabled","items","modelValue","onUpdate:modelValue"]),l(a,{disabled:e.$props.disabled,color:e.ColorEnum.Light,slider:!1,modelValue:e.endTime,"onUpdate:modelValue":e.onChangeHourEnd},null,8,["disabled","color","modelValue","onUpdate:modelValue"])]}),_:1}),e.$props.showVariant?(C(),S(d,{key:0,width:"hug",label:e.$tr("ui.common.type","Type"),items:e.dateTypeItems,hideHeader:!0,clearable:!1,modelValue:((m=e.modelValue)==null?void 0:m.variant)??e.DateType.Local,"onUpdate:modelValue":e.onUpdateVariant},null,8,["label","items","modelValue","onUpdate:modelValue"])):k("",!0)]}),_:1})]),_:1},8,["description","hideHeader","required","disabled","label","messages","maxWidth"])}const $=E(z,[["render",G]]),Ha={title:"Shared/Components/Input fields/TimeRangeField",component:$,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},y={args:{args:{value0:{startDay:0,startHour:22,startMinute:0,endDay:0,endHour:0,endMinute:0,variant:2},value1:{startDay:0,startHour:0,startMinute:0,endDay:0,endHour:0,endMinute:0,variant:1},value2:{startDay:1,startHour:1,startMinute:0,endDay:2,endHour:2,endMinute:0,variant:1}}},render:(e,{argTypes:r})=>({components:{FSTimeRangeField:$,FSCol:N},props:Object.keys(r),setup(){return{...e}},template:`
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
  render: (args, { argTypes }) => ({
    components: { FSTimeRangeField, FSCol },
    props: Object.keys(argTypes),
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
