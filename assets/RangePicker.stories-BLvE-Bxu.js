import{af as ae,r as p,c as R,Q as q,ax as te,ag as re,ah as E,aj as l,an as f,ao as O,b as d,ap as H,aq as W,am as oe,a7 as ne}from"./iframe-C6XcUpek.js";import{F as le,T as F,c as ie,s as se,f as de}from"./FSPlayButtons-CW5x_wU_.js";import{a as me}from"./properties-Qw-O9fbT.js";import{F as v}from"./FSCol-D0cfG9wp.js";import{F as Q}from"./FSButton-B20F41Dg.js";import{F as V}from"./FSRow-DTqjarAx.js";import{_ as Y}from"./FSSpan-CZVQP_Q4.js";import{F as pe}from"./FSText-ByvVNocT.js";import{F as ue}from"./FSRangeSlider-CFo2cWqR.js";import{F as ce}from"./FSBaseField-BGcmCVNx.js";import{F as ge}from"./FSTermField-2bZByxRP.js";import{u as fe}from"./useDateFormat-BqL4_dR3.js";import{u as Se}from"./useDateExpression-Pzoh18Ld.js";import{u as ve}from"./useBreakpoints-jluQhiiN.js";import{u as De,C as M}from"./useColors-B7w7mNm3.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIcon-BJ6xlTRl.js";import"./css-DRrVMwlv.js";import"./VIcon-CP--Ny1S.js";import"./color-tFOZ4N26.js";import"./size-7DzDip6s.js";import"./FSCard-CKKbtyWX.js";import"./FSRouterLink-C1FAT5Cs.js";import"./VProgressCircular-DwdRW7VI.js";import"./intersectionObserver-3urkT1sl.js";import"./useSlots-q4jxVzfx.js";import"./VSliderTrack-BupNnJ5E.js";import"./index-CQnHMG20.js";import"./elevation-DRkgCbs_.js";import"./index-V1uoEC5M.js";import"./rounded-BWTlvFTj.js";import"./VInput-C4uvAjLJ.js";import"./transition-CmB_j7Dq.js";import"./density-BkucZmPB.js";import"./VLabel-oNnt0eYQ.js";import"./FSSelectField-CRAqsBuX.js";import"./FSDialogMenu-Du2tv76z.js";import"./VDialog-MrmjKX-Y.js";import"./VOverlay-BRkUYhCX.js";import"./easing-DY7PVvcf.js";import"./anchor-DV1FndHI.js";import"./lazy-dbb2aW4f.js";import"./router-DDH90FhI.js";import"./scopeId-BvjwtmQS.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C4wsq7PL.js";import"./VDefaultsProvider-CAo0xeaA.js";import"./FSSlideGroup-B7spHzLT.js";import"./FSButtonNextIcon-CkRyPNOh.js";import"./VSlideGroup-CQDjKM_t.js";import"./group-BZ-gnG0e.js";import"./VSlideGroupItem-Bqwoo6bM.js";import"./FSToggleSet-uVJu7AKE.js";import"./FSWrapGroup-B-ZxpfwJ.js";import"./FSTextField-CtG38UfA.js";import"./useRules-BEprJMJf.js";import"./VTextField-C1F91dtj.js";import"./VField-BWDHCCAA.js";import"./loader-Cwi_YUaF.js";import"./VProgressLinear-C5RAIKzb.js";import"./index-CuNRufVb.js";import"./FSCheckbox-BmW6Tfkg.js";import"./VCheckboxBtn-lT74oWI5.js";import"./VSelectionControl-CNGry0FB.js";import"./FSFadeOut-Dpe-S69L.js";import"./FSLoader-CDG58GE4.js";import"./FSRadio-fSTxarwk.js";import"./VSelect-WlgpYCHf.js";import"./VList-BwrI6rR0.js";import"./border-cN0-EFWs.js";import"./variant-D_kav9zF.js";import"./VImg-CSoXHrHq.js";import"./VDivider-Cnr9FD91.js";import"./VMenu-DkO-z7uz.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-DIaKL7rj.js";import"./FSDialogSubmit-tp7fHwPj.js";import"./FSDialog-BidQB0P1.js";import"./FSCalendarTwin-DDSfsrFy.js";import"./VLocaleProvider-CIbxC2cs.js";import"./VBtn-DczEtC81.js";import"./position-BvKAk2lv.js";import"./FSClock-DX7d2hF5.js";import"./FSSlider-hBh1RDgf.js";import"./VSlider-BYfbrb5m.js";import"./FSNumberField-Bgj5QrKh.js";import"./FSForm-Cxle5Gb2.js";import"./rules-Duu8Wflh.js";import"./time-61J5qwcf.js";import"./times-CqUFey1a.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";const Fe=ae({name:"FSRangePicker",components:{FSCol:v,FSRow:V,FSSpan:Y,FSText:pe,FSTermField:ge,FSBaseField:ce,FSRangeSlider:ue,FSPlayButtons:le},props:{label:{type:String,required:!1},mode:{type:String,required:!1,default:"single"},modelValue:{type:Object,required:!0},startDate:{type:String,required:!0},endDate:{type:String,required:!0},description:{type:String,required:!1,default:null},hideHeader:{type:Boolean,required:!1,default:!1},required:{type:Boolean,required:!1,default:!1},disabled:{type:Boolean,required:!1,default:!1},playable:{type:Boolean,required:!1,default:!0},stepTime:{type:Number,required:!1,default:6e4},playingStepDuration:{type:Number,required:!1,default:50},maxWidth:{type:String,required:!1,default:null}},emits:["update:modelValue","update:startDate","update:endDate"],setup(e,{emit:a,expose:n}){const{epochToShortTimeOnlyFormat:m,epochToShortDateFormat:u,epochToDayMonthShortOnly:i,epochToISO:g,epochToMonthShortTimeFormat:C}=fe(),{convert:c}=Se(),{isMobileSized:w,isExtraSmall:T}=ve(),{getColors:t}=De(),J=t(M.Light),D=p(!1),B=p(),s=p(c(e.startDate)),r=p(c(e.endDate)),P=R(()=>T.value?3:w.value?4:5),$=R(()=>{const o=r.value-s.value;return o<=864e5*P.value?F.Hours:o<=2592e6*P.value?F.Days:F.Months}),X=R(()=>ie({start:s.value,end:r.value,tickCount:P.value,precision:$.value})),U=()=>{s.value=c(e.startDate),r.value=c(e.endDate)},Z=o=>{D.value=o},_=()=>{const o=e.modelValue[1]-e.modelValue[0];a("update:modelValue",[s.value,s.value+o])},ee=()=>{const o=e.modelValue[1]-e.modelValue[0];a("update:modelValue",[r.value-o,r.value])};return q([()=>e.startDate,()=>e.endDate,()=>e.modelValue],()=>{(e.modelValue[0]<s.value||e.modelValue[1]>r.value)&&a("update:modelValue",[s.value,r.value])},{immediate:!0}),q([()=>e.startDate,()=>e.endDate],()=>{U()},{immediate:!0}),q(D,o=>{clearInterval(B.value),o&&(B.value=setInterval(()=>{e.modelValue[0]+e.stepTime<=r.value&&e.modelValue[1]+e.stepTime<=r.value?a("update:modelValue",[e.modelValue[0]+e.stepTime,e.modelValue[1]+e.stepTime]):D.value=!1},e.playingStepDuration))}),te(()=>{clearInterval(B.value)}),n({refresh:U}),{ticks:X,playing:D,ColorEnum:M,lightColors:J,endTimestamp:r,TimePrecision:F,tickPrecision:$,startTimestamp:s,epochToISO:g,onPlayingChange:Z,onClickForward:ee,onClickBackward:_,epochToShortDateFormat:u,epochToShortTimeOnlyFormat:m,epochToDayMonthShortOnly:i,epochToMonthShortTimeFormat:C}}});function ke(e,a,n,m,u,i){const g=f("FSTermField"),C=f("FSText"),c=f("FSRangeSlider"),w=f("FSPlayButtons"),T=f("FSBaseField");return O(),E(T,{description:e.$props.description,hideHeader:e.$props.hideHeader,required:e.$props.required,disabled:e.$props.disabled,label:e.$props.label,maxWidth:e.$props.maxWidth},{default:l(()=>[d(V,{align:"bottom-center",gap:"32px"},{default:l(()=>[d(g,{width:"430px",label:e.$tr("ui.instant-picker.analyze-period","Analyze Period"),startDate:e.$props.startDate,endDate:e.$props.endDate,disabled:e.$props.disabled,"onUpdate:startDate":a[0]||(a[0]=t=>e.$emit("update:startDate",t)),"onUpdate:endDate":a[1]||(a[1]=t=>e.$emit("update:endDate",t))},null,8,["label","startDate","endDate","disabled"]),d(V,{padding:"0 0 2px 0",align:"center-center"},{default:l(()=>[d(v,null,{default:l(()=>[d(c,{minWidth:"min(300px, 90vw)",disabled:e.$props.disabled,color:e.ColorEnum.Light,thumbColor:e.ColorEnum.Primary,trackFillColor:e.ColorEnum.Primary,trackSize:8,"thumb-label":"always",step:e.$props.stepTime,min:e.startTimestamp,max:e.endTimestamp,hideHeader:!0,maxWidth:null,ticks:e.ticks,showTicks:"always",modelValue:e.$props.modelValue,"onUpdate:modelValue":a[2]||(a[2]=t=>e.$emit("update:modelValue",t))},{"thumb-label":l(({modelValue:t})=>[d(Y,{font:"text-overline"},{default:l(()=>[H(W(e.epochToMonthShortTimeFormat(t)),1)]),_:2},1024)]),"tick-label":l(({tick:t})=>[d(V,null,{default:l(()=>[d(C,{color:e.lightColors.dark,font:"text-overline"},{default:l(()=>[H(W(e.tickPrecision===e.TimePrecision.Hours?e.epochToShortTimeOnlyFormat(t.value):e.epochToDayMonthShortOnly(t.value)),1)]),_:2},1032,["color"])]),_:2},1024)]),_:1},8,["disabled","color","thumbColor","trackFillColor","step","min","max","ticks","modelValue"])]),_:1}),e.$props.playable?(O(),E(w,{key:0,disabled:e.$props.disabled,modelValue:e.playing,"onClick:backward":e.onClickBackward,"onClick:forward":e.onClickForward,"onUpdate:modelValue":e.onPlayingChange},null,8,["disabled","modelValue","onClick:backward","onClick:forward","onUpdate:modelValue"])):oe("",!0)]),_:1})]),_:1})]),_:1},8,["description","hideHeader","required","disabled","label","maxWidth"])}const S=re(Fe,[["render",ke]]);ne();const{expect:k,fn:he,waitFor:ye}=__STORYBOOK_MODULE_TEST__,st={title:"Shared/Components/RangePicker",component:S,tags:["autodocs"],argTypes:{...me(S)}},h={args:{startDate:"now - 3d",endDate:"now",modelValue:[0,0]},render:e=>({components:{FSCol:v,FSRangePicker:S},setup(){return{args:e}},template:`
      <FSCol
        gap="20px"
      >
        <FSRangePicker
          v-bind="args"
          v-model="args.modelValue"
          v-model:start-date="args.startDate"
          v-model:end-date="args.endDate"
          @update:startDate="args['update:startDate']"
          @update:endDate="args['update:endDate']"
          @update:modelValue="args['update:modelValue']"
        />
      </FSCol>
    `})},y={args:{startDate:"now - 3d",endDate:"now",modelValue:[0,0]},render:e=>({components:{FSCol:v,FSRangePicker:S,FSButton:Q},setup(){const a=p(null);return{args:e,pickerRef:a,refresh:()=>{a.value&&a.value.refresh()}}},template:`
      <FSCol
        gap="20px"
      >
        <FSRangePicker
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
    `})},b={args:{startDate:"now - 3d",endDate:"now",modelValue:[0,0],"onUpdate:modelValue":he()},render:e=>({components:{FSButton:Q,FSCol:v,FSRangePicker:S},setup(){const a=p(!0),n=Date.now()-72*3600*1e3+3600*1e3,m=p([n,n+3600*1e3]);return{args:e,visible:a,value:m,onUpdate:i=>{m.value=i,e["onUpdate:modelValue"](i)}}},template:`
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
      </FSCol>`}),play:async({canvas:e,canvasElement:a,userEvent:n,args:m})=>{const u=se();await n.click(await de(a)),await ye(()=>k(m["onUpdate:modelValue"]).toHaveBeenCalled()),await n.click(e.getByRole("button",{name:"Hide"}));const{started:i,stopped:g}=u.timers();await k(i.length).toBeGreaterThan(0),await k(g).toEqual(k.arrayContaining(i)),u.restore()}},dt=["Default","WithRefresh","StopsPlayingWhenUnmounted"];var I,N,z;h.parameters={...h.parameters,docs:{...(I=h.parameters)==null?void 0:I.docs,source:{originalSource:`{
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
          @update:startDate="args['update:startDate']"
          @update:endDate="args['update:endDate']"
          @update:modelValue="args['update:modelValue']"
        />
      </FSCol>
    \`
  }),
}`,...(z=(N=h.parameters)==null?void 0:N.docs)==null?void 0:z.source}}};var L,j,x;y.parameters={...y.parameters,docs:{...(L=y.parameters)==null?void 0:L.docs,source:{originalSource:`{
  args: {
    startDate: 'now - 3d',
    endDate: 'now',
    modelValue: [0, 0]
  },
  render: (args) => ({
    components: { FSCol, FSRangePicker, FSButton },
    setup() {
      const pickerRef= ref<typeof FSRangePicker | null>(null);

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
        <FSRangePicker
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
}`,...(x=(j=y.parameters)==null?void 0:j.docs)==null?void 0:x.source}}};var G,A,K;b.parameters={...b.parameters,docs:{...(G=b.parameters)==null?void 0:G.docs,source:{originalSource:`{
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
}`,...(K=(A=b.parameters)==null?void 0:A.docs)==null?void 0:K.source}}};export{h as Default,b as StopsPlayingWhenUnmounted,y as WithRefresh,dt as __namedExportsOrder,st as default};
