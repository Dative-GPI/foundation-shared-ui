import{ad as X,r as m,c as y,Q as C,ae as Y,af as I,ah as o,al as d,am as R,b as n,an as U,ao as W,ak as Z}from"./iframe-BA_5j3Yx.js";import{F as g}from"./FSCol-DsQBcOF1.js";import{F as x}from"./FSButton-KNHNJCt6.js";import{F as D}from"./FSRow-DXg4tkDj.js";import{_ as A}from"./FSSpan-B4FaiMu-.js";import{F as _}from"./FSText-D7oq31NB.js";import{F as ee}from"./FSSlider-TVZ6Ng-I.js";import{F as te,T as u,c as ae}from"./FSPlayButtons-Bnp3yfPv.js";import{F as re}from"./FSBaseField-BqsZ3yfA.js";import{F as oe}from"./FSTermField-BDGKExs_.js";import{u as ne}from"./useDateFormat-CSG9dFK0.js";import{u as le}from"./useDateExpression-Br8dPthW.js";import{u as ie}from"./useBreakpoints-D9vy3l3Y.js";import{u as se,C as E}from"./useColors-DoMEMiiA.js";import"./preload-helper-Dp1pzeXC.js";import"./css-BG3pk8St.js";import"./FSRouterLink-BYy7ekAH.js";import"./FSIcon-VHWSg40z.js";import"./VIcon-cOSes0AN.js";import"./color-D0naL10Y.js";import"./size-CIMC8sfB.js";import"./FSCard-lj7OQw6v.js";import"./VProgressCircular-C_aG1KR6.js";import"./intersectionObserver-BPbDnlb2.js";import"./useSlots-198ZAz2t.js";import"./VSlider-rdjvjGsf.js";import"./VSliderTrack-BW8mjQu6.js";import"./index-BKzF_qPE.js";import"./elevation-ElXkXt10.js";import"./index-CMzvHKHp.js";import"./rounded-FgSGa9rN.js";import"./VInput-PIBurckS.js";import"./transition-D8CuXEPr.js";import"./density-CwoznOpw.js";import"./VLabel-ClZrJ-dm.js";import"./FSSelectField-DrCtlwnq.js";import"./FSDialogMenu-BgQ2Rglg.js";import"./VDialog-C4B9kc5o.js";import"./VOverlay-CRZbzWX5.js";import"./easing-DY7PVvcf.js";import"./anchor-BH1qGRT6.js";import"./lazy-ChmA0NFJ.js";import"./router-DZE3r695.js";import"./scopeId-DoDtofjg.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DRNlfdWm.js";import"./VDefaultsProvider-B9PItuzT.js";import"./FSSlideGroup-COLyeAiC.js";import"./FSButtonNextIcon-CtpdBpVC.js";import"./VSlideGroup-BLW3G-H1.js";import"./group-DfpjW3zB.js";import"./VSlideGroupItem-LwcG536P.js";import"./FSToggleSet-CrmvYCAB.js";import"./FSWrapGroup-VVMRxZQ6.js";import"./FSTextField-CfNRjohq.js";import"./useRules-ilGMijOd.js";import"./VTextField-9mVyUoo_.js";import"./VField-D-JQiGZd.js";import"./loader-N-DgLuGw.js";import"./VProgressLinear-5SaN0y5Y.js";import"./index-B8NMjeEA.js";import"./FSCheckbox-f3s3G2KI.js";import"./VCheckboxBtn-CMcM03Ph.js";import"./VSelectionControl-0IHuryyM.js";import"./FSFadeOut-D_aY6XOv.js";import"./FSLoader-B5BUhDEP.js";import"./FSRadio-gHQ-ylu4.js";import"./VSelect-6cULGaKs.js";import"./VList-BtsohZTT.js";import"./border-ehC9FR05.js";import"./variant-D0RrrqNC.js";import"./VImg-NchEJ6yF.js";import"./VDivider-B8gh4fHe.js";import"./VMenu-uGQ08lLr.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-EK6lutlp.js";import"./FSDialogSubmit-DX7v-bQC.js";import"./FSDialog-DDis1LZv.js";import"./FSCalendarTwin-BOAFgm4B.js";import"./VLocaleProvider-DXqXwWLA.js";import"./VBtn-D-LhJ3dz.js";import"./position-DEQ_0uLx.js";import"./FSClock-BWfeZ-3A.js";import"./FSNumberField-DJOlcFaK.js";import"./FSForm-BW20bAAP.js";import"./rules-D0fAihRB.js";import"./time-Bx5qGCzd.js";import"./times-CqUFey1a.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";const de=X({name:"FSInstantPicker",components:{FSCol:g,FSRow:D,FSSpan:A,FSText:_,FSSlider:ee,FSTermField:oe,FSBaseField:re,FSPlayButtons:te},props:{label:{type:String,required:!1},modelValue:{type:Number,required:!1},startDate:{type:String,required:!0},endDate:{type:String,required:!0},description:{type:String,required:!1,default:null},hideHeader:{type:Boolean,required:!1,default:!1},required:{type:Boolean,required:!1,default:!1},disabled:{type:Boolean,required:!1,default:!1},playable:{type:Boolean,required:!1,default:!0},stepTime:{type:Number,required:!1,default:6e4},playingStepDuration:{type:Number,required:!1,default:50},maxWidth:{type:String,required:!1,default:null}},emits:["update:modelValue","update:startDate","update:endDate"],setup(e,{emit:t,expose:S}){const{epochToShortTimeOnlyFormat:w,epochToShortDateFormat:$,epochToDayMonthShortOnly:P,epochToISO:F,epochToMonthShortTimeFormat:h}=ne(),{convert:l}=le(),{isMobileSized:v,isExtraSmall:k}=ie(),{getColors:a}=se(),Q=a(E.Light),p=m(!1),V=m(),i=m(l(e.startDate)),r=m(l(e.endDate)),b=y(()=>k.value?3:v.value?4:5),B=y(()=>{const s=r.value-i.value;return s<=864e5*b.value?u.Hours:s<=2592e6*b.value?u.Days:u.Months}),j=y(()=>ae({start:i.value,end:r.value,tickCount:b.value,precision:B.value})),q=()=>{i.value=l(e.startDate),r.value=l(e.endDate)},G=s=>{p.value=s},J=()=>{t("update:modelValue",i.value)},K=()=>{t("update:modelValue",r.value)};return C([()=>e.startDate,()=>e.endDate,()=>e.modelValue],()=>{(!e.modelValue||e.modelValue<i.value||e.modelValue>r.value)&&t("update:modelValue",r.value)},{immediate:!0}),C([()=>e.startDate,()=>e.endDate],()=>{q()},{immediate:!0}),C(p,s=>{!s&&V.value?clearInterval(V.value):V.value=setInterval(()=>{e.modelValue&&e.modelValue+e.stepTime<=r.value?t("update:modelValue",e.modelValue+e.stepTime):(t("update:modelValue",r.value),p.value=!1)},e.playingStepDuration)}),S({refresh:q}),{ticks:j,playing:p,ColorEnum:E,lightColors:Q,endTimestamp:r,TimePrecision:u,tickPrecision:B,startTimestamp:i,epochToISO:F,onPlayingChange:G,onClickForward:K,onClickBackward:J,epochToShortDateFormat:$,epochToShortTimeOnlyFormat:w,epochToDayMonthShortOnly:P,epochToMonthShortTimeFormat:h}}});function me(e,t,S,w,$,P){const F=d("FSTermField"),h=d("FSText"),l=d("FSSlider"),v=d("FSPlayButtons"),k=d("FSBaseField");return R(),I(k,{description:e.$props.description,hideHeader:e.$props.hideHeader,required:e.$props.required,disabled:e.$props.disabled,label:e.$props.label,maxWidth:e.$props.maxWidth},{default:o(()=>[n(D,{align:"bottom-center",gap:"32px"},{default:o(()=>[n(F,{width:"430px",label:e.$tr("ui.instant-picker.analyze-period","Analyze Period"),startDate:e.$props.startDate,endDate:e.$props.endDate,disabled:e.$props.disabled,"onUpdate:startDate":t[0]||(t[0]=a=>e.$emit("update:startDate",a)),"onUpdate:endDate":t[1]||(t[1]=a=>e.$emit("update:endDate",a))},null,8,["label","startDate","endDate","disabled"]),n(D,{padding:"0 0 2px 0",align:"center-center"},{default:o(()=>[n(g,null,{default:o(()=>[n(l,{minWidth:"min(300px, 90vw)",disabled:e.$props.disabled,color:e.ColorEnum.Light,thumbColor:e.ColorEnum.Primary,trackSize:8,"thumb-label":"always",step:e.$props.stepTime,min:e.startTimestamp,max:e.endTimestamp,hideHeader:!0,maxWidth:null,ticks:e.ticks,showTicks:"always",modelValue:e.$props.modelValue,"onUpdate:modelValue":t[2]||(t[2]=a=>e.$emit("update:modelValue",a))},{"thumb-label":o(({modelValue:a})=>[n(A,{font:"text-overline"},{default:o(()=>[U(W(e.epochToMonthShortTimeFormat(a)),1)]),_:2},1024)]),"tick-label":o(({tick:a})=>[n(D,null,{default:o(()=>[n(h,{color:e.lightColors.dark,font:"text-overline"},{default:o(()=>[U(W(e.tickPrecision===e.TimePrecision.Hours?e.epochToShortTimeOnlyFormat(a.value):e.epochToDayMonthShortOnly(a.value)),1)]),_:2},1032,["color"])]),_:2},1024)]),_:1},8,["disabled","color","thumbColor","step","min","max","ticks","modelValue"])]),_:1}),e.$props.playable?(R(),I(v,{key:0,disabled:e.$props.disabled,modelValue:e.playing,"onClick:backward":e.onClickBackward,"onClick:forward":e.onClickForward,"onUpdate:modelValue":e.onPlayingChange},null,8,["disabled","modelValue","onClick:backward","onClick:forward","onUpdate:modelValue"])):Z("",!0)]),_:1})]),_:1})]),_:1},8,["description","hideHeader","required","disabled","label","maxWidth"])}const T=Y(de,[["render",me]]),Kt={title:"Shared/Components/InstantPicker",component:T,tags:["autodocs"],argTypes:{"onUpdate:startDate":{action:"update:startDate"},"onUpdate:endDate":{action:"update:endDate"},"onUpdate:modelValue":{action:"update:modelValue"}}},c={args:{startDate:"now - 3d",endDate:"now",modelValue:0},render:e=>({components:{FSCol:g,FSInstantPicker:T},setup(){return{args:e}},template:`
      <FSCol
        gap="20px"
      >
        <FSInstantPicker
          v-bind="args"
          v-model="args.modelValue"
          v-model:start-date="args.startDate"
          v-model:end-date="args.endDate"
          @update:startDate="args['update:startDate']"
          @update:endDate="args['update:endDate']"
          @update:modelValue="args['update:modelValue']"
        />
      </FSCol>
    `})},f={args:{startDate:"now - 3d",endDate:"now",modelValue:0},render:e=>({components:{FSCol:g,FSInstantPicker:T,FSButton:x},setup(){const t=m(null);return{args:e,pickerRef:t,refresh:()=>{t.value&&t.value.refresh()}}},template:`
      <FSCol
        gap="20px"
      >
        <FSInstantPicker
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
    `})},Xt=["Default","WithRefresh"];var H,M,N;c.parameters={...c.parameters,docs:{...(H=c.parameters)==null?void 0:H.docs,source:{originalSource:`{
  args: {
    startDate: 'now - 3d',
    endDate: 'now',
    modelValue: 0,
  },
  render: (args) => ({
    components: { FSCol, FSInstantPicker },
    setup() {
      return { args };
    },
    template: \`
      <FSCol
        gap="20px"
      >
        <FSInstantPicker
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
}`,...(N=(M=c.parameters)==null?void 0:M.docs)==null?void 0:N.source}}};var O,z,L;f.parameters={...f.parameters,docs:{...(O=f.parameters)==null?void 0:O.docs,source:{originalSource:`{
  args: {
    startDate: 'now - 3d',
    endDate: 'now',
    modelValue: 0,
  },
  render: (args) => ({
    components: { FSCol, FSInstantPicker, FSButton },
    setup() {
      const pickerRef= ref<typeof FSInstantPicker | null>(null);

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
        <FSInstantPicker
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
}`,...(L=(z=f.parameters)==null?void 0:z.docs)==null?void 0:L.source}}};export{c as Default,f as WithRefresh,Xt as __namedExportsOrder,Kt as default};
