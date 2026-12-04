import{af as X,r as m,c as C,Q as T,ag as Y,ah as q,aj as n,an as s,ao as E,b as i,ap as W,aq as H,am as Z}from"./iframe-Mi2eNX2m.js";import{a as x}from"./properties-Qw-O9fbT.js";import{F as D}from"./FSCol-BOD_w1bJ.js";import{F as _}from"./FSButton-AWxWEMZe.js";import{F as g}from"./FSRow-DwHOXwQy.js";import{_ as L}from"./FSSpan-BB0fkNzc.js";import{F as ee}from"./FSText-nAnQandJ.js";import{F as te,T as u,c as ae}from"./FSPlayButtons-DLpdQ8HC.js";import{F as re}from"./FSRangeSlider-D3NJRl0F.js";import{F as oe}from"./FSBaseField-hVnOEn1q.js";import{F as ne}from"./FSTermField-Dpbv2WET.js";import{u as le}from"./useDateFormat-0wJUjE-G.js";import{u as ie}from"./useDateExpression-D7Kfz9kp.js";import{u as de}from"./useBreakpoints-C_woxSra.js";import{u as se,C as O}from"./useColors-ID7wYEyi.js";import"./preload-helper-Dp1pzeXC.js";import"./css-CPtEQI-m.js";import"./FSRouterLink-rgKTqnzA.js";import"./FSIcon-y6WkFsx5.js";import"./VIcon-CALWg0qU.js";import"./color-D0eHgHfR.js";import"./size-Me_OVGVz.js";import"./FSCard-Bi3yHnRH.js";import"./VProgressCircular-BxvNHW1P.js";import"./intersectionObserver-CjPH3Pov.js";import"./useSlots-SJVUhN_d.js";import"./VSliderTrack-DQgCm5k9.js";import"./index-DzpMdIL-.js";import"./elevation-DkMsEqSF.js";import"./index-Ds3Rk0Uz.js";import"./rounded-SLYbuqW-.js";import"./VInput-FfklJrH8.js";import"./transition-Bz-WQG0V.js";import"./density-DwCNQOys.js";import"./VLabel-USvNaPl3.js";import"./FSSelectField-I0zNTr4X.js";import"./FSDialogMenu-15kfPiBA.js";import"./VDialog-C6ZvKHkL.js";import"./VOverlay-IHTCszhz.js";import"./easing-DY7PVvcf.js";import"./anchor-q-uUiDsq.js";import"./lazy-CkC6JbMR.js";import"./router-BfjfGIyX.js";import"./scopeId-BBUTI6pF.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DVzKEBXs.js";import"./VDefaultsProvider-D61k8P8W.js";import"./FSSlideGroup-CbOkHVP7.js";import"./FSButtonNextIcon-CECgl4fe.js";import"./VSlideGroup-Ojf8MK3G.js";import"./group-1Segt5IE.js";import"./VSlideGroupItem-De83fOls.js";import"./FSToggleSet-B153jJ9I.js";import"./FSWrapGroup-oKRmQDal.js";import"./FSTextField-D4hvv6fX.js";import"./useRules-C18I3UL8.js";import"./VTextField--2PEycw0.js";import"./VField-J2ehurFp.js";import"./loader-hGVh0Fuq.js";import"./VProgressLinear-CG-KPv0d.js";import"./index-KutvwFBR.js";import"./FSCheckbox-DJYKeBtY.js";import"./VCheckboxBtn-BghAVlKL.js";import"./VSelectionControl-BpvRzSPh.js";import"./FSFadeOut-BFFTSpvg.js";import"./FSLoader-Bh-xRumn.js";import"./FSRadio-HWrygArH.js";import"./VSelect-DGzIuHYC.js";import"./VList-DOtVLmS1.js";import"./border-DYxzXx1r.js";import"./variant-C74Ubfkk.js";import"./VImg-B6n46JUy.js";import"./VDivider-CIUYZiS9.js";import"./VMenu-BxHhIivw.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-Csb1dsY1.js";import"./FSDialogSubmit-kY0ayqfw.js";import"./FSDialog-CPo28q0K.js";import"./FSCalendarTwin-YmNL1nCV.js";import"./VLocaleProvider-CTLkmuqU.js";import"./VBtn-Y9b4XKRs.js";import"./position-DXF1JlLo.js";import"./FSClock-kBKXXsAm.js";import"./FSSlider-Dy4etdRv.js";import"./VSlider-DdISUctl.js";import"./FSNumberField-BJVho2aT.js";import"./FSForm-CD6mJN76.js";import"./rules-BEFElvYU.js";import"./time-D-l-SdYT.js";import"./times-CqUFey1a.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";const me=X({name:"FSRangePicker",components:{FSCol:D,FSRow:g,FSSpan:L,FSText:ee,FSTermField:ne,FSBaseField:oe,FSRangeSlider:re,FSPlayButtons:te},props:{label:{type:String,required:!1},mode:{type:String,required:!1,default:"single"},modelValue:{type:Object,required:!0},startDate:{type:String,required:!0},endDate:{type:String,required:!0},description:{type:String,required:!1,default:null},hideHeader:{type:Boolean,required:!1,default:!1},required:{type:Boolean,required:!1,default:!1},disabled:{type:Boolean,required:!1,default:!1},playable:{type:Boolean,required:!1,default:!0},stepTime:{type:Number,required:!1,default:6e4},playingStepDuration:{type:Number,required:!1,default:50},maxWidth:{type:String,required:!1,default:null}},emits:["update:modelValue","update:startDate","update:endDate"],setup(e,{emit:t,expose:F}){const{epochToShortTimeOnlyFormat:R,epochToShortDateFormat:w,epochToDayMonthShortOnly:P,epochToISO:h,epochToMonthShortTimeFormat:v}=le(),{convert:d}=ie(),{isMobileSized:k,isExtraSmall:V}=de(),{getColors:a}=se(),A=a(O.Light),p=m(!1),b=m(),l=m(d(e.startDate)),r=m(d(e.endDate)),y=C(()=>V.value?3:k.value?4:5),$=C(()=>{const o=r.value-l.value;return o<=864e5*y.value?u.Hours:o<=2592e6*y.value?u.Days:u.Months}),Q=C(()=>ae({start:l.value,end:r.value,tickCount:y.value,precision:$.value})),B=()=>{l.value=d(e.startDate),r.value=d(e.endDate)},G=o=>{p.value=o},J=()=>{const o=e.modelValue[1]-e.modelValue[0];t("update:modelValue",[l.value,l.value+o])},K=()=>{const o=e.modelValue[1]-e.modelValue[0];t("update:modelValue",[r.value-o,r.value])};return T([()=>e.startDate,()=>e.endDate,()=>e.modelValue],()=>{(e.modelValue[0]<l.value||e.modelValue[1]>r.value)&&t("update:modelValue",[l.value,r.value])},{immediate:!0}),T([()=>e.startDate,()=>e.endDate],()=>{B()},{immediate:!0}),T(p,o=>{if(!o&&b.value){clearInterval(b.value);return}b.value=setInterval(()=>{e.modelValue[0]+e.stepTime<=r.value&&e.modelValue[1]+e.stepTime<=r.value?t("update:modelValue",[e.modelValue[0]+e.stepTime,e.modelValue[1]+e.stepTime]):p.value=!1},e.playingStepDuration)}),F({refresh:B}),{ticks:Q,playing:p,ColorEnum:O,lightColors:A,endTimestamp:r,TimePrecision:u,tickPrecision:$,startTimestamp:l,epochToISO:h,onPlayingChange:G,onClickForward:K,onClickBackward:J,epochToShortDateFormat:w,epochToShortTimeOnlyFormat:R,epochToDayMonthShortOnly:P,epochToMonthShortTimeFormat:v}}});function pe(e,t,F,R,w,P){const h=s("FSTermField"),v=s("FSText"),d=s("FSRangeSlider"),k=s("FSPlayButtons"),V=s("FSBaseField");return E(),q(V,{description:e.$props.description,hideHeader:e.$props.hideHeader,required:e.$props.required,disabled:e.$props.disabled,label:e.$props.label,maxWidth:e.$props.maxWidth},{default:n(()=>[i(g,{align:"bottom-center",gap:"32px"},{default:n(()=>[i(h,{width:"430px",label:e.$tr("ui.instant-picker.analyze-period","Analyze Period"),startDate:e.$props.startDate,endDate:e.$props.endDate,disabled:e.$props.disabled,"onUpdate:startDate":t[0]||(t[0]=a=>e.$emit("update:startDate",a)),"onUpdate:endDate":t[1]||(t[1]=a=>e.$emit("update:endDate",a))},null,8,["label","startDate","endDate","disabled"]),i(g,{padding:"0 0 2px 0",align:"center-center"},{default:n(()=>[i(D,null,{default:n(()=>[i(d,{minWidth:"min(300px, 90vw)",disabled:e.$props.disabled,color:e.ColorEnum.Light,thumbColor:e.ColorEnum.Primary,trackFillColor:e.ColorEnum.Primary,trackSize:8,"thumb-label":"always",step:e.$props.stepTime,min:e.startTimestamp,max:e.endTimestamp,hideHeader:!0,maxWidth:null,ticks:e.ticks,showTicks:"always",modelValue:e.$props.modelValue,"onUpdate:modelValue":t[2]||(t[2]=a=>e.$emit("update:modelValue",a))},{"thumb-label":n(({modelValue:a})=>[i(L,{font:"text-overline"},{default:n(()=>[W(H(e.epochToMonthShortTimeFormat(a)),1)]),_:2},1024)]),"tick-label":n(({tick:a})=>[i(g,null,{default:n(()=>[i(v,{color:e.lightColors.dark,font:"text-overline"},{default:n(()=>[W(H(e.tickPrecision===e.TimePrecision.Hours?e.epochToShortTimeOnlyFormat(a.value):e.epochToDayMonthShortOnly(a.value)),1)]),_:2},1032,["color"])]),_:2},1024)]),_:1},8,["disabled","color","thumbColor","trackFillColor","step","min","max","ticks","modelValue"])]),_:1}),e.$props.playable?(E(),q(k,{key:0,disabled:e.$props.disabled,modelValue:e.playing,"onClick:backward":e.onClickBackward,"onClick:forward":e.onClickForward,"onUpdate:modelValue":e.onPlayingChange},null,8,["disabled","modelValue","onClick:backward","onClick:forward","onUpdate:modelValue"])):Z("",!0)]),_:1})]),_:1})]),_:1},8,["description","hideHeader","required","disabled","label","maxWidth"])}const S=Y(me,[["render",pe]]),Zt={title:"Shared/Components/RangePicker",component:S,tags:["autodocs"],argTypes:{...x(S)}},c={args:{startDate:"now - 3d",endDate:"now",modelValue:[0,0]},render:e=>({components:{FSCol:D,FSRangePicker:S},setup(){return{args:e}},template:`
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
}`,...(U=(N=c.parameters)==null?void 0:N.docs)==null?void 0:U.source}}};var z,I,j;f.parameters={...f.parameters,docs:{...(z=f.parameters)==null?void 0:z.docs,source:{originalSource:`{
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
}`,...(j=(I=f.parameters)==null?void 0:I.docs)==null?void 0:j.source}}};export{c as Default,f as WithRefresh,xt as __namedExportsOrder,Zt as default};
