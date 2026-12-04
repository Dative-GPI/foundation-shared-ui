import{aa as te,r as i,c as U,Q as q,ax as ae,ag as re,ah as R,aj as o,an as g,ao as H,b as s,ap as O,aq as W,am as ne,a7 as oe}from"./iframe-DlyuLlRf.js";import{F as le,T as v,c as se,s as ie,f as de}from"./FSPlayButtons-CIstEgLM.js";import{F as D}from"./FSCol-CyS6Xbs4.js";import{F as Q}from"./FSButton-BWw-DcjC.js";import{F as b}from"./FSRow-Bf0_rEGm.js";import{_ as Y}from"./FSSpan-DCcJhXII.js";import{F as pe}from"./FSText-BA6K_Ux5.js";import{F as me}from"./FSSlider-BAjtxh2t.js";import{F as ue}from"./FSBaseField-CWq941Es.js";import{F as ce}from"./FSTermField-DjV33pR4.js";import{u as fe}from"./useDateFormat-CliubZGt.js";import{u as ge}from"./useDateExpression-BvSm-ss6.js";import{u as De}from"./useBreakpoints-Bo7Vz9Lm.js";import{u as Se,C as $}from"./useColors-DM2uc4hv.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIcon-CkifHRCh.js";import"./css-b9clbzqz.js";import"./VIcon-8GWb4HvZ.js";import"./color-Cc7hPuSA.js";import"./size-BRtepytB.js";import"./FSCard-d-UG1ugV.js";import"./FSRouterLink-EjJeIo1b.js";import"./VProgressCircular-CiEv4GLy.js";import"./intersectionObserver-CUWXNr_f.js";import"./attrs-MHE5gvkP.js";import"./useSlots-BcMWqHgk.js";import"./VSlider-f_VtLWaY.js";import"./VSliderTrack-CSdHfajR.js";import"./index-USpEXbTj.js";import"./elevation-JLz0Qlkt.js";import"./index-udpLoWau.js";import"./rounded-D8D6MXVY.js";import"./VInput-DalkDNMl.js";import"./transition-DHy3m992.js";import"./density-CYCKSToe.js";import"./VLabel-CHLyZ6U8.js";import"./FSSelectField-CfAWYplE.js";import"./FSDialogMenu-H3p2wm6W.js";import"./VDialog-xsXXkEup.js";import"./VOverlay-mbKp0k7I.js";import"./easing-DY7PVvcf.js";import"./anchor-CrqI_jVN.js";import"./lazy-BpOh6EEu.js";import"./router-DjysLGqs.js";import"./scopeId-BMP1zl6p.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-2REZvEKu.js";import"./VDefaultsProvider-BDL2LWlN.js";import"./FSSlideGroup-BaZCbQ2G.js";import"./FSButtonNextIcon-BLtSzuAa.js";import"./VSlideGroup-DFlbS9hc.js";import"./group-qwIezQ_B.js";import"./VSlideGroupItem-ZprH5EMo.js";import"./FSToggleSet-CKw7xbTw.js";import"./FSWrapGroup-DnXTQpu8.js";import"./FSTextField-D0PPDsxX.js";import"./useRules-YyaAnVFL.js";import"./VTextField-BU_cznCm.js";import"./VField-55e6gLBR.js";import"./loader-Dwzf3dWD.js";import"./VProgressLinear-BUuULMmj.js";import"./index-9C63Hyvt.js";import"./FSCheckbox-CBr7kngP.js";import"./VCheckboxBtn-CMBtrcwJ.js";import"./VSelectionControl-D97FYtT4.js";import"./FSFadeOut-BcG5oJmV.js";import"./FSLoader-C-W6Bz2o.js";import"./FSRadio-M98W3yTN.js";import"./VSelect-CemEdwwD.js";import"./VList-CvKz0kz8.js";import"./border-B-xsIC4j.js";import"./variant-grU4c8dR.js";import"./VImg-BZ0w_P65.js";import"./VDivider-D-C-M01s.js";import"./VMenu-BUYag6TQ.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-BrPMrFB3.js";import"./FSDialogSubmit-C-O6v8KM.js";import"./FSDialog-BzhM9D-K.js";import"./FSCalendarTwin-DDEZRTow.js";import"./VLocaleProvider-CN02s0h5.js";import"./VBtn-CyG6XtxQ.js";import"./position-BvIKENM5.js";import"./FSClock-fbGJY8yv.js";import"./FSNumberField-tX1hWzER.js";import"./FSForm-BgBUlQZn.js";import"./rules-CBZBphUG.js";import"./time-nRWAlk5e.js";import"./times-CqUFey1a.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";const ve=te({name:"FSInstantPicker",components:{FSCol:D,FSRow:b,FSSpan:Y,FSText:pe,FSSlider:me,FSTermField:ce,FSBaseField:ue,FSPlayButtons:le},props:{label:{type:String,required:!1},modelValue:{type:Number,required:!1},startDate:{type:String,required:!0},endDate:{type:String,required:!0},description:{type:String,required:!1,default:null},hideHeader:{type:Boolean,required:!1,default:!1},required:{type:Boolean,required:!1,default:!1},disabled:{type:Boolean,required:!1,default:!1},playable:{type:Boolean,required:!1,default:!0},stepTime:{type:Number,required:!1,default:6e4},playingStepDuration:{type:Number,required:!1,default:50},maxWidth:{type:String,required:!1,default:null}},emits:["update:modelValue","update:startDate","update:endDate"],setup(e,{emit:t,expose:r}){const{epochToShortTimeOnlyFormat:u,epochToShortDateFormat:l,epochToDayMonthShortOnly:c,epochToISO:f,epochToMonthShortTimeFormat:C}=fe(),{convert:d}=ge(),{isMobileSized:w,isExtraSmall:T}=De(),{getColors:a}=Se(),J=a($.Light),S=i(!1),B=i(),p=i(d(e.startDate)),n=i(d(e.endDate)),P=U(()=>T.value?3:w.value?4:5),I=U(()=>{const m=n.value-p.value;return m<=864e5*P.value?v.Hours:m<=2592e6*P.value?v.Days:v.Months}),X=U(()=>se({start:p.value,end:n.value,tickCount:P.value,precision:I.value})),E=()=>{p.value=d(e.startDate),n.value=d(e.endDate)},Z=m=>{S.value=m},_=()=>{t("update:modelValue",p.value)},ee=()=>{t("update:modelValue",n.value)};return q([()=>e.startDate,()=>e.endDate,()=>e.modelValue],()=>{(!e.modelValue||e.modelValue<p.value||e.modelValue>n.value)&&t("update:modelValue",n.value)},{immediate:!0}),q([()=>e.startDate,()=>e.endDate],()=>{E()},{immediate:!0}),q(S,m=>{clearInterval(B.value),m&&(B.value=setInterval(()=>{e.modelValue&&e.modelValue+e.stepTime<=n.value?t("update:modelValue",e.modelValue+e.stepTime):(t("update:modelValue",n.value),S.value=!1)},e.playingStepDuration))}),ae(()=>{clearInterval(B.value)}),r({refresh:E}),{props:e,ticks:X,playing:S,ColorEnum:$,lightColors:J,endTimestamp:n,TimePrecision:v,tickPrecision:I,startTimestamp:p,epochToISO:f,onPlayingChange:Z,onClickForward:ee,onClickBackward:_,epochToShortDateFormat:l,epochToShortTimeOnlyFormat:u,epochToDayMonthShortOnly:c,epochToMonthShortTimeFormat:C}}});function Fe(e,t,r,u,l,c){const f=g("FSTermField"),C=g("FSText"),d=g("FSSlider"),w=g("FSPlayButtons"),T=g("FSBaseField");return H(),R(T,{description:e.props.description,hideHeader:e.props.hideHeader,required:e.props.required,disabled:e.props.disabled,label:e.props.label,maxWidth:e.props.maxWidth},{default:o(()=>[s(b,{align:"bottom-center",gap:"32px"},{default:o(()=>[s(f,{width:"430px",label:e.$tr("ui.instant-picker.analyze-period","Analyze Period"),startDate:e.props.startDate,endDate:e.props.endDate,disabled:e.props.disabled,"onUpdate:startDate":t[0]||(t[0]=a=>e.$emit("update:startDate",a)),"onUpdate:endDate":t[1]||(t[1]=a=>e.$emit("update:endDate",a))},null,8,["label","startDate","endDate","disabled"]),s(b,{padding:"0 0 2px 0",align:"center-center"},{default:o(()=>[s(D,null,{default:o(()=>[s(d,{minWidth:"min(300px, 90vw)",disabled:e.props.disabled,color:e.ColorEnum.Light,thumbColor:e.ColorEnum.Primary,trackSize:8,"thumb-label":"always",step:e.props.stepTime,min:e.startTimestamp,max:e.endTimestamp,hideHeader:!0,maxWidth:null,ticks:e.ticks,showTicks:"always",modelValue:e.props.modelValue,"onUpdate:modelValue":t[2]||(t[2]=a=>e.$emit("update:modelValue",a))},{"thumb-label":o(({modelValue:a})=>[s(Y,{font:"text-overline"},{default:o(()=>[O(W(e.epochToMonthShortTimeFormat(a)),1)]),_:2},1024)]),"tick-label":o(({tick:a})=>[s(b,null,{default:o(()=>[s(C,{color:e.lightColors.dark,font:"text-overline"},{default:o(()=>[O(W(e.tickPrecision===e.TimePrecision.Hours?e.epochToShortTimeOnlyFormat(a.value):e.epochToDayMonthShortOnly(a.value)),1)]),_:2},1032,["color"])]),_:2},1024)]),_:1},8,["disabled","color","thumbColor","step","min","max","ticks","modelValue"])]),_:1}),e.props.playable?(H(),R(w,{key:0,disabled:e.props.disabled,modelValue:e.playing,"onClick:backward":e.onClickBackward,"onClick:forward":e.onClickForward,"onUpdate:modelValue":e.onPlayingChange},null,8,["disabled","modelValue","onClick:backward","onClick:forward","onUpdate:modelValue"])):ne("",!0)]),_:1})]),_:1})]),_:1},8,["description","hideHeader","required","disabled","label","maxWidth"])}const V=re(ve,[["render",Fe]]);oe();const{expect:F,fn:he,waitFor:ke}=__STORYBOOK_MODULE_TEST__,la={title:"Shared/Components/InstantPicker",component:V,tags:["autodocs"],argTypes:{"onUpdate:startDate":{action:"update:startDate"},"onUpdate:endDate":{action:"update:endDate"},"onUpdate:modelValue":{action:"update:modelValue"}}},h={args:{startDate:"now - 3d",endDate:"now",modelValue:0},render:e=>({components:{FSCol:D,FSInstantPicker:V},setup(){return{args:e}},template:`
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
