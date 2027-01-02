import{ah as K,r as p,c as C,K as w,aD as ie,am as A,an as g,ap as l,at as k,b as d,au as I,av as R,as as q,B as de,s as pe}from"./iframe-DMYeYGUI.js";import{_ as Y,T as f,c as ue,s as me,f as ce}from"./FSPlayButtons-BJUWPt-l.js";import{F as c}from"./FSCol-BAoOJJGY.js";import{_ as j}from"./FSButton-ByS4w4re.js";import{_ as b}from"./FSRow-C_o03QhH.js";import{_ as J}from"./FSSpan-x0yq0j6-.js";import{_ as Q}from"./FSText-DtkbyUf5.js";import{_ as X}from"./FSSlider-QFz1fMXj.js";import{_ as Z}from"./FSBaseField-B_yJFUU3.js";import{F as _}from"./FSTermField-KAwIQOz2.js";import{u as fe}from"./useDateFormat-Co9FU49c.js";import{u as ve}from"./useDateExpression-DU9osEeX.js";import{u as Se}from"./useBreakpoints-BF_J-0dC.js";import{u as he,C as W}from"./useColors-DPZe6YlA.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIcon-BOJAtHr8.js";import"./css-BLbJ5VdS.js";import"./VIcon-BdErpwYE.js";import"./color-pvObJoDH.js";import"./size-CWiToH8d.js";import"./FSCard-BT4pBvj7.js";import"./FSRouterLink-BAtKjC-j.js";import"./VProgressCircular-tUgnyFMv.js";import"./intersectionObserver-CPraYNp9.js";import"./attrs-MHE5gvkP.js";import"./useSlots-B3T6hWKP.js";import"./useTextFonts-Ct4rkgZa.js";import"./VSlider-BfI8PZxw.js";import"./VSliderTrack-CypMNOIj.js";import"./index-CpWU_abl.js";import"./elevation-yPmQR0yC.js";import"./index-BSYlTBKE.js";import"./rounded-BH-_3Qwa.js";import"./VInput-DZksS4DW.js";import"./transition-DgG61vSp.js";import"./density-bXHmPrqM.js";import"./VLabel-A79vZljK.js";import"./useRules-C1gKk26w.js";import"./FSSelectField-BVcvOcSk.js";import"./FSDialogMenu-CEwevAbt.js";import"./VDialog-DGvQS_6q.js";import"./VOverlay-BU23YekE.js";import"./easing-DY7PVvcf.js";import"./anchor-BY-X7c2p.js";import"./lazy-BMi9WkTF.js";import"./router-DbTamx6a.js";import"./scopeId-DKvIwVra.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-BwFOtVkb.js";import"./VDefaultsProvider-Cyb3hRku.js";import"./FSSlideGroup-DQMZPUqQ.js";import"./FSButtonNextIcon-DK23asq4.js";import"./VSlideGroup-trmmPi5N.js";import"./group-wHAUaqiu.js";import"./VSlideGroupItem-GjbaJINH.js";import"./FSToggleSet-C0Aunw5S.js";import"./FSWrapGroup-DaM_tMpK.js";import"./FSTextField-BtIgteeK.js";import"./VTextField-CDFGwWVn.js";import"./VField-JoPUEgRG.js";import"./loader-S--ZLSFc.js";import"./VProgressLinear-DNccTdjZ.js";import"./index-ChzSqQ1s.js";import"./FSCheckbox-YALrUOol.js";import"./VCheckboxBtn-yqYqXgdS.js";import"./VSelectionControl-JffH0eCp.js";import"./FSFadeOut-jxmk5c1m.js";import"./FSLoader-CQtu96Rq.js";import"./FSRadio--Zbjwd4D.js";import"./VSelect-D1_2wJq0.js";import"./VList-FIqIgGLx.js";import"./border-BD0_9vYZ.js";import"./variant-B6DrS7vZ.js";import"./VImg-DJXOUpAT.js";import"./VMenu-DfmMXha7.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-DsU6s4VO.js";import"./FSDialogSubmit-B0vmZR-d.js";import"./FSDialog-BQj-A4NX.js";import"./FSForm-BtHZTrGa.js";import"./FSCalendarTwin-M-3_FPVJ.js";import"./VLocaleProvider-abnOcVIS.js";import"./VBtn-CrDp_ciy.js";import"./position-DfA27yTV.js";import"./FSClock-CKuIs4r5.js";import"./useConfirmEdit-BL0KTe--.js";import"./FSNumberField-Diw_qVkF.js";import"./props-CkbQL5BV.js";import"./useCompositeValue-yre2O-YH.js";import"./rules-BL1-4wYM.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-fh2McBJh.js";import"./times-CqUFey1a.js";import"./startOfDay-C4pDH4rb.js";const De=K({name:"FSInstantPicker",components:{FSCol:c,FSRow:b,FSSpan:J,FSText:Q,FSSlider:X,FSTermField:_,FSBaseField:Z,FSPlayButtons:Y},props:{label:{type:String,required:!1},modelValue:{type:Number,required:!1},startDate:{type:String,required:!1,default:null},endDate:{type:String,required:!1,default:null},description:{type:String,required:!1,default:null},hideHeader:{type:Boolean,required:!1,default:!1},required:{type:Boolean,required:!1,default:!1},disabled:{type:Boolean,required:!1,default:!1},playable:{type:Boolean,required:!1,default:!0},stepTime:{type:Number,required:!1,default:6e4},playingStepDuration:{type:Number,required:!1,default:50},maxWidth:{type:String,required:!1,default:null}},emits:["update:modelValue","update:startDate","update:endDate"],setup(e,{emit:t,expose:o}){const{epochToShortTimeOnlyFormat:s,epochToShortDateFormat:r,epochToDayMonthShortOnly:i,epochToISO:a,epochToMonthShortTimeFormat:x}=fe(),{convert:P}=ve(),{isMobileSized:ee,isExtraSmall:te}=Se(),{getColors:ae}=he(),ne=ae(W.Light),m=p(!1),F=p(),T=()=>e.startDate==null||e.endDate==null?null:{start:P(e.startDate),end:P(e.endDate)},n=p(T()),V=C(()=>te.value?3:ee.value?4:5),B=C(()=>{const u=n.value==null?0:n.value.end-n.value.start;return u<=864e5*V.value?f.Hours:u<=2592e6*V.value?f.Days:f.Months}),oe=C(()=>n.value==null?[]:ue({start:n.value.start,end:n.value.end,tickCount:V.value,precision:B.value})),U=()=>{n.value=T()},re=u=>{m.value=u},le=()=>{n.value!=null&&t("update:modelValue",n.value.start)},se=()=>{n.value!=null&&t("update:modelValue",n.value.end)};return w([()=>e.startDate,()=>e.endDate,()=>e.modelValue],()=>{n.value!=null&&(!e.modelValue||e.modelValue<n.value.start||e.modelValue>n.value.end)&&t("update:modelValue",n.value.end)},{immediate:!0}),w([()=>e.startDate,()=>e.endDate],()=>{U()},{immediate:!0}),w(m,u=>{clearInterval(F.value),u&&(F.value=setInterval(()=>{n.value==null?m.value=!1:e.modelValue&&e.modelValue+e.stepTime<=n.value.end?t("update:modelValue",e.modelValue+e.stepTime):(t("update:modelValue",n.value.end),m.value=!1)},e.playingStepDuration))}),ie(()=>{clearInterval(F.value)}),o({refresh:U}),{props:e,ticks:oe,playing:m,ColorEnum:W,lightColors:ne,bounds:n,TimePrecision:f,tickPrecision:B,epochToISO:a,onPlayingChange:re,onClickForward:se,onClickBackward:le,epochToShortDateFormat:r,epochToShortTimeOnlyFormat:s,epochToDayMonthShortOnly:i,epochToMonthShortTimeFormat:x}}});function ge(e,t,o,s,r,i){return k(),g(Z,{description:e.props.description,hideHeader:e.props.hideHeader,required:e.props.required,disabled:e.props.disabled,label:e.props.label,maxWidth:e.props.maxWidth},{default:l(()=>[d(b,{align:"bottom-center",gap:"32px"},{default:l(()=>[d(_,{width:"430px",label:e.$tr("ui.instant-picker.analyze-period","Analyze Period"),startDate:e.props.startDate,endDate:e.props.endDate,disabled:e.props.disabled,"onUpdate:startDate":t[0]||(t[0]=a=>e.$emit("update:startDate",a)),"onUpdate:endDate":t[1]||(t[1]=a=>e.$emit("update:endDate",a))},null,8,["label","startDate","endDate","disabled"]),e.bounds?(k(),g(b,{key:0,padding:"0 0 2px 0",align:"center-center"},{default:l(()=>[d(c,null,{default:l(()=>[d(X,{minWidth:"min(300px, 90vw)",disabled:e.props.disabled,color:e.ColorEnum.Light,thumbColor:e.ColorEnum.Primary,trackSize:8,"thumb-label":"always",step:e.props.stepTime,min:e.bounds.start,max:e.bounds.end,hideHeader:!0,maxWidth:null,ticks:e.ticks,showTicks:"always",modelValue:e.props.modelValue,"onUpdate:modelValue":t[2]||(t[2]=a=>e.$emit("update:modelValue",a))},{"thumb-label":l(({modelValue:a})=>[d(J,{font:"text-overline"},{default:l(()=>[I(R(e.epochToMonthShortTimeFormat(a)),1)]),_:2},1024)]),"tick-label":l(({tick:a})=>[d(b,null,{default:l(()=>[d(Q,{color:e.lightColors.dark,font:"text-overline"},{default:l(()=>[I(R(e.tickPrecision===e.TimePrecision.Hours?e.epochToShortTimeOnlyFormat(a.value):e.epochToDayMonthShortOnly(a.value)),1)]),_:2},1032,["color"])]),_:2},1024)]),_:1},8,["disabled","color","thumbColor","step","min","max","ticks","modelValue"])]),_:1}),e.props.playable?(k(),g(Y,{key:0,disabled:e.props.disabled,modelValue:e.playing,"onClick:backward":e.onClickBackward,"onClick:forward":e.onClickForward,"onUpdate:modelValue":e.onPlayingChange},null,8,["disabled","modelValue","onClick:backward","onClick:forward","onUpdate:modelValue"])):q("",!0)]),_:1})):q("",!0)]),_:1})]),_:1},8,["description","hideHeader","required","disabled","label","maxWidth"])}const y=A(De,[["render",ge]]),ke=K({name:"InstantPickerWithRefresh",setup(){const e=p("now - 3d"),t=p("now"),o=p(0),s=p(null);return{endDate:t,modelValue:o,pickerRef:s,refresh:()=>{var i;(i=s.value)==null||i.refresh()},startDate:e}}});function be(e,t,o,s,r,i){return k(),g(c,{gap:"20px"},{default:l(()=>[d(y,{ref:"pickerRef",modelValue:e.modelValue,"onUpdate:modelValue":t[0]||(t[0]=a=>e.modelValue=a),"start-date":e.startDate,"onUpdate:startDate":t[1]||(t[1]=a=>e.startDate=a),"end-date":e.endDate,"onUpdate:endDate":t[2]||(t[2]=a=>e.endDate=a)},null,8,["modelValue","start-date","end-date"]),d(j,{onClick:e.refresh,label:e.$tr("ui.examples.refresh","Refresh")},null,8,["onClick","label"])]),_:1})}const ye=A(ke,[["render",be]]),Fe=`<template>
  <FSCol
    gap="20px"
  >
    <FSInstantPicker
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

import type FSInstantPicker from "@dative-gpi/foundation-shared-components/components/FSInstantPicker.vue";

export default defineComponent({
  name: "InstantPickerWithRefresh",
  setup() {
    const startDate = ref("now - 3d");
    const endDate = ref("now");
    const modelValue = ref(0);
    const pickerRef = ref<typeof FSInstantPicker | null>(null);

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
`;pe();const{expect:v,fn:Ve,waitFor:Ce}=__STORYBOOK_MODULE_TEST__,ca={title:"Shared/Components/InstantPicker",component:y,args:{startDate:"now - 3d",endDate:"now"},tags:["autodocs"],argTypes:{"onUpdate:startDate":{action:"update:startDate"},"onUpdate:endDate":{action:"update:endDate"},"onUpdate:modelValue":{action:"update:modelValue"}}},S={args:{modelValue:0},render:e=>({components:{FSCol:c,FSInstantPicker:y},setup(){return{args:e}},template:`
      <FSCol
        gap="20px"
      >
        <FSInstantPicker
          v-bind="args"
          v-model="args.modelValue"
          v-model:start-date="args.startDate"
          v-model:end-date="args.endDate"
        />
      </FSCol>
    `})},h={render:()=>de(ye),parameters:{controls:{disable:!0},docs:{source:{code:Fe}}}},D={args:{startDate:"now - 3d",endDate:"now",modelValue:0,"onUpdate:modelValue":Ve()},render:e=>({components:{FSButton:j,FSCol:c,FSInstantPicker:y},setup(){const t=p(!0),o=p(Date.now()-72*3600*1e3+3600*1e3);return{args:e,visible:t,value:o,onUpdate:r=>{o.value=r,e["onUpdate:modelValue"](r)}}},template:`
      <FSCol>
        <FSButton label="Hide" @click="visible = false" />
        <FSInstantPicker
          v-if="visible"
          :startDate="args.startDate"
          :endDate="args.endDate"
          :stepTime="3600000"
          :playingStepDuration="50"
          :modelValue="value"
          @update:modelValue="onUpdate"
        />
      </FSCol>`}),play:async({canvas:e,canvasElement:t,userEvent:o,args:s})=>{const r=me();await o.click(await ce(t)),await Ce(()=>v(s["onUpdate:modelValue"]).toHaveBeenCalled()),await o.click(e.getByRole("button",{name:"Hide"}));const{started:i,stopped:a}=r.timers();await v(i.length).toBeGreaterThan(0),await v(a).toEqual(v.arrayContaining(i)),r.restore()}},fa=["Default","WithRefresh","StopsPlayingWhenUnmounted"];var $,E,O;S.parameters={...S.parameters,docs:{...($=S.parameters)==null?void 0:$.docs,source:{originalSource:`{
  args: {
    modelValue: 0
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
        />
      </FSCol>
    \`
  }),
}`,...(O=(E=S.parameters)==null?void 0:E.docs)==null?void 0:O.source}}};var H,M,N;h.parameters={...h.parameters,docs:{...(H=h.parameters)==null?void 0:H.docs,source:{originalSource:`{
  render: () => h(InstantPickerWithRefresh),
  parameters: { controls: { disable: true }, docs: { source: { code: InstantPickerWithRefreshSource } } }
}`,...(N=(M=h.parameters)==null?void 0:M.docs)==null?void 0:N.source}}};var z,L,G;D.parameters={...D.parameters,docs:{...(z=D.parameters)==null?void 0:z.docs,source:{originalSource:`{
  args: {
    startDate: "now - 3d",
    endDate: "now",
    modelValue: 0,
    "onUpdate:modelValue": fn()
  },
  render: (args) => ({
    components: { FSButton, FSCol, FSInstantPicker },
    setup() {
      const visible = ref(true);
      const value = ref(Date.now() - 3 * 24 * 3600 * 1000 + 3600 * 1000);
      const onUpdate = (next: number) => {
        value.value = next;
        args["onUpdate:modelValue"]!(next);
      };
      return { args, visible, value, onUpdate };
    },
    template: \`
      <FSCol>
        <FSButton label="Hide" @click="visible = false" />
        <FSInstantPicker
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
}`,...(G=(L=D.parameters)==null?void 0:L.docs)==null?void 0:G.source}}};export{S as Default,D as StopsPlayingWhenUnmounted,h as WithRefresh,fa as __namedExportsOrder,ca as default};
