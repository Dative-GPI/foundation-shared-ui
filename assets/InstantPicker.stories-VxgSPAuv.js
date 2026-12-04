import{aa as A,r as s,c as C,Q as w,ax as se,ag as G,ah as T,aj as o,an as P,b as l,ao as I,ap as q,am as ie,A as de,a7 as pe}from"./iframe-B-aTjdgU.js";import{_ as j,T as D,c as me,s as ue,f as ce}from"./FSPlayButtons-ycLcuSn2.js";import{F as c}from"./FSCol-CbFaK-Y1.js";import{F as K}from"./FSButton-CnMC0QuD.js";import{F as y}from"./FSRow-CA_gLnG8.js";import{_ as Q}from"./FSSpan-C0hD_rtU.js";import{F as Y}from"./FSText-C9yQxUsL.js";import{F as J}from"./FSSlider-B5aZo5AP.js";import{_ as X}from"./FSBaseField-DTaVVJzy.js";import{F as Z}from"./FSTermField-D52j2M_d.js";import{u as fe}from"./useDateFormat-ZPr8rFgC.js";import{u as ve}from"./useDateExpression-B4B4yBQt.js";import{u as De}from"./useBreakpoints-BUlwDCMl.js";import{u as he,C as R}from"./useColors-CjhsT2PJ.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIcon-kYxhQpBa.js";import"./css-B_AZAk4r.js";import"./VIcon-pB5lRje4.js";import"./color-CmU1hPGL.js";import"./size-DBAVtyfh.js";import"./FSCard-BZg6SCzt.js";import"./FSRouterLink-qMGg9vPi.js";import"./VProgressCircular-BVXw5LOz.js";import"./intersectionObserver-DeAXVn_K.js";import"./attrs-MHE5gvkP.js";import"./useSlots-BVnWFlln.js";import"./VSlider-dEHjZ_vU.js";import"./VSliderTrack-16fVHYlA.js";import"./index-DFnmWODV.js";import"./elevation-CvGBrAyr.js";import"./index-CE-Aj58t.js";import"./rounded-Da_MCWre.js";import"./VInput-D4_Ml9uG.js";import"./transition-6b1RHmDX.js";import"./density-CdvoM63E.js";import"./VLabel-B-9cqiXH.js";import"./FSSelectField-CzEWFysK.js";import"./FSDialogMenu-CeBFX0Jj.js";import"./VDialog-Dd0kOxsW.js";import"./VOverlay-m43Qd8Ie.js";import"./easing-DY7PVvcf.js";import"./anchor-CUFzslut.js";import"./lazy-Ba4sW-ox.js";import"./router-4VCx4_Ap.js";import"./scopeId-yDI1GnDA.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CgoHC2GQ.js";import"./VDefaultsProvider-D5yqZOZX.js";import"./FSSlideGroup-B6XnrSPm.js";import"./FSButtonNextIcon-DwBXZQ2f.js";import"./VSlideGroup-D1WRucuF.js";import"./group-DXpaBL_F.js";import"./VSlideGroupItem-dV8Bq6GF.js";import"./FSToggleSet-B68Ec1jE.js";import"./FSWrapGroup-D8Gba--1.js";import"./FSTextField-CFF1H_s6.js";import"./useRules-JJhMymbD.js";import"./VTextField-C-txpP_I.js";import"./VField-Bf5xefs5.js";import"./loader-Da8VCqo0.js";import"./VProgressLinear-DhKv4yer.js";import"./index-X_8bFy3h.js";import"./FSCheckbox-DFocgNdJ.js";import"./VCheckboxBtn-DpcavDsw.js";import"./VSelectionControl-DDcQOR_-.js";import"./FSFadeOut-DnPgUn2-.js";import"./FSLoader-DZ-LUQqf.js";import"./FSRadio-IcRjWxeR.js";import"./VSelect-B-5DYDBN.js";import"./VList-BmS6QnvY.js";import"./border-DxaGyx2f.js";import"./variant-BIa0M5zm.js";import"./VImg-PXy5QiD8.js";import"./VDivider-DuSw4jFg.js";import"./VMenu-Dvtg1ILC.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-D5S4tL4I.js";import"./FSDialogSubmit-D9-8ppWR.js";import"./FSDialog-Bw5cr8YC.js";import"./FSCalendarTwin-BJl1R2LV.js";import"./VLocaleProvider-MpJJyir2.js";import"./VBtn-lhwc0ATv.js";import"./position-0YWoewom.js";import"./FSClock-BKtD6bSG.js";import"./FSNumberField-CBwCZ83-.js";import"./FSForm-zbBMr3d-.js";import"./rules-DI93F40R.js";import"./time-VB47T_lz.js";import"./times-CqUFey1a.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";const Se=A({name:"FSInstantPicker",components:{FSCol:c,FSRow:y,FSSpan:Q,FSText:Y,FSSlider:J,FSTermField:Z,FSBaseField:X,FSPlayButtons:j},props:{label:{type:String,required:!1},modelValue:{type:Number,required:!1},startDate:{type:String,required:!0},endDate:{type:String,required:!0},description:{type:String,required:!1,default:null},hideHeader:{type:Boolean,required:!1,default:!1},required:{type:Boolean,required:!1,default:!1},disabled:{type:Boolean,required:!1,default:!1},playable:{type:Boolean,required:!1,default:!0},stepTime:{type:Number,required:!1,default:6e4},playingStepDuration:{type:Number,required:!1,default:50},maxWidth:{type:String,required:!1,default:null}},emits:["update:modelValue","update:startDate","update:endDate"],setup(e,{emit:t,expose:n}){const{epochToShortTimeOnlyFormat:i,epochToShortDateFormat:r,epochToDayMonthShortOnly:d,epochToISO:a,epochToMonthShortTimeFormat:x}=fe(),{convert:f}=ve(),{isMobileSized:_,isExtraSmall:ee}=De(),{getColors:te}=he(),ae=te(R.Light),v=s(!1),F=s(),m=s(f(e.startDate)),p=s(f(e.endDate)),V=C(()=>ee.value?3:_.value?4:5),B=C(()=>{const u=p.value-m.value;return u<=864e5*V.value?D.Hours:u<=2592e6*V.value?D.Days:D.Months}),ne=C(()=>me({start:m.value,end:p.value,tickCount:V.value,precision:B.value})),U=()=>{m.value=f(e.startDate),p.value=f(e.endDate)},re=u=>{v.value=u},oe=()=>{t("update:modelValue",m.value)},le=()=>{t("update:modelValue",p.value)};return w([()=>e.startDate,()=>e.endDate,()=>e.modelValue],()=>{(!e.modelValue||e.modelValue<m.value||e.modelValue>p.value)&&t("update:modelValue",p.value)},{immediate:!0}),w([()=>e.startDate,()=>e.endDate],()=>{U()},{immediate:!0}),w(v,u=>{clearInterval(F.value),u&&(F.value=setInterval(()=>{e.modelValue&&e.modelValue+e.stepTime<=p.value?t("update:modelValue",e.modelValue+e.stepTime):(t("update:modelValue",p.value),v.value=!1)},e.playingStepDuration))}),se(()=>{clearInterval(F.value)}),n({refresh:U}),{props:e,ticks:ne,playing:v,ColorEnum:R,lightColors:ae,endTimestamp:p,TimePrecision:D,tickPrecision:B,startTimestamp:m,epochToISO:a,onPlayingChange:re,onClickForward:le,onClickBackward:oe,epochToShortDateFormat:r,epochToShortTimeOnlyFormat:i,epochToDayMonthShortOnly:d,epochToMonthShortTimeFormat:x}}});function ge(e,t,n,i,r,d){return P(),T(X,{description:e.props.description,hideHeader:e.props.hideHeader,required:e.props.required,disabled:e.props.disabled,label:e.props.label,maxWidth:e.props.maxWidth},{default:o(()=>[l(y,{align:"bottom-center",gap:"32px"},{default:o(()=>[l(Z,{width:"430px",label:e.$tr("ui.instant-picker.analyze-period","Analyze Period"),startDate:e.props.startDate,endDate:e.props.endDate,disabled:e.props.disabled,"onUpdate:startDate":t[0]||(t[0]=a=>e.$emit("update:startDate",a)),"onUpdate:endDate":t[1]||(t[1]=a=>e.$emit("update:endDate",a))},null,8,["label","startDate","endDate","disabled"]),l(y,{padding:"0 0 2px 0",align:"center-center"},{default:o(()=>[l(c,null,{default:o(()=>[l(J,{minWidth:"min(300px, 90vw)",disabled:e.props.disabled,color:e.ColorEnum.Light,thumbColor:e.ColorEnum.Primary,trackSize:8,"thumb-label":"always",step:e.props.stepTime,min:e.startTimestamp,max:e.endTimestamp,hideHeader:!0,maxWidth:null,ticks:e.ticks,showTicks:"always",modelValue:e.props.modelValue,"onUpdate:modelValue":t[2]||(t[2]=a=>e.$emit("update:modelValue",a))},{"thumb-label":o(({modelValue:a})=>[l(Q,{font:"text-overline"},{default:o(()=>[I(q(e.epochToMonthShortTimeFormat(a)),1)]),_:2},1024)]),"tick-label":o(({tick:a})=>[l(y,null,{default:o(()=>[l(Y,{color:e.lightColors.dark,font:"text-overline"},{default:o(()=>[I(q(e.tickPrecision===e.TimePrecision.Hours?e.epochToShortTimeOnlyFormat(a.value):e.epochToDayMonthShortOnly(a.value)),1)]),_:2},1032,["color"])]),_:2},1024)]),_:1},8,["disabled","color","thumbColor","step","min","max","ticks","modelValue"])]),_:1}),e.props.playable?(P(),T(j,{key:0,disabled:e.props.disabled,modelValue:e.playing,"onClick:backward":e.onClickBackward,"onClick:forward":e.onClickForward,"onUpdate:modelValue":e.onPlayingChange},null,8,["disabled","modelValue","onClick:backward","onClick:forward","onUpdate:modelValue"])):ie("",!0)]),_:1})]),_:1})]),_:1},8,["description","hideHeader","required","disabled","label","maxWidth"])}const b=G(Se,[["render",ge]]),ke=A({name:"InstantPickerWithRefresh",setup(){const e=s("now - 3d"),t=s("now"),n=s(0),i=s(null);return{endDate:t,modelValue:n,pickerRef:i,refresh:()=>{var d;(d=i.value)==null||d.refresh()},startDate:e}}});function ye(e,t,n,i,r,d){return P(),T(c,{gap:"20px"},{default:o(()=>[l(b,{ref:"pickerRef",modelValue:e.modelValue,"onUpdate:modelValue":t[0]||(t[0]=a=>e.modelValue=a),"start-date":e.startDate,"onUpdate:startDate":t[1]||(t[1]=a=>e.startDate=a),"end-date":e.endDate,"onUpdate:endDate":t[2]||(t[2]=a=>e.endDate=a)},null,8,["modelValue","start-date","end-date"]),l(K,{onClick:e.refresh,label:e.$tr("ui.examples.refresh","Refresh")},null,8,["onClick","label"])]),_:1})}const be=G(ke,[["render",ye]]),Fe=`<template>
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
`;pe();const{expect:h,fn:Ve,waitFor:Ce}=__STORYBOOK_MODULE_TEST__,pa={title:"Shared/Components/InstantPicker",component:b,tags:["autodocs"],argTypes:{"onUpdate:startDate":{action:"update:startDate"},"onUpdate:endDate":{action:"update:endDate"},"onUpdate:modelValue":{action:"update:modelValue"}}},S={args:{startDate:"now - 3d",endDate:"now",modelValue:0},render:e=>({components:{FSCol:c,FSInstantPicker:b},setup(){return{args:e}},template:`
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
    `})},g={render:()=>de(be),parameters:{controls:{disable:!0},docs:{source:{code:Fe}}}},k={args:{startDate:"now - 3d",endDate:"now",modelValue:0,"onUpdate:modelValue":Ve()},render:e=>({components:{FSButton:K,FSCol:c,FSInstantPicker:b},setup(){const t=s(!0),n=s(Date.now()-72*3600*1e3+3600*1e3);return{args:e,visible:t,value:n,onUpdate:r=>{n.value=r,e["onUpdate:modelValue"](r)}}},template:`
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
      </FSCol>`}),play:async({canvas:e,canvasElement:t,userEvent:n,args:i})=>{const r=ue();await n.click(await ce(t)),await Ce(()=>h(i["onUpdate:modelValue"]).toHaveBeenCalled()),await n.click(e.getByRole("button",{name:"Hide"}));const{started:d,stopped:a}=r.timers();await h(d.length).toBeGreaterThan(0),await h(a).toEqual(h.arrayContaining(d)),r.restore()}},ma=["Default","WithRefresh","StopsPlayingWhenUnmounted"];var W,$,E;S.parameters={...S.parameters,docs:{...(W=S.parameters)==null?void 0:W.docs,source:{originalSource:`{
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
}`,...(E=($=S.parameters)==null?void 0:$.docs)==null?void 0:E.source}}};var H,O,M;g.parameters={...g.parameters,docs:{...(H=g.parameters)==null?void 0:H.docs,source:{originalSource:`{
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
}`,...(L=(z=k.parameters)==null?void 0:z.docs)==null?void 0:L.source}}};export{S as Default,k as StopsPlayingWhenUnmounted,g as WithRefresh,ma as __namedExportsOrder,pa as default};
