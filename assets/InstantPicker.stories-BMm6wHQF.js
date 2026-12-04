import{af as te,r as i,c as U,Q as $,ax as ae,ag as re,ah as E,aj as o,an as g,ao as R,b as s,ap as H,aq as O,am as ne,a7 as oe}from"./iframe-C6XcUpek.js";import{F as le,T as v,c as se,s as ie,f as de}from"./FSPlayButtons-CW5x_wU_.js";import{F as D}from"./FSCol-D0cfG9wp.js";import{F as Q}from"./FSButton-B20F41Dg.js";import{F as b}from"./FSRow-DTqjarAx.js";import{_ as Y}from"./FSSpan-CZVQP_Q4.js";import{F as pe}from"./FSText-ByvVNocT.js";import{F as me}from"./FSSlider-hBh1RDgf.js";import{F as ue}from"./FSBaseField-BGcmCVNx.js";import{F as ce}from"./FSTermField-2bZByxRP.js";import{u as fe}from"./useDateFormat-BqL4_dR3.js";import{u as ge}from"./useDateExpression-Pzoh18Ld.js";import{u as De}from"./useBreakpoints-jluQhiiN.js";import{u as Se,C as W}from"./useColors-B7w7mNm3.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIcon-BJ6xlTRl.js";import"./css-DRrVMwlv.js";import"./VIcon-CP--Ny1S.js";import"./color-tFOZ4N26.js";import"./size-7DzDip6s.js";import"./FSCard-CKKbtyWX.js";import"./FSRouterLink-C1FAT5Cs.js";import"./VProgressCircular-DwdRW7VI.js";import"./intersectionObserver-3urkT1sl.js";import"./useSlots-q4jxVzfx.js";import"./VSlider-BYfbrb5m.js";import"./VSliderTrack-BupNnJ5E.js";import"./index-CQnHMG20.js";import"./elevation-DRkgCbs_.js";import"./index-V1uoEC5M.js";import"./rounded-BWTlvFTj.js";import"./VInput-C4uvAjLJ.js";import"./transition-CmB_j7Dq.js";import"./density-BkucZmPB.js";import"./VLabel-oNnt0eYQ.js";import"./FSSelectField-CRAqsBuX.js";import"./FSDialogMenu-Du2tv76z.js";import"./VDialog-MrmjKX-Y.js";import"./VOverlay-BRkUYhCX.js";import"./easing-DY7PVvcf.js";import"./anchor-DV1FndHI.js";import"./lazy-dbb2aW4f.js";import"./router-DDH90FhI.js";import"./scopeId-BvjwtmQS.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C4wsq7PL.js";import"./VDefaultsProvider-CAo0xeaA.js";import"./FSSlideGroup-B7spHzLT.js";import"./FSButtonNextIcon-CkRyPNOh.js";import"./VSlideGroup-CQDjKM_t.js";import"./group-BZ-gnG0e.js";import"./VSlideGroupItem-Bqwoo6bM.js";import"./FSToggleSet-uVJu7AKE.js";import"./FSWrapGroup-B-ZxpfwJ.js";import"./FSTextField-CtG38UfA.js";import"./useRules-BEprJMJf.js";import"./VTextField-C1F91dtj.js";import"./VField-BWDHCCAA.js";import"./loader-Cwi_YUaF.js";import"./VProgressLinear-C5RAIKzb.js";import"./index-CuNRufVb.js";import"./FSCheckbox-BmW6Tfkg.js";import"./VCheckboxBtn-lT74oWI5.js";import"./VSelectionControl-CNGry0FB.js";import"./FSFadeOut-Dpe-S69L.js";import"./FSLoader-CDG58GE4.js";import"./FSRadio-fSTxarwk.js";import"./VSelect-WlgpYCHf.js";import"./VList-BwrI6rR0.js";import"./border-cN0-EFWs.js";import"./variant-D_kav9zF.js";import"./VImg-CSoXHrHq.js";import"./VDivider-Cnr9FD91.js";import"./VMenu-DkO-z7uz.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-DIaKL7rj.js";import"./FSDialogSubmit-tp7fHwPj.js";import"./FSDialog-BidQB0P1.js";import"./FSCalendarTwin-DDSfsrFy.js";import"./VLocaleProvider-CIbxC2cs.js";import"./VBtn-DczEtC81.js";import"./position-BvKAk2lv.js";import"./FSClock-DX7d2hF5.js";import"./FSNumberField-Bgj5QrKh.js";import"./FSForm-Cxle5Gb2.js";import"./rules-Duu8Wflh.js";import"./time-61J5qwcf.js";import"./times-CqUFey1a.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";const ve=te({name:"FSInstantPicker",components:{FSCol:D,FSRow:b,FSSpan:Y,FSText:pe,FSSlider:me,FSTermField:ce,FSBaseField:ue,FSPlayButtons:le},props:{label:{type:String,required:!1},modelValue:{type:Number,required:!1},startDate:{type:String,required:!0},endDate:{type:String,required:!0},description:{type:String,required:!1,default:null},hideHeader:{type:Boolean,required:!1,default:!1},required:{type:Boolean,required:!1,default:!1},disabled:{type:Boolean,required:!1,default:!1},playable:{type:Boolean,required:!1,default:!0},stepTime:{type:Number,required:!1,default:6e4},playingStepDuration:{type:Number,required:!1,default:50},maxWidth:{type:String,required:!1,default:null}},emits:["update:modelValue","update:startDate","update:endDate"],setup(e,{emit:t,expose:r}){const{epochToShortTimeOnlyFormat:u,epochToShortDateFormat:l,epochToDayMonthShortOnly:c,epochToISO:f,epochToMonthShortTimeFormat:C}=fe(),{convert:d}=ge(),{isMobileSized:w,isExtraSmall:T}=De(),{getColors:a}=Se(),J=a(W.Light),S=i(!1),B=i(),p=i(d(e.startDate)),n=i(d(e.endDate)),P=U(()=>T.value?3:w.value?4:5),q=U(()=>{const m=n.value-p.value;return m<=864e5*P.value?v.Hours:m<=2592e6*P.value?v.Days:v.Months}),X=U(()=>se({start:p.value,end:n.value,tickCount:P.value,precision:q.value})),I=()=>{p.value=d(e.startDate),n.value=d(e.endDate)},Z=m=>{S.value=m},_=()=>{t("update:modelValue",p.value)},ee=()=>{t("update:modelValue",n.value)};return $([()=>e.startDate,()=>e.endDate,()=>e.modelValue],()=>{(!e.modelValue||e.modelValue<p.value||e.modelValue>n.value)&&t("update:modelValue",n.value)},{immediate:!0}),$([()=>e.startDate,()=>e.endDate],()=>{I()},{immediate:!0}),$(S,m=>{clearInterval(B.value),m&&(B.value=setInterval(()=>{e.modelValue&&e.modelValue+e.stepTime<=n.value?t("update:modelValue",e.modelValue+e.stepTime):(t("update:modelValue",n.value),S.value=!1)},e.playingStepDuration))}),ae(()=>{clearInterval(B.value)}),r({refresh:I}),{ticks:X,playing:S,ColorEnum:W,lightColors:J,endTimestamp:n,TimePrecision:v,tickPrecision:q,startTimestamp:p,epochToISO:f,onPlayingChange:Z,onClickForward:ee,onClickBackward:_,epochToShortDateFormat:l,epochToShortTimeOnlyFormat:u,epochToDayMonthShortOnly:c,epochToMonthShortTimeFormat:C}}});function Fe(e,t,r,u,l,c){const f=g("FSTermField"),C=g("FSText"),d=g("FSSlider"),w=g("FSPlayButtons"),T=g("FSBaseField");return R(),E(T,{description:e.$props.description,hideHeader:e.$props.hideHeader,required:e.$props.required,disabled:e.$props.disabled,label:e.$props.label,maxWidth:e.$props.maxWidth},{default:o(()=>[s(b,{align:"bottom-center",gap:"32px"},{default:o(()=>[s(f,{width:"430px",label:e.$tr("ui.instant-picker.analyze-period","Analyze Period"),startDate:e.$props.startDate,endDate:e.$props.endDate,disabled:e.$props.disabled,"onUpdate:startDate":t[0]||(t[0]=a=>e.$emit("update:startDate",a)),"onUpdate:endDate":t[1]||(t[1]=a=>e.$emit("update:endDate",a))},null,8,["label","startDate","endDate","disabled"]),s(b,{padding:"0 0 2px 0",align:"center-center"},{default:o(()=>[s(D,null,{default:o(()=>[s(d,{minWidth:"min(300px, 90vw)",disabled:e.$props.disabled,color:e.ColorEnum.Light,thumbColor:e.ColorEnum.Primary,trackSize:8,"thumb-label":"always",step:e.$props.stepTime,min:e.startTimestamp,max:e.endTimestamp,hideHeader:!0,maxWidth:null,ticks:e.ticks,showTicks:"always",modelValue:e.$props.modelValue,"onUpdate:modelValue":t[2]||(t[2]=a=>e.$emit("update:modelValue",a))},{"thumb-label":o(({modelValue:a})=>[s(Y,{font:"text-overline"},{default:o(()=>[H(O(e.epochToMonthShortTimeFormat(a)),1)]),_:2},1024)]),"tick-label":o(({tick:a})=>[s(b,null,{default:o(()=>[s(C,{color:e.lightColors.dark,font:"text-overline"},{default:o(()=>[H(O(e.tickPrecision===e.TimePrecision.Hours?e.epochToShortTimeOnlyFormat(a.value):e.epochToDayMonthShortOnly(a.value)),1)]),_:2},1032,["color"])]),_:2},1024)]),_:1},8,["disabled","color","thumbColor","step","min","max","ticks","modelValue"])]),_:1}),e.$props.playable?(R(),E(w,{key:0,disabled:e.$props.disabled,modelValue:e.playing,"onClick:backward":e.onClickBackward,"onClick:forward":e.onClickForward,"onUpdate:modelValue":e.onPlayingChange},null,8,["disabled","modelValue","onClick:backward","onClick:forward","onUpdate:modelValue"])):ne("",!0)]),_:1})]),_:1})]),_:1},8,["description","hideHeader","required","disabled","label","maxWidth"])}const V=re(ve,[["render",Fe]]);oe();const{expect:F,fn:he,waitFor:ke}=__STORYBOOK_MODULE_TEST__,oa={title:"Shared/Components/InstantPicker",component:V,tags:["autodocs"],argTypes:{"onUpdate:startDate":{action:"update:startDate"},"onUpdate:endDate":{action:"update:endDate"},"onUpdate:modelValue":{action:"update:modelValue"}}},h={args:{startDate:"now - 3d",endDate:"now",modelValue:0},render:e=>({components:{FSCol:D,FSInstantPicker:V},setup(){return{args:e}},template:`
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
      </FSCol>`}),play:async({canvas:e,canvasElement:t,userEvent:r,args:u})=>{const l=ie();await r.click(await de(t)),await ke(()=>F(u["onUpdate:modelValue"]).toHaveBeenCalled()),await r.click(e.getByRole("button",{name:"Hide"}));const{started:c,stopped:f}=l.timers();await F(c.length).toBeGreaterThan(0),await F(f).toEqual(F.arrayContaining(c)),l.restore()}},la=["Default","WithRefresh","StopsPlayingWhenUnmounted"];var M,N,z;h.parameters={...h.parameters,docs:{...(M=h.parameters)==null?void 0:M.docs,source:{originalSource:`{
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
}`,...(K=(A=y.parameters)==null?void 0:A.docs)==null?void 0:K.source}}};export{h as Default,y as StopsPlayingWhenUnmounted,k as WithRefresh,la as __namedExportsOrder,oa as default};
