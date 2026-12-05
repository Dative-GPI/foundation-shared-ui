import{ac as A,r as s,c as C,Q as w,ay as se,ah as G,ai as T,ak as r,ao as P,b as l,ap as I,aq as q,an as ie,A as de,a9 as pe}from"./iframe-ExwPJFd7.js";import{_ as K,T as S,c as me,s as ue,f as ce}from"./FSPlayButtons-o4WekKtt.js";import{F as c}from"./FSCol-OvhJ4lbn.js";import{_ as Q}from"./FSButton-CrfX37jn.js";import{_ as y}from"./FSRow-BDUIMMGj.js";import{_ as Y}from"./FSSpan-DbrC5Ip0.js";import{_ as j}from"./FSText-XDVhCmI3.js";import{F as J}from"./FSSlider-BVcQ6dF_.js";import{_ as X}from"./FSBaseField-CVvc-bdr.js";import{F as Z}from"./FSTermField-NQBYR96L.js";import{u as fe}from"./useDateFormat-D4EsCDs-.js";import{u as ve}from"./useDateExpression-tMDzL_x-.js";import{u as Se}from"./useBreakpoints-Doc62VyH.js";import{u as he,C as R}from"./useColors-Chewymdx.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIcon-DO5Y-l8O.js";import"./css-B2WhetwD.js";import"./VIcon-CxQ2aFm1.js";import"./color-BTrFAm3n.js";import"./size-Cb5ANOj1.js";import"./FSCard-Bl0ku44n.js";import"./FSRouterLink-BeiiLHHl.js";import"./VProgressCircular-B7p8wHzs.js";import"./intersectionObserver-CkC2d8G6.js";import"./attrs-MHE5gvkP.js";import"./useSlots-fL82tTrx.js";import"./VSlider-CF8iIYbo.js";import"./VSliderTrack-BbyJjCz5.js";import"./index-2AM6l_Cl.js";import"./elevation-Cr9IrqMl.js";import"./index-BV6ewYxl.js";import"./rounded-DnMIT-T1.js";import"./VInput-BlUYXqLm.js";import"./transition-1lzuOnyA.js";import"./density-U1A_NptW.js";import"./VLabel-WTQkzZ0o.js";import"./FSSelectField-DZvqv2JA.js";import"./FSDialogMenu-CnwfhcFI.js";import"./VDialog-DIhpYXl_.js";import"./VOverlay--zt9pzRu.js";import"./easing-DY7PVvcf.js";import"./anchor-BoHI9Jfw.js";import"./lazy-D17r2uDX.js";import"./router-DJoTXiF7.js";import"./scopeId-w18mlMsq.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DrmTGRWT.js";import"./VDefaultsProvider-FPpERqd3.js";import"./FSSlideGroup-Be1ARMtc.js";import"./FSButtonNextIcon-DwYXRehP.js";import"./VSlideGroup-BY65HxHy.js";import"./group-CFhWssG4.js";import"./VSlideGroupItem-Dv08ob8y.js";import"./FSToggleSet-BQ4rKeVN.js";import"./FSWrapGroup-CD7tLTIw.js";import"./FSTextField-YHYXlvvx.js";import"./useRules-C2TFlXxS.js";import"./VTextField-C0CUnwWL.js";import"./VField-DYM9v5Ru.js";import"./loader-CO1PgCbT.js";import"./VProgressLinear-23O4EKdj.js";import"./index-BbazAI_w.js";import"./FSCheckbox-49XB8l2y.js";import"./VCheckboxBtn-0ZFH43IT.js";import"./VSelectionControl-Gln509u9.js";import"./FSFadeOut-9gCNiGmc.js";import"./FSLoader-2kEgpA0f.js";import"./FSRadio-DN_vwAWj.js";import"./VSelect-CDCnz6jz.js";import"./VList-aC76crJG.js";import"./border-D3tAwtOc.js";import"./variant-DqoLRABs.js";import"./VImg-BIfO0Exd.js";import"./VMenu-DpG4wFM-.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-Sq_Od88S.js";import"./FSDialogSubmit-ZCNgVJjP.js";import"./FSDialog-BJRpr8az.js";import"./FSCalendarTwin-CitzHMx1.js";import"./VLocaleProvider-_LZmbZPJ.js";import"./VBtn-CGFAd0SI.js";import"./position-DYGBLLUi.js";import"./FSClock-DvLkZJhU.js";import"./FSNumberField-UKTROSa1.js";import"./FSForm-Dpwya1p2.js";import"./rules-BlgYJ94M.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-DF7WFymb.js";import"./times-CqUFey1a.js";import"./startOfDay-C4pDH4rb.js";const De=A({name:"FSInstantPicker",components:{FSCol:c,FSRow:y,FSSpan:Y,FSText:j,FSSlider:J,FSTermField:Z,FSBaseField:X,FSPlayButtons:K},props:{label:{type:String,required:!1},modelValue:{type:Number,required:!1},startDate:{type:String,required:!0},endDate:{type:String,required:!0},description:{type:String,required:!1,default:null},hideHeader:{type:Boolean,required:!1,default:!1},required:{type:Boolean,required:!1,default:!1},disabled:{type:Boolean,required:!1,default:!1},playable:{type:Boolean,required:!1,default:!0},stepTime:{type:Number,required:!1,default:6e4},playingStepDuration:{type:Number,required:!1,default:50},maxWidth:{type:String,required:!1,default:null}},emits:["update:modelValue","update:startDate","update:endDate"],setup(e,{emit:t,expose:n}){const{epochToShortTimeOnlyFormat:i,epochToShortDateFormat:o,epochToDayMonthShortOnly:d,epochToISO:a,epochToMonthShortTimeFormat:x}=fe(),{convert:f}=ve(),{isMobileSized:_,isExtraSmall:ee}=Se(),{getColors:te}=he(),ae=te(R.Light),v=s(!1),F=s(),m=s(f(e.startDate)),p=s(f(e.endDate)),V=C(()=>ee.value?3:_.value?4:5),B=C(()=>{const u=p.value-m.value;return u<=864e5*V.value?S.Hours:u<=2592e6*V.value?S.Days:S.Months}),ne=C(()=>me({start:m.value,end:p.value,tickCount:V.value,precision:B.value})),U=()=>{m.value=f(e.startDate),p.value=f(e.endDate)},oe=u=>{v.value=u},re=()=>{t("update:modelValue",m.value)},le=()=>{t("update:modelValue",p.value)};return w([()=>e.startDate,()=>e.endDate,()=>e.modelValue],()=>{(!e.modelValue||e.modelValue<m.value||e.modelValue>p.value)&&t("update:modelValue",p.value)},{immediate:!0}),w([()=>e.startDate,()=>e.endDate],()=>{U()},{immediate:!0}),w(v,u=>{clearInterval(F.value),u&&(F.value=setInterval(()=>{e.modelValue&&e.modelValue+e.stepTime<=p.value?t("update:modelValue",e.modelValue+e.stepTime):(t("update:modelValue",p.value),v.value=!1)},e.playingStepDuration))}),se(()=>{clearInterval(F.value)}),n({refresh:U}),{props:e,ticks:ne,playing:v,ColorEnum:R,lightColors:ae,endTimestamp:p,TimePrecision:S,tickPrecision:B,startTimestamp:m,epochToISO:a,onPlayingChange:oe,onClickForward:le,onClickBackward:re,epochToShortDateFormat:o,epochToShortTimeOnlyFormat:i,epochToDayMonthShortOnly:d,epochToMonthShortTimeFormat:x}}});function ge(e,t,n,i,o,d){return P(),T(X,{description:e.props.description,hideHeader:e.props.hideHeader,required:e.props.required,disabled:e.props.disabled,label:e.props.label,maxWidth:e.props.maxWidth},{default:r(()=>[l(y,{align:"bottom-center",gap:"32px"},{default:r(()=>[l(Z,{width:"430px",label:e.$tr("ui.instant-picker.analyze-period","Analyze Period"),startDate:e.props.startDate,endDate:e.props.endDate,disabled:e.props.disabled,"onUpdate:startDate":t[0]||(t[0]=a=>e.$emit("update:startDate",a)),"onUpdate:endDate":t[1]||(t[1]=a=>e.$emit("update:endDate",a))},null,8,["label","startDate","endDate","disabled"]),l(y,{padding:"0 0 2px 0",align:"center-center"},{default:r(()=>[l(c,null,{default:r(()=>[l(J,{minWidth:"min(300px, 90vw)",disabled:e.props.disabled,color:e.ColorEnum.Light,thumbColor:e.ColorEnum.Primary,trackSize:8,"thumb-label":"always",step:e.props.stepTime,min:e.startTimestamp,max:e.endTimestamp,hideHeader:!0,maxWidth:null,ticks:e.ticks,showTicks:"always",modelValue:e.props.modelValue,"onUpdate:modelValue":t[2]||(t[2]=a=>e.$emit("update:modelValue",a))},{"thumb-label":r(({modelValue:a})=>[l(Y,{font:"text-overline"},{default:r(()=>[I(q(e.epochToMonthShortTimeFormat(a)),1)]),_:2},1024)]),"tick-label":r(({tick:a})=>[l(y,null,{default:r(()=>[l(j,{color:e.lightColors.dark,font:"text-overline"},{default:r(()=>[I(q(e.tickPrecision===e.TimePrecision.Hours?e.epochToShortTimeOnlyFormat(a.value):e.epochToDayMonthShortOnly(a.value)),1)]),_:2},1032,["color"])]),_:2},1024)]),_:1},8,["disabled","color","thumbColor","step","min","max","ticks","modelValue"])]),_:1}),e.props.playable?(P(),T(K,{key:0,disabled:e.props.disabled,modelValue:e.playing,"onClick:backward":e.onClickBackward,"onClick:forward":e.onClickForward,"onUpdate:modelValue":e.onPlayingChange},null,8,["disabled","modelValue","onClick:backward","onClick:forward","onUpdate:modelValue"])):ie("",!0)]),_:1})]),_:1})]),_:1},8,["description","hideHeader","required","disabled","label","maxWidth"])}const b=G(De,[["render",ge]]),ke=A({name:"InstantPickerWithRefresh",setup(){const e=s("now - 3d"),t=s("now"),n=s(0),i=s(null);return{endDate:t,modelValue:n,pickerRef:i,refresh:()=>{var d;(d=i.value)==null||d.refresh()},startDate:e}}});function ye(e,t,n,i,o,d){return P(),T(c,{gap:"20px"},{default:r(()=>[l(b,{ref:"pickerRef",modelValue:e.modelValue,"onUpdate:modelValue":t[0]||(t[0]=a=>e.modelValue=a),"start-date":e.startDate,"onUpdate:startDate":t[1]||(t[1]=a=>e.startDate=a),"end-date":e.endDate,"onUpdate:endDate":t[2]||(t[2]=a=>e.endDate=a)},null,8,["modelValue","start-date","end-date"]),l(Q,{onClick:e.refresh,label:e.$tr("ui.examples.refresh","Refresh")},null,8,["onClick","label"])]),_:1})}const be=G(ke,[["render",ye]]),Fe=`<template>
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
`;pe();const{expect:h,fn:Ve,waitFor:Ce}=__STORYBOOK_MODULE_TEST__,da={title:"Shared/Components/InstantPicker",component:b,args:{startDate:"now - 3d",endDate:"now"},tags:["autodocs"],argTypes:{"onUpdate:startDate":{action:"update:startDate"},"onUpdate:endDate":{action:"update:endDate"},"onUpdate:modelValue":{action:"update:modelValue"}}},D={args:{modelValue:0},render:e=>({components:{FSCol:c,FSInstantPicker:b},setup(){return{args:e}},template:`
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
      </FSCol>`}),play:async({canvas:e,canvasElement:t,userEvent:n,args:i})=>{const o=ue();await n.click(await ce(t)),await Ce(()=>h(i["onUpdate:modelValue"]).toHaveBeenCalled()),await n.click(e.getByRole("button",{name:"Hide"}));const{started:d,stopped:a}=o.timers();await h(d.length).toBeGreaterThan(0),await h(a).toEqual(h.arrayContaining(d)),o.restore()}},pa=["Default","WithRefresh","StopsPlayingWhenUnmounted"];var W,$,E;D.parameters={...D.parameters,docs:{...(W=D.parameters)==null?void 0:W.docs,source:{originalSource:`{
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
}`,...(E=($=D.parameters)==null?void 0:$.docs)==null?void 0:E.source}}};var H,O,M;g.parameters={...g.parameters,docs:{...(H=g.parameters)==null?void 0:H.docs,source:{originalSource:`{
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
}`,...(L=(z=k.parameters)==null?void 0:z.docs)==null?void 0:L.source}}};export{D as Default,k as StopsPlayingWhenUnmounted,g as WithRefresh,pa as __namedExportsOrder,da as default};
