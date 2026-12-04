import{aa as U,r as v,c as H,Q as G,_ as K,ag as L,ah as w,aj as l,an as p,ao as S,al as N,F as z,b as o,ai as q,at as F,ay as k,au as R,av as A,m as I,a6 as Q}from"./iframe-DlyuLlRf.js";import{F as J}from"./FSDialogMenu-H3p2wm6W.js";import f from"./FSTextField-D0PPDsxX.js";import{F as W}from"./FSCalendar-DlJ8oyuD.js";import{F as s}from"./FSButton-BWw-DcjC.js";import{F as X}from"./FSCard-d-UG1ugV.js";import{F as Y}from"./FSMenu-CBRFKOXN.js";import{F as d}from"./FSCol-CyS6Xbs4.js";import{C as T}from"./useColors-DM2uc4hv.js";import{u as x}from"./useDateFormat-CliubZGt.js";import{u as _}from"./useRules-YyaAnVFL.js";import{u as ee}from"./useBreakpoints-Bo7Vz9Lm.js";import{F as re}from"./FSForm-BgBUlQZn.js";import{F as j}from"./FSRow-Bf0_rEGm.js";import{D as oe}from"./rules-CBZBphUG.js";import"./preload-helper-Dp1pzeXC.js";import"./VDialog-xsXXkEup.js";import"./VOverlay-mbKp0k7I.js";import"./easing-DY7PVvcf.js";import"./anchor-CrqI_jVN.js";import"./color-Cc7hPuSA.js";import"./lazy-BpOh6EEu.js";import"./router-DjysLGqs.js";import"./scopeId-BMP1zl6p.js";import"./transition-DHy3m992.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-2REZvEKu.js";import"./VDefaultsProvider-BDL2LWlN.js";import"./FSBaseField-CWq941Es.js";import"./FSSpan-DCcJhXII.js";import"./useSlots-BcMWqHgk.js";import"./attrs-MHE5gvkP.js";import"./VTextField-BU_cznCm.js";import"./VField-55e6gLBR.js";import"./index-USpEXbTj.js";import"./VLabel-CHLyZ6U8.js";import"./VInput-DalkDNMl.js";import"./VIcon-8GWb4HvZ.js";import"./size-BRtepytB.js";import"./density-CYCKSToe.js";import"./loader-Dwzf3dWD.js";import"./VProgressLinear-BUuULMmj.js";import"./intersectionObserver-CUWXNr_f.js";import"./rounded-D8D6MXVY.js";import"./index-9C63Hyvt.js";import"./css-b9clbzqz.js";import"./FSRouterLink-EjJeIo1b.js";import"./FSText-BA6K_Ux5.js";import"./FSIcon-CkifHRCh.js";import"./VProgressCircular-CiEv4GLy.js";import"./FSSelectField-CfAWYplE.js";import"./FSSlideGroup-BaZCbQ2G.js";import"./FSButtonNextIcon-BLtSzuAa.js";import"./VSlideGroup-DFlbS9hc.js";import"./group-qwIezQ_B.js";import"./VSlideGroupItem-ZprH5EMo.js";import"./FSToggleSet-CKw7xbTw.js";import"./FSWrapGroup-DnXTQpu8.js";import"./FSCheckbox-CBr7kngP.js";import"./VCheckboxBtn-CMBtrcwJ.js";import"./VSelectionControl-D97FYtT4.js";import"./index-udpLoWau.js";import"./FSFadeOut-BcG5oJmV.js";import"./FSLoader-C-W6Bz2o.js";import"./elevation-JLz0Qlkt.js";import"./FSRadio-M98W3yTN.js";import"./VSelect-CemEdwwD.js";import"./VList-CvKz0kz8.js";import"./border-B-xsIC4j.js";import"./variant-grU4c8dR.js";import"./VImg-BZ0w_P65.js";import"./VDivider-D-C-M01s.js";import"./VMenu-BUYag6TQ.js";import"./VLocaleProvider-CN02s0h5.js";import"./VBtn-CyG6XtxQ.js";import"./position-BvIKENM5.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./time-nRWAlk5e.js";import"./times-CqUFey1a.js";const ae=U({name:"FSDateField",components:{FSDialogMenu:J,FSTextField:f,FSCalendar:W,FSButton:s,FSCard:X,FSMenu:Y,FSCol:d},props:{label:{type:String,required:!1,default:null},description:{type:String,required:!1,default:null},modelValue:{type:Number,required:!1,default:null},color:{type:String,required:!1,default:T.Primary},hideHeader:{type:Boolean,required:!1,default:!1},required:{type:Boolean,required:!1,default:!1},rules:{type:Array,required:!1,default:()=>[]},disabled:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e,{emit:a}){const{epochToLongDateFormat:h}=x(),{validateOn:V,getMessages:D}=_(),{isExtraSmall:C}=ee(),i=v(!1),m=v(!1),t=v(e.modelValue),b=H(()=>D(e.modelValue,e.rules)),r=()=>{e.disabled||(i.value=!0)},u=()=>{a("update:modelValue",null),t.value=null},n=()=>{a("update:modelValue",t.value),i.value=!1,m.value=!1};return G(()=>e.modelValue,()=>{K.isEqual(t.value,e.modelValue)||(t.value=e.modelValue)}),{props:e,isExtraSmall:C,validateOn:V,ColorEnum:T,innerDate:t,messages:b,dialog:i,menu:m,epochToLongDateFormat:h,openMobileOverlay:r,onSubmit:n,onClear:u}}});function le(e,a,h,V,D,C){const i=p("FSCalendar"),m=p("FSDialogMenu"),t=p("FSCard"),b=p("FSMenu");return S(),w(d,null,{default:l(()=>[e.isExtraSmall?(S(),N(z,{key:0},[o(f,{class:"fs-date-field",label:e.props.label,description:e.props.description,color:e.props.color,hideHeader:e.props.hideHeader,required:e.props.required,disabled:e.props.disabled,readonly:!0,rules:e.props.rules,messages:e.messages,validateOn:e.validateOn,validationValue:e.props.modelValue,modelValue:e.epochToLongDateFormat(e.props.modelValue),"onUpdate:modelValue":e.onClear,onClick:e.openMobileOverlay},q({"prepend-inner":l(()=>[F(e.$slots,"prepend-inner",{},()=>[o(s,{variant:"icon",icon:"mdi-calendar",disabled:e.props.disabled,color:e.ColorEnum.Dark,onClick:e.openMobileOverlay},null,8,["disabled","color","onClick"])])]),_:2},[k(e.$slots,(r,u)=>({name:u,fn:l(n=>[F(e.$slots,u,R(A(n)))])}))]),1032,["label","description","color","hideHeader","required","disabled","rules","messages","validateOn","validationValue","modelValue","onUpdate:modelValue","onClick"]),o(m,{modelValue:e.dialog,"onUpdate:modelValue":a[1]||(a[1]=r=>e.dialog=r)},{body:l(()=>[o(d,{width:"hug"},{default:l(()=>[o(i,{color:e.props.color,modelValue:e.innerDate,"onUpdate:modelValue":a[0]||(a[0]=r=>e.innerDate=r)},null,8,["color","modelValue"]),o(s,{width:"100%",color:e.props.color,label:e.$tr("ui.common.validate","Validate"),onClick:e.onSubmit},null,8,["color","label","onClick"])]),_:1})]),_:1},8,["modelValue"])],64)):(S(),w(b,{key:1,"min-width":"300px",closeOnContentClick:!1,modelValue:e.menu&&!e.props.disabled,"onUpdate:modelValue":a[3]||(a[3]=r=>e.menu=r)},{activator:l(({props:r})=>[o(f,I({class:"fs-date-field",label:e.props.label,description:e.props.description,color:e.props.color,hideHeader:e.props.hideHeader,required:e.props.required,disabled:e.props.disabled,readonly:!0,rules:e.props.rules,messages:e.messages,validateOn:e.validateOn,validationValue:e.props.modelValue,modelValue:e.epochToLongDateFormat(e.props.modelValue),"onUpdate:modelValue":e.onClear},r),q({"prepend-inner":l(()=>[F(e.$slots,"prepend-inner",{},()=>[o(s,{variant:"icon",icon:"mdi-calendar",disabled:e.props.disabled,color:e.ColorEnum.Dark},null,8,["disabled","color"])])]),_:2},[k(e.$slots,(u,n)=>({name:n,fn:l(P=>[F(e.$slots,n,R(A(P)))])}))]),1040,["label","description","color","hideHeader","required","disabled","rules","messages","validateOn","validationValue","modelValue","onUpdate:modelValue"])]),default:l(()=>[o(t,{padding:"8px",elevation:!0,border:!1},{default:l(()=>[o(d,{width:"hug"},{default:l(()=>[o(i,{color:e.props.color,modelValue:e.innerDate,"onUpdate:modelValue":a[2]||(a[2]=r=>e.innerDate=r)},null,8,["color","modelValue"]),o(s,{width:"100%",color:e.props.color,label:e.$tr("ui.common.validate","Validate"),onClick:e.onSubmit},null,8,["color","label","onClick"])]),_:1})]),_:1})]),_:3},8,["modelValue"]))]),_:3})}const y=L(ae,[["render",le]]),Or={title:"Shared/Components/Input fields/DateField",component:y,tags:["autodocs"],argTypes:{}},g={args:{args:{setTimeZone:Q().setAppTimeZone,value1:null,value2:17012088e5,value3:17012088e5}},render:e=>({components:{FSDateField:y,FSButton:s,FSCol:d,FSRow:j},props:Object.keys(e),setup(){return{...e}},template:`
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
    </FSForm>`})},Zr=["Variations","Rules"];var B,O,Z;g.parameters={...g.parameters,docs:{...(B=g.parameters)==null?void 0:B.docs,source:{originalSource:`{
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
}`,...(Z=(O=g.parameters)==null?void 0:O.docs)==null?void 0:Z.source}}};var E,$,M;c.parameters={...c.parameters,docs:{...(E=c.parameters)==null?void 0:E.docs,source:{originalSource:`{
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
}`,...(M=($=c.parameters)==null?void 0:$.docs)==null?void 0:M.source}}};export{c as Rules,g as Variations,Zr as __namedExportsOrder,Or as default};
