import{af as X,r as p,c as y,Q as C,ag as Y,ah as I,aj as o,an as d,ao as R,b as n,ap as U,aq as W,am as Z}from"./iframe-Mi2eNX2m.js";import{F as D}from"./FSCol-BOD_w1bJ.js";import{F as x}from"./FSButton-AWxWEMZe.js";import{F as g}from"./FSRow-DwHOXwQy.js";import{_ as j}from"./FSSpan-BB0fkNzc.js";import{F as _}from"./FSText-nAnQandJ.js";import{F as ee}from"./FSSlider-Dy4etdRv.js";import{F as te,T as u,c as ae}from"./FSPlayButtons-DLpdQ8HC.js";import{F as re}from"./FSBaseField-hVnOEn1q.js";import{F as oe}from"./FSTermField-Dpbv2WET.js";import{u as ne}from"./useDateFormat-0wJUjE-G.js";import{u as le}from"./useDateExpression-D7Kfz9kp.js";import{u as ie}from"./useBreakpoints-C_woxSra.js";import{u as se,C as E}from"./useColors-ID7wYEyi.js";import"./preload-helper-Dp1pzeXC.js";import"./css-CPtEQI-m.js";import"./FSRouterLink-rgKTqnzA.js";import"./FSIcon-y6WkFsx5.js";import"./VIcon-CALWg0qU.js";import"./color-D0eHgHfR.js";import"./size-Me_OVGVz.js";import"./FSCard-Bi3yHnRH.js";import"./VProgressCircular-BxvNHW1P.js";import"./intersectionObserver-CjPH3Pov.js";import"./useSlots-SJVUhN_d.js";import"./VSlider-DdISUctl.js";import"./VSliderTrack-DQgCm5k9.js";import"./index-DzpMdIL-.js";import"./elevation-DkMsEqSF.js";import"./index-Ds3Rk0Uz.js";import"./rounded-SLYbuqW-.js";import"./VInput-FfklJrH8.js";import"./transition-Bz-WQG0V.js";import"./density-DwCNQOys.js";import"./VLabel-USvNaPl3.js";import"./FSSelectField-I0zNTr4X.js";import"./FSDialogMenu-15kfPiBA.js";import"./VDialog-C6ZvKHkL.js";import"./VOverlay-IHTCszhz.js";import"./easing-DY7PVvcf.js";import"./anchor-q-uUiDsq.js";import"./lazy-CkC6JbMR.js";import"./router-BfjfGIyX.js";import"./scopeId-BBUTI6pF.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DVzKEBXs.js";import"./VDefaultsProvider-D61k8P8W.js";import"./FSSlideGroup-CbOkHVP7.js";import"./FSButtonNextIcon-CECgl4fe.js";import"./VSlideGroup-Ojf8MK3G.js";import"./group-1Segt5IE.js";import"./VSlideGroupItem-De83fOls.js";import"./FSToggleSet-B153jJ9I.js";import"./FSWrapGroup-oKRmQDal.js";import"./FSTextField-D4hvv6fX.js";import"./useRules-C18I3UL8.js";import"./VTextField--2PEycw0.js";import"./VField-J2ehurFp.js";import"./loader-hGVh0Fuq.js";import"./VProgressLinear-CG-KPv0d.js";import"./index-KutvwFBR.js";import"./FSCheckbox-DJYKeBtY.js";import"./VCheckboxBtn-BghAVlKL.js";import"./VSelectionControl-BpvRzSPh.js";import"./FSFadeOut-BFFTSpvg.js";import"./FSLoader-Bh-xRumn.js";import"./FSRadio-HWrygArH.js";import"./VSelect-DGzIuHYC.js";import"./VList-DOtVLmS1.js";import"./border-DYxzXx1r.js";import"./variant-C74Ubfkk.js";import"./VImg-B6n46JUy.js";import"./VDivider-CIUYZiS9.js";import"./VMenu-BxHhIivw.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-Csb1dsY1.js";import"./FSDialogSubmit-kY0ayqfw.js";import"./FSDialog-CPo28q0K.js";import"./FSCalendarTwin-YmNL1nCV.js";import"./VLocaleProvider-CTLkmuqU.js";import"./VBtn-Y9b4XKRs.js";import"./position-DXF1JlLo.js";import"./FSClock-kBKXXsAm.js";import"./FSNumberField-BJVho2aT.js";import"./FSForm-CD6mJN76.js";import"./rules-BEFElvYU.js";import"./time-D-l-SdYT.js";import"./times-CqUFey1a.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";const de=X({name:"FSInstantPicker",components:{FSCol:D,FSRow:g,FSSpan:j,FSText:_,FSSlider:ee,FSTermField:oe,FSBaseField:re,FSPlayButtons:te},props:{label:{type:String,required:!1},modelValue:{type:Number,required:!1},startDate:{type:String,required:!0},endDate:{type:String,required:!0},description:{type:String,required:!1,default:null},hideHeader:{type:Boolean,required:!1,default:!1},required:{type:Boolean,required:!1,default:!1},disabled:{type:Boolean,required:!1,default:!1},playable:{type:Boolean,required:!1,default:!0},stepTime:{type:Number,required:!1,default:6e4},playingStepDuration:{type:Number,required:!1,default:50},maxWidth:{type:String,required:!1,default:null}},emits:["update:modelValue","update:startDate","update:endDate"],setup(e,{emit:t,expose:S}){const{epochToShortTimeOnlyFormat:w,epochToShortDateFormat:$,epochToDayMonthShortOnly:P,epochToISO:F,epochToMonthShortTimeFormat:h}=ne(),{convert:l}=le(),{isMobileSized:v,isExtraSmall:k}=ie(),{getColors:a}=se(),A=a(E.Light),m=p(!1),V=p(),i=p(l(e.startDate)),r=p(l(e.endDate)),b=y(()=>k.value?3:v.value?4:5),B=y(()=>{const s=r.value-i.value;return s<=864e5*b.value?u.Hours:s<=2592e6*b.value?u.Days:u.Months}),Q=y(()=>ae({start:i.value,end:r.value,tickCount:b.value,precision:B.value})),q=()=>{i.value=l(e.startDate),r.value=l(e.endDate)},G=s=>{m.value=s},J=()=>{t("update:modelValue",i.value)},K=()=>{t("update:modelValue",r.value)};return C([()=>e.startDate,()=>e.endDate,()=>e.modelValue],()=>{(!e.modelValue||e.modelValue<i.value||e.modelValue>r.value)&&t("update:modelValue",r.value)},{immediate:!0}),C([()=>e.startDate,()=>e.endDate],()=>{q()},{immediate:!0}),C(m,s=>{!s&&V.value?clearInterval(V.value):V.value=setInterval(()=>{e.modelValue&&e.modelValue+e.stepTime<=r.value?t("update:modelValue",e.modelValue+e.stepTime):(t("update:modelValue",r.value),m.value=!1)},e.playingStepDuration)}),S({refresh:q}),{ticks:Q,playing:m,ColorEnum:E,lightColors:A,endTimestamp:r,TimePrecision:u,tickPrecision:B,startTimestamp:i,epochToISO:F,onPlayingChange:G,onClickForward:K,onClickBackward:J,epochToShortDateFormat:$,epochToShortTimeOnlyFormat:w,epochToDayMonthShortOnly:P,epochToMonthShortTimeFormat:h}}});function pe(e,t,S,w,$,P){const F=d("FSTermField"),h=d("FSText"),l=d("FSSlider"),v=d("FSPlayButtons"),k=d("FSBaseField");return R(),I(k,{description:e.$props.description,hideHeader:e.$props.hideHeader,required:e.$props.required,disabled:e.$props.disabled,label:e.$props.label,maxWidth:e.$props.maxWidth},{default:o(()=>[n(g,{align:"bottom-center",gap:"32px"},{default:o(()=>[n(F,{width:"430px",label:e.$tr("ui.instant-picker.analyze-period","Analyze Period"),startDate:e.$props.startDate,endDate:e.$props.endDate,disabled:e.$props.disabled,"onUpdate:startDate":t[0]||(t[0]=a=>e.$emit("update:startDate",a)),"onUpdate:endDate":t[1]||(t[1]=a=>e.$emit("update:endDate",a))},null,8,["label","startDate","endDate","disabled"]),n(g,{padding:"0 0 2px 0",align:"center-center"},{default:o(()=>[n(D,null,{default:o(()=>[n(l,{minWidth:"min(300px, 90vw)",disabled:e.$props.disabled,color:e.ColorEnum.Light,thumbColor:e.ColorEnum.Primary,trackSize:8,"thumb-label":"always",step:e.$props.stepTime,min:e.startTimestamp,max:e.endTimestamp,hideHeader:!0,maxWidth:null,ticks:e.ticks,showTicks:"always",modelValue:e.$props.modelValue,"onUpdate:modelValue":t[2]||(t[2]=a=>e.$emit("update:modelValue",a))},{"thumb-label":o(({modelValue:a})=>[n(j,{font:"text-overline"},{default:o(()=>[U(W(e.epochToMonthShortTimeFormat(a)),1)]),_:2},1024)]),"tick-label":o(({tick:a})=>[n(g,null,{default:o(()=>[n(h,{color:e.lightColors.dark,font:"text-overline"},{default:o(()=>[U(W(e.tickPrecision===e.TimePrecision.Hours?e.epochToShortTimeOnlyFormat(a.value):e.epochToDayMonthShortOnly(a.value)),1)]),_:2},1032,["color"])]),_:2},1024)]),_:1},8,["disabled","color","thumbColor","step","min","max","ticks","modelValue"])]),_:1}),e.$props.playable?(R(),I(v,{key:0,disabled:e.$props.disabled,modelValue:e.playing,"onClick:backward":e.onClickBackward,"onClick:forward":e.onClickForward,"onUpdate:modelValue":e.onPlayingChange},null,8,["disabled","modelValue","onClick:backward","onClick:forward","onUpdate:modelValue"])):Z("",!0)]),_:1})]),_:1})]),_:1},8,["description","hideHeader","required","disabled","label","maxWidth"])}const T=Y(de,[["render",pe]]),Kt={title:"Shared/Components/InstantPicker",component:T,tags:["autodocs"],argTypes:{"onUpdate:startDate":{action:"update:startDate"},"onUpdate:endDate":{action:"update:endDate"},"onUpdate:modelValue":{action:"update:modelValue"}}},c={args:{startDate:"now - 3d",endDate:"now",modelValue:0},render:e=>({components:{FSCol:D,FSInstantPicker:T},setup(){return{args:e}},template:`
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
    `})},f={args:{startDate:"now - 3d",endDate:"now",modelValue:0},render:e=>({components:{FSCol:D,FSInstantPicker:T,FSButton:x},setup(){const t=p(null);return{args:e,pickerRef:t,refresh:()=>{t.value&&t.value.refresh()}}},template:`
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
