import{ah as K,r as m,c as C,K as w,aD as se,am as j,an as k,ap as s,at as b,b as d,au as U,av as q,as as E,B as de,s as me}from"./iframe-Bg2LHfbk.js";import{_ as A,T as g,c as ue,s as pe,f as ce}from"./FSPlayButtons-C0ESyl51.js";import{a as fe}from"./properties-BMq2UD_t.js";import{F as c}from"./FSCol-B-fQlsqm.js";import{_ as Y}from"./FSButton-IOjgFtgv.js";import{_ as y}from"./FSRow-BXcZH9Yg.js";import{_ as J}from"./FSSpan-CHn65PXH.js";import{_ as Q}from"./FSText-BrIEZV9y.js";import{F as X}from"./FSRangeSlider-Fngvdnlt.js";import{_ as Z}from"./FSBaseField-Dmhu1o2Y.js";import{F as x}from"./FSTermField-B1kNBM37.js";import{u as ge}from"./useDateFormat-DDJQ0alO.js";import{u as ve}from"./useDateExpression-BjY0FIiP.js";import{u as Se}from"./useBreakpoints-BxP3qh29.js";import{u as he,C as W}from"./useColors-D9zcCcLj.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIcon-DgVXcX6T.js";import"./css-FmQSOGkq.js";import"./VIcon-Cyg6lLFJ.js";import"./color-DBZ401Qc.js";import"./size-BcjBLUuf.js";import"./FSCard-BnBuM8J3.js";import"./FSRouterLink-K3jD-Apa.js";import"./VProgressCircular-CX-ksFPS.js";import"./intersectionObserver-CfzksODW.js";import"./attrs-MHE5gvkP.js";import"./useSlots-BY5ciB7c.js";import"./useTextFonts-s_LcCzLB.js";import"./VSliderTrack-DpWjNbvb.js";import"./index-BL6Fe43C.js";import"./elevation-xB319f6L.js";import"./index-CDQf8tef.js";import"./rounded-uxzZ7CDI.js";import"./VInput-Aamkoi3v.js";import"./transition-C5t6RN5C.js";import"./density-DbeSM5FU.js";import"./VLabel-Bf3QwykE.js";import"./useRules-CuMqfMco.js";import"./FSSelectField-ntV3IPNK.js";import"./FSDialogMenu-BfHY41PK.js";import"./VDialog-s5PH2yIz.js";import"./VOverlay-DA8SJlpx.js";import"./easing-DY7PVvcf.js";import"./anchor-DE1dbtGr.js";import"./lazy-BkR7gRkd.js";import"./router-D1oVUHuh.js";import"./scopeId-DrXc3xPE.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CyPpdojl.js";import"./VDefaultsProvider-CdMpZFiy.js";import"./FSSlideGroup-mYGFmBNc.js";import"./FSButtonNextIcon-DHWZaopS.js";import"./VSlideGroup-BVFpSSpR.js";import"./group-CsIgG3wi.js";import"./VSlideGroupItem-Cyd3XMu6.js";import"./FSToggleSet-DB14Vr_5.js";import"./FSWrapGroup-Dwja3nYn.js";import"./FSTextField-BzW_7zut.js";import"./VTextField-DG1HdYMr.js";import"./VField-BRM9DguZ.js";import"./loader-DlUsJnP1.js";import"./VProgressLinear-C0UuMv6j.js";import"./index-CeMmhNdC.js";import"./FSCheckbox-CuBZTVlv.js";import"./VCheckboxBtn-Dr6xaTJw.js";import"./VSelectionControl-D-0TZaGQ.js";import"./FSFadeOut-D4dDLL3V.js";import"./FSLoader-BsUUol5X.js";import"./FSRadio-CFaiaPrZ.js";import"./VSelect-g9gcISAN.js";import"./VList-DwVBH2Es.js";import"./border-CHyTgpqB.js";import"./variant-D_dPUd-D.js";import"./VImg-B8O2Rfkt.js";import"./VMenu-BDO7gyAa.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-BzxvHb_l.js";import"./FSDialogSubmit-37HDLdkX.js";import"./FSDialog-C8chxlPe.js";import"./FSForm-CBB3SCc_.js";import"./FSCalendarTwin-DVDFtZez.js";import"./VLocaleProvider-Clgs69p7.js";import"./VBtn-BJCouO8G.js";import"./position-Dk_ryqf2.js";import"./FSClock-CwPxHymK.js";import"./FSSlider-qxZjdioU.js";import"./VSlider-B7iR5_Om.js";import"./useConfirmEdit-Cvw6vQDZ.js";import"./FSNumberField-CA6ozon0.js";import"./props-CkbQL5BV.js";import"./useCompositeValue-CfDRRp-I.js";import"./rules-C9TjJmeU.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-CX5f5Sgd.js";import"./times-CqUFey1a.js";import"./startOfDay-C4pDH4rb.js";const De=K({name:"FSRangePicker",components:{FSCol:c,FSRow:y,FSSpan:J,FSText:Q,FSTermField:x,FSBaseField:Z,FSRangeSlider:X,FSPlayButtons:A},props:{label:{type:String,required:!1},mode:{type:String,required:!1,default:"single"},modelValue:{type:Object,required:!0},startDate:{type:String,required:!1,default:null},endDate:{type:String,required:!1,default:null},description:{type:String,required:!1,default:null},hideHeader:{type:Boolean,required:!1,default:!1},required:{type:Boolean,required:!1,default:!1},disabled:{type:Boolean,required:!1,default:!1},playable:{type:Boolean,required:!1,default:!0},stepTime:{type:Number,required:!1,default:6e4},playingStepDuration:{type:Number,required:!1,default:50},maxWidth:{type:String,required:!1,default:null}},emits:["update:modelValue","update:startDate","update:endDate"],setup(e,{emit:t,expose:o}){const{epochToShortTimeOnlyFormat:l,epochToShortDateFormat:u,epochToDayMonthShortOnly:r,epochToISO:n,epochToMonthShortTimeFormat:_}=ge(),{convert:R}=ve(),{isMobileSized:ee,isExtraSmall:te}=Se(),{getColors:ae}=he(),ne=ae(W.Light),f=m(!1),F=m(),T=()=>e.startDate==null||e.endDate==null?null:{start:R(e.startDate),end:R(e.endDate)},a=m(T()),V=C(()=>te.value?3:ee.value?4:5),P=C(()=>{const i=a.value==null?0:a.value.end-a.value.start;return i<=864e5*V.value?g.Hours:i<=2592e6*V.value?g.Days:g.Months}),re=C(()=>a.value==null?[]:ue({start:a.value.start,end:a.value.end,tickCount:V.value,precision:P.value})),B=()=>{a.value=T()},oe=i=>{f.value=i},le=()=>{const i=e.modelValue[1]-e.modelValue[0];a.value!=null&&t("update:modelValue",[a.value.start,a.value.start+i])},ie=()=>{const i=e.modelValue[1]-e.modelValue[0];a.value!=null&&t("update:modelValue",[a.value.end-i,a.value.end])};return w([()=>e.startDate,()=>e.endDate,()=>e.modelValue],()=>{a.value!=null&&(e.modelValue[0]<a.value.start||e.modelValue[1]>a.value.end)&&t("update:modelValue",[a.value.start,a.value.end])},{immediate:!0}),w([()=>e.startDate,()=>e.endDate],()=>{B()},{immediate:!0}),w(f,i=>{clearInterval(F.value),i&&(F.value=setInterval(()=>{a.value!=null&&e.modelValue[0]+e.stepTime<=a.value.end&&e.modelValue[1]+e.stepTime<=a.value.end?t("update:modelValue",[e.modelValue[0]+e.stepTime,e.modelValue[1]+e.stepTime]):f.value=!1},e.playingStepDuration))}),se(()=>{clearInterval(F.value)}),o({refresh:B}),{props:e,ticks:re,playing:f,ColorEnum:W,lightColors:ne,bounds:a,TimePrecision:g,tickPrecision:P,epochToISO:n,onPlayingChange:oe,onClickForward:ie,onClickBackward:le,epochToShortDateFormat:u,epochToShortTimeOnlyFormat:l,epochToDayMonthShortOnly:r,epochToMonthShortTimeFormat:_}}});function ke(e,t,o,l,u,r){return b(),k(Z,{description:e.props.description,hideHeader:e.props.hideHeader,required:e.props.required,disabled:e.props.disabled,label:e.props.label,maxWidth:e.props.maxWidth},{default:s(()=>[d(y,{align:"bottom-center",gap:"32px"},{default:s(()=>[d(x,{width:"430px",label:e.$tr("ui.instant-picker.analyze-period","Analyze Period"),startDate:e.props.startDate,endDate:e.props.endDate,disabled:e.props.disabled,"onUpdate:startDate":t[0]||(t[0]=n=>e.$emit("update:startDate",n)),"onUpdate:endDate":t[1]||(t[1]=n=>e.$emit("update:endDate",n))},null,8,["label","startDate","endDate","disabled"]),e.bounds?(b(),k(y,{key:0,padding:"0 0 2px 0",align:"center-center"},{default:s(()=>[d(c,null,{default:s(()=>[d(X,{minWidth:"min(300px, 90vw)",disabled:e.props.disabled,color:e.ColorEnum.Light,thumbColor:e.ColorEnum.Primary,trackFillColor:e.ColorEnum.Primary,trackSize:8,"thumb-label":"always",step:e.props.stepTime,min:e.bounds.start,max:e.bounds.end,hideHeader:!0,maxWidth:null,ticks:e.ticks,showTicks:"always",modelValue:e.props.modelValue,"onUpdate:modelValue":t[2]||(t[2]=n=>e.$emit("update:modelValue",n))},{"thumb-label":s(({modelValue:n})=>[d(J,{font:"text-overline"},{default:s(()=>[U(q(e.epochToMonthShortTimeFormat(n)),1)]),_:2},1024)]),"tick-label":s(({tick:n})=>[d(y,null,{default:s(()=>[d(Q,{color:e.lightColors.dark,font:"text-overline"},{default:s(()=>[U(q(e.tickPrecision===e.TimePrecision.Hours?e.epochToShortTimeOnlyFormat(n.value):e.epochToDayMonthShortOnly(n.value)),1)]),_:2},1032,["color"])]),_:2},1024)]),_:1},8,["disabled","color","thumbColor","trackFillColor","step","min","max","ticks","modelValue"])]),_:1}),e.props.playable?(b(),k(A,{key:0,disabled:e.props.disabled,modelValue:e.playing,"onClick:backward":e.onClickBackward,"onClick:forward":e.onClickForward,"onUpdate:modelValue":e.onPlayingChange},null,8,["disabled","modelValue","onClick:backward","onClick:forward","onUpdate:modelValue"])):E("",!0)]),_:1})):E("",!0)]),_:1})]),_:1},8,["description","hideHeader","required","disabled","label","maxWidth"])}const p=j(De,[["render",ke]]),be=K({name:"RangePickerWithRefresh",setup(){const e=m("now - 3d"),t=m("now"),o=m([0,0]),l=m(null);return{endDate:t,modelValue:o,pickerRef:l,refresh:()=>{var r;(r=l.value)==null||r.refresh()},startDate:e}}});function ye(e,t,o,l,u,r){return b(),k(c,{gap:"20px"},{default:s(()=>[d(p,{ref:"pickerRef",modelValue:e.modelValue,"onUpdate:modelValue":t[0]||(t[0]=n=>e.modelValue=n),"start-date":e.startDate,"onUpdate:startDate":t[1]||(t[1]=n=>e.startDate=n),"end-date":e.endDate,"onUpdate:endDate":t[2]||(t[2]=n=>e.endDate=n)},null,8,["modelValue","start-date","end-date"]),d(Y,{onClick:e.refresh,label:e.$tr("ui.examples.refresh","Refresh")},null,8,["onClick","label"])]),_:1})}const Fe=j(be,[["render",ye]]),Ve=`<template>
  <FSCol
    gap="20px"
  >
    <FSRangePicker
      ref="pickerRef"
      v-model="modelValue"
      v-model:start-date="startDate"
      v-model:end-date="endDate"
    />
    <FSButton
      @click="refresh"
      :label="$tr('ui.examples.refresh', 'Refresh')"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import type FSRangePicker from "@dative-gpi/foundation-shared-components/components/FSRangePicker.vue";

export default defineComponent({
  name: "RangePickerWithRefresh",
  setup() {
    const startDate = ref("now - 3d");
    const endDate = ref("now");
    const modelValue = ref<[number, number]>([0, 0]);
    const pickerRef = ref<typeof FSRangePicker | null>(null);

    const refresh = (): void => {
      pickerRef.value?.refresh();
    };

    return {
      endDate,
      modelValue,
      pickerRef,
      refresh,
      startDate
    };
  }
});
<\/script>
`;me();const{expect:v,fn:Ce,waitFor:we}=__STORYBOOK_MODULE_TEST__,va={title:"Shared/Components/RangePicker",component:p,args:{startDate:"now - 3d",endDate:"now",modelValue:[0,0]},tags:["autodocs"],argTypes:{...fe(p)}},S={render:e=>({components:{FSCol:c,FSRangePicker:p},setup(){return{args:e}},template:`
      <FSCol
        gap="20px"
      >
        <FSRangePicker
          v-bind="args"
          v-model="args.modelValue"
          v-model:start-date="args.startDate"
          v-model:end-date="args.endDate"
        />
      </FSCol>
    `})},h={render:()=>de(Fe),parameters:{controls:{disable:!0},docs:{source:{code:Ve}}}},D={args:{startDate:"now - 3d",endDate:"now",modelValue:[0,0],"onUpdate:modelValue":Ce()},render:e=>({components:{FSButton:Y,FSCol:c,FSRangePicker:p},setup(){const t=m(!0),o=Date.now()-72*3600*1e3+3600*1e3,l=m([o,o+3600*1e3]);return{args:e,visible:t,value:l,onUpdate:r=>{l.value=r,e["onUpdate:modelValue"](r)}}},template:`
      <FSCol>
        <FSButton label="Hide" @click="visible = false" />
        <FSRangePicker
          v-if="visible"
          :startDate="args.startDate"
          :endDate="args.endDate"
          :stepTime="3600000"
          :playingStepDuration="50"
          :modelValue="value"
          @update:modelValue="onUpdate"
        />
      </FSCol>`}),play:async({canvas:e,canvasElement:t,userEvent:o,args:l})=>{const u=pe();await o.click(await ce(t)),await we(()=>v(l["onUpdate:modelValue"]).toHaveBeenCalled()),await o.click(e.getByRole("button",{name:"Hide"}));const{started:r,stopped:n}=u.timers();await v(r.length).toBeGreaterThan(0),await v(n).toEqual(v.arrayContaining(r)),u.restore()}},Sa=["Default","WithRefresh","StopsPlayingWhenUnmounted"];var $,O,H;S.parameters={...S.parameters,docs:{...($=S.parameters)==null?void 0:$.docs,source:{originalSource:`{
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
        />
      </FSCol>
    \`
  }),
}`,...(H=(O=S.parameters)==null?void 0:O.docs)==null?void 0:H.source}}};var M,I,N;h.parameters={...h.parameters,docs:{...(M=h.parameters)==null?void 0:M.docs,source:{originalSource:`{
  render: () => h(RangePickerWithRefresh),
  parameters: { controls: { disable: true }, docs: { source: { code: RangePickerWithRefreshSource } } }
}`,...(N=(I=h.parameters)==null?void 0:I.docs)==null?void 0:N.source}}};var z,L,G;D.parameters={...D.parameters,docs:{...(z=D.parameters)==null?void 0:z.docs,source:{originalSource:`{
  args: {
    startDate: "now - 3d",
    endDate: "now",
    modelValue: [0, 0],
    "onUpdate:modelValue": fn()
  },
  render: (args) => ({
    components: { FSButton, FSCol, FSRangePicker },
    setup() {
      const visible = ref(true);
      const start = Date.now() - 3 * 24 * 3600 * 1000 + 3600 * 1000;
      const value = ref<[number, number]>([start, start + 3600 * 1000]);
      const onUpdate = (next: [number, number]) => {
        value.value = next;
        args["onUpdate:modelValue"]!(next);
      };
      return { args, visible, value, onUpdate };
    },
    template: \`
      <FSCol>
        <FSButton label="Hide" @click="visible = false" />
        <FSRangePicker
          v-if="visible"
          :startDate="args.startDate"
          :endDate="args.endDate"
          :stepTime="3600000"
          :playingStepDuration="50"
          :modelValue="value"
          @update:modelValue="onUpdate"
        />
      </FSCol>\`
  }),
  // Vue ignore un emit après démontage : la fuite ne se voit pas dans les events, seulement
  // dans le minuteur, qui continuerait de tourner. On vérifie donc qu'il est arrêté.
  play: async ({ canvas, canvasElement, userEvent, args }) => {
    const playback = spyOnPlayback();
    await userEvent.click(await findPlayButton(canvasElement));
    await waitFor(() => expect(args["onUpdate:modelValue"]).toHaveBeenCalled());

    await userEvent.click(canvas.getByRole("button", { name: "Hide" }));
    const { started, stopped } = playback.timers();
    await expect(started.length).toBeGreaterThan(0);
    await expect(stopped).toEqual(expect.arrayContaining(started));
    playback.restore();
  }
}`,...(G=(L=D.parameters)==null?void 0:L.docs)==null?void 0:G.source}}};export{S as Default,D as StopsPlayingWhenUnmounted,h as WithRefresh,Sa as __namedExportsOrder,va as default};
