import{aa as ne,r as u,c as C,Q as w,ax as le,ag as ie,ah as B,aj as l,an as R,b as d,ao as q,ap as U,am as se,a7 as de}from"./iframe-D8phHAxG.js";import{_ as j,T as D,c as me,s as ue,f as pe}from"./FSPlayButtons-DAyeNxla.js";import{a as ce}from"./properties-Qw-O9fbT.js";import{F as g}from"./FSCol-BbYZQNrG.js";import{F as G}from"./FSButton-DWPN6ylZ.js";import{F as b}from"./FSRow-DNEYkt72.js";import{_ as A}from"./FSSpan-5deBeXaD.js";import{F as K}from"./FSText-BQXKAHto.js";import{F as Q}from"./FSRangeSlider-nHatrCpx.js";import{_ as Y}from"./FSBaseField-ChbcRiMv.js";import{F as x}from"./FSTermField-DRa6TOsi.js";import{u as ge}from"./useDateFormat-Cvbeu5Fd.js";import{u as fe}from"./useDateExpression-pxlDYrDx.js";import{u as ve}from"./useBreakpoints-8x5inhSQ.js";import{u as De,C as E}from"./useColors-DVdtQ7FF.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIcon-CZJwt2jm.js";import"./css-6AmbDtvG.js";import"./VIcon-CVN2DWbN.js";import"./color-B7y0ijVh.js";import"./size-uXDBcgdp.js";import"./FSCard-D6zrEzCn.js";import"./FSRouterLink-BSVYE6Pe.js";import"./VProgressCircular-BFtFwPSB.js";import"./intersectionObserver-BzXSzSP9.js";import"./attrs-MHE5gvkP.js";import"./useSlots-BbVg3zx4.js";import"./VSliderTrack-Ml7QE_-E.js";import"./index-DjGoTPr7.js";import"./elevation-HIVNgnQq.js";import"./index-Deb6ziTb.js";import"./rounded-ClCisKvx.js";import"./VInput-CqaP9v1g.js";import"./transition-zBH6gLA1.js";import"./density-D6dIbi6y.js";import"./VLabel-De0wznIc.js";import"./FSSelectField-BkyIQlbF.js";import"./FSDialogMenu-AqlJfOA0.js";import"./VDialog-BEySGH5j.js";import"./VOverlay-CVwyCHaz.js";import"./easing-DY7PVvcf.js";import"./anchor-CvqH9JUs.js";import"./lazy-RonyF57a.js";import"./router-xr1CfVad.js";import"./scopeId-B2G4rueF.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C7HzX9Vd.js";import"./VDefaultsProvider-kvFsUXJ9.js";import"./FSSlideGroup-Y7fMeMGX.js";import"./FSButtonNextIcon-ChvM0kXs.js";import"./VSlideGroup-DAUkZ3eS.js";import"./group-8JIuoJiM.js";import"./VSlideGroupItem-BOr0F1UM.js";import"./FSToggleSet-BGoO0lhL.js";import"./FSWrapGroup-BdxHCYIg.js";import"./FSTextField-Nd_tPNVP.js";import"./useRules-CfCmZpMj.js";import"./VTextField-RtN5gHgu.js";import"./VField-BiQu1JKb.js";import"./loader-BgFcNljJ.js";import"./VProgressLinear-r5tY0tfC.js";import"./index-C-jEX435.js";import"./FSCheckbox-B1rqAk5J.js";import"./VCheckboxBtn-S_5wUNet.js";import"./VSelectionControl-BGj84Yk7.js";import"./FSFadeOut-PafrrtYq.js";import"./FSLoader-lKGC1SNL.js";import"./FSRadio-BDQssvKd.js";import"./VSelect-BYpre1no.js";import"./VList-BYB-nkog.js";import"./border-DxkjDhO0.js";import"./variant-CfiBIABN.js";import"./VImg-D-mh1uH4.js";import"./VDivider-dyDhLdS0.js";import"./VMenu-D1pjVpoz.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-CZRHjGhV.js";import"./FSDialogSubmit-a_9iqp__.js";import"./FSDialog-gdO5dJSX.js";import"./FSCalendarTwin-_PMyp1F2.js";import"./VLocaleProvider-DZpxu4kX.js";import"./VBtn-CgxPacH6.js";import"./position-BAtZm6P0.js";import"./FSClock-D7qWJxrM.js";import"./FSSlider-DqIsE9bn.js";import"./VSlider-DlDx4Jdm.js";import"./FSNumberField-CUEIWXew.js";import"./FSForm-CBj6davl.js";import"./rules-DDyZ2jtU.js";import"./time-BhRSvVnG.js";import"./times-CqUFey1a.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";const Se=ne({name:"FSRangePicker",components:{FSCol:g,FSRow:b,FSSpan:A,FSText:K,FSTermField:x,FSBaseField:Y,FSRangeSlider:Q,FSPlayButtons:j},props:{label:{type:String,required:!1},mode:{type:String,required:!1,default:"single"},modelValue:{type:Object,required:!0},startDate:{type:String,required:!0},endDate:{type:String,required:!0},description:{type:String,required:!1,default:null},hideHeader:{type:Boolean,required:!1,default:!1},required:{type:Boolean,required:!1,default:!1},disabled:{type:Boolean,required:!1,default:!1},playable:{type:Boolean,required:!1,default:!0},stepTime:{type:Number,required:!1,default:6e4},playingStepDuration:{type:Number,required:!1,default:50},maxWidth:{type:String,required:!1,default:null}},emits:["update:modelValue","update:startDate","update:endDate"],setup(e,{emit:a,expose:n}){const{epochToShortTimeOnlyFormat:m,epochToShortDateFormat:p,epochToDayMonthShortOnly:i,epochToISO:t,epochToMonthShortTimeFormat:J}=ge(),{convert:f}=fe(),{isMobileSized:X,isExtraSmall:Z}=ve(),{getColors:_}=De(),ee=_(E.Light),v=u(!1),y=u(),s=u(f(e.startDate)),r=u(f(e.endDate)),V=C(()=>Z.value?3:X.value?4:5),T=C(()=>{const o=r.value-s.value;return o<=864e5*V.value?D.Hours:o<=2592e6*V.value?D.Days:D.Months}),ae=C(()=>me({start:s.value,end:r.value,tickCount:V.value,precision:T.value})),P=()=>{s.value=f(e.startDate),r.value=f(e.endDate)},te=o=>{v.value=o},re=()=>{const o=e.modelValue[1]-e.modelValue[0];a("update:modelValue",[s.value,s.value+o])},oe=()=>{const o=e.modelValue[1]-e.modelValue[0];a("update:modelValue",[r.value-o,r.value])};return w([()=>e.startDate,()=>e.endDate,()=>e.modelValue],()=>{(e.modelValue[0]<s.value||e.modelValue[1]>r.value)&&a("update:modelValue",[s.value,r.value])},{immediate:!0}),w([()=>e.startDate,()=>e.endDate],()=>{P()},{immediate:!0}),w(v,o=>{clearInterval(y.value),o&&(y.value=setInterval(()=>{e.modelValue[0]+e.stepTime<=r.value&&e.modelValue[1]+e.stepTime<=r.value?a("update:modelValue",[e.modelValue[0]+e.stepTime,e.modelValue[1]+e.stepTime]):v.value=!1},e.playingStepDuration))}),le(()=>{clearInterval(y.value)}),n({refresh:P}),{props:e,ticks:ae,playing:v,ColorEnum:E,lightColors:ee,endTimestamp:r,TimePrecision:D,tickPrecision:T,startTimestamp:s,epochToISO:t,onPlayingChange:te,onClickForward:oe,onClickBackward:re,epochToShortDateFormat:p,epochToShortTimeOnlyFormat:m,epochToDayMonthShortOnly:i,epochToMonthShortTimeFormat:J}}});function Fe(e,a,n,m,p,i){return R(),B(Y,{description:e.props.description,hideHeader:e.props.hideHeader,required:e.props.required,disabled:e.props.disabled,label:e.props.label,maxWidth:e.props.maxWidth},{default:l(()=>[d(b,{align:"bottom-center",gap:"32px"},{default:l(()=>[d(x,{width:"430px",label:e.$tr("ui.instant-picker.analyze-period","Analyze Period"),startDate:e.props.startDate,endDate:e.props.endDate,disabled:e.props.disabled,"onUpdate:startDate":a[0]||(a[0]=t=>e.$emit("update:startDate",t)),"onUpdate:endDate":a[1]||(a[1]=t=>e.$emit("update:endDate",t))},null,8,["label","startDate","endDate","disabled"]),d(b,{padding:"0 0 2px 0",align:"center-center"},{default:l(()=>[d(g,null,{default:l(()=>[d(Q,{minWidth:"min(300px, 90vw)",disabled:e.props.disabled,color:e.ColorEnum.Light,thumbColor:e.ColorEnum.Primary,trackFillColor:e.ColorEnum.Primary,trackSize:8,"thumb-label":"always",step:e.props.stepTime,min:e.startTimestamp,max:e.endTimestamp,hideHeader:!0,maxWidth:null,ticks:e.ticks,showTicks:"always",modelValue:e.props.modelValue,"onUpdate:modelValue":a[2]||(a[2]=t=>e.$emit("update:modelValue",t))},{"thumb-label":l(({modelValue:t})=>[d(A,{font:"text-overline"},{default:l(()=>[q(U(e.epochToMonthShortTimeFormat(t)),1)]),_:2},1024)]),"tick-label":l(({tick:t})=>[d(b,null,{default:l(()=>[d(K,{color:e.lightColors.dark,font:"text-overline"},{default:l(()=>[q(U(e.tickPrecision===e.TimePrecision.Hours?e.epochToShortTimeOnlyFormat(t.value):e.epochToDayMonthShortOnly(t.value)),1)]),_:2},1032,["color"])]),_:2},1024)]),_:1},8,["disabled","color","thumbColor","trackFillColor","step","min","max","ticks","modelValue"])]),_:1}),e.props.playable?(R(),B(j,{key:0,disabled:e.props.disabled,modelValue:e.playing,"onClick:backward":e.onClickBackward,"onClick:forward":e.onClickForward,"onUpdate:modelValue":e.onPlayingChange},null,8,["disabled","modelValue","onClick:backward","onClick:forward","onUpdate:modelValue"])):se("",!0)]),_:1})]),_:1})]),_:1},8,["description","hideHeader","required","disabled","label","maxWidth"])}const c=ie(Se,[["render",Fe]]);de();const{expect:S,fn:ke,waitFor:he}=__STORYBOOK_MODULE_TEST__,st={title:"Shared/Components/RangePicker",component:c,tags:["autodocs"],argTypes:{...ce(c)}},F={args:{startDate:"now - 3d",endDate:"now",modelValue:[0,0]},render:e=>({components:{FSCol:g,FSRangePicker:c},setup(){return{args:e}},template:`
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
    `})},k={args:{startDate:"now - 3d",endDate:"now",modelValue:[0,0]},render:e=>({components:{FSCol:g,FSRangePicker:c,FSButton:G},setup(){const a=u(null);return{args:e,pickerRef:a,refresh:()=>{a.value&&a.value.refresh()}}},template:`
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
    `})},h={args:{startDate:"now - 3d",endDate:"now",modelValue:[0,0],"onUpdate:modelValue":ke()},render:e=>({components:{FSButton:G,FSCol:g,FSRangePicker:c},setup(){const a=u(!0),n=Date.now()-72*3600*1e3+3600*1e3,m=u([n,n+3600*1e3]);return{args:e,visible:a,value:m,onUpdate:i=>{m.value=i,e["onUpdate:modelValue"](i)}}},template:`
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
      </FSCol>`}),play:async({canvas:e,canvasElement:a,userEvent:n,args:m})=>{const p=ue();await n.click(await pe(a)),await he(()=>S(m["onUpdate:modelValue"]).toHaveBeenCalled()),await n.click(e.getByRole("button",{name:"Hide"}));const{started:i,stopped:t}=p.timers();await S(i.length).toBeGreaterThan(0),await S(t).toEqual(S.arrayContaining(i)),p.restore()}},dt=["Default","WithRefresh","StopsPlayingWhenUnmounted"];var O,H,W;F.parameters={...F.parameters,docs:{...(O=F.parameters)==null?void 0:O.docs,source:{originalSource:`{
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
}`,...(W=(H=F.parameters)==null?void 0:H.docs)==null?void 0:W.source}}};var $,M,I;k.parameters={...k.parameters,docs:{...($=k.parameters)==null?void 0:$.docs,source:{originalSource:`{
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
}`,...(I=(M=k.parameters)==null?void 0:M.docs)==null?void 0:I.source}}};var N,z,L;h.parameters={...h.parameters,docs:{...(N=h.parameters)==null?void 0:N.docs,source:{originalSource:`{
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
}`,...(L=(z=h.parameters)==null?void 0:z.docs)==null?void 0:L.source}}};export{F as Default,h as StopsPlayingWhenUnmounted,k as WithRefresh,dt as __namedExportsOrder,st as default};
