import{aa as te,r as i,c as U,Q as q,ax as ae,ag as re,ah as R,aj as o,an as g,ao as H,b as s,ap as O,aq as W,am as ne,a7 as oe}from"./iframe-o7GgpNdu.js";import{F as le,T as v,c as se,s as ie,f as de}from"./FSPlayButtons-CLITNOmR.js";import{F as D}from"./FSCol-CBBt1YBe.js";import{F as Q}from"./FSButton-CLru_L5p.js";import{F as b}from"./FSRow-DM2IM-Hj.js";import{_ as Y}from"./FSSpan-Cp8O4g9-.js";import{F as pe}from"./FSText-D0dKs_t9.js";import{F as me}from"./FSSlider-DjN_bYOC.js";import{F as ue}from"./FSBaseField-CStME5XA.js";import{F as ce}from"./FSTermField-DIcBWO8X.js";import{u as fe}from"./useDateFormat-DfJ51bRg.js";import{u as ge}from"./useDateExpression-D5RseApc.js";import{u as De}from"./useBreakpoints-6tUIJjJR.js";import{u as Se,C as $}from"./useColors-BNi1wxOe.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIcon-isME0-an.js";import"./css-A97KoUEy.js";import"./VIcon-D02Iicnb.js";import"./color-DDM4Y9pa.js";import"./size-DhAKDz45.js";import"./FSCard-Ddd0yIaT.js";import"./FSRouterLink-BG_A7DIL.js";import"./VProgressCircular-CtxYPqn-.js";import"./intersectionObserver-DX81dqJW.js";import"./attrs-MHE5gvkP.js";import"./useSlots-CjW_5Cz9.js";import"./VSlider-DQpkWyr6.js";import"./VSliderTrack-LWSSv53l.js";import"./index-gJ20pEED.js";import"./elevation-B_fVqdLU.js";import"./index-2ij-qyu-.js";import"./rounded-Cvb6P2KU.js";import"./VInput-A5Fv9amJ.js";import"./transition-D10ufFqv.js";import"./density-CZHwXjVL.js";import"./VLabel-DAzXnBvd.js";import"./FSSelectField-B3gvBWP1.js";import"./FSDialogMenu-u4kPDm1W.js";import"./VDialog-BixeFGuK.js";import"./VOverlay-DI2MrZW_.js";import"./easing-DY7PVvcf.js";import"./anchor-CyDNMOHR.js";import"./lazy-CcKdUnD5.js";import"./router-DcfpD76d.js";import"./scopeId-Dii2pI2k.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-BPKwZFaQ.js";import"./VDefaultsProvider-5t0ixeJt.js";import"./FSSlideGroup-BvUPanh2.js";import"./FSButtonNextIcon-Cbh3apXY.js";import"./VSlideGroup-DzDDalKl.js";import"./group-vCi1fCL6.js";import"./VSlideGroupItem-Cazg-bbS.js";import"./FSToggleSet-CIrxWXhC.js";import"./FSWrapGroup-CCpx1n5B.js";import"./FSTextField-D3vmmlPh.js";import"./useRules-CGVwkWbl.js";import"./VTextField-t15LRDsE.js";import"./VField-DONdCVzH.js";import"./loader-BSh9PpMF.js";import"./VProgressLinear-DEDWrNei.js";import"./index-XlQsFLJ6.js";import"./FSCheckbox-BwrE-0eJ.js";import"./VCheckboxBtn-BtLHiER_.js";import"./VSelectionControl-DO2DSXVc.js";import"./FSFadeOut-Dc3RHuYd.js";import"./FSLoader-DdvCd2sP.js";import"./FSRadio-D9AFPEDd.js";import"./VSelect-A4swySij.js";import"./VList-qWXOEiH5.js";import"./border-3XQmQahu.js";import"./variant-CODucLhw.js";import"./VImg-C3IHoHl8.js";import"./VDivider-AS6PsRxR.js";import"./VMenu-Dl9OL8OS.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-CxM_VLBN.js";import"./FSDialogSubmit-CQ1mESUy.js";import"./FSDialog-DuCDPz6M.js";import"./FSCalendarTwin-CeYy9Uq8.js";import"./VLocaleProvider-Cn--7Gtr.js";import"./VBtn-BBHEeRNm.js";import"./position-CssFoGFK.js";import"./FSClock-CsVFh9xU.js";import"./FSNumberField-BifrBbFQ.js";import"./FSForm-_84wpvSB.js";import"./rules-CWYLd42n.js";import"./time-DTVqMH9T.js";import"./times-CqUFey1a.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";const ve=te({name:"FSInstantPicker",components:{FSCol:D,FSRow:b,FSSpan:Y,FSText:pe,FSSlider:me,FSTermField:ce,FSBaseField:ue,FSPlayButtons:le},props:{label:{type:String,required:!1},modelValue:{type:Number,required:!1},startDate:{type:String,required:!0},endDate:{type:String,required:!0},description:{type:String,required:!1,default:null},hideHeader:{type:Boolean,required:!1,default:!1},required:{type:Boolean,required:!1,default:!1},disabled:{type:Boolean,required:!1,default:!1},playable:{type:Boolean,required:!1,default:!0},stepTime:{type:Number,required:!1,default:6e4},playingStepDuration:{type:Number,required:!1,default:50},maxWidth:{type:String,required:!1,default:null}},emits:["update:modelValue","update:startDate","update:endDate"],setup(e,{emit:t,expose:r}){const{epochToShortTimeOnlyFormat:u,epochToShortDateFormat:l,epochToDayMonthShortOnly:c,epochToISO:f,epochToMonthShortTimeFormat:C}=fe(),{convert:d}=ge(),{isMobileSized:w,isExtraSmall:T}=De(),{getColors:a}=Se(),J=a($.Light),S=i(!1),B=i(),p=i(d(e.startDate)),n=i(d(e.endDate)),P=U(()=>T.value?3:w.value?4:5),I=U(()=>{const m=n.value-p.value;return m<=864e5*P.value?v.Hours:m<=2592e6*P.value?v.Days:v.Months}),X=U(()=>se({start:p.value,end:n.value,tickCount:P.value,precision:I.value})),E=()=>{p.value=d(e.startDate),n.value=d(e.endDate)},Z=m=>{S.value=m},_=()=>{t("update:modelValue",p.value)},ee=()=>{t("update:modelValue",n.value)};return q([()=>e.startDate,()=>e.endDate,()=>e.modelValue],()=>{(!e.modelValue||e.modelValue<p.value||e.modelValue>n.value)&&t("update:modelValue",n.value)},{immediate:!0}),q([()=>e.startDate,()=>e.endDate],()=>{E()},{immediate:!0}),q(S,m=>{clearInterval(B.value),m&&(B.value=setInterval(()=>{e.modelValue&&e.modelValue+e.stepTime<=n.value?t("update:modelValue",e.modelValue+e.stepTime):(t("update:modelValue",n.value),S.value=!1)},e.playingStepDuration))}),ae(()=>{clearInterval(B.value)}),r({refresh:E}),{props:e,ticks:X,playing:S,ColorEnum:$,lightColors:J,endTimestamp:n,TimePrecision:v,tickPrecision:I,startTimestamp:p,epochToISO:f,onPlayingChange:Z,onClickForward:ee,onClickBackward:_,epochToShortDateFormat:l,epochToShortTimeOnlyFormat:u,epochToDayMonthShortOnly:c,epochToMonthShortTimeFormat:C}}});function Fe(e,t,r,u,l,c){const f=g("FSTermField"),C=g("FSText"),d=g("FSSlider"),w=g("FSPlayButtons"),T=g("FSBaseField");return H(),R(T,{description:e.props.description,hideHeader:e.props.hideHeader,required:e.props.required,disabled:e.props.disabled,label:e.props.label,maxWidth:e.props.maxWidth},{default:o(()=>[s(b,{align:"bottom-center",gap:"32px"},{default:o(()=>[s(f,{width:"430px",label:e.$tr("ui.instant-picker.analyze-period","Analyze Period"),startDate:e.props.startDate,endDate:e.props.endDate,disabled:e.props.disabled,"onUpdate:startDate":t[0]||(t[0]=a=>e.$emit("update:startDate",a)),"onUpdate:endDate":t[1]||(t[1]=a=>e.$emit("update:endDate",a))},null,8,["label","startDate","endDate","disabled"]),s(b,{padding:"0 0 2px 0",align:"center-center"},{default:o(()=>[s(D,null,{default:o(()=>[s(d,{minWidth:"min(300px, 90vw)",disabled:e.props.disabled,color:e.ColorEnum.Light,thumbColor:e.ColorEnum.Primary,trackSize:8,"thumb-label":"always",step:e.props.stepTime,min:e.startTimestamp,max:e.endTimestamp,hideHeader:!0,maxWidth:null,ticks:e.ticks,showTicks:"always",modelValue:e.props.modelValue,"onUpdate:modelValue":t[2]||(t[2]=a=>e.$emit("update:modelValue",a))},{"thumb-label":o(({modelValue:a})=>[s(Y,{font:"text-overline"},{default:o(()=>[O(W(e.epochToMonthShortTimeFormat(a)),1)]),_:2},1024)]),"tick-label":o(({tick:a})=>[s(b,null,{default:o(()=>[s(C,{color:e.lightColors.dark,font:"text-overline"},{default:o(()=>[O(W(e.tickPrecision===e.TimePrecision.Hours?e.epochToShortTimeOnlyFormat(a.value):e.epochToDayMonthShortOnly(a.value)),1)]),_:2},1032,["color"])]),_:2},1024)]),_:1},8,["disabled","color","thumbColor","step","min","max","ticks","modelValue"])]),_:1}),e.props.playable?(H(),R(w,{key:0,disabled:e.props.disabled,modelValue:e.playing,"onClick:backward":e.onClickBackward,"onClick:forward":e.onClickForward,"onUpdate:modelValue":e.onPlayingChange},null,8,["disabled","modelValue","onClick:backward","onClick:forward","onUpdate:modelValue"])):ne("",!0)]),_:1})]),_:1})]),_:1},8,["description","hideHeader","required","disabled","label","maxWidth"])}const V=re(ve,[["render",Fe]]);oe();const{expect:F,fn:he,waitFor:ke}=__STORYBOOK_MODULE_TEST__,la={title:"Shared/Components/InstantPicker",component:V,tags:["autodocs"],argTypes:{"onUpdate:startDate":{action:"update:startDate"},"onUpdate:endDate":{action:"update:endDate"},"onUpdate:modelValue":{action:"update:modelValue"}}},h={args:{startDate:"now - 3d",endDate:"now",modelValue:0},render:e=>({components:{FSCol:D,FSInstantPicker:V},setup(){return{args:e}},template:`
      <FSCol
        gap="20px"
      >
        <FSInstantPicker
          v-bind="args"
          v-model="args.modelValue"
          v-model:start-date="args.startDate"
          v-model:end-date="args.endDate"
          @update:startDate="args['update:startDate']"
          @update:endDate="args['update:endDate']"
          @update:modelValue="args['update:modelValue']"
        />
      </FSCol>
    `})},k={args:{startDate:"now - 3d",endDate:"now",modelValue:0},render:e=>({components:{FSCol:D,FSInstantPicker:V,FSButton:Q},setup(){const t=i(null);return{args:e,pickerRef:t,refresh:()=>{t.value&&t.value.refresh()}}},template:`
      <FSCol
        gap="20px"
      >
        <FSInstantPicker
          ref="pickerRef"
          v-bind="args"
          v-model="args.modelValue"
          v-model:start-date="args.startDate"
          v-model:end-date="args.endDate"
          @update:startDate="args['update:startDate']"
          @update:endDate="args['update:endDate']"
          @update:modelValue="args['update:modelValue']"
        />
        <FSButton
          @click="refresh"
          label="Refresh"
        />
      </FSCol>
    `})},y={args:{startDate:"now - 3d",endDate:"now",modelValue:0,"onUpdate:modelValue":he()},render:e=>({components:{FSButton:Q,FSCol:D,FSInstantPicker:V},setup(){const t=i(!0),r=i(Date.now()-72*3600*1e3+3600*1e3);return{args:e,visible:t,value:r,onUpdate:l=>{r.value=l,e["onUpdate:modelValue"](l)}}},template:`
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
      </FSCol>`}),play:async({canvas:e,canvasElement:t,userEvent:r,args:u})=>{const l=ie();await r.click(await de(t)),await ke(()=>F(u["onUpdate:modelValue"]).toHaveBeenCalled()),await r.click(e.getByRole("button",{name:"Hide"}));const{started:c,stopped:f}=l.timers();await F(c.length).toBeGreaterThan(0),await F(f).toEqual(F.arrayContaining(c)),l.restore()}},sa=["Default","WithRefresh","StopsPlayingWhenUnmounted"];var M,N,z;h.parameters={...h.parameters,docs:{...(M=h.parameters)==null?void 0:M.docs,source:{originalSource:`{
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
          @update:startDate="args['update:startDate']"
          @update:endDate="args['update:endDate']"
          @update:modelValue="args['update:modelValue']"
        />
      </FSCol>
    \`
  }),
}`,...(z=(N=h.parameters)==null?void 0:N.docs)==null?void 0:z.source}}};var x,L,G;k.parameters={...k.parameters,docs:{...(x=k.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    startDate: 'now - 3d',
    endDate: 'now',
    modelValue: 0,
  },
  render: (args) => ({
    components: { FSCol, FSInstantPicker, FSButton },
    setup() {
      const pickerRef= ref<typeof FSInstantPicker | null>(null);

      const refresh = () => {
        if (pickerRef.value) {
          pickerRef.value.refresh();
        }
      };

      return { args, pickerRef, refresh };
    },
    template: \`
      <FSCol
        gap="20px"
      >
        <FSInstantPicker
          ref="pickerRef"
          v-bind="args"
          v-model="args.modelValue"
          v-model:start-date="args.startDate"
          v-model:end-date="args.endDate"
          @update:startDate="args['update:startDate']"
          @update:endDate="args['update:endDate']"
          @update:modelValue="args['update:modelValue']"
        />
        <FSButton
          @click="refresh"
          label="Refresh"
        />
      </FSCol>
    \`
  }),
}`,...(G=(L=k.parameters)==null?void 0:L.docs)==null?void 0:G.source}}};var j,A,K;y.parameters={...y.parameters,docs:{...(j=y.parameters)==null?void 0:j.docs,source:{originalSource:`{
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
}`,...(K=(A=y.parameters)==null?void 0:A.docs)==null?void 0:K.source}}};export{h as Default,y as StopsPlayingWhenUnmounted,k as WithRefresh,sa as __namedExportsOrder,la as default};
