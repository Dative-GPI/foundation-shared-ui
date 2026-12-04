import{aa as ae,r as p,c as R,Q as q,ax as te,ag as re,ah as O,aj as l,an as f,ao as H,b as d,ap as W,aq as $,am as oe,a7 as ne}from"./iframe-DlyuLlRf.js";import{F as le,T as F,c as ie,s as se,f as de}from"./FSPlayButtons-CIstEgLM.js";import{a as me}from"./properties-Qw-O9fbT.js";import{F as v}from"./FSCol-CyS6Xbs4.js";import{F as Q}from"./FSButton-BWw-DcjC.js";import{F as V}from"./FSRow-Bf0_rEGm.js";import{_ as Y}from"./FSSpan-DCcJhXII.js";import{F as pe}from"./FSText-BA6K_Ux5.js";import{F as ue}from"./FSRangeSlider-ljSKCao9.js";import{F as ce}from"./FSBaseField-CWq941Es.js";import{F as ge}from"./FSTermField-DjV33pR4.js";import{u as fe}from"./useDateFormat-CliubZGt.js";import{u as Se}from"./useDateExpression-BvSm-ss6.js";import{u as ve}from"./useBreakpoints-Bo7Vz9Lm.js";import{u as De,C as M}from"./useColors-DM2uc4hv.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIcon-CkifHRCh.js";import"./css-b9clbzqz.js";import"./VIcon-8GWb4HvZ.js";import"./color-Cc7hPuSA.js";import"./size-BRtepytB.js";import"./FSCard-d-UG1ugV.js";import"./FSRouterLink-EjJeIo1b.js";import"./VProgressCircular-CiEv4GLy.js";import"./intersectionObserver-CUWXNr_f.js";import"./attrs-MHE5gvkP.js";import"./useSlots-BcMWqHgk.js";import"./VSliderTrack-CSdHfajR.js";import"./index-USpEXbTj.js";import"./elevation-JLz0Qlkt.js";import"./index-udpLoWau.js";import"./rounded-D8D6MXVY.js";import"./VInput-DalkDNMl.js";import"./transition-DHy3m992.js";import"./density-CYCKSToe.js";import"./VLabel-CHLyZ6U8.js";import"./FSSelectField-CfAWYplE.js";import"./FSDialogMenu-H3p2wm6W.js";import"./VDialog-xsXXkEup.js";import"./VOverlay-mbKp0k7I.js";import"./easing-DY7PVvcf.js";import"./anchor-CrqI_jVN.js";import"./lazy-BpOh6EEu.js";import"./router-DjysLGqs.js";import"./scopeId-BMP1zl6p.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-2REZvEKu.js";import"./VDefaultsProvider-BDL2LWlN.js";import"./FSSlideGroup-BaZCbQ2G.js";import"./FSButtonNextIcon-BLtSzuAa.js";import"./VSlideGroup-DFlbS9hc.js";import"./group-qwIezQ_B.js";import"./VSlideGroupItem-ZprH5EMo.js";import"./FSToggleSet-CKw7xbTw.js";import"./FSWrapGroup-DnXTQpu8.js";import"./FSTextField-D0PPDsxX.js";import"./useRules-YyaAnVFL.js";import"./VTextField-BU_cznCm.js";import"./VField-55e6gLBR.js";import"./loader-Dwzf3dWD.js";import"./VProgressLinear-BUuULMmj.js";import"./index-9C63Hyvt.js";import"./FSCheckbox-CBr7kngP.js";import"./VCheckboxBtn-CMBtrcwJ.js";import"./VSelectionControl-D97FYtT4.js";import"./FSFadeOut-BcG5oJmV.js";import"./FSLoader-C-W6Bz2o.js";import"./FSRadio-M98W3yTN.js";import"./VSelect-CemEdwwD.js";import"./VList-CvKz0kz8.js";import"./border-B-xsIC4j.js";import"./variant-grU4c8dR.js";import"./VImg-BZ0w_P65.js";import"./VDivider-D-C-M01s.js";import"./VMenu-BUYag6TQ.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-BrPMrFB3.js";import"./FSDialogSubmit-C-O6v8KM.js";import"./FSDialog-BzhM9D-K.js";import"./FSCalendarTwin-DDEZRTow.js";import"./VLocaleProvider-CN02s0h5.js";import"./VBtn-CyG6XtxQ.js";import"./position-BvIKENM5.js";import"./FSClock-fbGJY8yv.js";import"./FSSlider-BAjtxh2t.js";import"./VSlider-f_VtLWaY.js";import"./FSNumberField-tX1hWzER.js";import"./FSForm-BgBUlQZn.js";import"./rules-CBZBphUG.js";import"./time-nRWAlk5e.js";import"./times-CqUFey1a.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";const Fe=ae({name:"FSRangePicker",components:{FSCol:v,FSRow:V,FSSpan:Y,FSText:pe,FSTermField:ge,FSBaseField:ce,FSRangeSlider:ue,FSPlayButtons:le},props:{label:{type:String,required:!1},mode:{type:String,required:!1,default:"single"},modelValue:{type:Object,required:!0},startDate:{type:String,required:!0},endDate:{type:String,required:!0},description:{type:String,required:!1,default:null},hideHeader:{type:Boolean,required:!1,default:!1},required:{type:Boolean,required:!1,default:!1},disabled:{type:Boolean,required:!1,default:!1},playable:{type:Boolean,required:!1,default:!0},stepTime:{type:Number,required:!1,default:6e4},playingStepDuration:{type:Number,required:!1,default:50},maxWidth:{type:String,required:!1,default:null}},emits:["update:modelValue","update:startDate","update:endDate"],setup(e,{emit:a,expose:n}){const{epochToShortTimeOnlyFormat:m,epochToShortDateFormat:u,epochToDayMonthShortOnly:i,epochToISO:g,epochToMonthShortTimeFormat:C}=fe(),{convert:c}=Se(),{isMobileSized:w,isExtraSmall:T}=ve(),{getColors:t}=De(),J=t(M.Light),D=p(!1),B=p(),s=p(c(e.startDate)),r=p(c(e.endDate)),P=R(()=>T.value?3:w.value?4:5),U=R(()=>{const o=r.value-s.value;return o<=864e5*P.value?F.Hours:o<=2592e6*P.value?F.Days:F.Months}),X=R(()=>ie({start:s.value,end:r.value,tickCount:P.value,precision:U.value})),E=()=>{s.value=c(e.startDate),r.value=c(e.endDate)},Z=o=>{D.value=o},_=()=>{const o=e.modelValue[1]-e.modelValue[0];a("update:modelValue",[s.value,s.value+o])},ee=()=>{const o=e.modelValue[1]-e.modelValue[0];a("update:modelValue",[r.value-o,r.value])};return q([()=>e.startDate,()=>e.endDate,()=>e.modelValue],()=>{(e.modelValue[0]<s.value||e.modelValue[1]>r.value)&&a("update:modelValue",[s.value,r.value])},{immediate:!0}),q([()=>e.startDate,()=>e.endDate],()=>{E()},{immediate:!0}),q(D,o=>{clearInterval(B.value),o&&(B.value=setInterval(()=>{e.modelValue[0]+e.stepTime<=r.value&&e.modelValue[1]+e.stepTime<=r.value?a("update:modelValue",[e.modelValue[0]+e.stepTime,e.modelValue[1]+e.stepTime]):D.value=!1},e.playingStepDuration))}),te(()=>{clearInterval(B.value)}),n({refresh:E}),{props:e,ticks:X,playing:D,ColorEnum:M,lightColors:J,endTimestamp:r,TimePrecision:F,tickPrecision:U,startTimestamp:s,epochToISO:g,onPlayingChange:Z,onClickForward:ee,onClickBackward:_,epochToShortDateFormat:u,epochToShortTimeOnlyFormat:m,epochToDayMonthShortOnly:i,epochToMonthShortTimeFormat:C}}});function ke(e,a,n,m,u,i){const g=f("FSTermField"),C=f("FSText"),c=f("FSRangeSlider"),w=f("FSPlayButtons"),T=f("FSBaseField");return H(),O(T,{description:e.props.description,hideHeader:e.props.hideHeader,required:e.props.required,disabled:e.props.disabled,label:e.props.label,maxWidth:e.props.maxWidth},{default:l(()=>[d(V,{align:"bottom-center",gap:"32px"},{default:l(()=>[d(g,{width:"430px",label:e.$tr("ui.instant-picker.analyze-period","Analyze Period"),startDate:e.props.startDate,endDate:e.props.endDate,disabled:e.props.disabled,"onUpdate:startDate":a[0]||(a[0]=t=>e.$emit("update:startDate",t)),"onUpdate:endDate":a[1]||(a[1]=t=>e.$emit("update:endDate",t))},null,8,["label","startDate","endDate","disabled"]),d(V,{padding:"0 0 2px 0",align:"center-center"},{default:l(()=>[d(v,null,{default:l(()=>[d(c,{minWidth:"min(300px, 90vw)",disabled:e.props.disabled,color:e.ColorEnum.Light,thumbColor:e.ColorEnum.Primary,trackFillColor:e.ColorEnum.Primary,trackSize:8,"thumb-label":"always",step:e.props.stepTime,min:e.startTimestamp,max:e.endTimestamp,hideHeader:!0,maxWidth:null,ticks:e.ticks,showTicks:"always",modelValue:e.props.modelValue,"onUpdate:modelValue":a[2]||(a[2]=t=>e.$emit("update:modelValue",t))},{"thumb-label":l(({modelValue:t})=>[d(Y,{font:"text-overline"},{default:l(()=>[W($(e.epochToMonthShortTimeFormat(t)),1)]),_:2},1024)]),"tick-label":l(({tick:t})=>[d(V,null,{default:l(()=>[d(C,{color:e.lightColors.dark,font:"text-overline"},{default:l(()=>[W($(e.tickPrecision===e.TimePrecision.Hours?e.epochToShortTimeOnlyFormat(t.value):e.epochToDayMonthShortOnly(t.value)),1)]),_:2},1032,["color"])]),_:2},1024)]),_:1},8,["disabled","color","thumbColor","trackFillColor","step","min","max","ticks","modelValue"])]),_:1}),e.props.playable?(H(),O(w,{key:0,disabled:e.props.disabled,modelValue:e.playing,"onClick:backward":e.onClickBackward,"onClick:forward":e.onClickForward,"onUpdate:modelValue":e.onPlayingChange},null,8,["disabled","modelValue","onClick:backward","onClick:forward","onUpdate:modelValue"])):oe("",!0)]),_:1})]),_:1})]),_:1},8,["description","hideHeader","required","disabled","label","maxWidth"])}const S=re(Fe,[["render",ke]]);ne();const{expect:k,fn:he,waitFor:ye}=__STORYBOOK_MODULE_TEST__,dt={title:"Shared/Components/RangePicker",component:S,tags:["autodocs"],argTypes:{...me(S)}},h={args:{startDate:"now - 3d",endDate:"now",modelValue:[0,0]},render:e=>({components:{FSCol:v,FSRangePicker:S},setup(){return{args:e}},template:`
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
      </FSCol>`}),play:async({canvas:e,canvasElement:a,userEvent:n,args:m})=>{const u=se();await n.click(await de(a)),await ye(()=>k(m["onUpdate:modelValue"]).toHaveBeenCalled()),await n.click(e.getByRole("button",{name:"Hide"}));const{started:i,stopped:g}=u.timers();await k(i.length).toBeGreaterThan(0),await k(g).toEqual(k.arrayContaining(i)),u.restore()}},mt=["Default","WithRefresh","StopsPlayingWhenUnmounted"];var I,N,z;h.parameters={...h.parameters,docs:{...(I=h.parameters)==null?void 0:I.docs,source:{originalSource:`{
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
}`,...(K=(A=b.parameters)==null?void 0:A.docs)==null?void 0:K.source}}};export{h as Default,b as StopsPlayingWhenUnmounted,y as WithRefresh,mt as __namedExportsOrder,dt as default};
