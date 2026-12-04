import{af as ae,r as u,c as R,Q as q,ax as te,ag as re,ah as O,aj as l,an as f,ao as H,b as d,ap as W,aq as $,am as oe,a7 as ne}from"./iframe-BA4YvDXV.js";import{F as le,T as F,c as ie,s as se,f as de}from"./FSPlayButtons-CyGexu1C.js";import{a as me}from"./properties-Qw-O9fbT.js";import{F as v}from"./FSCol-BkhUY45U.js";import{F as Q}from"./FSButton-Dr79wryi.js";import{F as V}from"./FSRow-CXpG3h5N.js";import{_ as Y}from"./FSSpan-C8ID-C0D.js";import{F as ue}from"./FSText-vlW3Hdvx.js";import{F as pe}from"./FSRangeSlider-Ti8Fwm-z.js";import{F as ce}from"./FSBaseField-9KDtNB4R.js";import{F as ge}from"./FSTermField-D75s2Vwi.js";import{u as fe}from"./useDateFormat-CijxMPA1.js";import{u as Se}from"./useDateExpression-BwEez_wE.js";import{u as ve}from"./useBreakpoints-uE1swXB9.js";import{u as De,C as M}from"./useColors-Qw2_e5NM.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIcon-BAj-WuY7.js";import"./css-Dv8y04Ht.js";import"./VIcon-DI4mIUoj.js";import"./color-CtvvVvxy.js";import"./size-ChtvE9TN.js";import"./FSCard-6ZmDQv0w.js";import"./FSRouterLink-CSHEO-RV.js";import"./VProgressCircular-BHSwQN8w.js";import"./intersectionObserver-DXqyntog.js";import"./useSlots-DGj2SLml.js";import"./VSliderTrack-UHn_FE-o.js";import"./index-TAvX5UWw.js";import"./elevation-BazApoNK.js";import"./index-BDQp_OpT.js";import"./rounded-D1GhDbXm.js";import"./VInput-AALbDZC4.js";import"./transition-9__N8JpF.js";import"./density-DK8SSnBf.js";import"./VLabel-zolNNKkz.js";import"./FSSelectField-jlKV7iw_.js";import"./FSDialogMenu-Coa6YlMq.js";import"./VDialog-HXq2c-k3.js";import"./VOverlay-C7yA1o7r.js";import"./easing-DY7PVvcf.js";import"./anchor-CMOPXtNZ.js";import"./lazy-CAKVSqNo.js";import"./router-LPP0-oQ6.js";import"./scopeId-Dc9qcj6a.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-0CrSdrYN.js";import"./VDefaultsProvider-BnwK4LrK.js";import"./FSSlideGroup-BGutp82Q.js";import"./FSButtonNextIcon-CtcP4ALE.js";import"./VSlideGroup-B0fOBuHd.js";import"./group-BmeYL8ST.js";import"./VSlideGroupItem-Db8xreso.js";import"./FSToggleSet-DQxmv4ti.js";import"./FSWrapGroup-B9P7ZWms.js";import"./FSTextField-DLxNFMCw.js";import"./useRules-KhHjjM_C.js";import"./VTextField-CtxAJ1i6.js";import"./VField-5SsD88Un.js";import"./loader-DprC_eDj.js";import"./VProgressLinear-DB33WBoE.js";import"./index-Cef_DBAF.js";import"./FSCheckbox-CUbUlTBh.js";import"./VCheckboxBtn-DRKJDTeN.js";import"./VSelectionControl-BZmTmmtK.js";import"./FSFadeOut-D-qUiHQN.js";import"./FSLoader-CXsyNz-A.js";import"./FSRadio-mVKfT0-p.js";import"./VSelect-qHV6nsSn.js";import"./VList-9fCtfHhM.js";import"./border-CO7FqMSb.js";import"./variant-DI8eInup.js";import"./VImg-BcS9Qjd9.js";import"./VDivider-B0LXxBVY.js";import"./VMenu-aX5G9uH9.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-BfEWbg0J.js";import"./FSDialogSubmit-B08BxDhm.js";import"./FSDialog-BH6Zg2Hn.js";import"./FSCalendarTwin-CHgDGy9g.js";import"./VLocaleProvider-fLYctWM0.js";import"./VBtn-BdIopoZY.js";import"./position--Qi8EWXm.js";import"./FSClock-idJOhp8I.js";import"./FSSlider-DByv3r1o.js";import"./VSlider-BMXhtRuu.js";import"./FSNumberField-BLfayddN.js";import"./FSForm-CtRJcmdj.js";import"./rules-C08CLADI.js";import"./time-1C_CspYN.js";import"./times-CqUFey1a.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";const Fe=ae({name:"FSRangePicker",components:{FSCol:v,FSRow:V,FSSpan:Y,FSText:ue,FSTermField:ge,FSBaseField:ce,FSRangeSlider:pe,FSPlayButtons:le},props:{label:{type:String,required:!1},mode:{type:String,required:!1,default:"single"},modelValue:{type:Object,required:!0},startDate:{type:String,required:!0},endDate:{type:String,required:!0},description:{type:String,required:!1,default:null},hideHeader:{type:Boolean,required:!1,default:!1},required:{type:Boolean,required:!1,default:!1},disabled:{type:Boolean,required:!1,default:!1},playable:{type:Boolean,required:!1,default:!0},stepTime:{type:Number,required:!1,default:6e4},playingStepDuration:{type:Number,required:!1,default:50},maxWidth:{type:String,required:!1,default:null}},emits:["update:modelValue","update:startDate","update:endDate"],setup(e,{emit:a,expose:n}){const{epochToShortTimeOnlyFormat:m,epochToShortDateFormat:p,epochToDayMonthShortOnly:i,epochToISO:g,epochToMonthShortTimeFormat:C}=fe(),{convert:c}=Se(),{isMobileSized:w,isExtraSmall:T}=ve(),{getColors:t}=De(),J=t(M.Light),D=u(!1),B=u(),s=u(c(e.startDate)),r=u(c(e.endDate)),P=R(()=>T.value?3:w.value?4:5),U=R(()=>{const o=r.value-s.value;return o<=864e5*P.value?F.Hours:o<=2592e6*P.value?F.Days:F.Months}),X=R(()=>ie({start:s.value,end:r.value,tickCount:P.value,precision:U.value})),E=()=>{s.value=c(e.startDate),r.value=c(e.endDate)},Z=o=>{D.value=o},_=()=>{const o=e.modelValue[1]-e.modelValue[0];a("update:modelValue",[s.value,s.value+o])},ee=()=>{const o=e.modelValue[1]-e.modelValue[0];a("update:modelValue",[r.value-o,r.value])};return q([()=>e.startDate,()=>e.endDate,()=>e.modelValue],()=>{(e.modelValue[0]<s.value||e.modelValue[1]>r.value)&&a("update:modelValue",[s.value,r.value])},{immediate:!0}),q([()=>e.startDate,()=>e.endDate],()=>{E()},{immediate:!0}),q(D,o=>{clearInterval(B.value),o&&(B.value=setInterval(()=>{e.modelValue[0]+e.stepTime<=r.value&&e.modelValue[1]+e.stepTime<=r.value?a("update:modelValue",[e.modelValue[0]+e.stepTime,e.modelValue[1]+e.stepTime]):D.value=!1},e.playingStepDuration))}),te(()=>{clearInterval(B.value)}),n({refresh:E}),{props:e,ticks:X,playing:D,ColorEnum:M,lightColors:J,endTimestamp:r,TimePrecision:F,tickPrecision:U,startTimestamp:s,epochToISO:g,onPlayingChange:Z,onClickForward:ee,onClickBackward:_,epochToShortDateFormat:p,epochToShortTimeOnlyFormat:m,epochToDayMonthShortOnly:i,epochToMonthShortTimeFormat:C}}});function ke(e,a,n,m,p,i){const g=f("FSTermField"),C=f("FSText"),c=f("FSRangeSlider"),w=f("FSPlayButtons"),T=f("FSBaseField");return H(),O(T,{description:e.props.description,hideHeader:e.props.hideHeader,required:e.props.required,disabled:e.props.disabled,label:e.props.label,maxWidth:e.props.maxWidth},{default:l(()=>[d(V,{align:"bottom-center",gap:"32px"},{default:l(()=>[d(g,{width:"430px",label:e.$tr("ui.instant-picker.analyze-period","Analyze Period"),startDate:e.props.startDate,endDate:e.props.endDate,disabled:e.props.disabled,"onUpdate:startDate":a[0]||(a[0]=t=>e.$emit("update:startDate",t)),"onUpdate:endDate":a[1]||(a[1]=t=>e.$emit("update:endDate",t))},null,8,["label","startDate","endDate","disabled"]),d(V,{padding:"0 0 2px 0",align:"center-center"},{default:l(()=>[d(v,null,{default:l(()=>[d(c,{minWidth:"min(300px, 90vw)",disabled:e.props.disabled,color:e.ColorEnum.Light,thumbColor:e.ColorEnum.Primary,trackFillColor:e.ColorEnum.Primary,trackSize:8,"thumb-label":"always",step:e.props.stepTime,min:e.startTimestamp,max:e.endTimestamp,hideHeader:!0,maxWidth:null,ticks:e.ticks,showTicks:"always",modelValue:e.props.modelValue,"onUpdate:modelValue":a[2]||(a[2]=t=>e.$emit("update:modelValue",t))},{"thumb-label":l(({modelValue:t})=>[d(Y,{font:"text-overline"},{default:l(()=>[W($(e.epochToMonthShortTimeFormat(t)),1)]),_:2},1024)]),"tick-label":l(({tick:t})=>[d(V,null,{default:l(()=>[d(C,{color:e.lightColors.dark,font:"text-overline"},{default:l(()=>[W($(e.tickPrecision===e.TimePrecision.Hours?e.epochToShortTimeOnlyFormat(t.value):e.epochToDayMonthShortOnly(t.value)),1)]),_:2},1032,["color"])]),_:2},1024)]),_:1},8,["disabled","color","thumbColor","trackFillColor","step","min","max","ticks","modelValue"])]),_:1}),e.props.playable?(H(),O(w,{key:0,disabled:e.props.disabled,modelValue:e.playing,"onClick:backward":e.onClickBackward,"onClick:forward":e.onClickForward,"onUpdate:modelValue":e.onPlayingChange},null,8,["disabled","modelValue","onClick:backward","onClick:forward","onUpdate:modelValue"])):oe("",!0)]),_:1})]),_:1})]),_:1},8,["description","hideHeader","required","disabled","label","maxWidth"])}const S=re(Fe,[["render",ke]]);ne();const{expect:k,fn:he,waitFor:ye}=__STORYBOOK_MODULE_TEST__,st={title:"Shared/Components/RangePicker",component:S,tags:["autodocs"],argTypes:{...me(S)}},h={args:{startDate:"now - 3d",endDate:"now",modelValue:[0,0]},render:e=>({components:{FSCol:v,FSRangePicker:S},setup(){return{args:e}},template:`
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
    `})},y={args:{startDate:"now - 3d",endDate:"now",modelValue:[0,0]},render:e=>({components:{FSCol:v,FSRangePicker:S,FSButton:Q},setup(){const a=u(null);return{args:e,pickerRef:a,refresh:()=>{a.value&&a.value.refresh()}}},template:`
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
    `})},b={args:{startDate:"now - 3d",endDate:"now",modelValue:[0,0],"onUpdate:modelValue":he()},render:e=>({components:{FSButton:Q,FSCol:v,FSRangePicker:S},setup(){const a=u(!0),n=Date.now()-72*3600*1e3+3600*1e3,m=u([n,n+3600*1e3]);return{args:e,visible:a,value:m,onUpdate:i=>{m.value=i,e["onUpdate:modelValue"](i)}}},template:`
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
      </FSCol>`}),play:async({canvas:e,canvasElement:a,userEvent:n,args:m})=>{const p=se();await n.click(await de(a)),await ye(()=>k(m["onUpdate:modelValue"]).toHaveBeenCalled()),await n.click(e.getByRole("button",{name:"Hide"}));const{started:i,stopped:g}=p.timers();await k(i.length).toBeGreaterThan(0),await k(g).toEqual(k.arrayContaining(i)),p.restore()}},dt=["Default","WithRefresh","StopsPlayingWhenUnmounted"];var I,N,z;h.parameters={...h.parameters,docs:{...(I=h.parameters)==null?void 0:I.docs,source:{originalSource:`{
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
