import{af as U,r as v,c as H,Q as G,_ as K,ag as L,ah as $,aj as l,an as p,ao as f,al as N,F as z,b as o,ai as w,at as F,ay as q,au as k,av as R,m as I,a6 as Q}from"./iframe-Mi2eNX2m.js";import{F as J}from"./FSDialogMenu-15kfPiBA.js";import S from"./FSTextField-D4hvv6fX.js";import{F as W}from"./FSCalendar-BKgdE4-P.js";import{F as s}from"./FSButton-AWxWEMZe.js";import{F as X}from"./FSCard-Bi3yHnRH.js";import{F as Y}from"./FSMenu-LqiPt2Im.js";import{F as d}from"./FSCol-BOD_w1bJ.js";import{C as A}from"./useColors-ID7wYEyi.js";import{u as x}from"./useDateFormat-0wJUjE-G.js";import{u as _}from"./useRules-C18I3UL8.js";import{u as ee}from"./useBreakpoints-C_woxSra.js";import{F as re}from"./FSForm-CD6mJN76.js";import{F as j}from"./FSRow-DwHOXwQy.js";import{D as oe}from"./rules-BEFElvYU.js";import"./preload-helper-Dp1pzeXC.js";import"./VDialog-C6ZvKHkL.js";import"./VOverlay-IHTCszhz.js";import"./easing-DY7PVvcf.js";import"./anchor-q-uUiDsq.js";import"./color-D0eHgHfR.js";import"./lazy-CkC6JbMR.js";import"./router-BfjfGIyX.js";import"./scopeId-BBUTI6pF.js";import"./transition-Bz-WQG0V.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DVzKEBXs.js";import"./VDefaultsProvider-D61k8P8W.js";import"./FSBaseField-hVnOEn1q.js";import"./FSSpan-BB0fkNzc.js";import"./useSlots-SJVUhN_d.js";import"./VTextField--2PEycw0.js";import"./VField-J2ehurFp.js";import"./index-DzpMdIL-.js";import"./VLabel-USvNaPl3.js";import"./VInput-FfklJrH8.js";import"./VIcon-CALWg0qU.js";import"./size-Me_OVGVz.js";import"./density-DwCNQOys.js";import"./loader-hGVh0Fuq.js";import"./VProgressLinear-CG-KPv0d.js";import"./intersectionObserver-CjPH3Pov.js";import"./rounded-SLYbuqW-.js";import"./index-KutvwFBR.js";import"./css-CPtEQI-m.js";import"./FSRouterLink-rgKTqnzA.js";import"./FSText-nAnQandJ.js";import"./FSIcon-y6WkFsx5.js";import"./VProgressCircular-BxvNHW1P.js";import"./FSSelectField-I0zNTr4X.js";import"./FSSlideGroup-CbOkHVP7.js";import"./FSButtonNextIcon-CECgl4fe.js";import"./VSlideGroup-Ojf8MK3G.js";import"./group-1Segt5IE.js";import"./VSlideGroupItem-De83fOls.js";import"./FSToggleSet-B153jJ9I.js";import"./FSWrapGroup-oKRmQDal.js";import"./FSCheckbox-DJYKeBtY.js";import"./VCheckboxBtn-BghAVlKL.js";import"./VSelectionControl-BpvRzSPh.js";import"./index-Ds3Rk0Uz.js";import"./FSFadeOut-BFFTSpvg.js";import"./FSLoader-Bh-xRumn.js";import"./elevation-DkMsEqSF.js";import"./FSRadio-HWrygArH.js";import"./VSelect-DGzIuHYC.js";import"./VList-DOtVLmS1.js";import"./border-DYxzXx1r.js";import"./variant-C74Ubfkk.js";import"./VImg-B6n46JUy.js";import"./VDivider-CIUYZiS9.js";import"./VMenu-BxHhIivw.js";import"./VLocaleProvider-CTLkmuqU.js";import"./VBtn-Y9b4XKRs.js";import"./position-DXF1JlLo.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./time-D-l-SdYT.js";import"./times-CqUFey1a.js";const ae=U({name:"FSDateField",components:{FSDialogMenu:J,FSTextField:S,FSCalendar:W,FSButton:s,FSCard:X,FSMenu:Y,FSCol:d},props:{label:{type:String,required:!1,default:null},description:{type:String,required:!1,default:null},modelValue:{type:Number,required:!1,default:null},color:{type:String,required:!1,default:A.Primary},hideHeader:{type:Boolean,required:!1,default:!1},required:{type:Boolean,required:!1,default:!1},rules:{type:Array,required:!1,default:()=>[]},disabled:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e,{emit:a}){const{epochToLongDateFormat:h}=x(),{validateOn:V,getMessages:D}=_(),{isExtraSmall:C}=ee(),i=v(!1),m=v(!1),t=v(e.modelValue),b=H(()=>D(e.modelValue,e.rules)),r=()=>{e.disabled||(i.value=!0)},u=()=>{a("update:modelValue",null),t.value=null},n=()=>{a("update:modelValue",t.value),i.value=!1,m.value=!1};return G(()=>e.modelValue,()=>{K.isEqual(t.value,e.modelValue)||(t.value=e.modelValue)}),{isExtraSmall:C,validateOn:V,ColorEnum:A,innerDate:t,messages:b,dialog:i,menu:m,epochToLongDateFormat:h,openMobileOverlay:r,onSubmit:n,onClear:u}}});function le(e,a,h,V,D,C){const i=p("FSCalendar"),m=p("FSDialogMenu"),t=p("FSCard"),b=p("FSMenu");return f(),$(d,null,{default:l(()=>[e.isExtraSmall?(f(),N(z,{key:0},[o(S,{class:"fs-date-field",label:e.$props.label,description:e.$props.description,color:e.$props.color,hideHeader:e.$props.hideHeader,required:e.$props.required,disabled:e.$props.disabled,readonly:!0,rules:e.$props.rules,messages:e.messages,validateOn:e.validateOn,validationValue:e.$props.modelValue,modelValue:e.epochToLongDateFormat(e.$props.modelValue),"onUpdate:modelValue":e.onClear,onClick:e.openMobileOverlay},w({"prepend-inner":l(()=>[F(e.$slots,"prepend-inner",{},()=>[o(s,{variant:"icon",icon:"mdi-calendar",disabled:e.$props.disabled,color:e.ColorEnum.Dark,onClick:e.openMobileOverlay},null,8,["disabled","color","onClick"])])]),_:2},[q(e.$slots,(r,u)=>({name:u,fn:l(n=>[F(e.$slots,u,k(R(n)))])}))]),1032,["label","description","color","hideHeader","required","disabled","rules","messages","validateOn","validationValue","modelValue","onUpdate:modelValue","onClick"]),o(m,{modelValue:e.dialog,"onUpdate:modelValue":a[1]||(a[1]=r=>e.dialog=r)},{body:l(()=>[o(d,{width:"hug"},{default:l(()=>[o(i,{color:e.$props.color,modelValue:e.innerDate,"onUpdate:modelValue":a[0]||(a[0]=r=>e.innerDate=r)},null,8,["color","modelValue"]),o(s,{width:"100%",color:e.$props.color,label:e.$tr("ui.common.validate","Validate"),onClick:e.onSubmit},null,8,["color","label","onClick"])]),_:1})]),_:1},8,["modelValue"])],64)):(f(),$(b,{key:1,"min-width":"300px",closeOnContentClick:!1,modelValue:e.menu&&!e.$props.disabled,"onUpdate:modelValue":a[3]||(a[3]=r=>e.menu=r)},{activator:l(({props:r})=>[o(S,I({class:"fs-date-field",label:e.$props.label,description:e.$props.description,color:e.$props.color,hideHeader:e.$props.hideHeader,required:e.$props.required,disabled:e.$props.disabled,readonly:!0,rules:e.$props.rules,messages:e.messages,validateOn:e.validateOn,validationValue:e.$props.modelValue,modelValue:e.epochToLongDateFormat(e.$props.modelValue),"onUpdate:modelValue":e.onClear},r),w({"prepend-inner":l(()=>[F(e.$slots,"prepend-inner",{},()=>[o(s,{variant:"icon",icon:"mdi-calendar",disabled:e.$props.disabled,color:e.ColorEnum.Dark},null,8,["disabled","color"])])]),_:2},[q(e.$slots,(u,n)=>({name:n,fn:l(P=>[F(e.$slots,n,k(R(P)))])}))]),1040,["label","description","color","hideHeader","required","disabled","rules","messages","validateOn","validationValue","modelValue","onUpdate:modelValue"])]),default:l(()=>[o(t,{padding:"8px",elevation:!0,border:!1},{default:l(()=>[o(d,{width:"hug"},{default:l(()=>[o(i,{color:e.$props.color,modelValue:e.innerDate,"onUpdate:modelValue":a[2]||(a[2]=r=>e.innerDate=r)},null,8,["color","modelValue"]),o(s,{width:"100%",color:e.$props.color,label:e.$tr("ui.common.validate","Validate"),onClick:e.onSubmit},null,8,["color","label","onClick"])]),_:1})]),_:1})]),_:3},8,["modelValue"]))]),_:3})}const y=L(ae,[["render",le]]),Tr={title:"Shared/Components/Input fields/DateField",component:y,tags:["autodocs"],argTypes:{}},g={args:{args:{setTimeZone:Q().setAppTimeZone,value1:null,value2:17012088e5,value3:17012088e5}},render:e=>({components:{FSDateField:y,FSButton:s,FSCol:d,FSRow:j},props:Object.keys(e),setup(){return{...e}},template:`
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
