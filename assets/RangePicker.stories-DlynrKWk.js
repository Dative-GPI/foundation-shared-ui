import{ad as X,r as m,c as C,Q as T,ae as Y,af as q,ah as n,al as s,am as E,b as i,an as W,ao as H,ak as Z}from"./iframe-DXtIDDGi.js";import{a as x}from"./properties-Qw-O9fbT.js";import{F as D}from"./FSCol-Xbj7V-5e.js";import{F as _}from"./FSButton-k88LjDrh.js";import{F as g}from"./FSRow-BXvpFw5b.js";import{_ as j}from"./FSSpan-Bp9Bjgpc.js";import{F as ee}from"./FSText-CvrXZ9l8.js";import{F as te,T as u,c as ae}from"./FSPlayButtons-DhU64KtZ.js";import{F as re}from"./FSRangeSlider-CQV0QDCG.js";import{F as oe}from"./FSBaseField-CicpQd_5.js";import{F as ne}from"./FSTermField-bPfiY3AW.js";import{u as le}from"./useDateFormat-TEzOQ1Eo.js";import{u as ie}from"./useDateExpression-idV6L4I3.js";import{u as de}from"./useBreakpoints-NU2m1vFX.js";import{u as se,C as O}from"./useColors-DbidNPa-.js";import"./preload-helper-Dp1pzeXC.js";import"./css-J5INed-7.js";import"./FSRouterLink-CJmS8FXl.js";import"./FSIcon-DgFNltrl.js";import"./VIcon-CWz0YBAd.js";import"./color-CiZNKEHW.js";import"./size-BYy0uziP.js";import"./FSCard-C4Y7iaLs.js";import"./VProgressCircular-C78jtxRu.js";import"./intersectionObserver-DE_1t0jw.js";import"./useSlots-DAYNJ7Da.js";import"./VSliderTrack-BsNuFHJ1.js";import"./index-KqrmgjWc.js";import"./elevation-BvyDh-WW.js";import"./index-Dphu82nd.js";import"./rounded-CS5t-qw8.js";import"./VInput-B-gvObcH.js";import"./transition-9tt8Ko_E.js";import"./density-DjRrwrpK.js";import"./VLabel-rvESlPiW.js";import"./FSSelectField-CznRtfGL.js";import"./FSDialogMenu-DKbIWEV3.js";import"./VDialog-ICFWMGEV.js";import"./VOverlay-DX98QLj3.js";import"./easing-DY7PVvcf.js";import"./anchor-DI7QqZxQ.js";import"./lazy-B4swKXLK.js";import"./router-CtsEK4aj.js";import"./scopeId-DehnU50u.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DtvWpDVb.js";import"./VDefaultsProvider-DH5p6Q02.js";import"./FSSlideGroup-BPOte5xP.js";import"./FSButtonNextIcon-BF_SISD9.js";import"./VSlideGroup-D9-qW5T3.js";import"./group-CNg0JH4X.js";import"./VSlideGroupItem-CsKMfk6q.js";import"./FSToggleSet-Caj-GfYO.js";import"./FSWrapGroup-BeRpXehG.js";import"./FSTextField-ucnxP3l7.js";import"./useRules-A47m6nC8.js";import"./VTextField-Dn2cPFL2.js";import"./VField-D0HKL7t8.js";import"./loader-B4YLcC0o.js";import"./VProgressLinear-gGu_iJU0.js";import"./index-Cb9y5HRs.js";import"./FSCheckbox-B9B1ZIkD.js";import"./VCheckboxBtn-C0FTrVqY.js";import"./VSelectionControl-ByepaX_0.js";import"./FSFadeOut-Ch8GedMV.js";import"./FSLoader-BTXtLmr3.js";import"./FSRadio-BIuu5fZv.js";import"./VSelect-DM1zgbBq.js";import"./VList-BngKTfiz.js";import"./border-BfjkqN4K.js";import"./variant-CHfqLUYb.js";import"./VImg-D62Dk3q8.js";import"./VDivider-2ctvbiWL.js";import"./VMenu-CSooX7s1.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-Cm9kH3wA.js";import"./FSDialogSubmit-BbcpWwja.js";import"./FSDialog-DFRzElhV.js";import"./FSCalendarTwin-BxOrYJUS.js";import"./VLocaleProvider-CP7j-DJe.js";import"./VBtn-DLe-xWoa.js";import"./position-sG3bcYow.js";import"./FSClock-CzZDO8Up.js";import"./FSSlider-Cc7ObNkN.js";import"./VSlider-BaNdcp4F.js";import"./FSNumberField-D9hAfpaA.js";import"./FSForm-8dKsJ5yc.js";import"./rules-CxxbxMpd.js";import"./time-0W_jLT-5.js";import"./times-CqUFey1a.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";const me=X({name:"FSRangePicker",components:{FSCol:D,FSRow:g,FSSpan:j,FSText:ee,FSTermField:ne,FSBaseField:oe,FSRangeSlider:re,FSPlayButtons:te},props:{label:{type:String,required:!1},mode:{type:String,required:!1,default:"single"},modelValue:{type:Object,required:!0},startDate:{type:String,required:!0},endDate:{type:String,required:!0},description:{type:String,required:!1,default:null},hideHeader:{type:Boolean,required:!1,default:!1},required:{type:Boolean,required:!1,default:!1},disabled:{type:Boolean,required:!1,default:!1},playable:{type:Boolean,required:!1,default:!0},stepTime:{type:Number,required:!1,default:6e4},playingStepDuration:{type:Number,required:!1,default:50},maxWidth:{type:String,required:!1,default:null}},emits:["update:modelValue","update:startDate","update:endDate"],setup(e,{emit:t,expose:F}){const{epochToShortTimeOnlyFormat:R,epochToShortDateFormat:w,epochToDayMonthShortOnly:P,epochToISO:h,epochToMonthShortTimeFormat:v}=le(),{convert:d}=ie(),{isMobileSized:k,isExtraSmall:V}=de(),{getColors:a}=se(),A=a(O.Light),p=m(!1),b=m(),l=m(d(e.startDate)),r=m(d(e.endDate)),y=C(()=>V.value?3:k.value?4:5),$=C(()=>{const o=r.value-l.value;return o<=864e5*y.value?u.Hours:o<=2592e6*y.value?u.Days:u.Months}),Q=C(()=>ae({start:l.value,end:r.value,tickCount:y.value,precision:$.value})),B=()=>{l.value=d(e.startDate),r.value=d(e.endDate)},G=o=>{p.value=o},J=()=>{const o=e.modelValue[1]-e.modelValue[0];t("update:modelValue",[l.value,l.value+o])},K=()=>{const o=e.modelValue[1]-e.modelValue[0];t("update:modelValue",[r.value-o,r.value])};return T([()=>e.startDate,()=>e.endDate,()=>e.modelValue],()=>{(e.modelValue[0]<l.value||e.modelValue[1]>r.value)&&t("update:modelValue",[l.value,r.value])},{immediate:!0}),T([()=>e.startDate,()=>e.endDate],()=>{B()},{immediate:!0}),T(p,o=>{if(!o&&b.value){clearInterval(b.value);return}b.value=setInterval(()=>{e.modelValue[0]+e.stepTime<=r.value&&e.modelValue[1]+e.stepTime<=r.value?t("update:modelValue",[e.modelValue[0]+e.stepTime,e.modelValue[1]+e.stepTime]):p.value=!1},e.playingStepDuration)}),F({refresh:B}),{ticks:Q,playing:p,ColorEnum:O,lightColors:A,endTimestamp:r,TimePrecision:u,tickPrecision:$,startTimestamp:l,epochToISO:h,onPlayingChange:G,onClickForward:K,onClickBackward:J,epochToShortDateFormat:w,epochToShortTimeOnlyFormat:R,epochToDayMonthShortOnly:P,epochToMonthShortTimeFormat:v}}});function pe(e,t,F,R,w,P){const h=s("FSTermField"),v=s("FSText"),d=s("FSRangeSlider"),k=s("FSPlayButtons"),V=s("FSBaseField");return E(),q(V,{description:e.$props.description,hideHeader:e.$props.hideHeader,required:e.$props.required,disabled:e.$props.disabled,label:e.$props.label,maxWidth:e.$props.maxWidth},{default:n(()=>[i(g,{align:"bottom-center",gap:"32px"},{default:n(()=>[i(h,{width:"430px",label:e.$tr("ui.instant-picker.analyze-period","Analyze Period"),startDate:e.$props.startDate,endDate:e.$props.endDate,disabled:e.$props.disabled,"onUpdate:startDate":t[0]||(t[0]=a=>e.$emit("update:startDate",a)),"onUpdate:endDate":t[1]||(t[1]=a=>e.$emit("update:endDate",a))},null,8,["label","startDate","endDate","disabled"]),i(g,{padding:"0 0 2px 0",align:"center-center"},{default:n(()=>[i(D,null,{default:n(()=>[i(d,{minWidth:"min(300px, 90vw)",disabled:e.$props.disabled,color:e.ColorEnum.Light,thumbColor:e.ColorEnum.Primary,trackFillColor:e.ColorEnum.Primary,trackSize:8,"thumb-label":"always",step:e.$props.stepTime,min:e.startTimestamp,max:e.endTimestamp,hideHeader:!0,maxWidth:null,ticks:e.ticks,showTicks:"always",modelValue:e.$props.modelValue,"onUpdate:modelValue":t[2]||(t[2]=a=>e.$emit("update:modelValue",a))},{"thumb-label":n(({modelValue:a})=>[i(j,{font:"text-overline"},{default:n(()=>[W(H(e.epochToMonthShortTimeFormat(a)),1)]),_:2},1024)]),"tick-label":n(({tick:a})=>[i(g,null,{default:n(()=>[i(v,{color:e.lightColors.dark,font:"text-overline"},{default:n(()=>[W(H(e.tickPrecision===e.TimePrecision.Hours?e.epochToShortTimeOnlyFormat(a.value):e.epochToDayMonthShortOnly(a.value)),1)]),_:2},1032,["color"])]),_:2},1024)]),_:1},8,["disabled","color","thumbColor","trackFillColor","step","min","max","ticks","modelValue"])]),_:1}),e.$props.playable?(E(),q(k,{key:0,disabled:e.$props.disabled,modelValue:e.playing,"onClick:backward":e.onClickBackward,"onClick:forward":e.onClickForward,"onUpdate:modelValue":e.onPlayingChange},null,8,["disabled","modelValue","onClick:backward","onClick:forward","onUpdate:modelValue"])):Z("",!0)]),_:1})]),_:1})]),_:1},8,["description","hideHeader","required","disabled","label","maxWidth"])}const S=Y(me,[["render",pe]]),Zt={title:"Shared/Components/RangePicker",component:S,tags:["autodocs"],argTypes:{...x(S)}},c={args:{startDate:"now - 3d",endDate:"now",modelValue:[0,0]},render:e=>({components:{FSCol:D,FSRangePicker:S},setup(){return{args:e}},template:`
      <FSCol
        gap="20px"
      >
        <FSRangePicker
          v-bind="args"
          v-model="args.modelValue"
          v-model:start-date="args.startDate"
          v-model:end-date="args.endDate"
          @update:startDate="args['update:startDate']"
          @update:endDate="args['update:endDate']"
          @update:modelValue="args['update:modelValue']"
        />
      </FSCol>
    `})},f={args:{startDate:"now - 3d",endDate:"now",modelValue:[0,0]},render:e=>({components:{FSCol:D,FSRangePicker:S,FSButton:_},setup(){const t=m(null);return{args:e,pickerRef:t,refresh:()=>{t.value&&t.value.refresh()}}},template:`
      <FSCol
        gap="20px"
      >
        <FSRangePicker
          ref="pickerRef"
          v-bind="args"
          v-model="args.modelValue"
          v-model:start-date="args.startDate"
          v-model:end-date="args.endDate"
          @update:startDate="args['update:startDate']"
          @update:endDate="args['update:endDate']"
          @update:modelValue="args['update:modelValue']"
        />
        <FSButton
          @click="refresh"
          label="Refresh"
        />
      </FSCol>
    `})},xt=["Default","WithRefresh"];var M,N,U;c.parameters={...c.parameters,docs:{...(M=c.parameters)==null?void 0:M.docs,source:{originalSource:`{
  args: {
    startDate: 'now - 3d',
    endDate: 'now',
    modelValue: [0, 0]
  },
  render: (args) => ({
    components: { FSCol, FSRangePicker },
    setup() {
      return { args };
    },
    template: \`
      <FSCol
        gap="20px"
      >
        <FSRangePicker
          v-bind="args"
          v-model="args.modelValue"
          v-model:start-date="args.startDate"
          v-model:end-date="args.endDate"
          @update:startDate="args['update:startDate']"
          @update:endDate="args['update:endDate']"
          @update:modelValue="args['update:modelValue']"
        />
      </FSCol>
    \`
  }),
}`,...(U=(N=c.parameters)==null?void 0:N.docs)==null?void 0:U.source}}};var z,I,L;f.parameters={...f.parameters,docs:{...(z=f.parameters)==null?void 0:z.docs,source:{originalSource:`{
  args: {
    startDate: 'now - 3d',
    endDate: 'now',
    modelValue: [0, 0]
  },
  render: (args) => ({
    components: { FSCol, FSRangePicker, FSButton },
    setup() {
      const pickerRef= ref<typeof FSRangePicker | null>(null);

      const refresh = () => {
        if (pickerRef.value) {
          pickerRef.value.refresh();
        }
      };

      return { args, pickerRef, refresh };
    },
    template: \`
      <FSCol
        gap="20px"
      >
        <FSRangePicker
          ref="pickerRef"
          v-bind="args"
          v-model="args.modelValue"
          v-model:start-date="args.startDate"
          v-model:end-date="args.endDate"
          @update:startDate="args['update:startDate']"
          @update:endDate="args['update:endDate']"
          @update:modelValue="args['update:modelValue']"
        />
        <FSButton
          @click="refresh"
          label="Refresh"
        />
      </FSCol>
    \`
  }),
}`,...(L=(I=f.parameters)==null?void 0:I.docs)==null?void 0:L.source}}};export{c as Default,f as WithRefresh,xt as __namedExportsOrder,Zt as default};
