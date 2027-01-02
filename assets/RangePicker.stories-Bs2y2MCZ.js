import{ai as K,r as m,c as C,K as w,aE as se,an as j,ao as k,aq as s,au as b,b as d,av as U,aw as q,at as E,B as de,s as me}from"./iframe-BZsqeLBb.js";import{_ as A,T as g,c as ue,s as pe,f as ce}from"./FSPlayButtons-EMOhI6sD.js";import{a as fe}from"./properties-BMq2UD_t.js";import{F as c}from"./FSCol-8MuK0pJp.js";import{_ as Y}from"./FSButton-2XzYpCLq.js";import{_ as y}from"./FSRow-vPS4VLa_.js";import{_ as J}from"./FSSpan-DTzyEGSz.js";import{_ as Q}from"./FSText-DdvOEDfn.js";import{F as X}from"./FSRangeSlider-BWRcgckJ.js";import{_ as Z}from"./FSBaseField-DwKxgV5T.js";import{F as x}from"./FSTermField-g7Yqmc_-.js";import{u as ge}from"./useDateFormat-CYsAyulJ.js";import{u as ve}from"./useDateExpression-DcciISgS.js";import{u as Se}from"./useBreakpoints-Bqv-NghI.js";import{u as he,C as W}from"./useColors-DeJ_VLVt.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIcon-DWZ01_in.js";import"./css-BAeeQ7f6.js";import"./VIcon-Ca1xMDHy.js";import"./color-BCnpn5Lp.js";import"./size-CEsXzqhL.js";import"./FSCard-CncrDUIk.js";import"./FSRouterLink-CMJTjIuI.js";import"./VProgressCircular-D8NyXSEG.js";import"./intersectionObserver-jHE1q2RO.js";import"./attrs-MHE5gvkP.js";import"./useSlots-DHV7VP0K.js";import"./useTextFonts-BkQTNUH_.js";import"./VSliderTrack-BwbMNypK.js";import"./index-CcIoK1Hz.js";import"./elevation-Bw2bGvmO.js";import"./index-vtpbm-lE.js";import"./rounded-CFzkBKl-.js";import"./VInput-BjY9aN0e.js";import"./transition-C0CBrYGi.js";import"./density-C-i1mD14.js";import"./VLabel-C_FSsjRk.js";import"./useRules-plm0XYDq.js";import"./FSSelectField-CrDQ5Epx.js";import"./FSDialogMenu-_9trcx1E.js";import"./VDialog-CGUDAFSk.js";import"./VOverlay-BLFFqAKd.js";import"./easing-DY7PVvcf.js";import"./anchor-Pf-q7_ka.js";import"./lazy-D8nbuEIK.js";import"./router-B8xzW6ez.js";import"./scopeId-i-ue5r_r.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-7uW1tzuc.js";import"./VDefaultsProvider-D4zO_1do.js";import"./FSSlideGroup-CfcnLteQ.js";import"./FSButtonNextIcon-DTh2JNMQ.js";import"./VSlideGroup-3QKz2dsJ.js";import"./group-Demk1ZbX.js";import"./VSlideGroupItem-B71HIYuE.js";import"./FSToggleSet-K__3RLqY.js";import"./FSWrapGroup-N-tzfFVs.js";import"./FSTextField-Bt2jfAa6.js";import"./VTextField-EE_lZaEZ.js";import"./VField-CPRkHaRD.js";import"./loader-CKAm4r3_.js";import"./VProgressLinear-CxtYgJI1.js";import"./location-BN9TxDKT.js";import"./index-CZwCX5d2.js";import"./FSCheckbox-DMLQo9QW.js";import"./VCheckboxBtn-deBcOVCS.js";import"./VSelectionControl-Dch71dLt.js";import"./FSFadeOut-B8tReZZ5.js";import"./FSLoader-BpOhitlN.js";import"./FSRadio-B7lLCQMS.js";import"./VSelect-gyWdEDZn.js";import"./VList-CxKEJCWT.js";import"./border-BlNtXuF2.js";import"./variant-C0drAuqY.js";import"./VImg-BIJCW5vd.js";import"./VMenu-BwHkPzxJ.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-Cy_T6Lpm.js";import"./FSDialogSubmit-BF2dTSED.js";import"./FSDialog-BDGLKYtN.js";import"./FSForm-DBSnBOCa.js";import"./FSCalendarTwin-xcm4Ppg9.js";import"./VLocaleProvider-BwCPixIs.js";import"./VBtn-USpZVull.js";import"./position-ot15ofnr.js";import"./FSClock-Dd7fduwe.js";import"./FSSlider-BmbM5nbq.js";import"./VSlider-nVVODPrW.js";import"./useConfirmEdit-BGCL02yl.js";import"./FSNumberField-DRXudQ-T.js";import"./props-CkbQL5BV.js";import"./useCompositeValue-DL22r6B2.js";import"./rules-B4RtoUUa.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-C2drMeIx.js";import"./times-CqUFey1a.js";import"./startOfDay-C4pDH4rb.js";const De=K({name:"FSRangePicker",components:{FSCol:c,FSRow:y,FSSpan:J,FSText:Q,FSTermField:x,FSBaseField:Z,FSRangeSlider:X,FSPlayButtons:A},props:{label:{type:String,required:!1},mode:{type:String,required:!1,default:"single"},modelValue:{type:Object,required:!0},startDate:{type:String,required:!1,default:null},endDate:{type:String,required:!1,default:null},description:{type:String,required:!1,default:null},hideHeader:{type:Boolean,required:!1,default:!1},required:{type:Boolean,required:!1,default:!1},disabled:{type:Boolean,required:!1,default:!1},playable:{type:Boolean,required:!1,default:!0},stepTime:{type:Number,required:!1,default:6e4},playingStepDuration:{type:Number,required:!1,default:50},maxWidth:{type:String,required:!1,default:null}},emits:["update:modelValue","update:startDate","update:endDate"],setup(e,{emit:t,expose:o}){const{epochToShortTimeOnlyFormat:l,epochToShortDateFormat:u,epochToDayMonthShortOnly:r,epochToISO:n,epochToMonthShortTimeFormat:_}=ge(),{convert:R}=ve(),{isMobileSized:ee,isExtraSmall:te}=Se(),{getColors:ae}=he(),ne=ae(W.Light),f=m(!1),F=m(),T=()=>e.startDate==null||e.endDate==null?null:{start:R(e.startDate),end:R(e.endDate)},a=m(T()),V=C(()=>te.value?3:ee.value?4:5),P=C(()=>{const i=a.value==null?0:a.value.end-a.value.start;return i<=864e5*V.value?g.Hours:i<=2592e6*V.value?g.Days:g.Months}),re=C(()=>a.value==null?[]:ue({start:a.value.start,end:a.value.end,tickCount:V.value,precision:P.value})),B=()=>{a.value=T()},oe=i=>{f.value=i},le=()=>{const i=e.modelValue[1]-e.modelValue[0];a.value!=null&&t("update:modelValue",[a.value.start,a.value.start+i])},ie=()=>{const i=e.modelValue[1]-e.modelValue[0];a.value!=null&&t("update:modelValue",[a.value.end-i,a.value.end])};return w([()=>e.startDate,()=>e.endDate,()=>e.modelValue],()=>{a.value!=null&&(e.modelValue[0]<a.value.start||e.modelValue[1]>a.value.end)&&t("update:modelValue",[a.value.start,a.value.end])},{immediate:!0}),w([()=>e.startDate,()=>e.endDate],()=>{B()},{immediate:!0}),w(f,i=>{clearInterval(F.value),i&&(F.value=setInterval(()=>{a.value!=null&&e.modelValue[0]+e.stepTime<=a.value.end&&e.modelValue[1]+e.stepTime<=a.value.end?t("update:modelValue",[e.modelValue[0]+e.stepTime,e.modelValue[1]+e.stepTime]):f.value=!1},e.playingStepDuration))}),se(()=>{clearInterval(F.value)}),o({refresh:B}),{props:e,ticks:re,playing:f,ColorEnum:W,lightColors:ne,bounds:a,TimePrecision:g,tickPrecision:P,epochToISO:n,onPlayingChange:oe,onClickForward:ie,onClickBackward:le,epochToShortDateFormat:u,epochToShortTimeOnlyFormat:l,epochToDayMonthShortOnly:r,epochToMonthShortTimeFormat:_}}});function ke(e,t,o,l,u,r){return b(),k(Z,{description:e.props.description,hideHeader:e.props.hideHeader,required:e.props.required,disabled:e.props.disabled,label:e.props.label,maxWidth:e.props.maxWidth},{default:s(()=>[d(y,{align:"bottom-center",gap:"32px"},{default:s(()=>[d(x,{width:"430px",label:e.$tr("ui.instant-picker.analyze-period","Analyze Period"),startDate:e.props.startDate,endDate:e.props.endDate,disabled:e.props.disabled,"onUpdate:startDate":t[0]||(t[0]=n=>e.$emit("update:startDate",n)),"onUpdate:endDate":t[1]||(t[1]=n=>e.$emit("update:endDate",n))},null,8,["label","startDate","endDate","disabled"]),e.bounds?(b(),k(y,{key:0,padding:"0 0 2px 0",align:"center-center"},{default:s(()=>[d(c,null,{default:s(()=>[d(X,{minWidth:"min(300px, 90vw)",disabled:e.props.disabled,color:e.ColorEnum.Light,thumbColor:e.ColorEnum.Primary,trackFillColor:e.ColorEnum.Primary,trackSize:8,"thumb-label":"always",step:e.props.stepTime,min:e.bounds.start,max:e.bounds.end,hideHeader:!0,maxWidth:null,ticks:e.ticks,showTicks:"always",modelValue:e.props.modelValue,"onUpdate:modelValue":t[2]||(t[2]=n=>e.$emit("update:modelValue",n))},{"thumb-label":s(({modelValue:n})=>[d(J,{font:"text-overline"},{default:s(()=>[U(q(e.epochToMonthShortTimeFormat(n)),1)]),_:2},1024)]),"tick-label":s(({tick:n})=>[d(y,null,{default:s(()=>[d(Q,{color:e.lightColors.dark,font:"text-overline"},{default:s(()=>[U(q(e.tickPrecision===e.TimePrecision.Hours?e.epochToShortTimeOnlyFormat(n.value):e.epochToDayMonthShortOnly(n.value)),1)]),_:2},1032,["color"])]),_:2},1024)]),_:1},8,["disabled","color","thumbColor","trackFillColor","step","min","max","ticks","modelValue"])]),_:1}),e.props.playable?(b(),k(A,{key:0,disabled:e.props.disabled,modelValue:e.playing,"onClick:backward":e.onClickBackward,"onClick:forward":e.onClickForward,"onUpdate:modelValue":e.onPlayingChange},null,8,["disabled","modelValue","onClick:backward","onClick:forward","onUpdate:modelValue"])):E("",!0)]),_:1})):E("",!0)]),_:1})]),_:1},8,["description","hideHeader","required","disabled","label","maxWidth"])}const p=j(De,[["render",ke]]),be=K({name:"RangePickerWithRefresh",setup(){const e=m("now - 3d"),t=m("now"),o=m([0,0]),l=m(null);return{endDate:t,modelValue:o,pickerRef:l,refresh:()=>{var r;(r=l.value)==null||r.refresh()},startDate:e}}});function ye(e,t,o,l,u,r){return b(),k(c,{gap:"20px"},{default:s(()=>[d(p,{ref:"pickerRef",modelValue:e.modelValue,"onUpdate:modelValue":t[0]||(t[0]=n=>e.modelValue=n),"start-date":e.startDate,"onUpdate:startDate":t[1]||(t[1]=n=>e.startDate=n),"end-date":e.endDate,"onUpdate:endDate":t[2]||(t[2]=n=>e.endDate=n)},null,8,["modelValue","start-date","end-date"]),d(Y,{onClick:e.refresh,label:e.$tr("ui.examples.refresh","Refresh")},null,8,["onClick","label"])]),_:1})}const Fe=j(be,[["render",ye]]),Ve=`<template>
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
`;me();const{expect:v,fn:Ce,waitFor:we}=__STORYBOOK_MODULE_TEST__,Sa={title:"Shared/Components/RangePicker",component:p,args:{startDate:"now - 3d",endDate:"now",modelValue:[0,0]},tags:["autodocs"],argTypes:{...fe(p)}},S={render:e=>({components:{FSCol:c,FSRangePicker:p},setup(){return{args:e}},template:`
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
      </FSCol>`}),play:async({canvas:e,canvasElement:t,userEvent:o,args:l})=>{const u=pe();await o.click(await ce(t)),await we(()=>v(l["onUpdate:modelValue"]).toHaveBeenCalled()),await o.click(e.getByRole("button",{name:"Hide"}));const{started:r,stopped:n}=u.timers();await v(r.length).toBeGreaterThan(0),await v(n).toEqual(v.arrayContaining(r)),u.restore()}},ha=["Default","WithRefresh","StopsPlayingWhenUnmounted"];var $,O,H;S.parameters={...S.parameters,docs:{...($=S.parameters)==null?void 0:$.docs,source:{originalSource:`{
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
}`,...(G=(L=D.parameters)==null?void 0:L.docs)==null?void 0:G.source}}};export{S as Default,D as StopsPlayingWhenUnmounted,h as WithRefresh,ha as __namedExportsOrder,Sa as default};
