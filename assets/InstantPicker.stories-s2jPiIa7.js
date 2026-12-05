import{aa as A,r as s,c as C,Q as w,aw as se,af as G,ag as T,ai as r,am as P,b as l,an as I,ao as R,al as ie,A as de,a7 as pe}from"./iframe-BEjr9Jrn.js";import{_ as K,T as D,c as me,s as ue,f as ce}from"./FSPlayButtons-DvFQ2yri.js";import{F as c}from"./FSCol-MXFGcN6y.js";import{_ as Q}from"./FSButton-Et_c61wd.js";import{_ as y}from"./FSRow-CidnvX9G.js";import{_ as Y}from"./FSSpan-bth_NFrE.js";import{_ as j}from"./FSText-Dbmnhgod.js";import{F as J}from"./FSSlider-DTmIl35_.js";import{_ as X}from"./FSBaseField-D1HAAoFt.js";import{F as Z}from"./FSTermField-COsAhbcW.js";import{u as fe}from"./useDateFormat-D6-mRkx2.js";import{u as ve}from"./useDateExpression-Vi8yLqIz.js";import{u as De}from"./useBreakpoints-B1Speyhg.js";import{u as Se,C as q}from"./useColors-DF2cp--9.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIcon-CsSYTmlT.js";import"./css-9XU4WNqn.js";import"./VIcon-C5DkFJ4b.js";import"./color-DkzM4BZK.js";import"./size-BgQefr7L.js";import"./FSCard-BqR5Ikmn.js";import"./FSRouterLink-BHz7LGRE.js";import"./VProgressCircular-CjyVkpo2.js";import"./intersectionObserver-ChXYUXMg.js";import"./attrs-MHE5gvkP.js";import"./useSlots-CjlgMs9k.js";import"./VSlider-CrI1-GCv.js";import"./VSliderTrack-CEllQilM.js";import"./index-DjJH9mRB.js";import"./elevation-EwNqkIlJ.js";import"./index-CUDh5PNa.js";import"./rounded-kbkWuFJ2.js";import"./VInput-CUHRP9Kg.js";import"./transition-D5tC_p1s.js";import"./density-B6Tx7dh6.js";import"./VLabel-zgAdmLbW.js";import"./FSSelectField-woh5MoT-.js";import"./FSDialogMenu-ZRYAyBEz.js";import"./VDialog-Bdxnjaox.js";import"./VOverlay-Bt2V94JK.js";import"./easing-DY7PVvcf.js";import"./anchor-C-uNoFhf.js";import"./lazy-BJ59rguB.js";import"./router-PYtsBSFe.js";import"./scopeId-J_GceeaT.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DXSdA-11.js";import"./VDefaultsProvider-CrejH4xE.js";import"./FSSlideGroup-CtrjymAw.js";import"./FSButtonNextIcon-BSkvsezw.js";import"./VSlideGroup-CnRGMFk-.js";import"./group-byemQkqw.js";import"./VSlideGroupItem-CVzPEJqN.js";import"./FSToggleSet-C-N-2YUJ.js";import"./FSWrapGroup-D0DIrwAo.js";import"./FSTextField-DMUzqt8O.js";import"./useRules-ChP5bpfu.js";import"./VTextField-DfKRKLn0.js";import"./VField-gPc2gkku.js";import"./loader-rJH24BLz.js";import"./VProgressLinear-AdVgEZq7.js";import"./index-IKzGsZbb.js";import"./FSCheckbox-1S03vbaH.js";import"./VCheckboxBtn-k4W9JFIp.js";import"./VSelectionControl-C1V2iIuP.js";import"./FSFadeOut-CK84LcnF.js";import"./FSLoader-DWQaxJ45.js";import"./FSRadio-CDVo0AKc.js";import"./VSelect-BsplnJyD.js";import"./VList-CUWKxkby.js";import"./border-C7iYXTwq.js";import"./variant-ttMihVZ3.js";import"./VImg-5iBLpJQd.js";import"./VMenu-DZTQPc5k.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-DP9Mzm8d.js";import"./FSDialogSubmit-Bd9ovCoc.js";import"./FSDialog-DBKOmhh6.js";import"./FSCalendarTwin-BlZqQS7N.js";import"./VLocaleProvider-CsahugRB.js";import"./VBtn-B4aY8RWN.js";import"./position-iviV8G1n.js";import"./FSClock-CqCc2-1q.js";import"./FSNumberField-CyRl3PR3.js";import"./FSForm-DAonW6Gl.js";import"./rules-OqosP3CD.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-BmSfMfAG.js";import"./times-CqUFey1a.js";import"./startOfDay-C4pDH4rb.js";const he=A({name:"FSInstantPicker",components:{FSCol:c,FSRow:y,FSSpan:Y,FSText:j,FSSlider:J,FSTermField:Z,FSBaseField:X,FSPlayButtons:K},props:{label:{type:String,required:!1},modelValue:{type:Number,required:!1},startDate:{type:String,required:!0},endDate:{type:String,required:!0},description:{type:String,required:!1,default:null},hideHeader:{type:Boolean,required:!1,default:!1},required:{type:Boolean,required:!1,default:!1},disabled:{type:Boolean,required:!1,default:!1},playable:{type:Boolean,required:!1,default:!0},stepTime:{type:Number,required:!1,default:6e4},playingStepDuration:{type:Number,required:!1,default:50},maxWidth:{type:String,required:!1,default:null}},emits:["update:modelValue","update:startDate","update:endDate"],setup(e,{emit:t,expose:n}){const{epochToShortTimeOnlyFormat:i,epochToShortDateFormat:o,epochToDayMonthShortOnly:d,epochToISO:a,epochToMonthShortTimeFormat:x}=fe(),{convert:f}=ve(),{isMobileSized:_,isExtraSmall:ee}=De(),{getColors:te}=Se(),ae=te(q.Light),v=s(!1),F=s(),m=s(f(e.startDate)),p=s(f(e.endDate)),V=C(()=>ee.value?3:_.value?4:5),B=C(()=>{const u=p.value-m.value;return u<=864e5*V.value?D.Hours:u<=2592e6*V.value?D.Days:D.Months}),ne=C(()=>me({start:m.value,end:p.value,tickCount:V.value,precision:B.value})),U=()=>{m.value=f(e.startDate),p.value=f(e.endDate)},oe=u=>{v.value=u},re=()=>{t("update:modelValue",m.value)},le=()=>{t("update:modelValue",p.value)};return w([()=>e.startDate,()=>e.endDate,()=>e.modelValue],()=>{(!e.modelValue||e.modelValue<m.value||e.modelValue>p.value)&&t("update:modelValue",p.value)},{immediate:!0}),w([()=>e.startDate,()=>e.endDate],()=>{U()},{immediate:!0}),w(v,u=>{clearInterval(F.value),u&&(F.value=setInterval(()=>{e.modelValue&&e.modelValue+e.stepTime<=p.value?t("update:modelValue",e.modelValue+e.stepTime):(t("update:modelValue",p.value),v.value=!1)},e.playingStepDuration))}),se(()=>{clearInterval(F.value)}),n({refresh:U}),{props:e,ticks:ne,playing:v,ColorEnum:q,lightColors:ae,endTimestamp:p,TimePrecision:D,tickPrecision:B,startTimestamp:m,epochToISO:a,onPlayingChange:oe,onClickForward:le,onClickBackward:re,epochToShortDateFormat:o,epochToShortTimeOnlyFormat:i,epochToDayMonthShortOnly:d,epochToMonthShortTimeFormat:x}}});function ge(e,t,n,i,o,d){return P(),T(X,{description:e.props.description,hideHeader:e.props.hideHeader,required:e.props.required,disabled:e.props.disabled,label:e.props.label,maxWidth:e.props.maxWidth},{default:r(()=>[l(y,{align:"bottom-center",gap:"32px"},{default:r(()=>[l(Z,{width:"430px",label:e.$tr("ui.instant-picker.analyze-period","Analyze Period"),startDate:e.props.startDate,endDate:e.props.endDate,disabled:e.props.disabled,"onUpdate:startDate":t[0]||(t[0]=a=>e.$emit("update:startDate",a)),"onUpdate:endDate":t[1]||(t[1]=a=>e.$emit("update:endDate",a))},null,8,["label","startDate","endDate","disabled"]),l(y,{padding:"0 0 2px 0",align:"center-center"},{default:r(()=>[l(c,null,{default:r(()=>[l(J,{minWidth:"min(300px, 90vw)",disabled:e.props.disabled,color:e.ColorEnum.Light,thumbColor:e.ColorEnum.Primary,trackSize:8,"thumb-label":"always",step:e.props.stepTime,min:e.startTimestamp,max:e.endTimestamp,hideHeader:!0,maxWidth:null,ticks:e.ticks,showTicks:"always",modelValue:e.props.modelValue,"onUpdate:modelValue":t[2]||(t[2]=a=>e.$emit("update:modelValue",a))},{"thumb-label":r(({modelValue:a})=>[l(Y,{font:"text-overline"},{default:r(()=>[I(R(e.epochToMonthShortTimeFormat(a)),1)]),_:2},1024)]),"tick-label":r(({tick:a})=>[l(y,null,{default:r(()=>[l(j,{color:e.lightColors.dark,font:"text-overline"},{default:r(()=>[I(R(e.tickPrecision===e.TimePrecision.Hours?e.epochToShortTimeOnlyFormat(a.value):e.epochToDayMonthShortOnly(a.value)),1)]),_:2},1032,["color"])]),_:2},1024)]),_:1},8,["disabled","color","thumbColor","step","min","max","ticks","modelValue"])]),_:1}),e.props.playable?(P(),T(K,{key:0,disabled:e.props.disabled,modelValue:e.playing,"onClick:backward":e.onClickBackward,"onClick:forward":e.onClickForward,"onUpdate:modelValue":e.onPlayingChange},null,8,["disabled","modelValue","onClick:backward","onClick:forward","onUpdate:modelValue"])):ie("",!0)]),_:1})]),_:1})]),_:1},8,["description","hideHeader","required","disabled","label","maxWidth"])}const b=G(he,[["render",ge]]),ke=A({name:"InstantPickerWithRefresh",setup(){const e=s("now - 3d"),t=s("now"),n=s(0),i=s(null);return{endDate:t,modelValue:n,pickerRef:i,refresh:()=>{var d;(d=i.value)==null||d.refresh()},startDate:e}}});function ye(e,t,n,i,o,d){return P(),T(c,{gap:"20px"},{default:r(()=>[l(b,{ref:"pickerRef",modelValue:e.modelValue,"onUpdate:modelValue":t[0]||(t[0]=a=>e.modelValue=a),"start-date":e.startDate,"onUpdate:startDate":t[1]||(t[1]=a=>e.startDate=a),"end-date":e.endDate,"onUpdate:endDate":t[2]||(t[2]=a=>e.endDate=a)},null,8,["modelValue","start-date","end-date"]),l(Q,{onClick:e.refresh,label:e.$tr("ui.examples.refresh","Refresh")},null,8,["onClick","label"])]),_:1})}const be=G(ke,[["render",ye]]),Fe=`<template>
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
`;pe();const{expect:S,fn:Ve,waitFor:Ce}=__STORYBOOK_MODULE_TEST__,da={title:"Shared/Components/InstantPicker",component:b,tags:["autodocs"],argTypes:{"onUpdate:startDate":{action:"update:startDate"},"onUpdate:endDate":{action:"update:endDate"},"onUpdate:modelValue":{action:"update:modelValue"}}},h={args:{startDate:"now - 3d",endDate:"now",modelValue:0},render:e=>({components:{FSCol:c,FSInstantPicker:b},setup(){return{args:e}},template:`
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
    `})},g={render:()=>de(be),parameters:{controls:{disable:!0},docs:{source:{code:Fe}}}},k={args:{startDate:"now - 3d",endDate:"now",modelValue:0,"onUpdate:modelValue":Ve()},render:e=>({components:{FSButton:Q,FSCol:c,FSInstantPicker:b},setup(){const t=s(!0),n=s(Date.now()-72*3600*1e3+3600*1e3);return{args:e,visible:t,value:n,onUpdate:o=>{n.value=o,e["onUpdate:modelValue"](o)}}},template:`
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
      </FSCol>`}),play:async({canvas:e,canvasElement:t,userEvent:n,args:i})=>{const o=ue();await n.click(await ce(t)),await Ce(()=>S(i["onUpdate:modelValue"]).toHaveBeenCalled()),await n.click(e.getByRole("button",{name:"Hide"}));const{started:d,stopped:a}=o.timers();await S(d.length).toBeGreaterThan(0),await S(a).toEqual(S.arrayContaining(d)),o.restore()}},pa=["Default","WithRefresh","StopsPlayingWhenUnmounted"];var W,$,E;h.parameters={...h.parameters,docs:{...(W=h.parameters)==null?void 0:W.docs,source:{originalSource:`{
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
        />
      </FSCol>
    \`
  }),
}`,...(E=($=h.parameters)==null?void 0:$.docs)==null?void 0:E.source}}};var H,O,M;g.parameters={...g.parameters,docs:{...(H=g.parameters)==null?void 0:H.docs,source:{originalSource:`{
  render: () => h(InstantPickerWithRefresh),
  parameters: { controls: { disable: true }, docs: { source: { code: InstantPickerWithRefreshSource } } }
}`,...(M=(O=g.parameters)==null?void 0:O.docs)==null?void 0:M.source}}};var N,z,L;k.parameters={...k.parameters,docs:{...(N=k.parameters)==null?void 0:N.docs,source:{originalSource:`{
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
}`,...(L=(z=k.parameters)==null?void 0:z.docs)==null?void 0:L.source}}};export{h as Default,k as StopsPlayingWhenUnmounted,g as WithRefresh,pa as __namedExportsOrder,da as default};
