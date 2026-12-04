import{ad as U,r as v,c as H,Q as G,_ as K,ae as L,af as w,ah as l,al as p,am as f,aj as N,F as z,b as o,ag as $,ar as F,aw as q,as as k,at as R,m as I,a5 as Q}from"./iframe-DGrE3sco.js";import{F as J}from"./FSDialogMenu-DTBUaer_.js";import S from"./FSTextField-BMvfRZ8P.js";import{F as W}from"./FSCalendar-Bu1KMBwp.js";import{F as s}from"./FSButton-CtM9feb2.js";import{F as X}from"./FSCard-BNvHxZT9.js";import{F as Y}from"./FSMenu-DVscY-5z.js";import{F as d}from"./FSCol-B4lut_Yk.js";import{C as A}from"./useColors-aktergZq.js";import{u as x}from"./useDateFormat-CYd3a6J5.js";import{u as _}from"./useRules-C5gkZ8R5.js";import{u as ee}from"./useBreakpoints-ShZ6aliv.js";import{F as re}from"./FSForm-Bb3Mul8W.js";import{F as j}from"./FSRow-Ccnaq1UN.js";import{D as oe}from"./rules-CJh0hIj2.js";import"./preload-helper-Dp1pzeXC.js";import"./VDialog-DtImvBTD.js";import"./VOverlay-Cnb4h0O1.js";import"./easing-DY7PVvcf.js";import"./anchor-DhP_U-tY.js";import"./color-DsfGJZ6Z.js";import"./lazy-DWM--laN.js";import"./router-_AjY-pdN.js";import"./scopeId-Daeg8USE.js";import"./transition-lEJicoeG.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DayDqd7v.js";import"./VDefaultsProvider-DUeChZyb.js";import"./FSBaseField-D_dO2cBO.js";import"./FSSpan-C9ZQ8dZv.js";import"./useSlots-C5a0tuM-.js";import"./VTextField-YwKa6Hf1.js";import"./VField-wPiBzKt3.js";import"./index-CWwdxThY.js";import"./VLabel-DEzKMAP_.js";import"./VInput-CmJbNFlQ.js";import"./VIcon-B6Rfdn3W.js";import"./size-DTposuRR.js";import"./density-DyGLdfAA.js";import"./loader-C9-5g6D5.js";import"./VProgressLinear-C-aZ_95_.js";import"./intersectionObserver-R5_4huu0.js";import"./rounded-D6dLEKrX.js";import"./index-CWr6aFMC.js";import"./css-Bz4_iJT-.js";import"./FSRouterLink-BA5iOh5w.js";import"./FSText-DPNvdYH1.js";import"./FSIcon-CR-ALsl0.js";import"./VProgressCircular-DMX7k46v.js";import"./FSSelectField-F6QFEtYi.js";import"./FSSlideGroup-4ok6jlZD.js";import"./FSButtonNextIcon-DNnEGI8p.js";import"./VSlideGroup-BCMsx4se.js";import"./group-nORMLEI4.js";import"./VSlideGroupItem-BvmhvPWw.js";import"./FSToggleSet-CmbH95c0.js";import"./FSWrapGroup-BxqswMh2.js";import"./FSCheckbox-CgqEEmTd.js";import"./VCheckboxBtn-BYMn3TcE.js";import"./VSelectionControl-C6Fjdpdq.js";import"./index-BzPQW7Tv.js";import"./FSFadeOut-jZUJ09kn.js";import"./FSLoader-ofnKdx29.js";import"./elevation-B7lIuU2x.js";import"./FSRadio-Bt4hkpco.js";import"./VSelect-D0yZjIPx.js";import"./VList-vGoe1JmS.js";import"./border-blijoKr6.js";import"./variant-Bl43epWL.js";import"./VImg-DHf39lJ6.js";import"./VDivider-BeWeXihX.js";import"./VMenu-CxaS74po.js";import"./VLocaleProvider-CIbt6mYz.js";import"./VBtn-BA26REih.js";import"./position-D11EMko2.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./time-CewNuAye.js";import"./times-CqUFey1a.js";const ae=U({name:"FSDateField",components:{FSDialogMenu:J,FSTextField:S,FSCalendar:W,FSButton:s,FSCard:X,FSMenu:Y,FSCol:d},props:{label:{type:String,required:!1,default:null},description:{type:String,required:!1,default:null},modelValue:{type:Number,required:!1,default:null},color:{type:String,required:!1,default:A.Primary},hideHeader:{type:Boolean,required:!1,default:!1},required:{type:Boolean,required:!1,default:!1},rules:{type:Array,required:!1,default:()=>[]},disabled:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e,{emit:a}){const{epochToLongDateFormat:h}=x(),{validateOn:V,getMessages:D}=_(),{isExtraSmall:C}=ee(),i=v(!1),m=v(!1),t=v(e.modelValue),b=H(()=>D(e.modelValue,e.rules)),r=()=>{e.disabled||(i.value=!0)},u=()=>{a("update:modelValue",null),t.value=null},n=()=>{a("update:modelValue",t.value),i.value=!1,m.value=!1};return G(()=>e.modelValue,()=>{K.isEqual(t.value,e.modelValue)||(t.value=e.modelValue)}),{isExtraSmall:C,validateOn:V,ColorEnum:A,innerDate:t,messages:b,dialog:i,menu:m,epochToLongDateFormat:h,openMobileOverlay:r,onSubmit:n,onClear:u}}});function le(e,a,h,V,D,C){const i=p("FSCalendar"),m=p("FSDialogMenu"),t=p("FSCard"),b=p("FSMenu");return f(),w(d,null,{default:l(()=>[e.isExtraSmall?(f(),N(z,{key:0},[o(S,{class:"fs-date-field",label:e.$props.label,description:e.$props.description,color:e.$props.color,hideHeader:e.$props.hideHeader,required:e.$props.required,disabled:e.$props.disabled,readonly:!0,rules:e.$props.rules,messages:e.messages,validateOn:e.validateOn,validationValue:e.$props.modelValue,modelValue:e.epochToLongDateFormat(e.$props.modelValue),"onUpdate:modelValue":e.onClear,onClick:e.openMobileOverlay},$({"prepend-inner":l(()=>[F(e.$slots,"prepend-inner",{},()=>[o(s,{variant:"icon",icon:"mdi-calendar",disabled:e.$props.disabled,color:e.ColorEnum.Dark,onClick:e.openMobileOverlay},null,8,["disabled","color","onClick"])])]),_:2},[q(e.$slots,(r,u)=>({name:u,fn:l(n=>[F(e.$slots,u,k(R(n)))])}))]),1032,["label","description","color","hideHeader","required","disabled","rules","messages","validateOn","validationValue","modelValue","onUpdate:modelValue","onClick"]),o(m,{modelValue:e.dialog,"onUpdate:modelValue":a[1]||(a[1]=r=>e.dialog=r)},{body:l(()=>[o(d,{width:"hug"},{default:l(()=>[o(i,{color:e.$props.color,modelValue:e.innerDate,"onUpdate:modelValue":a[0]||(a[0]=r=>e.innerDate=r)},null,8,["color","modelValue"]),o(s,{width:"100%",color:e.$props.color,label:e.$tr("ui.common.validate","Validate"),onClick:e.onSubmit},null,8,["color","label","onClick"])]),_:1})]),_:1},8,["modelValue"])],64)):(f(),w(b,{key:1,"min-width":"300px",closeOnContentClick:!1,modelValue:e.menu&&!e.$props.disabled,"onUpdate:modelValue":a[3]||(a[3]=r=>e.menu=r)},{activator:l(({props:r})=>[o(S,I({class:"fs-date-field",label:e.$props.label,description:e.$props.description,color:e.$props.color,hideHeader:e.$props.hideHeader,required:e.$props.required,disabled:e.$props.disabled,readonly:!0,rules:e.$props.rules,messages:e.messages,validateOn:e.validateOn,validationValue:e.$props.modelValue,modelValue:e.epochToLongDateFormat(e.$props.modelValue),"onUpdate:modelValue":e.onClear},r),$({"prepend-inner":l(()=>[F(e.$slots,"prepend-inner",{},()=>[o(s,{variant:"icon",icon:"mdi-calendar",disabled:e.$props.disabled,color:e.ColorEnum.Dark},null,8,["disabled","color"])])]),_:2},[q(e.$slots,(u,n)=>({name:n,fn:l(P=>[F(e.$slots,n,k(R(P)))])}))]),1040,["label","description","color","hideHeader","required","disabled","rules","messages","validateOn","validationValue","modelValue","onUpdate:modelValue"])]),default:l(()=>[o(t,{padding:"8px",elevation:!0,border:!1},{default:l(()=>[o(d,{width:"hug"},{default:l(()=>[o(i,{color:e.$props.color,modelValue:e.innerDate,"onUpdate:modelValue":a[2]||(a[2]=r=>e.innerDate=r)},null,8,["color","modelValue"]),o(s,{width:"100%",color:e.$props.color,label:e.$tr("ui.common.validate","Validate"),onClick:e.onSubmit},null,8,["color","label","onClick"])]),_:1})]),_:1})]),_:3},8,["modelValue"]))]),_:3})}const y=L(ae,[["render",le]]),Tr={title:"Shared/Components/Input fields/DateField",component:y,tags:["autodocs"],argTypes:{}},g={args:{args:{setTimeZone:Q().setAppTimeZone,value1:null,value2:17012088e5,value3:17012088e5}},render:e=>({components:{FSDateField:y,FSButton:s,FSCol:d,FSRow:j},props:Object.keys(e),setup(){return{...e}},template:`
    <FSCol>
      <FSRow>
        <FSButton
          label="Africa/Abidjan"
          @click="args.setTimeZone('Africa/Abidjan')"
        />
        <FSButton
          label="Europe/Paris"
          @click="args.setTimeZone('Europe/Paris')"
        />
        <FSButton
          label="America/Guatemala"
          @click="args.setTimeZone('America/Guatemala')"
        />
        <FSButton
          label="Asia/Kamchatka"
          @click="args.setTimeZone('Asia/Kamchatka')"
        />
      </FSRow>
      <FSDateField
        label="Date, primary color"
        v-model="args.value1"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSDateField
        label="Required date, warning color, with description"
        description="Description for this field"
        color="warning"
        :required="true"
        v-model="args.value2"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSDateField
        label="Disabled date, error color, with description"
        color="error"
        :disabled="true"
        v-model="args.value3"
      />
    </FSCol>`})},c={args:{args:{valid:!1,value1:null,value2:null,value3:null,rules:oe}},render:e=>({components:{FSForm:re,FSDateField:y,FSCol:d,FSRow:j},props:Object.keys(e),setup(){return{...e}},template:`
    <FSForm v-model="args.valid" variant="standard">
      <FSCol>
        <FSRow>
          <div class="text-body">
            Form validity: {{ args.valid ?? "false" }}
          </div>
        </FSRow>
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSDateField
          label="Rules: required"
          :rules="[args.rules.required()]"
          :required="true"
          v-model="args.value1"
        />
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSDateField
          label="Rules: before 2024-01-31 00:00"
          :rules="[args.rules.max(1706738400000)]"
          :required="true"
          v-model="args.value2"
        />
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSDateField
          label="Rules: required & before 2024-01-31 00:00 & after 2024-01-02 00:00"
          :rules="[args.rules.required(), args.rules.max(1706738400000), args.rules.min(1704146400000)]"
          :required="true"
          v-model="args.value3"
        />
      </FSCol>
    </FSForm>`})},Br=["Variations","Rules"];var T,B,O;g.parameters={...g.parameters,docs:{...(T=g.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: {
    args: {
      setTimeZone: useAppTimeZone().setAppTimeZone,
      value1: null,
      value2: 1701208800000,
      value3: 1701208800000
    }
  },
  render: (args) => ({
    components: { FSDateField, FSButton, FSCol, FSRow },
    props: Object.keys(args),
    setup() {
      return { ...args };
    },
    template: \`
    <FSCol>
      <FSRow>
        <FSButton
          label="Africa/Abidjan"
          @click="args.setTimeZone('Africa/Abidjan')"
        />
        <FSButton
          label="Europe/Paris"
          @click="args.setTimeZone('Europe/Paris')"
        />
        <FSButton
          label="America/Guatemala"
          @click="args.setTimeZone('America/Guatemala')"
        />
        <FSButton
          label="Asia/Kamchatka"
          @click="args.setTimeZone('Asia/Kamchatka')"
        />
      </FSRow>
      <FSDateField
        label="Date, primary color"
        v-model="args.value1"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSDateField
        label="Required date, warning color, with description"
        description="Description for this field"
        color="warning"
        :required="true"
        v-model="args.value2"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSDateField
        label="Disabled date, error color, with description"
        color="error"
        :disabled="true"
        v-model="args.value3"
      />
    </FSCol>\`
  })
}`,...(O=(B=g.parameters)==null?void 0:B.docs)==null?void 0:O.source}}};var Z,E,M;c.parameters={...c.parameters,docs:{...(Z=c.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  args: {
    args: {
      valid: false,
      value1: null,
      value2: null,
      value3: null,
      rules: DateRules
    }
  },
  render: (args) => ({
    components: { FSForm, FSDateField, FSCol, FSRow },
    props: Object.keys(args),
    setup() {
      return { ...args };
    },
    template: \`
    <FSForm v-model="args.valid" variant="standard">
      <FSCol>
        <FSRow>
          <div class="text-body">
            Form validity: {{ args.valid ?? "false" }}
          </div>
        </FSRow>
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSDateField
          label="Rules: required"
          :rules="[args.rules.required()]"
          :required="true"
          v-model="args.value1"
        />
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSDateField
          label="Rules: before 2024-01-31 00:00"
          :rules="[args.rules.max(1706738400000)]"
          :required="true"
          v-model="args.value2"
        />
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSDateField
          label="Rules: required & before 2024-01-31 00:00 & after 2024-01-02 00:00"
          :rules="[args.rules.required(), args.rules.max(1706738400000), args.rules.min(1704146400000)]"
          :required="true"
          v-model="args.value3"
        />
      </FSCol>
    </FSForm>\`
  })
}`,...(M=(E=c.parameters)==null?void 0:E.docs)==null?void 0:M.source}}};export{c as Rules,g as Variations,Br as __namedExportsOrder,Tr as default};
