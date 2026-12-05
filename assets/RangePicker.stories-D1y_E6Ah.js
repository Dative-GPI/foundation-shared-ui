import{aa as j,r as m,c as C,Q as w,ax as ie,ag as A,ah as R,aj as s,an as T,b as d,ao as U,ap as q,am as se,A as de,a7 as me}from"./iframe-Cj2ttLEu.js";import{_ as G,T as h,c as pe,s as ue,f as ce}from"./FSPlayButtons-DG4oOTjW.js";import{a as fe}from"./properties-Qw-O9fbT.js";import{F as f}from"./FSCol-DHHZv121.js";import{F as K}from"./FSButton-rojmkbRL.js";import{F as y}from"./FSRow-BSlmTsCq.js";import{_ as Q}from"./FSSpan-DOE4Ga_2.js";import{F as Y}from"./FSText-CsyEJBoc.js";import{F as J}from"./FSRangeSlider-TBPqW7Ho.js";import{_ as X}from"./FSBaseField-Dr0Q4XzG.js";import{F as Z}from"./FSTermField-D5eYeXtK.js";import{u as ge}from"./useDateFormat-DM8lWumx.js";import{u as ve}from"./useDateExpression-D6Oi11kc.js";import{u as he}from"./useBreakpoints-AKP3XcxB.js";import{u as De,C as E}from"./useColors-nOdo2XZ2.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIcon-BBsQHmYN.js";import"./css-DsfpuPmX.js";import"./VIcon-CWaX5SSm.js";import"./color-Bv9JFTUI.js";import"./size-Bbp2depq.js";import"./FSCard-CxEDYwGB.js";import"./FSRouterLink-BFYwQFcw.js";import"./VProgressCircular-Dhcfg2kl.js";import"./intersectionObserver-Dj6ccKpx.js";import"./attrs-MHE5gvkP.js";import"./useSlots-BCLRn2H4.js";import"./VSliderTrack-DuQd69Nh.js";import"./index-CrqLqI5l.js";import"./elevation-DFd_OhsK.js";import"./index-BUVokY3D.js";import"./rounded-v9l-in7i.js";import"./VInput-BkF0QTdO.js";import"./transition-CN7hegjx.js";import"./density-Dm6Mlz-a.js";import"./VLabel-Cf7YjJ7N.js";import"./FSSelectField-QJuFjnOF.js";import"./FSDialogMenu-BDoQNSQE.js";import"./VDialog-CqBMPX7-.js";import"./VOverlay-z2HSrnNE.js";import"./easing-DY7PVvcf.js";import"./anchor-CQvTtae8.js";import"./lazy-CGIAKWhl.js";import"./router-BZm7qkai.js";import"./scopeId-CG86n1Mt.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-dTKbjZ-1.js";import"./VDefaultsProvider-tu-Vxr-2.js";import"./FSSlideGroup-D5elD6ZD.js";import"./FSButtonNextIcon-DHVwtzjq.js";import"./VSlideGroup-DJN6PIG2.js";import"./group-BBzqqZdw.js";import"./VSlideGroupItem-CAnppEGw.js";import"./FSToggleSet-BTK0xCRg.js";import"./FSWrapGroup-B6uuRrjx.js";import"./FSTextField-Dg_5M2MH.js";import"./useRules-BLoUbczm.js";import"./VTextField-1tIGNa-i.js";import"./VField-CsCQsDzP.js";import"./loader-Cbg3Y0Vf.js";import"./VProgressLinear-RvPbLduh.js";import"./index-BbGajGbl.js";import"./FSCheckbox-k4OsyMXy.js";import"./VCheckboxBtn-DdyRYrFv.js";import"./VSelectionControl-ZxFsSXB6.js";import"./FSFadeOut-A_NF1uyt.js";import"./FSLoader-B_kONFug.js";import"./FSRadio-BUPEtPTQ.js";import"./VSelect-BkwuCpOB.js";import"./VList-anxP2ZfH.js";import"./border-Bc8JJ6yi.js";import"./variant-CycCFDKT.js";import"./VImg-CY5Q6A1W.js";import"./VDivider-dVqls8K9.js";import"./VMenu-CVjtczrw.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-BzeYWyUd.js";import"./FSDialogSubmit-Dm6pSc4x.js";import"./FSDialog-D9MumRox.js";import"./FSCalendarTwin-BnEu0TuV.js";import"./VLocaleProvider-nt8weUDM.js";import"./VBtn-D8YmihV8.js";import"./position-BcLJ4qTf.js";import"./FSClock-C_JxVxxg.js";import"./FSSlider-C2I__ohs.js";import"./VSlider-BI_nMDyN.js";import"./FSNumberField-4abkYlNP.js";import"./FSForm-BG7dAxZI.js";import"./rules-Cdk9DLJR.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-CvkhM9MF.js";import"./times-CqUFey1a.js";import"./startOfDay-C4pDH4rb.js";const Se=j({name:"FSRangePicker",components:{FSCol:f,FSRow:y,FSSpan:Q,FSText:Y,FSTermField:Z,FSBaseField:X,FSRangeSlider:J,FSPlayButtons:G},props:{label:{type:String,required:!1},mode:{type:String,required:!1,default:"single"},modelValue:{type:Object,required:!0},startDate:{type:String,required:!0},endDate:{type:String,required:!0},description:{type:String,required:!1,default:null},hideHeader:{type:Boolean,required:!1,default:!1},required:{type:Boolean,required:!1,default:!1},disabled:{type:Boolean,required:!1,default:!1},playable:{type:Boolean,required:!1,default:!0},stepTime:{type:Number,required:!1,default:6e4},playingStepDuration:{type:Number,required:!1,default:50},maxWidth:{type:String,required:!1,default:null}},emits:["update:modelValue","update:startDate","update:endDate"],setup(e,{emit:t,expose:o}){const{epochToShortTimeOnlyFormat:n,epochToShortDateFormat:p,epochToDayMonthShortOnly:r,epochToISO:a,epochToMonthShortTimeFormat:x}=ge(),{convert:g}=ve(),{isMobileSized:_,isExtraSmall:ee}=he(),{getColors:te}=De(),ae=te(E.Light),v=m(!1),F=m(),u=m(g(e.startDate)),l=m(g(e.endDate)),V=C(()=>ee.value?3:_.value?4:5),P=C(()=>{const i=l.value-u.value;return i<=864e5*V.value?h.Hours:i<=2592e6*V.value?h.Days:h.Months}),re=C(()=>pe({start:u.value,end:l.value,tickCount:V.value,precision:P.value})),B=()=>{u.value=g(e.startDate),l.value=g(e.endDate)},oe=i=>{v.value=i},ne=()=>{const i=e.modelValue[1]-e.modelValue[0];t("update:modelValue",[u.value,u.value+i])},le=()=>{const i=e.modelValue[1]-e.modelValue[0];t("update:modelValue",[l.value-i,l.value])};return w([()=>e.startDate,()=>e.endDate,()=>e.modelValue],()=>{(e.modelValue[0]<u.value||e.modelValue[1]>l.value)&&t("update:modelValue",[u.value,l.value])},{immediate:!0}),w([()=>e.startDate,()=>e.endDate],()=>{B()},{immediate:!0}),w(v,i=>{clearInterval(F.value),i&&(F.value=setInterval(()=>{e.modelValue[0]+e.stepTime<=l.value&&e.modelValue[1]+e.stepTime<=l.value?t("update:modelValue",[e.modelValue[0]+e.stepTime,e.modelValue[1]+e.stepTime]):v.value=!1},e.playingStepDuration))}),ie(()=>{clearInterval(F.value)}),o({refresh:B}),{props:e,ticks:re,playing:v,ColorEnum:E,lightColors:ae,endTimestamp:l,TimePrecision:h,tickPrecision:P,startTimestamp:u,epochToISO:a,onPlayingChange:oe,onClickForward:le,onClickBackward:ne,epochToShortDateFormat:p,epochToShortTimeOnlyFormat:n,epochToDayMonthShortOnly:r,epochToMonthShortTimeFormat:x}}});function ke(e,t,o,n,p,r){return T(),R(X,{description:e.props.description,hideHeader:e.props.hideHeader,required:e.props.required,disabled:e.props.disabled,label:e.props.label,maxWidth:e.props.maxWidth},{default:s(()=>[d(y,{align:"bottom-center",gap:"32px"},{default:s(()=>[d(Z,{width:"430px",label:e.$tr("ui.instant-picker.analyze-period","Analyze Period"),startDate:e.props.startDate,endDate:e.props.endDate,disabled:e.props.disabled,"onUpdate:startDate":t[0]||(t[0]=a=>e.$emit("update:startDate",a)),"onUpdate:endDate":t[1]||(t[1]=a=>e.$emit("update:endDate",a))},null,8,["label","startDate","endDate","disabled"]),d(y,{padding:"0 0 2px 0",align:"center-center"},{default:s(()=>[d(f,null,{default:s(()=>[d(J,{minWidth:"min(300px, 90vw)",disabled:e.props.disabled,color:e.ColorEnum.Light,thumbColor:e.ColorEnum.Primary,trackFillColor:e.ColorEnum.Primary,trackSize:8,"thumb-label":"always",step:e.props.stepTime,min:e.startTimestamp,max:e.endTimestamp,hideHeader:!0,maxWidth:null,ticks:e.ticks,showTicks:"always",modelValue:e.props.modelValue,"onUpdate:modelValue":t[2]||(t[2]=a=>e.$emit("update:modelValue",a))},{"thumb-label":s(({modelValue:a})=>[d(Q,{font:"text-overline"},{default:s(()=>[U(q(e.epochToMonthShortTimeFormat(a)),1)]),_:2},1024)]),"tick-label":s(({tick:a})=>[d(y,null,{default:s(()=>[d(Y,{color:e.lightColors.dark,font:"text-overline"},{default:s(()=>[U(q(e.tickPrecision===e.TimePrecision.Hours?e.epochToShortTimeOnlyFormat(a.value):e.epochToDayMonthShortOnly(a.value)),1)]),_:2},1032,["color"])]),_:2},1024)]),_:1},8,["disabled","color","thumbColor","trackFillColor","step","min","max","ticks","modelValue"])]),_:1}),e.props.playable?(T(),R(G,{key:0,disabled:e.props.disabled,modelValue:e.playing,"onClick:backward":e.onClickBackward,"onClick:forward":e.onClickForward,"onUpdate:modelValue":e.onPlayingChange},null,8,["disabled","modelValue","onClick:backward","onClick:forward","onUpdate:modelValue"])):se("",!0)]),_:1})]),_:1})]),_:1},8,["description","hideHeader","required","disabled","label","maxWidth"])}const c=A(Se,[["render",ke]]),be=j({name:"RangePickerWithRefresh",setup(){const e=m("now - 3d"),t=m("now"),o=m([0,0]),n=m(null);return{endDate:t,modelValue:o,pickerRef:n,refresh:()=>{var r;(r=n.value)==null||r.refresh()},startDate:e}}});function ye(e,t,o,n,p,r){return T(),R(f,{gap:"20px"},{default:s(()=>[d(c,{ref:"pickerRef",modelValue:e.modelValue,"onUpdate:modelValue":t[0]||(t[0]=a=>e.modelValue=a),"start-date":e.startDate,"onUpdate:startDate":t[1]||(t[1]=a=>e.startDate=a),"end-date":e.endDate,"onUpdate:endDate":t[2]||(t[2]=a=>e.endDate=a)},null,8,["modelValue","start-date","end-date"]),d(K,{onClick:e.refresh,label:e.$tr("ui.examples.refresh","Refresh")},null,8,["onClick","label"])]),_:1})}const Fe=A(be,[["render",ye]]),Ve=`<template>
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
`;me();const{expect:D,fn:Ce,waitFor:we}=__STORYBOOK_MODULE_TEST__,ca={title:"Shared/Components/RangePicker",component:c,tags:["autodocs"],argTypes:{...fe(c)}},S={args:{startDate:"now - 3d",endDate:"now",modelValue:[0,0]},render:e=>({components:{FSCol:f,FSRangePicker:c},setup(){return{args:e}},template:`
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
    `})},k={render:()=>de(Fe),parameters:{controls:{disable:!0},docs:{source:{code:Ve}}}},b={args:{startDate:"now - 3d",endDate:"now",modelValue:[0,0],"onUpdate:modelValue":Ce()},render:e=>({components:{FSButton:K,FSCol:f,FSRangePicker:c},setup(){const t=m(!0),o=Date.now()-72*3600*1e3+3600*1e3,n=m([o,o+3600*1e3]);return{args:e,visible:t,value:n,onUpdate:r=>{n.value=r,e["onUpdate:modelValue"](r)}}},template:`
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
      </FSCol>`}),play:async({canvas:e,canvasElement:t,userEvent:o,args:n})=>{const p=ue();await o.click(await ce(t)),await we(()=>D(n["onUpdate:modelValue"]).toHaveBeenCalled()),await o.click(e.getByRole("button",{name:"Hide"}));const{started:r,stopped:a}=p.timers();await D(r.length).toBeGreaterThan(0),await D(a).toEqual(D.arrayContaining(r)),p.restore()}},fa=["Default","WithRefresh","StopsPlayingWhenUnmounted"];var W,$,O;S.parameters={...S.parameters,docs:{...(W=S.parameters)==null?void 0:W.docs,source:{originalSource:`{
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
        />
      </FSCol>
    \`
  }),
}`,...(O=($=S.parameters)==null?void 0:$.docs)==null?void 0:O.source}}};var H,M,I;k.parameters={...k.parameters,docs:{...(H=k.parameters)==null?void 0:H.docs,source:{originalSource:`{
  render: () => h(RangePickerWithRefresh),
  parameters: { controls: { disable: true }, docs: { source: { code: RangePickerWithRefreshSource } } }
}`,...(I=(M=k.parameters)==null?void 0:M.docs)==null?void 0:I.source}}};var N,z,L;b.parameters={...b.parameters,docs:{...(N=b.parameters)==null?void 0:N.docs,source:{originalSource:`{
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
}`,...(L=(z=b.parameters)==null?void 0:z.docs)==null?void 0:L.source}}};export{S as Default,b as StopsPlayingWhenUnmounted,k as WithRefresh,fa as __namedExportsOrder,ca as default};
