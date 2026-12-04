import{ad as X,r as m,c as C,Q as T,ae as Y,af as q,ah as n,al as s,am as E,b as i,an as W,ao as H,ak as Z}from"./iframe-BA_5j3Yx.js";import{a as x}from"./properties-Qw-O9fbT.js";import{F as D}from"./FSCol-DsQBcOF1.js";import{F as _}from"./FSButton-KNHNJCt6.js";import{F as g}from"./FSRow-DXg4tkDj.js";import{_ as j}from"./FSSpan-B4FaiMu-.js";import{F as ee}from"./FSText-D7oq31NB.js";import{F as te,T as u,c as ae}from"./FSPlayButtons-Bnp3yfPv.js";import{F as re}from"./FSRangeSlider-B5ZE5iJd.js";import{F as oe}from"./FSBaseField-BqsZ3yfA.js";import{F as ne}from"./FSTermField-BDGKExs_.js";import{u as le}from"./useDateFormat-CSG9dFK0.js";import{u as ie}from"./useDateExpression-Br8dPthW.js";import{u as de}from"./useBreakpoints-D9vy3l3Y.js";import{u as se,C as O}from"./useColors-DoMEMiiA.js";import"./preload-helper-Dp1pzeXC.js";import"./css-BG3pk8St.js";import"./FSRouterLink-BYy7ekAH.js";import"./FSIcon-VHWSg40z.js";import"./VIcon-cOSes0AN.js";import"./color-D0naL10Y.js";import"./size-CIMC8sfB.js";import"./FSCard-lj7OQw6v.js";import"./VProgressCircular-C_aG1KR6.js";import"./intersectionObserver-BPbDnlb2.js";import"./useSlots-198ZAz2t.js";import"./VSliderTrack-BW8mjQu6.js";import"./index-BKzF_qPE.js";import"./elevation-ElXkXt10.js";import"./index-CMzvHKHp.js";import"./rounded-FgSGa9rN.js";import"./VInput-PIBurckS.js";import"./transition-D8CuXEPr.js";import"./density-CwoznOpw.js";import"./VLabel-ClZrJ-dm.js";import"./FSSelectField-DrCtlwnq.js";import"./FSDialogMenu-BgQ2Rglg.js";import"./VDialog-C4B9kc5o.js";import"./VOverlay-CRZbzWX5.js";import"./easing-DY7PVvcf.js";import"./anchor-BH1qGRT6.js";import"./lazy-ChmA0NFJ.js";import"./router-DZE3r695.js";import"./scopeId-DoDtofjg.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DRNlfdWm.js";import"./VDefaultsProvider-B9PItuzT.js";import"./FSSlideGroup-COLyeAiC.js";import"./FSButtonNextIcon-CtpdBpVC.js";import"./VSlideGroup-BLW3G-H1.js";import"./group-DfpjW3zB.js";import"./VSlideGroupItem-LwcG536P.js";import"./FSToggleSet-CrmvYCAB.js";import"./FSWrapGroup-VVMRxZQ6.js";import"./FSTextField-CfNRjohq.js";import"./useRules-ilGMijOd.js";import"./VTextField-9mVyUoo_.js";import"./VField-D-JQiGZd.js";import"./loader-N-DgLuGw.js";import"./VProgressLinear-5SaN0y5Y.js";import"./index-B8NMjeEA.js";import"./FSCheckbox-f3s3G2KI.js";import"./VCheckboxBtn-CMcM03Ph.js";import"./VSelectionControl-0IHuryyM.js";import"./FSFadeOut-D_aY6XOv.js";import"./FSLoader-B5BUhDEP.js";import"./FSRadio-gHQ-ylu4.js";import"./VSelect-6cULGaKs.js";import"./VList-BtsohZTT.js";import"./border-ehC9FR05.js";import"./variant-D0RrrqNC.js";import"./VImg-NchEJ6yF.js";import"./VDivider-B8gh4fHe.js";import"./VMenu-uGQ08lLr.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-EK6lutlp.js";import"./FSDialogSubmit-DX7v-bQC.js";import"./FSDialog-DDis1LZv.js";import"./FSCalendarTwin-BOAFgm4B.js";import"./VLocaleProvider-DXqXwWLA.js";import"./VBtn-D-LhJ3dz.js";import"./position-DEQ_0uLx.js";import"./FSClock-BWfeZ-3A.js";import"./FSSlider-TVZ6Ng-I.js";import"./VSlider-rdjvjGsf.js";import"./FSNumberField-DJOlcFaK.js";import"./FSForm-BW20bAAP.js";import"./rules-D0fAihRB.js";import"./time-Bx5qGCzd.js";import"./times-CqUFey1a.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";const me=X({name:"FSRangePicker",components:{FSCol:D,FSRow:g,FSSpan:j,FSText:ee,FSTermField:ne,FSBaseField:oe,FSRangeSlider:re,FSPlayButtons:te},props:{label:{type:String,required:!1},mode:{type:String,required:!1,default:"single"},modelValue:{type:Object,required:!0},startDate:{type:String,required:!0},endDate:{type:String,required:!0},description:{type:String,required:!1,default:null},hideHeader:{type:Boolean,required:!1,default:!1},required:{type:Boolean,required:!1,default:!1},disabled:{type:Boolean,required:!1,default:!1},playable:{type:Boolean,required:!1,default:!0},stepTime:{type:Number,required:!1,default:6e4},playingStepDuration:{type:Number,required:!1,default:50},maxWidth:{type:String,required:!1,default:null}},emits:["update:modelValue","update:startDate","update:endDate"],setup(e,{emit:t,expose:F}){const{epochToShortTimeOnlyFormat:R,epochToShortDateFormat:w,epochToDayMonthShortOnly:P,epochToISO:h,epochToMonthShortTimeFormat:v}=le(),{convert:d}=ie(),{isMobileSized:k,isExtraSmall:V}=de(),{getColors:a}=se(),A=a(O.Light),p=m(!1),b=m(),l=m(d(e.startDate)),r=m(d(e.endDate)),y=C(()=>V.value?3:k.value?4:5),$=C(()=>{const o=r.value-l.value;return o<=864e5*y.value?u.Hours:o<=2592e6*y.value?u.Days:u.Months}),Q=C(()=>ae({start:l.value,end:r.value,tickCount:y.value,precision:$.value})),B=()=>{l.value=d(e.startDate),r.value=d(e.endDate)},G=o=>{p.value=o},J=()=>{const o=e.modelValue[1]-e.modelValue[0];t("update:modelValue",[l.value,l.value+o])},K=()=>{const o=e.modelValue[1]-e.modelValue[0];t("update:modelValue",[r.value-o,r.value])};return T([()=>e.startDate,()=>e.endDate,()=>e.modelValue],()=>{(e.modelValue[0]<l.value||e.modelValue[1]>r.value)&&t("update:modelValue",[l.value,r.value])},{immediate:!0}),T([()=>e.startDate,()=>e.endDate],()=>{B()},{immediate:!0}),T(p,o=>{if(!o&&b.value){clearInterval(b.value);return}b.value=setInterval(()=>{e.modelValue[0]+e.stepTime<=r.value&&e.modelValue[1]+e.stepTime<=r.value?t("update:modelValue",[e.modelValue[0]+e.stepTime,e.modelValue[1]+e.stepTime]):p.value=!1},e.playingStepDuration)}),F({refresh:B}),{ticks:Q,playing:p,ColorEnum:O,lightColors:A,endTimestamp:r,TimePrecision:u,tickPrecision:$,startTimestamp:l,epochToISO:h,onPlayingChange:G,onClickForward:K,onClickBackward:J,epochToShortDateFormat:w,epochToShortTimeOnlyFormat:R,epochToDayMonthShortOnly:P,epochToMonthShortTimeFormat:v}}});function pe(e,t,F,R,w,P){const h=s("FSTermField"),v=s("FSText"),d=s("FSRangeSlider"),k=s("FSPlayButtons"),V=s("FSBaseField");return E(),q(V,{description:e.$props.description,hideHeader:e.$props.hideHeader,required:e.$props.required,disabled:e.$props.disabled,label:e.$props.label,maxWidth:e.$props.maxWidth},{default:n(()=>[i(g,{align:"bottom-center",gap:"32px"},{default:n(()=>[i(h,{width:"430px",label:e.$tr("ui.instant-picker.analyze-period","Analyze Period"),startDate:e.$props.startDate,endDate:e.$props.endDate,disabled:e.$props.disabled,"onUpdate:startDate":t[0]||(t[0]=a=>e.$emit("update:startDate",a)),"onUpdate:endDate":t[1]||(t[1]=a=>e.$emit("update:endDate",a))},null,8,["label","startDate","endDate","disabled"]),i(g,{padding:"0 0 2px 0",align:"center-center"},{default:n(()=>[i(D,null,{default:n(()=>[i(d,{minWidth:"min(300px, 90vw)",disabled:e.$props.disabled,color:e.ColorEnum.Light,thumbColor:e.ColorEnum.Primary,trackFillColor:e.ColorEnum.Primary,trackSize:8,"thumb-label":"always",step:e.$props.stepTime,min:e.startTimestamp,max:e.endTimestamp,hideHeader:!0,maxWidth:null,ticks:e.ticks,showTicks:"always",modelValue:e.$props.modelValue,"onUpdate:modelValue":t[2]||(t[2]=a=>e.$emit("update:modelValue",a))},{"thumb-label":n(({modelValue:a})=>[i(j,{font:"text-overline"},{default:n(()=>[W(H(e.epochToMonthShortTimeFormat(a)),1)]),_:2},1024)]),"tick-label":n(({tick:a})=>[i(g,null,{default:n(()=>[i(v,{color:e.lightColors.dark,font:"text-overline"},{default:n(()=>[W(H(e.tickPrecision===e.TimePrecision.Hours?e.epochToShortTimeOnlyFormat(a.value):e.epochToDayMonthShortOnly(a.value)),1)]),_:2},1032,["color"])]),_:2},1024)]),_:1},8,["disabled","color","thumbColor","trackFillColor","step","min","max","ticks","modelValue"])]),_:1}),e.$props.playable?(E(),q(k,{key:0,disabled:e.$props.disabled,modelValue:e.playing,"onClick:backward":e.onClickBackward,"onClick:forward":e.onClickForward,"onUpdate:modelValue":e.onPlayingChange},null,8,["disabled","modelValue","onClick:backward","onClick:forward","onUpdate:modelValue"])):Z("",!0)]),_:1})]),_:1})]),_:1},8,["description","hideHeader","required","disabled","label","maxWidth"])}const S=Y(me,[["render",pe]]),Zt={title:"Shared/Components/RangePicker",component:S,tags:["autodocs"],argTypes:{...x(S)}},c={args:{startDate:"now - 3d",endDate:"now",modelValue:[0,0]},render:e=>({components:{FSCol:D,FSRangePicker:S},setup(){return{args:e}},template:`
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
