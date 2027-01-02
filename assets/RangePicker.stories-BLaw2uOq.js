import{ap as j,ar as se,bx as de,r as u,c as C,L as w,aN as ue,aw as A,ax as b,az as s,aD as k,b as d,aE as U,aF as q,aC as E,B as me,s as pe}from"./iframe-DE0PSNpF.js";import{_ as K,T as g,c as ce,s as fe,f as ge}from"./FSPlayButtons-C26WkFrs.js";import{a as ve}from"./properties-BMq2UD_t.js";import{F as c}from"./FSCol-SFln5q6S.js";import{_ as Y}from"./FSButton-C8y4Fd45.js";import{_ as y}from"./FSRow-4-fufKzE.js";import{_ as J}from"./FSSpan-Dc3tA2yx.js";import{_ as Q}from"./FSText-BHJjQfdE.js";import{F as X}from"./FSRangeSlider-B3FfiwjT.js";import{_ as Z}from"./FSBaseField-C0jsUpQy.js";import{_ as x}from"./FSTermField-BfJafQk0.js";import{u as Se}from"./useBreakpoints-C6_F8sBy.js";import{u as he,C as W}from"./useColors-Fl1lmcuN.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIcon-D691SAmY.js";import"./css-Vx_gdQ6_.js";import"./VIcon-BtfoQ3Lm.js";import"./color-CSCN9iko.js";import"./size-_Zvqg3hZ.js";import"./FSCard-DTGX-Qok.js";import"./FSRouterLink-peYKLZ9L.js";import"./VProgressCircular-CfHOzanm.js";import"./intersectionObserver-DXovxQU9.js";import"./attrs-MHE5gvkP.js";import"./useSlots-8z78zF_U.js";import"./useTextFonts-UiDDq2-4.js";import"./VSliderTrack-Cli8tD1g.js";import"./index-MUeCrDeF.js";import"./elevation-DGIbz1Az.js";import"./index-DQCVmCfB.js";import"./rounded-DdyJDo-i.js";import"./VInput-BsWhr38M.js";import"./transition-CCN_XYGc.js";import"./density-D8tUBPLx.js";import"./VLabel-B2mtnjlP.js";import"./useRules-BZhNjTTp.js";import"./FSSelectField-DUf-nPuu.js";import"./FSDialogMenu-u6fEl1Ug.js";import"./VDialog-BPRIqT-e.js";import"./VOverlay-CcFeu1Q3.js";import"./easing-DY7PVvcf.js";import"./anchor-BSGtnJlr.js";import"./lazy-Bde-i1Y5.js";import"./router-DYlWxc7o.js";import"./scopeId-BYkTf7IS.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-PBeQc2dR.js";import"./VDefaultsProvider-CU2E4UAU.js";import"./FSSlideGroup-BJBIZ8Qy.js";import"./FSButtonNextIcon-RW3dzcGt.js";import"./VSlideGroup-steRAFu2.js";import"./group-MUhr319V.js";import"./VSlideGroupItem-CNNGemtt.js";import"./FSToggleSet-AH5_TPDK.js";import"./FSWrapGroup-Cz9PA8a1.js";import"./FSTextField-CCN-qLav.js";import"./VTextField-B2EGZlaI.js";import"./VField-B7J62Tqd.js";import"./loader-aoK7dGbT.js";import"./VProgressLinear-Bu19yu2l.js";import"./location-BbSjO5nV.js";import"./index-BgljU0R7.js";import"./FSCheckbox-D7zG8xv_.js";import"./VCheckboxBtn-BIgCmpN8.js";import"./VSelectionControl-B7e4C8Ih.js";import"./FSFadeOut-DWZAwtgT.js";import"./FSLoader-oD3FVGdl.js";import"./FSRadio-B_PkJHwQ.js";import"./VSelect-uoFXS5JY.js";import"./VList-BzuzIay3.js";import"./border-p01P-H_n.js";import"./variant-8ww4ZRAC.js";import"./VImg-D_d_1EC7.js";import"./VMenu-BeNx_Y0H.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-jz04rhUF.js";import"./FSDialogSubmit-CoGdx7q8.js";import"./FSDialog-f-gyeEv0.js";import"./FSForm-B_CK4I8b.js";import"./FSCalendarTwin--SFT6oWJ.js";import"./VLocaleProvider-Bys66CTH.js";import"./VBtn-DKRmqglV.js";import"./position-BY71hR0B.js";import"./FSClock-C_APKu73.js";import"./FSSlider-DnNNzTgo.js";import"./VSlider-XtvV537S.js";import"./useConfirmEdit-6jlOZbm0.js";import"./FSNumberField-BZ9cyFE4.js";import"./props-CkbQL5BV.js";import"./useCompositeValue-DzL5lq06.js";import"./rules-DTgju45E.js";import"./time-6P37cY7x.js";import"./times-CqUFey1a.js";const De=j({name:"FSRangePicker",components:{FSCol:c,FSRow:y,FSSpan:J,FSText:Q,FSTermField:x,FSBaseField:Z,FSRangeSlider:X,FSPlayButtons:K},props:{label:{type:String,required:!1},mode:{type:String,required:!1,default:"single"},modelValue:{type:Object,required:!0},startDate:{type:String,required:!1,default:null},endDate:{type:String,required:!1,default:null},description:{type:String,required:!1,default:null},hideHeader:{type:Boolean,required:!1,default:!1},required:{type:Boolean,required:!1,default:!1},disabled:{type:Boolean,required:!1,default:!1},playable:{type:Boolean,required:!1,default:!0},stepTime:{type:Number,required:!1,default:6e4},playingStepDuration:{type:Number,required:!1,default:50},maxWidth:{type:String,required:!1,default:null}},emits:["update:modelValue","update:startDate","update:endDate"],setup(e,{emit:t,expose:o}){const{epochToShortTimeOnlyFormat:l,epochToShortDateFormat:m,epochToDayMonthShortOnly:r,epochToISO:n,epochToMonthShortTimeFormat:_}=se(),{convert:R}=de(),{isMobileSized:ee,isExtraSmall:te}=Se(),{getColors:ae}=he(),ne=ae(W.Light),f=u(!1),F=u(),T=()=>e.startDate==null||e.endDate==null?null:{start:R(e.startDate),end:R(e.endDate)},a=u(T()),V=C(()=>te.value?3:ee.value?4:5),P=C(()=>{const i=a.value==null?0:a.value.end-a.value.start;return i<=864e5*V.value?g.Hours:i<=2592e6*V.value?g.Days:g.Months}),re=C(()=>a.value==null?[]:ce({start:a.value.start,end:a.value.end,tickCount:V.value,precision:P.value})),B=()=>{a.value=T()},oe=i=>{f.value=i},le=()=>{const i=e.modelValue[1]-e.modelValue[0];a.value!=null&&t("update:modelValue",[a.value.start,a.value.start+i])},ie=()=>{const i=e.modelValue[1]-e.modelValue[0];a.value!=null&&t("update:modelValue",[a.value.end-i,a.value.end])};return w([()=>e.startDate,()=>e.endDate,()=>e.modelValue],()=>{a.value!=null&&(e.modelValue[0]<a.value.start||e.modelValue[1]>a.value.end)&&t("update:modelValue",[a.value.start,a.value.end])},{immediate:!0}),w([()=>e.startDate,()=>e.endDate],()=>{B()},{immediate:!0}),w(f,i=>{clearInterval(F.value),i&&(F.value=setInterval(()=>{a.value!=null&&e.modelValue[0]+e.stepTime<=a.value.end&&e.modelValue[1]+e.stepTime<=a.value.end?t("update:modelValue",[e.modelValue[0]+e.stepTime,e.modelValue[1]+e.stepTime]):f.value=!1},e.playingStepDuration))}),ue(()=>{clearInterval(F.value)}),o({refresh:B}),{props:e,ticks:re,playing:f,ColorEnum:W,lightColors:ne,bounds:a,TimePrecision:g,tickPrecision:P,epochToISO:n,onPlayingChange:oe,onClickForward:ie,onClickBackward:le,epochToShortDateFormat:m,epochToShortTimeOnlyFormat:l,epochToDayMonthShortOnly:r,epochToMonthShortTimeFormat:_}}});function be(e,t,o,l,m,r){return k(),b(Z,{description:e.props.description,hideHeader:e.props.hideHeader,required:e.props.required,disabled:e.props.disabled,label:e.props.label,maxWidth:e.props.maxWidth},{default:s(()=>[d(y,{align:"bottom-center",gap:"32px"},{default:s(()=>[d(x,{width:"430px",label:e.$tr("ui.instant-picker.analyze-period","Analyze Period"),startDate:e.props.startDate,endDate:e.props.endDate,disabled:e.props.disabled,"onUpdate:startDate":t[0]||(t[0]=n=>e.$emit("update:startDate",n)),"onUpdate:endDate":t[1]||(t[1]=n=>e.$emit("update:endDate",n))},null,8,["label","startDate","endDate","disabled"]),e.bounds?(k(),b(y,{key:0,padding:"0 0 2px 0",align:"center-center"},{default:s(()=>[d(c,null,{default:s(()=>[d(X,{minWidth:"min(300px, 90vw)",disabled:e.props.disabled,color:e.ColorEnum.Light,thumbColor:e.ColorEnum.Primary,trackFillColor:e.ColorEnum.Primary,trackSize:8,"thumb-label":"always",step:e.props.stepTime,min:e.bounds.start,max:e.bounds.end,hideHeader:!0,maxWidth:null,ticks:e.ticks,showTicks:"always",modelValue:e.props.modelValue,"onUpdate:modelValue":t[2]||(t[2]=n=>e.$emit("update:modelValue",n))},{"thumb-label":s(({modelValue:n})=>[d(J,{font:"text-overline"},{default:s(()=>[U(q(e.epochToMonthShortTimeFormat(n)),1)]),_:2},1024)]),"tick-label":s(({tick:n})=>[d(y,null,{default:s(()=>[d(Q,{color:e.lightColors.dark,font:"text-overline"},{default:s(()=>[U(q(e.tickPrecision===e.TimePrecision.Hours?e.epochToShortTimeOnlyFormat(n.value):e.epochToDayMonthShortOnly(n.value)),1)]),_:2},1032,["color"])]),_:2},1024)]),_:1},8,["disabled","color","thumbColor","trackFillColor","step","min","max","ticks","modelValue"])]),_:1}),e.props.playable?(k(),b(K,{key:0,disabled:e.props.disabled,modelValue:e.playing,"onClick:backward":e.onClickBackward,"onClick:forward":e.onClickForward,"onUpdate:modelValue":e.onPlayingChange},null,8,["disabled","modelValue","onClick:backward","onClick:forward","onUpdate:modelValue"])):E("",!0)]),_:1})):E("",!0)]),_:1})]),_:1},8,["description","hideHeader","required","disabled","label","maxWidth"])}const p=A(De,[["render",be]]),ke=j({name:"RangePickerWithRefresh",setup(){const e=u("now - 3d"),t=u("now"),o=u([0,0]),l=u(null);return{endDate:t,modelValue:o,pickerRef:l,refresh:()=>{var r;(r=l.value)==null||r.refresh()},startDate:e}}});function ye(e,t,o,l,m,r){return k(),b(c,{gap:"20px"},{default:s(()=>[d(p,{ref:"pickerRef",modelValue:e.modelValue,"onUpdate:modelValue":t[0]||(t[0]=n=>e.modelValue=n),"start-date":e.startDate,"onUpdate:startDate":t[1]||(t[1]=n=>e.startDate=n),"end-date":e.endDate,"onUpdate:endDate":t[2]||(t[2]=n=>e.endDate=n)},null,8,["modelValue","start-date","end-date"]),d(Y,{onClick:e.refresh,label:e.$tr("ui.examples.refresh","Refresh")},null,8,["onClick","label"])]),_:1})}const Fe=A(ke,[["render",ye]]),Ve=`<template>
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
`;pe();const{expect:v,fn:Ce,waitFor:we}=__STORYBOOK_MODULE_TEST__,pa={title:"Shared/Components/RangePicker",component:p,args:{startDate:"now - 3d",endDate:"now",modelValue:[0,0]},tags:["autodocs"],argTypes:{...ve(p)}},S={render:e=>({components:{FSCol:c,FSRangePicker:p},setup(){return{args:e}},template:`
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
    `})},h={render:()=>me(Fe),parameters:{controls:{disable:!0},docs:{source:{code:Ve}}}},D={args:{startDate:"now - 3d",endDate:"now",modelValue:[0,0],"onUpdate:modelValue":Ce()},render:e=>({components:{FSButton:Y,FSCol:c,FSRangePicker:p},setup(){const t=u(!0),o=Date.now()-72*3600*1e3+3600*1e3,l=u([o,o+3600*1e3]);return{args:e,visible:t,value:l,onUpdate:r=>{l.value=r,e["onUpdate:modelValue"](r)}}},template:`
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
      </FSCol>`}),play:async({canvas:e,canvasElement:t,userEvent:o,args:l})=>{const m=fe();await o.click(await ge(t)),await we(()=>v(l["onUpdate:modelValue"]).toHaveBeenCalled()),await o.click(e.getByRole("button",{name:"Hide"}));const{started:r,stopped:n}=m.timers();await v(r.length).toBeGreaterThan(0),await v(n).toEqual(v.arrayContaining(r)),m.restore()}},ca=["Default","WithRefresh","StopsPlayingWhenUnmounted"];var $,O,H;S.parameters={...S.parameters,docs:{...($=S.parameters)==null?void 0:$.docs,source:{originalSource:`{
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
}`,...(H=(O=S.parameters)==null?void 0:O.docs)==null?void 0:H.source}}};var M,N,z;h.parameters={...h.parameters,docs:{...(M=h.parameters)==null?void 0:M.docs,source:{originalSource:`{
  render: () => h(RangePickerWithRefresh),
  parameters: { controls: { disable: true }, docs: { source: { code: RangePickerWithRefreshSource } } }
}`,...(z=(N=h.parameters)==null?void 0:N.docs)==null?void 0:z.source}}};var I,L,G;D.parameters={...D.parameters,docs:{...(I=D.parameters)==null?void 0:I.docs,source:{originalSource:`{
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
}`,...(G=(L=D.parameters)==null?void 0:L.docs)==null?void 0:G.source}}};export{S as Default,D as StopsPlayingWhenUnmounted,h as WithRefresh,ca as __namedExportsOrder,pa as default};
