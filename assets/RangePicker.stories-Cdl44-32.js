import{ag as j,r as u,c as C,R as w,ay as se,ah as A,ai as D,ak as s,ao as b,b as d,ap as U,aq as q,an as E,B as de,s as ue}from"./iframe-BjKqRKjf.js";import{_ as K,T as g,c as me,s as pe,f as ce}from"./FSPlayButtons-D2T7fKN6.js";import{a as fe}from"./properties-Bh9z9y1n.js";import{F as c}from"./FSCol-CCdNWctZ.js";import{_ as Y}from"./FSButton-C7hepGYw.js";import{_ as y}from"./FSRow-db5Savue.js";import{_ as J}from"./FSSpan-CptWd6s3.js";import{_ as Q}from"./FSText-59EQn7HA.js";import{F as X}from"./FSRangeSlider-BnnRcDkU.js";import{_ as Z}from"./FSBaseField-DhCOOgo7.js";import{F as x}from"./FSTermField--t5iGqAe.js";import{u as ge}from"./useDateFormat-k403Fmas.js";import{u as ve}from"./useDateExpression-ZBRrohlx.js";import{u as Se}from"./useBreakpoints-DAjHR5jx.js";import{u as he,C as W}from"./useColors-8Q79w0Aq.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIcon-DiTzNv1a.js";import"./css-CxSVYPaV.js";import"./VIcon-BFBF-o8D.js";import"./color-DQV-D7Li.js";import"./size-Dz1OuoDj.js";import"./FSCard-QsgI82m7.js";import"./FSRouterLink-DR1lI0mp.js";import"./VProgressCircular-BM9FaBBs.js";import"./intersectionObserver-CnXGshdi.js";import"./attrs-MHE5gvkP.js";import"./useSlots-_VsQYTYt.js";import"./VSliderTrack-DppscXrT.js";import"./index-DLxzKD-b.js";import"./elevation-hXkfG4lr.js";import"./index-7YoCBqbs.js";import"./rounded-ClhruRe4.js";import"./VInput-CHGPHqv7.js";import"./transition-DYJ_HvHG.js";import"./density-DFlYXXFG.js";import"./VLabel-CFp-shOv.js";import"./FSSelectField-FLZbni0Y.js";import"./FSDialogMenu-0RgV_d43.js";import"./VDialog-BLv1Vj66.js";import"./VOverlay-hGfTeV9J.js";import"./easing-DY7PVvcf.js";import"./anchor-yCZ_Od4W.js";import"./lazy-nedrOgTl.js";import"./router-r_MgOrPY.js";import"./scopeId-Dw-daf99.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C2nmxwe8.js";import"./VDefaultsProvider-p-48zu_S.js";import"./FSSlideGroup-CYz0MAee.js";import"./FSButtonNextIcon-CT3FvmZ0.js";import"./VSlideGroup-gFlpt_9Z.js";import"./group-B6tWHnpc.js";import"./VSlideGroupItem-CzNvuByq.js";import"./FSToggleSet-OnPsv24d.js";import"./FSWrapGroup-ygtgCwxo.js";import"./FSTextField-pnRmGB5F.js";import"./useRules-DJ48aKeo.js";import"./VTextField-Brq70SAH.js";import"./VField-Cj8DvyzI.js";import"./loader-CbmABDgj.js";import"./VProgressLinear-BhuvWe8g.js";import"./index-Dx9YzAaq.js";import"./FSCheckbox-Dpwr0o8F.js";import"./VCheckboxBtn-DMPd840T.js";import"./VSelectionControl-CGZPy1gn.js";import"./FSFadeOut-rsE1CZRl.js";import"./FSLoader-DTUki_Gf.js";import"./FSRadio-aKFkhZan.js";import"./VSelect-5dwQB3qd.js";import"./VList-BbIEK9ZW.js";import"./border-DpMXtjfv.js";import"./variant-KYUdknnb.js";import"./VImg-C0lXfi3g.js";import"./VMenu-DdrBH4Pw.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-ChdScjgr.js";import"./FSDialogSubmit-BiOBXk9O.js";import"./FSDialog-CILIKuF_.js";import"./FSCalendarTwin-UP-qlgRg.js";import"./VLocaleProvider-CaHGK8Xi.js";import"./VBtn-BbH5Jp1C.js";import"./position-BGJ0qUhx.js";import"./FSClock-CyUm5QJp.js";import"./FSSlider-Bqnaun93.js";import"./VSlider-D-owhK2m.js";import"./FSNumberField-C_8MF1PI.js";import"./props-CkbQL5BV.js";import"./useCompositeValue-BG_rJNUC.js";import"./FSForm-DdjKxDAd.js";import"./rules-CAloxzh3.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-BsLgJyQW.js";import"./times-CqUFey1a.js";import"./startOfDay-C4pDH4rb.js";const ke=j({name:"FSRangePicker",components:{FSCol:c,FSRow:y,FSSpan:J,FSText:Q,FSTermField:x,FSBaseField:Z,FSRangeSlider:X,FSPlayButtons:K},props:{label:{type:String,required:!1},mode:{type:String,required:!1,default:"single"},modelValue:{type:Object,required:!0},startDate:{type:String,required:!1,default:null},endDate:{type:String,required:!1,default:null},description:{type:String,required:!1,default:null},hideHeader:{type:Boolean,required:!1,default:!1},required:{type:Boolean,required:!1,default:!1},disabled:{type:Boolean,required:!1,default:!1},playable:{type:Boolean,required:!1,default:!0},stepTime:{type:Number,required:!1,default:6e4},playingStepDuration:{type:Number,required:!1,default:50},maxWidth:{type:String,required:!1,default:null}},emits:["update:modelValue","update:startDate","update:endDate"],setup(e,{emit:t,expose:o}){const{epochToShortTimeOnlyFormat:l,epochToShortDateFormat:m,epochToDayMonthShortOnly:r,epochToISO:n,epochToMonthShortTimeFormat:_}=ge(),{convert:R}=ve(),{isMobileSized:ee,isExtraSmall:te}=Se(),{getColors:ae}=he(),ne=ae(W.Light),f=u(!1),F=u(),T=()=>e.startDate==null||e.endDate==null?null:{start:R(e.startDate),end:R(e.endDate)},a=u(T()),V=C(()=>te.value?3:ee.value?4:5),P=C(()=>{const i=a.value==null?0:a.value.end-a.value.start;return i<=864e5*V.value?g.Hours:i<=2592e6*V.value?g.Days:g.Months}),re=C(()=>a.value==null?[]:me({start:a.value.start,end:a.value.end,tickCount:V.value,precision:P.value})),B=()=>{a.value=T()},oe=i=>{f.value=i},le=()=>{const i=e.modelValue[1]-e.modelValue[0];a.value!=null&&t("update:modelValue",[a.value.start,a.value.start+i])},ie=()=>{const i=e.modelValue[1]-e.modelValue[0];a.value!=null&&t("update:modelValue",[a.value.end-i,a.value.end])};return w([()=>e.startDate,()=>e.endDate,()=>e.modelValue],()=>{a.value!=null&&(e.modelValue[0]<a.value.start||e.modelValue[1]>a.value.end)&&t("update:modelValue",[a.value.start,a.value.end])},{immediate:!0}),w([()=>e.startDate,()=>e.endDate],()=>{B()},{immediate:!0}),w(f,i=>{clearInterval(F.value),i&&(F.value=setInterval(()=>{a.value!=null&&e.modelValue[0]+e.stepTime<=a.value.end&&e.modelValue[1]+e.stepTime<=a.value.end?t("update:modelValue",[e.modelValue[0]+e.stepTime,e.modelValue[1]+e.stepTime]):f.value=!1},e.playingStepDuration))}),se(()=>{clearInterval(F.value)}),o({refresh:B}),{props:e,ticks:re,playing:f,ColorEnum:W,lightColors:ne,bounds:a,TimePrecision:g,tickPrecision:P,epochToISO:n,onPlayingChange:oe,onClickForward:ie,onClickBackward:le,epochToShortDateFormat:m,epochToShortTimeOnlyFormat:l,epochToDayMonthShortOnly:r,epochToMonthShortTimeFormat:_}}});function De(e,t,o,l,m,r){return b(),D(Z,{description:e.props.description,hideHeader:e.props.hideHeader,required:e.props.required,disabled:e.props.disabled,label:e.props.label,maxWidth:e.props.maxWidth},{default:s(()=>[d(y,{align:"bottom-center",gap:"32px"},{default:s(()=>[d(x,{width:"430px",label:e.$tr("ui.instant-picker.analyze-period","Analyze Period"),startDate:e.props.startDate,endDate:e.props.endDate,disabled:e.props.disabled,"onUpdate:startDate":t[0]||(t[0]=n=>e.$emit("update:startDate",n)),"onUpdate:endDate":t[1]||(t[1]=n=>e.$emit("update:endDate",n))},null,8,["label","startDate","endDate","disabled"]),e.bounds?(b(),D(y,{key:0,padding:"0 0 2px 0",align:"center-center"},{default:s(()=>[d(c,null,{default:s(()=>[d(X,{minWidth:"min(300px, 90vw)",disabled:e.props.disabled,color:e.ColorEnum.Light,thumbColor:e.ColorEnum.Primary,trackFillColor:e.ColorEnum.Primary,trackSize:8,"thumb-label":"always",step:e.props.stepTime,min:e.bounds.start,max:e.bounds.end,hideHeader:!0,maxWidth:null,ticks:e.ticks,showTicks:"always",modelValue:e.props.modelValue,"onUpdate:modelValue":t[2]||(t[2]=n=>e.$emit("update:modelValue",n))},{"thumb-label":s(({modelValue:n})=>[d(J,{font:"text-overline"},{default:s(()=>[U(q(e.epochToMonthShortTimeFormat(n)),1)]),_:2},1024)]),"tick-label":s(({tick:n})=>[d(y,null,{default:s(()=>[d(Q,{color:e.lightColors.dark,font:"text-overline"},{default:s(()=>[U(q(e.tickPrecision===e.TimePrecision.Hours?e.epochToShortTimeOnlyFormat(n.value):e.epochToDayMonthShortOnly(n.value)),1)]),_:2},1032,["color"])]),_:2},1024)]),_:1},8,["disabled","color","thumbColor","trackFillColor","step","min","max","ticks","modelValue"])]),_:1}),e.props.playable?(b(),D(K,{key:0,disabled:e.props.disabled,modelValue:e.playing,"onClick:backward":e.onClickBackward,"onClick:forward":e.onClickForward,"onUpdate:modelValue":e.onPlayingChange},null,8,["disabled","modelValue","onClick:backward","onClick:forward","onUpdate:modelValue"])):E("",!0)]),_:1})):E("",!0)]),_:1})]),_:1},8,["description","hideHeader","required","disabled","label","maxWidth"])}const p=A(ke,[["render",De]]),be=j({name:"RangePickerWithRefresh",setup(){const e=u("now - 3d"),t=u("now"),o=u([0,0]),l=u(null);return{endDate:t,modelValue:o,pickerRef:l,refresh:()=>{var r;(r=l.value)==null||r.refresh()},startDate:e}}});function ye(e,t,o,l,m,r){return b(),D(c,{gap:"20px"},{default:s(()=>[d(p,{ref:"pickerRef",modelValue:e.modelValue,"onUpdate:modelValue":t[0]||(t[0]=n=>e.modelValue=n),"start-date":e.startDate,"onUpdate:startDate":t[1]||(t[1]=n=>e.startDate=n),"end-date":e.endDate,"onUpdate:endDate":t[2]||(t[2]=n=>e.endDate=n)},null,8,["modelValue","start-date","end-date"]),d(Y,{onClick:e.refresh,label:e.$tr("ui.examples.refresh","Refresh")},null,8,["onClick","label"])]),_:1})}const Fe=A(be,[["render",ye]]),Ve=`<template>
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
`;ue();const{expect:v,fn:Ce,waitFor:we}=__STORYBOOK_MODULE_TEST__,fa={title:"Shared/Components/RangePicker",component:p,args:{startDate:"now - 3d",endDate:"now",modelValue:[0,0]},tags:["autodocs"],argTypes:{...fe(p)}},S={render:e=>({components:{FSCol:c,FSRangePicker:p},setup(){return{args:e}},template:`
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
    `})},h={render:()=>de(Fe),parameters:{controls:{disable:!0},docs:{source:{code:Ve}}}},k={args:{startDate:"now - 3d",endDate:"now",modelValue:[0,0],"onUpdate:modelValue":Ce()},render:e=>({components:{FSButton:Y,FSCol:c,FSRangePicker:p},setup(){const t=u(!0),o=Date.now()-72*3600*1e3+3600*1e3,l=u([o,o+3600*1e3]);return{args:e,visible:t,value:l,onUpdate:r=>{l.value=r,e["onUpdate:modelValue"](r)}}},template:`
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
      </FSCol>`}),play:async({canvas:e,canvasElement:t,userEvent:o,args:l})=>{const m=pe();await o.click(await ce(t)),await we(()=>v(l["onUpdate:modelValue"]).toHaveBeenCalled()),await o.click(e.getByRole("button",{name:"Hide"}));const{started:r,stopped:n}=m.timers();await v(r.length).toBeGreaterThan(0),await v(n).toEqual(v.arrayContaining(r)),m.restore()}},ga=["Default","WithRefresh","StopsPlayingWhenUnmounted"];var $,O,H;S.parameters={...S.parameters,docs:{...($=S.parameters)==null?void 0:$.docs,source:{originalSource:`{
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
}`,...(N=(I=h.parameters)==null?void 0:I.docs)==null?void 0:N.source}}};var z,L,G;k.parameters={...k.parameters,docs:{...(z=k.parameters)==null?void 0:z.docs,source:{originalSource:`{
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
}`,...(G=(L=k.parameters)==null?void 0:L.docs)==null?void 0:G.source}}};export{S as Default,k as StopsPlayingWhenUnmounted,h as WithRefresh,ga as __namedExportsOrder,fa as default};
