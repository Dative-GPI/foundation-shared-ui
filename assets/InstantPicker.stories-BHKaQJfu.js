import{aa as oe,r as i,c as C,Q as w,ax as le,ag as se,ah as P,aj as o,an as U,b as s,ao as q,ap as I,am as ie,a7 as de}from"./iframe-D8phHAxG.js";import{_ as G,T as D,c as pe,s as me,f as ue}from"./FSPlayButtons-DAyeNxla.js";import{F as c}from"./FSCol-BbYZQNrG.js";import{F as j}from"./FSButton-DWPN6ylZ.js";import{F as k}from"./FSRow-DNEYkt72.js";import{_ as x}from"./FSSpan-5deBeXaD.js";import{F as A}from"./FSText-BQXKAHto.js";import{F as K}from"./FSSlider-DqIsE9bn.js";import{_ as Q}from"./FSBaseField-ChbcRiMv.js";import{F as Y}from"./FSTermField-DRa6TOsi.js";import{u as ce}from"./useDateFormat-Cvbeu5Fd.js";import{u as fe}from"./useDateExpression-pxlDYrDx.js";import{u as ge}from"./useBreakpoints-8x5inhSQ.js";import{u as De,C as E}from"./useColors-DVdtQ7FF.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIcon-CZJwt2jm.js";import"./css-6AmbDtvG.js";import"./VIcon-CVN2DWbN.js";import"./color-B7y0ijVh.js";import"./size-uXDBcgdp.js";import"./FSCard-D6zrEzCn.js";import"./FSRouterLink-BSVYE6Pe.js";import"./VProgressCircular-BFtFwPSB.js";import"./intersectionObserver-BzXSzSP9.js";import"./attrs-MHE5gvkP.js";import"./useSlots-BbVg3zx4.js";import"./VSlider-DlDx4Jdm.js";import"./VSliderTrack-Ml7QE_-E.js";import"./index-DjGoTPr7.js";import"./elevation-HIVNgnQq.js";import"./index-Deb6ziTb.js";import"./rounded-ClCisKvx.js";import"./VInput-CqaP9v1g.js";import"./transition-zBH6gLA1.js";import"./density-D6dIbi6y.js";import"./VLabel-De0wznIc.js";import"./FSSelectField-BkyIQlbF.js";import"./FSDialogMenu-AqlJfOA0.js";import"./VDialog-BEySGH5j.js";import"./VOverlay-CVwyCHaz.js";import"./easing-DY7PVvcf.js";import"./anchor-CvqH9JUs.js";import"./lazy-RonyF57a.js";import"./router-xr1CfVad.js";import"./scopeId-B2G4rueF.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C7HzX9Vd.js";import"./VDefaultsProvider-kvFsUXJ9.js";import"./FSSlideGroup-Y7fMeMGX.js";import"./FSButtonNextIcon-ChvM0kXs.js";import"./VSlideGroup-DAUkZ3eS.js";import"./group-8JIuoJiM.js";import"./VSlideGroupItem-BOr0F1UM.js";import"./FSToggleSet-BGoO0lhL.js";import"./FSWrapGroup-BdxHCYIg.js";import"./FSTextField-Nd_tPNVP.js";import"./useRules-CfCmZpMj.js";import"./VTextField-RtN5gHgu.js";import"./VField-BiQu1JKb.js";import"./loader-BgFcNljJ.js";import"./VProgressLinear-r5tY0tfC.js";import"./index-C-jEX435.js";import"./FSCheckbox-B1rqAk5J.js";import"./VCheckboxBtn-S_5wUNet.js";import"./VSelectionControl-BGj84Yk7.js";import"./FSFadeOut-PafrrtYq.js";import"./FSLoader-lKGC1SNL.js";import"./FSRadio-BDQssvKd.js";import"./VSelect-BYpre1no.js";import"./VList-BYB-nkog.js";import"./border-DxkjDhO0.js";import"./variant-CfiBIABN.js";import"./VImg-D-mh1uH4.js";import"./VDivider-dyDhLdS0.js";import"./VMenu-D1pjVpoz.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-CZRHjGhV.js";import"./FSDialogSubmit-a_9iqp__.js";import"./FSDialog-gdO5dJSX.js";import"./FSCalendarTwin-_PMyp1F2.js";import"./VLocaleProvider-DZpxu4kX.js";import"./VBtn-CgxPacH6.js";import"./position-BAtZm6P0.js";import"./FSClock-D7qWJxrM.js";import"./FSNumberField-CUEIWXew.js";import"./FSForm-CBj6davl.js";import"./rules-DDyZ2jtU.js";import"./time-BhRSvVnG.js";import"./times-CqUFey1a.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";const ve=oe({name:"FSInstantPicker",components:{FSCol:c,FSRow:k,FSSpan:x,FSText:A,FSSlider:K,FSTermField:Y,FSBaseField:Q,FSPlayButtons:G},props:{label:{type:String,required:!1},modelValue:{type:Number,required:!1},startDate:{type:String,required:!0},endDate:{type:String,required:!0},description:{type:String,required:!1,default:null},hideHeader:{type:Boolean,required:!1,default:!1},required:{type:Boolean,required:!1,default:!1},disabled:{type:Boolean,required:!1,default:!1},playable:{type:Boolean,required:!1,default:!0},stepTime:{type:Number,required:!1,default:6e4},playingStepDuration:{type:Number,required:!1,default:50},maxWidth:{type:String,required:!1,default:null}},emits:["update:modelValue","update:startDate","update:endDate"],setup(e,{emit:t,expose:r}){const{epochToShortTimeOnlyFormat:m,epochToShortDateFormat:l,epochToDayMonthShortOnly:u,epochToISO:a,epochToMonthShortTimeFormat:J}=ce(),{convert:f}=fe(),{isMobileSized:X,isExtraSmall:Z}=ge(),{getColors:_}=De(),ee=_(E.Light),g=i(!1),b=i(),d=i(f(e.startDate)),n=i(f(e.endDate)),V=C(()=>Z.value?3:X.value?4:5),T=C(()=>{const p=n.value-d.value;return p<=864e5*V.value?D.Hours:p<=2592e6*V.value?D.Days:D.Months}),te=C(()=>pe({start:d.value,end:n.value,tickCount:V.value,precision:T.value})),B=()=>{d.value=f(e.startDate),n.value=f(e.endDate)},ae=p=>{g.value=p},re=()=>{t("update:modelValue",d.value)},ne=()=>{t("update:modelValue",n.value)};return w([()=>e.startDate,()=>e.endDate,()=>e.modelValue],()=>{(!e.modelValue||e.modelValue<d.value||e.modelValue>n.value)&&t("update:modelValue",n.value)},{immediate:!0}),w([()=>e.startDate,()=>e.endDate],()=>{B()},{immediate:!0}),w(g,p=>{clearInterval(b.value),p&&(b.value=setInterval(()=>{e.modelValue&&e.modelValue+e.stepTime<=n.value?t("update:modelValue",e.modelValue+e.stepTime):(t("update:modelValue",n.value),g.value=!1)},e.playingStepDuration))}),le(()=>{clearInterval(b.value)}),r({refresh:B}),{props:e,ticks:te,playing:g,ColorEnum:E,lightColors:ee,endTimestamp:n,TimePrecision:D,tickPrecision:T,startTimestamp:d,epochToISO:a,onPlayingChange:ae,onClickForward:ne,onClickBackward:re,epochToShortDateFormat:l,epochToShortTimeOnlyFormat:m,epochToDayMonthShortOnly:u,epochToMonthShortTimeFormat:J}}});function Se(e,t,r,m,l,u){return U(),P(Q,{description:e.props.description,hideHeader:e.props.hideHeader,required:e.props.required,disabled:e.props.disabled,label:e.props.label,maxWidth:e.props.maxWidth},{default:o(()=>[s(k,{align:"bottom-center",gap:"32px"},{default:o(()=>[s(Y,{width:"430px",label:e.$tr("ui.instant-picker.analyze-period","Analyze Period"),startDate:e.props.startDate,endDate:e.props.endDate,disabled:e.props.disabled,"onUpdate:startDate":t[0]||(t[0]=a=>e.$emit("update:startDate",a)),"onUpdate:endDate":t[1]||(t[1]=a=>e.$emit("update:endDate",a))},null,8,["label","startDate","endDate","disabled"]),s(k,{padding:"0 0 2px 0",align:"center-center"},{default:o(()=>[s(c,null,{default:o(()=>[s(K,{minWidth:"min(300px, 90vw)",disabled:e.props.disabled,color:e.ColorEnum.Light,thumbColor:e.ColorEnum.Primary,trackSize:8,"thumb-label":"always",step:e.props.stepTime,min:e.startTimestamp,max:e.endTimestamp,hideHeader:!0,maxWidth:null,ticks:e.ticks,showTicks:"always",modelValue:e.props.modelValue,"onUpdate:modelValue":t[2]||(t[2]=a=>e.$emit("update:modelValue",a))},{"thumb-label":o(({modelValue:a})=>[s(x,{font:"text-overline"},{default:o(()=>[q(I(e.epochToMonthShortTimeFormat(a)),1)]),_:2},1024)]),"tick-label":o(({tick:a})=>[s(k,null,{default:o(()=>[s(A,{color:e.lightColors.dark,font:"text-overline"},{default:o(()=>[q(I(e.tickPrecision===e.TimePrecision.Hours?e.epochToShortTimeOnlyFormat(a.value):e.epochToDayMonthShortOnly(a.value)),1)]),_:2},1032,["color"])]),_:2},1024)]),_:1},8,["disabled","color","thumbColor","step","min","max","ticks","modelValue"])]),_:1}),e.props.playable?(U(),P(G,{key:0,disabled:e.props.disabled,modelValue:e.playing,"onClick:backward":e.onClickBackward,"onClick:forward":e.onClickForward,"onUpdate:modelValue":e.onPlayingChange},null,8,["disabled","modelValue","onClick:backward","onClick:forward","onUpdate:modelValue"])):ie("",!0)]),_:1})]),_:1})]),_:1},8,["description","hideHeader","required","disabled","label","maxWidth"])}const y=se(ve,[["render",Se]]);de();const{expect:v,fn:he,waitFor:Fe}=__STORYBOOK_MODULE_TEST__,oa={title:"Shared/Components/InstantPicker",component:y,tags:["autodocs"],argTypes:{"onUpdate:startDate":{action:"update:startDate"},"onUpdate:endDate":{action:"update:endDate"},"onUpdate:modelValue":{action:"update:modelValue"}}},S={args:{startDate:"now - 3d",endDate:"now",modelValue:0},render:e=>({components:{FSCol:c,FSInstantPicker:y},setup(){return{args:e}},template:`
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
    `})},h={args:{startDate:"now - 3d",endDate:"now",modelValue:0},render:e=>({components:{FSCol:c,FSInstantPicker:y,FSButton:j},setup(){const t=i(null);return{args:e,pickerRef:t,refresh:()=>{t.value&&t.value.refresh()}}},template:`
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
    `})},F={args:{startDate:"now - 3d",endDate:"now",modelValue:0,"onUpdate:modelValue":he()},render:e=>({components:{FSButton:j,FSCol:c,FSInstantPicker:y},setup(){const t=i(!0),r=i(Date.now()-72*3600*1e3+3600*1e3);return{args:e,visible:t,value:r,onUpdate:l=>{r.value=l,e["onUpdate:modelValue"](l)}}},template:`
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
      </FSCol>`}),play:async({canvas:e,canvasElement:t,userEvent:r,args:m})=>{const l=me();await r.click(await ue(t)),await Fe(()=>v(m["onUpdate:modelValue"]).toHaveBeenCalled()),await r.click(e.getByRole("button",{name:"Hide"}));const{started:u,stopped:a}=l.timers();await v(u.length).toBeGreaterThan(0),await v(a).toEqual(v.arrayContaining(u)),l.restore()}},la=["Default","WithRefresh","StopsPlayingWhenUnmounted"];var R,H,O;S.parameters={...S.parameters,docs:{...(R=S.parameters)==null?void 0:R.docs,source:{originalSource:`{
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
}`,...(O=(H=S.parameters)==null?void 0:H.docs)==null?void 0:O.source}}};var W,$,M;h.parameters={...h.parameters,docs:{...(W=h.parameters)==null?void 0:W.docs,source:{originalSource:`{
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
}`,...(M=($=h.parameters)==null?void 0:$.docs)==null?void 0:M.source}}};var N,z,L;F.parameters={...F.parameters,docs:{...(N=F.parameters)==null?void 0:N.docs,source:{originalSource:`{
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
}`,...(L=(z=F.parameters)==null?void 0:z.docs)==null?void 0:L.source}}};export{S as Default,F as StopsPlayingWhenUnmounted,h as WithRefresh,la as __namedExportsOrder,oa as default};
