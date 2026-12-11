import{ac as A,r as p,c as C,R as w,ay as ie,ah as K,ai as g,ak as l,ao as k,b as d,ap as I,aq as R,an as q,B as de,s as pe}from"./iframe-DYrOfB0-.js";import{_ as Y,T as f,c as ue,s as me,f as ce}from"./FSPlayButtons-PJ97l1Wt.js";import{F as c}from"./FSCol-DmvFj65y.js";import{_ as j}from"./FSButton-DTKiSQgP.js";import{_ as b}from"./FSRow-CngEgrH8.js";import{_ as J}from"./FSSpan-De6pWvYa.js";import{_ as Q}from"./FSText-MVCHgY9z.js";import{_ as X}from"./FSSlider-qVnD50vr.js";import{_ as Z}from"./FSBaseField-DMMkpiF2.js";import{F as _}from"./FSTermField-cmCrYMv2.js";import{u as fe}from"./useDateFormat-XUJC3DPm.js";import{u as ve}from"./useDateExpression-DsGrqplo.js";import{u as Se}from"./useBreakpoints-By5wChpW.js";import{u as he,C as W}from"./useColors-Da6DB1f5.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIcon-DBU9YXSn.js";import"./css-DgSz3KQb.js";import"./VIcon-By5JXaO3.js";import"./color-CDLOe4ns.js";import"./size-CwVR4NAN.js";import"./FSCard-2vAhYZlM.js";import"./FSRouterLink-UhHVjO7M.js";import"./VProgressCircular-B-ztZj6o.js";import"./intersectionObserver-DA1T39dV.js";import"./attrs-MHE5gvkP.js";import"./useSlots-rzjKwVv1.js";import"./vuetify-CTP8_15k.js";import"./VSlider-Br8ak14G.js";import"./VSliderTrack-D7T8NcF1.js";import"./index-BZmU3gUN.js";import"./elevation-DyyD9Et5.js";import"./index-Qb3EliSM.js";import"./rounded-CH54MlZ8.js";import"./VInput-B-4dh-n6.js";import"./transition-BBC3DTGV.js";import"./density-B5-Jnt1p.js";import"./VLabel-Dz5LA2CW.js";import"./useRules-CeVomHsU.js";import"./FSSelectField-CSgDJUnP.js";import"./FSDialogMenu-Bk76Bq4s.js";import"./VDialog-pX8sYBrv.js";import"./VOverlay-3qQCghCn.js";import"./easing-DY7PVvcf.js";import"./anchor-CohdFJn6.js";import"./lazy-B1THSnbk.js";import"./router-J_LcR9uA.js";import"./scopeId-CYpU7zqZ.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-BR_t5EYr.js";import"./VDefaultsProvider-B55PBrFR.js";import"./FSSlideGroup-DmwH1h3C.js";import"./FSButtonNextIcon-Dc0ssEQN.js";import"./VSlideGroup-CKm7I6_N.js";import"./group-Cjp5G90B.js";import"./VSlideGroupItem-7n3N_k3E.js";import"./FSToggleSet-00Jtmav4.js";import"./FSWrapGroup-BZZ-PWLQ.js";import"./FSTextField-Dw2lc1iA.js";import"./VTextField-BIkipThq.js";import"./VField-DTR-bNrv.js";import"./loader-C-9sQSV1.js";import"./VProgressLinear-ClKDgd-T.js";import"./index-BAgk6rcu.js";import"./FSCheckbox-DepDDl28.js";import"./VCheckboxBtn-DD8VNNo3.js";import"./VSelectionControl-BQTPg_B6.js";import"./FSFadeOut-B8XsoSHY.js";import"./FSLoader-FzBjhKub.js";import"./FSRadio-6psmSuXA.js";import"./VSelect-BROpFTIM.js";import"./VList-B3TUcUEW.js";import"./border-BdGu89EY.js";import"./variant-DJNjMTiY.js";import"./VImg-DWjBSeFs.js";import"./VMenu-BZwURk7r.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-BAhzsb4w.js";import"./FSDialogSubmit-U9fm2Tox.js";import"./FSDialog-Cq1WS-3l.js";import"./FSForm-6KltboVP.js";import"./FSCalendarTwin-SXreSu6L.js";import"./VLocaleProvider-CSkVt3mt.js";import"./VBtn-DRvZMiqM.js";import"./position-sziRq5Dg.js";import"./FSClock-KCNQv1LI.js";import"./useConfirmEdit-Du_iWniA.js";import"./FSNumberField-BeOLz4Bq.js";import"./props-CkbQL5BV.js";import"./useCompositeValue-BtvQJ-Nw.js";import"./rules-CAjrJp_G.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-CKvAB1hw.js";import"./times-CqUFey1a.js";import"./startOfDay-C4pDH4rb.js";const De=A({name:"FSInstantPicker",components:{FSCol:c,FSRow:b,FSSpan:J,FSText:Q,FSSlider:X,FSTermField:_,FSBaseField:Z,FSPlayButtons:Y},props:{label:{type:String,required:!1},modelValue:{type:Number,required:!1},startDate:{type:String,required:!1,default:null},endDate:{type:String,required:!1,default:null},description:{type:String,required:!1,default:null},hideHeader:{type:Boolean,required:!1,default:!1},required:{type:Boolean,required:!1,default:!1},disabled:{type:Boolean,required:!1,default:!1},playable:{type:Boolean,required:!1,default:!0},stepTime:{type:Number,required:!1,default:6e4},playingStepDuration:{type:Number,required:!1,default:50},maxWidth:{type:String,required:!1,default:null}},emits:["update:modelValue","update:startDate","update:endDate"],setup(e,{emit:t,expose:o}){const{epochToShortTimeOnlyFormat:s,epochToShortDateFormat:r,epochToDayMonthShortOnly:i,epochToISO:a,epochToMonthShortTimeFormat:x}=fe(),{convert:P}=ve(),{isMobileSized:ee,isExtraSmall:te}=Se(),{getColors:ae}=he(),ne=ae(W.Light),m=p(!1),F=p(),T=()=>e.startDate==null||e.endDate==null?null:{start:P(e.startDate),end:P(e.endDate)},n=p(T()),V=C(()=>te.value?3:ee.value?4:5),B=C(()=>{const u=n.value==null?0:n.value.end-n.value.start;return u<=864e5*V.value?f.Hours:u<=2592e6*V.value?f.Days:f.Months}),oe=C(()=>n.value==null?[]:ue({start:n.value.start,end:n.value.end,tickCount:V.value,precision:B.value})),U=()=>{n.value=T()},re=u=>{m.value=u},le=()=>{n.value!=null&&t("update:modelValue",n.value.start)},se=()=>{n.value!=null&&t("update:modelValue",n.value.end)};return w([()=>e.startDate,()=>e.endDate,()=>e.modelValue],()=>{n.value!=null&&(!e.modelValue||e.modelValue<n.value.start||e.modelValue>n.value.end)&&t("update:modelValue",n.value.end)},{immediate:!0}),w([()=>e.startDate,()=>e.endDate],()=>{U()},{immediate:!0}),w(m,u=>{clearInterval(F.value),u&&(F.value=setInterval(()=>{n.value==null?m.value=!1:e.modelValue&&e.modelValue+e.stepTime<=n.value.end?t("update:modelValue",e.modelValue+e.stepTime):(t("update:modelValue",n.value.end),m.value=!1)},e.playingStepDuration))}),ie(()=>{clearInterval(F.value)}),o({refresh:U}),{props:e,ticks:oe,playing:m,ColorEnum:W,lightColors:ne,bounds:n,TimePrecision:f,tickPrecision:B,epochToISO:a,onPlayingChange:re,onClickForward:se,onClickBackward:le,epochToShortDateFormat:r,epochToShortTimeOnlyFormat:s,epochToDayMonthShortOnly:i,epochToMonthShortTimeFormat:x}}});function ge(e,t,o,s,r,i){return k(),g(Z,{description:e.props.description,hideHeader:e.props.hideHeader,required:e.props.required,disabled:e.props.disabled,label:e.props.label,maxWidth:e.props.maxWidth},{default:l(()=>[d(b,{align:"bottom-center",gap:"32px"},{default:l(()=>[d(_,{width:"430px",label:e.$tr("ui.instant-picker.analyze-period","Analyze Period"),startDate:e.props.startDate,endDate:e.props.endDate,disabled:e.props.disabled,"onUpdate:startDate":t[0]||(t[0]=a=>e.$emit("update:startDate",a)),"onUpdate:endDate":t[1]||(t[1]=a=>e.$emit("update:endDate",a))},null,8,["label","startDate","endDate","disabled"]),e.bounds?(k(),g(b,{key:0,padding:"0 0 2px 0",align:"center-center"},{default:l(()=>[d(c,null,{default:l(()=>[d(X,{minWidth:"min(300px, 90vw)",disabled:e.props.disabled,color:e.ColorEnum.Light,thumbColor:e.ColorEnum.Primary,trackSize:8,"thumb-label":"always",step:e.props.stepTime,min:e.bounds.start,max:e.bounds.end,hideHeader:!0,maxWidth:null,ticks:e.ticks,showTicks:"always",modelValue:e.props.modelValue,"onUpdate:modelValue":t[2]||(t[2]=a=>e.$emit("update:modelValue",a))},{"thumb-label":l(({modelValue:a})=>[d(J,{font:"text-overline"},{default:l(()=>[I(R(e.epochToMonthShortTimeFormat(a)),1)]),_:2},1024)]),"tick-label":l(({tick:a})=>[d(b,null,{default:l(()=>[d(Q,{color:e.lightColors.dark,font:"text-overline"},{default:l(()=>[I(R(e.tickPrecision===e.TimePrecision.Hours?e.epochToShortTimeOnlyFormat(a.value):e.epochToDayMonthShortOnly(a.value)),1)]),_:2},1032,["color"])]),_:2},1024)]),_:1},8,["disabled","color","thumbColor","step","min","max","ticks","modelValue"])]),_:1}),e.props.playable?(k(),g(Y,{key:0,disabled:e.props.disabled,modelValue:e.playing,"onClick:backward":e.onClickBackward,"onClick:forward":e.onClickForward,"onUpdate:modelValue":e.onPlayingChange},null,8,["disabled","modelValue","onClick:backward","onClick:forward","onUpdate:modelValue"])):q("",!0)]),_:1})):q("",!0)]),_:1})]),_:1},8,["description","hideHeader","required","disabled","label","maxWidth"])}const y=K(De,[["render",ge]]),ke=A({name:"InstantPickerWithRefresh",setup(){const e=p("now - 3d"),t=p("now"),o=p(0),s=p(null);return{endDate:t,modelValue:o,pickerRef:s,refresh:()=>{var i;(i=s.value)==null||i.refresh()},startDate:e}}});function be(e,t,o,s,r,i){return k(),g(c,{gap:"20px"},{default:l(()=>[d(y,{ref:"pickerRef",modelValue:e.modelValue,"onUpdate:modelValue":t[0]||(t[0]=a=>e.modelValue=a),"start-date":e.startDate,"onUpdate:startDate":t[1]||(t[1]=a=>e.startDate=a),"end-date":e.endDate,"onUpdate:endDate":t[2]||(t[2]=a=>e.endDate=a)},null,8,["modelValue","start-date","end-date"]),d(j,{onClick:e.refresh,label:e.$tr("ui.examples.refresh","Refresh")},null,8,["onClick","label"])]),_:1})}const ye=K(ke,[["render",be]]),Fe=`<template>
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
