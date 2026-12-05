import{aa as A,r as m,c as C,Q as w,aw as ie,af as G,ag as R,ai as s,am as T,b as d,an as U,ao as q,al as se,A as de,a7 as me}from"./iframe-D66aMssq.js";import{_ as j,T as S,c as pe,s as ue,f as ce}from"./FSPlayButtons-CjZJ2weF.js";import{a as fe}from"./properties-Qw-O9fbT.js";import{F as f}from"./FSCol-ZQsvlvlu.js";import{_ as K}from"./FSButton-BqXFFlkY.js";import{_ as y}from"./FSRow-lMkV5MGu.js";import{_ as Q}from"./FSSpan-5ne5ewzW.js";import{_ as Y}from"./FSText-DuJMK2v2.js";import{F as J}from"./FSRangeSlider-9Ful-2ZP.js";import{_ as X}from"./FSBaseField-Db74vm8i.js";import{F as Z}from"./FSTermField-D1hm7rHb.js";import{u as ge}from"./useDateFormat-BxK8G8Bb.js";import{u as ve}from"./useDateExpression-CKId7C81.js";import{u as Se}from"./useBreakpoints-DA4C5BU1.js";import{u as he,C as E}from"./useColors-CBh8UXXb.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIcon-BOKikhNu.js";import"./css-CSYD2b8o.js";import"./VIcon-cu7EpKkS.js";import"./color-BGBH_ofn.js";import"./size-CHb9InAl.js";import"./FSCard-BSSNnuQR.js";import"./FSRouterLink-CHcsiFxb.js";import"./VProgressCircular-BtIpFCUL.js";import"./intersectionObserver-DmWHhma8.js";import"./attrs-MHE5gvkP.js";import"./useSlots-DYTPHP8z.js";import"./VSliderTrack-BDbK9I2t.js";import"./index-BWRjBuYh.js";import"./elevation-CVupcpGk.js";import"./index-gRDotd2t.js";import"./rounded-C1bO1qni.js";import"./VInput-D9j8lXs_.js";import"./transition-lGG7H3s-.js";import"./density-Dpw5K7Y6.js";import"./VLabel-9o3cZGzS.js";import"./FSSelectField-DKOSt-X5.js";import"./FSDialogMenu-wyKu3pGt.js";import"./VDialog-CPsG7Or1.js";import"./VOverlay-Bw8unFmu.js";import"./easing-DY7PVvcf.js";import"./anchor-3Q5UAXgw.js";import"./lazy-2IhTRjKR.js";import"./router-DJaftVBW.js";import"./scopeId-a60ZMqCU.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-U439HbJa.js";import"./VDefaultsProvider-D0ZmUwM9.js";import"./FSSlideGroup-D8iXgnty.js";import"./FSButtonNextIcon-T5oJhxWT.js";import"./VSlideGroup-ndNF53wm.js";import"./group-D2vfIZci.js";import"./VSlideGroupItem-BRPaS6gS.js";import"./FSToggleSet-DskR3zHf.js";import"./FSWrapGroup-OvIYOfsF.js";import"./FSTextField-DKepci-n.js";import"./useRules-DNolPdez.js";import"./VTextField-DkYL3zpV.js";import"./VField-CZfr1xHe.js";import"./loader-4QB1KYlc.js";import"./VProgressLinear-CKyyX948.js";import"./index-B3D3jRU_.js";import"./FSCheckbox-BsdjMYht.js";import"./VCheckboxBtn-cE2PFBrL.js";import"./VSelectionControl-Bzy7EdIS.js";import"./FSFadeOut-B6zgWQx0.js";import"./FSLoader-Di3FCchD.js";import"./FSRadio-DO6ikW5S.js";import"./VSelect-0U-VgNcN.js";import"./VList-3rbLDfRW.js";import"./border-Ua3jKm5W.js";import"./variant-DzbJDwLD.js";import"./VImg-DuMd95wV.js";import"./VMenu-C3rRjNHs.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-vR_v_CYm.js";import"./FSDialogSubmit-Deiak0pp.js";import"./FSDialog-5UFMsj-Q.js";import"./FSCalendarTwin-C-6y46jP.js";import"./VLocaleProvider-BZaE0I9G.js";import"./VBtn-3Q0NeQa0.js";import"./position-B_1rv8N7.js";import"./FSClock-CJez_IuG.js";import"./FSSlider-1weCXal-.js";import"./VSlider-DNXPMTpz.js";import"./FSNumberField-CdwtXGIs.js";import"./FSForm-Bjtg0hzM.js";import"./rules-Csss6XH9.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-BzVpobQm.js";import"./times-CqUFey1a.js";import"./startOfDay-C4pDH4rb.js";const De=A({name:"FSRangePicker",components:{FSCol:f,FSRow:y,FSSpan:Q,FSText:Y,FSTermField:Z,FSBaseField:X,FSRangeSlider:J,FSPlayButtons:j},props:{label:{type:String,required:!1},mode:{type:String,required:!1,default:"single"},modelValue:{type:Object,required:!0},startDate:{type:String,required:!0},endDate:{type:String,required:!0},description:{type:String,required:!1,default:null},hideHeader:{type:Boolean,required:!1,default:!1},required:{type:Boolean,required:!1,default:!1},disabled:{type:Boolean,required:!1,default:!1},playable:{type:Boolean,required:!1,default:!0},stepTime:{type:Number,required:!1,default:6e4},playingStepDuration:{type:Number,required:!1,default:50},maxWidth:{type:String,required:!1,default:null}},emits:["update:modelValue","update:startDate","update:endDate"],setup(e,{emit:t,expose:o}){const{epochToShortTimeOnlyFormat:n,epochToShortDateFormat:p,epochToDayMonthShortOnly:r,epochToISO:a,epochToMonthShortTimeFormat:x}=ge(),{convert:g}=ve(),{isMobileSized:_,isExtraSmall:ee}=Se(),{getColors:te}=he(),ae=te(E.Light),v=m(!1),F=m(),u=m(g(e.startDate)),l=m(g(e.endDate)),V=C(()=>ee.value?3:_.value?4:5),P=C(()=>{const i=l.value-u.value;return i<=864e5*V.value?S.Hours:i<=2592e6*V.value?S.Days:S.Months}),re=C(()=>pe({start:u.value,end:l.value,tickCount:V.value,precision:P.value})),B=()=>{u.value=g(e.startDate),l.value=g(e.endDate)},oe=i=>{v.value=i},ne=()=>{const i=e.modelValue[1]-e.modelValue[0];t("update:modelValue",[u.value,u.value+i])},le=()=>{const i=e.modelValue[1]-e.modelValue[0];t("update:modelValue",[l.value-i,l.value])};return w([()=>e.startDate,()=>e.endDate,()=>e.modelValue],()=>{(e.modelValue[0]<u.value||e.modelValue[1]>l.value)&&t("update:modelValue",[u.value,l.value])},{immediate:!0}),w([()=>e.startDate,()=>e.endDate],()=>{B()},{immediate:!0}),w(v,i=>{clearInterval(F.value),i&&(F.value=setInterval(()=>{e.modelValue[0]+e.stepTime<=l.value&&e.modelValue[1]+e.stepTime<=l.value?t("update:modelValue",[e.modelValue[0]+e.stepTime,e.modelValue[1]+e.stepTime]):v.value=!1},e.playingStepDuration))}),ie(()=>{clearInterval(F.value)}),o({refresh:B}),{props:e,ticks:re,playing:v,ColorEnum:E,lightColors:ae,endTimestamp:l,TimePrecision:S,tickPrecision:P,startTimestamp:u,epochToISO:a,onPlayingChange:oe,onClickForward:le,onClickBackward:ne,epochToShortDateFormat:p,epochToShortTimeOnlyFormat:n,epochToDayMonthShortOnly:r,epochToMonthShortTimeFormat:x}}});function ke(e,t,o,n,p,r){return T(),R(X,{description:e.props.description,hideHeader:e.props.hideHeader,required:e.props.required,disabled:e.props.disabled,label:e.props.label,maxWidth:e.props.maxWidth},{default:s(()=>[d(y,{align:"bottom-center",gap:"32px"},{default:s(()=>[d(Z,{width:"430px",label:e.$tr("ui.instant-picker.analyze-period","Analyze Period"),startDate:e.props.startDate,endDate:e.props.endDate,disabled:e.props.disabled,"onUpdate:startDate":t[0]||(t[0]=a=>e.$emit("update:startDate",a)),"onUpdate:endDate":t[1]||(t[1]=a=>e.$emit("update:endDate",a))},null,8,["label","startDate","endDate","disabled"]),d(y,{padding:"0 0 2px 0",align:"center-center"},{default:s(()=>[d(f,null,{default:s(()=>[d(J,{minWidth:"min(300px, 90vw)",disabled:e.props.disabled,color:e.ColorEnum.Light,thumbColor:e.ColorEnum.Primary,trackFillColor:e.ColorEnum.Primary,trackSize:8,"thumb-label":"always",step:e.props.stepTime,min:e.startTimestamp,max:e.endTimestamp,hideHeader:!0,maxWidth:null,ticks:e.ticks,showTicks:"always",modelValue:e.props.modelValue,"onUpdate:modelValue":t[2]||(t[2]=a=>e.$emit("update:modelValue",a))},{"thumb-label":s(({modelValue:a})=>[d(Q,{font:"text-overline"},{default:s(()=>[U(q(e.epochToMonthShortTimeFormat(a)),1)]),_:2},1024)]),"tick-label":s(({tick:a})=>[d(y,null,{default:s(()=>[d(Y,{color:e.lightColors.dark,font:"text-overline"},{default:s(()=>[U(q(e.tickPrecision===e.TimePrecision.Hours?e.epochToShortTimeOnlyFormat(a.value):e.epochToDayMonthShortOnly(a.value)),1)]),_:2},1032,["color"])]),_:2},1024)]),_:1},8,["disabled","color","thumbColor","trackFillColor","step","min","max","ticks","modelValue"])]),_:1}),e.props.playable?(T(),R(j,{key:0,disabled:e.props.disabled,modelValue:e.playing,"onClick:backward":e.onClickBackward,"onClick:forward":e.onClickForward,"onUpdate:modelValue":e.onPlayingChange},null,8,["disabled","modelValue","onClick:backward","onClick:forward","onUpdate:modelValue"])):se("",!0)]),_:1})]),_:1})]),_:1},8,["description","hideHeader","required","disabled","label","maxWidth"])}const c=G(De,[["render",ke]]),be=A({name:"RangePickerWithRefresh",setup(){const e=m("now - 3d"),t=m("now"),o=m([0,0]),n=m(null);return{endDate:t,modelValue:o,pickerRef:n,refresh:()=>{var r;(r=n.value)==null||r.refresh()},startDate:e}}});function ye(e,t,o,n,p,r){return T(),R(f,{gap:"20px"},{default:s(()=>[d(c,{ref:"pickerRef",modelValue:e.modelValue,"onUpdate:modelValue":t[0]||(t[0]=a=>e.modelValue=a),"start-date":e.startDate,"onUpdate:startDate":t[1]||(t[1]=a=>e.startDate=a),"end-date":e.endDate,"onUpdate:endDate":t[2]||(t[2]=a=>e.endDate=a)},null,8,["modelValue","start-date","end-date"]),d(K,{onClick:e.refresh,label:e.$tr("ui.examples.refresh","Refresh")},null,8,["onClick","label"])]),_:1})}const Fe=G(be,[["render",ye]]),Ve=`<template>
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
`;me();const{expect:h,fn:Ce,waitFor:we}=__STORYBOOK_MODULE_TEST__,ua={title:"Shared/Components/RangePicker",component:c,tags:["autodocs"],argTypes:{...fe(c)}},D={args:{startDate:"now - 3d",endDate:"now",modelValue:[0,0]},render:e=>({components:{FSCol:f,FSRangePicker:c},setup(){return{args:e}},template:`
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
      </FSCol>`}),play:async({canvas:e,canvasElement:t,userEvent:o,args:n})=>{const p=ue();await o.click(await ce(t)),await we(()=>h(n["onUpdate:modelValue"]).toHaveBeenCalled()),await o.click(e.getByRole("button",{name:"Hide"}));const{started:r,stopped:a}=p.timers();await h(r.length).toBeGreaterThan(0),await h(a).toEqual(h.arrayContaining(r)),p.restore()}},ca=["Default","WithRefresh","StopsPlayingWhenUnmounted"];var W,$,O;D.parameters={...D.parameters,docs:{...(W=D.parameters)==null?void 0:W.docs,source:{originalSource:`{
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
}`,...(O=($=D.parameters)==null?void 0:$.docs)==null?void 0:O.source}}};var H,M,I;k.parameters={...k.parameters,docs:{...(H=k.parameters)==null?void 0:H.docs,source:{originalSource:`{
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
}`,...(L=(z=b.parameters)==null?void 0:z.docs)==null?void 0:L.source}}};export{D as Default,b as StopsPlayingWhenUnmounted,k as WithRefresh,ca as __namedExportsOrder,ua as default};
