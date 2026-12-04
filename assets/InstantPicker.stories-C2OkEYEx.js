import{ad as X,r as m,c as y,Q as C,ae as Y,af as I,ah as o,al as d,am as R,b as n,an as U,ao as W,ak as Z}from"./iframe-DGrE3sco.js";import{F as g}from"./FSCol-B4lut_Yk.js";import{F as x}from"./FSButton-CtM9feb2.js";import{F as D}from"./FSRow-Ccnaq1UN.js";import{_ as A}from"./FSSpan-C9ZQ8dZv.js";import{F as _}from"./FSText-DPNvdYH1.js";import{F as ee}from"./FSSlider-S7W-i-QA.js";import{F as te,T as u,c as ae}from"./FSPlayButtons-BXuOLMVS.js";import{F as re}from"./FSBaseField-D_dO2cBO.js";import{F as oe}from"./FSTermField-D5f1IvuD.js";import{u as ne}from"./useDateFormat-CYd3a6J5.js";import{u as le}from"./useDateExpression-C5-KQK9t.js";import{u as ie}from"./useBreakpoints-ShZ6aliv.js";import{u as se,C as E}from"./useColors-aktergZq.js";import"./preload-helper-Dp1pzeXC.js";import"./css-Bz4_iJT-.js";import"./FSRouterLink-BA5iOh5w.js";import"./FSIcon-CR-ALsl0.js";import"./VIcon-B6Rfdn3W.js";import"./color-DsfGJZ6Z.js";import"./size-DTposuRR.js";import"./FSCard-BNvHxZT9.js";import"./VProgressCircular-DMX7k46v.js";import"./intersectionObserver-R5_4huu0.js";import"./useSlots-C5a0tuM-.js";import"./VSlider-DNyxm2Jb.js";import"./VSliderTrack-CH1WBGze.js";import"./index-CWwdxThY.js";import"./elevation-B7lIuU2x.js";import"./index-BzPQW7Tv.js";import"./rounded-D6dLEKrX.js";import"./VInput-CmJbNFlQ.js";import"./transition-lEJicoeG.js";import"./density-DyGLdfAA.js";import"./VLabel-DEzKMAP_.js";import"./FSSelectField-F6QFEtYi.js";import"./FSDialogMenu-DTBUaer_.js";import"./VDialog-DtImvBTD.js";import"./VOverlay-Cnb4h0O1.js";import"./easing-DY7PVvcf.js";import"./anchor-DhP_U-tY.js";import"./lazy-DWM--laN.js";import"./router-_AjY-pdN.js";import"./scopeId-Daeg8USE.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DayDqd7v.js";import"./VDefaultsProvider-DUeChZyb.js";import"./FSSlideGroup-4ok6jlZD.js";import"./FSButtonNextIcon-DNnEGI8p.js";import"./VSlideGroup-BCMsx4se.js";import"./group-nORMLEI4.js";import"./VSlideGroupItem-BvmhvPWw.js";import"./FSToggleSet-CmbH95c0.js";import"./FSWrapGroup-BxqswMh2.js";import"./FSTextField-BMvfRZ8P.js";import"./useRules-C5gkZ8R5.js";import"./VTextField-YwKa6Hf1.js";import"./VField-wPiBzKt3.js";import"./loader-C9-5g6D5.js";import"./VProgressLinear-C-aZ_95_.js";import"./index-CWr6aFMC.js";import"./FSCheckbox-CgqEEmTd.js";import"./VCheckboxBtn-BYMn3TcE.js";import"./VSelectionControl-C6Fjdpdq.js";import"./FSFadeOut-jZUJ09kn.js";import"./FSLoader-ofnKdx29.js";import"./FSRadio-Bt4hkpco.js";import"./VSelect-D0yZjIPx.js";import"./VList-vGoe1JmS.js";import"./border-blijoKr6.js";import"./variant-Bl43epWL.js";import"./VImg-DHf39lJ6.js";import"./VDivider-BeWeXihX.js";import"./VMenu-CxaS74po.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-EesZvXvy.js";import"./FSDialogSubmit-q3DmFIPs.js";import"./FSDialog-D_H5ZYs3.js";import"./FSCalendarTwin-JO53KVk3.js";import"./VLocaleProvider-CIbt6mYz.js";import"./VBtn-BA26REih.js";import"./position-D11EMko2.js";import"./FSClock-bcY-h7Z9.js";import"./FSNumberField-7BX5Fk22.js";import"./FSForm-Bb3Mul8W.js";import"./rules-CJh0hIj2.js";import"./time-CewNuAye.js";import"./times-CqUFey1a.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";const de=X({name:"FSInstantPicker",components:{FSCol:g,FSRow:D,FSSpan:A,FSText:_,FSSlider:ee,FSTermField:oe,FSBaseField:re,FSPlayButtons:te},props:{label:{type:String,required:!1},modelValue:{type:Number,required:!1},startDate:{type:String,required:!0},endDate:{type:String,required:!0},description:{type:String,required:!1,default:null},hideHeader:{type:Boolean,required:!1,default:!1},required:{type:Boolean,required:!1,default:!1},disabled:{type:Boolean,required:!1,default:!1},playable:{type:Boolean,required:!1,default:!0},stepTime:{type:Number,required:!1,default:6e4},playingStepDuration:{type:Number,required:!1,default:50},maxWidth:{type:String,required:!1,default:null}},emits:["update:modelValue","update:startDate","update:endDate"],setup(e,{emit:t,expose:S}){const{epochToShortTimeOnlyFormat:w,epochToShortDateFormat:$,epochToDayMonthShortOnly:P,epochToISO:F,epochToMonthShortTimeFormat:h}=ne(),{convert:l}=le(),{isMobileSized:v,isExtraSmall:k}=ie(),{getColors:a}=se(),Q=a(E.Light),p=m(!1),V=m(),i=m(l(e.startDate)),r=m(l(e.endDate)),b=y(()=>k.value?3:v.value?4:5),B=y(()=>{const s=r.value-i.value;return s<=864e5*b.value?u.Hours:s<=2592e6*b.value?u.Days:u.Months}),j=y(()=>ae({start:i.value,end:r.value,tickCount:b.value,precision:B.value})),q=()=>{i.value=l(e.startDate),r.value=l(e.endDate)},G=s=>{p.value=s},J=()=>{t("update:modelValue",i.value)},K=()=>{t("update:modelValue",r.value)};return C([()=>e.startDate,()=>e.endDate,()=>e.modelValue],()=>{(!e.modelValue||e.modelValue<i.value||e.modelValue>r.value)&&t("update:modelValue",r.value)},{immediate:!0}),C([()=>e.startDate,()=>e.endDate],()=>{q()},{immediate:!0}),C(p,s=>{!s&&V.value?clearInterval(V.value):V.value=setInterval(()=>{e.modelValue&&e.modelValue+e.stepTime<=r.value?t("update:modelValue",e.modelValue+e.stepTime):(t("update:modelValue",r.value),p.value=!1)},e.playingStepDuration)}),S({refresh:q}),{ticks:j,playing:p,ColorEnum:E,lightColors:Q,endTimestamp:r,TimePrecision:u,tickPrecision:B,startTimestamp:i,epochToISO:F,onPlayingChange:G,onClickForward:K,onClickBackward:J,epochToShortDateFormat:$,epochToShortTimeOnlyFormat:w,epochToDayMonthShortOnly:P,epochToMonthShortTimeFormat:h}}});function me(e,t,S,w,$,P){const F=d("FSTermField"),h=d("FSText"),l=d("FSSlider"),v=d("FSPlayButtons"),k=d("FSBaseField");return R(),I(k,{description:e.$props.description,hideHeader:e.$props.hideHeader,required:e.$props.required,disabled:e.$props.disabled,label:e.$props.label,maxWidth:e.$props.maxWidth},{default:o(()=>[n(D,{align:"bottom-center",gap:"32px"},{default:o(()=>[n(F,{width:"430px",label:e.$tr("ui.instant-picker.analyze-period","Analyze Period"),startDate:e.$props.startDate,endDate:e.$props.endDate,disabled:e.$props.disabled,"onUpdate:startDate":t[0]||(t[0]=a=>e.$emit("update:startDate",a)),"onUpdate:endDate":t[1]||(t[1]=a=>e.$emit("update:endDate",a))},null,8,["label","startDate","endDate","disabled"]),n(D,{padding:"0 0 2px 0",align:"center-center"},{default:o(()=>[n(g,null,{default:o(()=>[n(l,{minWidth:"min(300px, 90vw)",disabled:e.$props.disabled,color:e.ColorEnum.Light,thumbColor:e.ColorEnum.Primary,trackSize:8,"thumb-label":"always",step:e.$props.stepTime,min:e.startTimestamp,max:e.endTimestamp,hideHeader:!0,maxWidth:null,ticks:e.ticks,showTicks:"always",modelValue:e.$props.modelValue,"onUpdate:modelValue":t[2]||(t[2]=a=>e.$emit("update:modelValue",a))},{"thumb-label":o(({modelValue:a})=>[n(A,{font:"text-overline"},{default:o(()=>[U(W(e.epochToMonthShortTimeFormat(a)),1)]),_:2},1024)]),"tick-label":o(({tick:a})=>[n(D,null,{default:o(()=>[n(h,{color:e.lightColors.dark,font:"text-overline"},{default:o(()=>[U(W(e.tickPrecision===e.TimePrecision.Hours?e.epochToShortTimeOnlyFormat(a.value):e.epochToDayMonthShortOnly(a.value)),1)]),_:2},1032,["color"])]),_:2},1024)]),_:1},8,["disabled","color","thumbColor","step","min","max","ticks","modelValue"])]),_:1}),e.$props.playable?(R(),I(v,{key:0,disabled:e.$props.disabled,modelValue:e.playing,"onClick:backward":e.onClickBackward,"onClick:forward":e.onClickForward,"onUpdate:modelValue":e.onPlayingChange},null,8,["disabled","modelValue","onClick:backward","onClick:forward","onUpdate:modelValue"])):Z("",!0)]),_:1})]),_:1})]),_:1},8,["description","hideHeader","required","disabled","label","maxWidth"])}const T=Y(de,[["render",me]]),Kt={title:"Shared/Components/InstantPicker",component:T,tags:["autodocs"],argTypes:{"onUpdate:startDate":{action:"update:startDate"},"onUpdate:endDate":{action:"update:endDate"},"onUpdate:modelValue":{action:"update:modelValue"}}},c={args:{startDate:"now - 3d",endDate:"now",modelValue:0},render:e=>({components:{FSCol:g,FSInstantPicker:T},setup(){return{args:e}},template:`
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
