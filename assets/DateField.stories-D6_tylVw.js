import{aa as U,r as v,c as H,Q as G,_ as K,ag as L,ah as w,aj as l,an as p,ao as S,al as N,F as z,b as o,ai as q,at as F,ay as k,au as R,av as A,m as I,a6 as Q}from"./iframe-BaLUPea1.js";import{F as J}from"./FSDialogMenu-D0CMFxGE.js";import f from"./FSTextField-IaYCJNe9.js";import{F as W}from"./FSCalendar-C5fgYw8a.js";import{F as s}from"./FSButton-4CHE5SBg.js";import{F as X}from"./FSCard-DghSOp7A.js";import{F as Y}from"./FSMenu-DR4Wg9gt.js";import{F as d}from"./FSCol-dFQJg_tX.js";import{C as T}from"./useColors-DQuKylj3.js";import{u as x}from"./useDateFormat-flvU9vn1.js";import{u as _}from"./useRules-CcH8zU3k.js";import{u as ee}from"./useBreakpoints-mHBqkfQZ.js";import{F as re}from"./FSForm-DG8pz-TT.js";import{F as j}from"./FSRow-DEtD5hfe.js";import{D as oe}from"./rules-BjjDx6b4.js";import"./preload-helper-Dp1pzeXC.js";import"./VDialog-DJ-nbMSG.js";import"./VOverlay-DrH2TwTu.js";import"./easing-DY7PVvcf.js";import"./anchor-B2pFNVeY.js";import"./color-Dswuju6C.js";import"./lazy-B9IDCka2.js";import"./router-CpU6c2kN.js";import"./scopeId-BOjS5wsO.js";import"./transition-BGx4dyRK.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-yHqngvFA.js";import"./VDefaultsProvider-hogOzKZg.js";import"./FSBaseField-B3auIiMI.js";import"./FSSpan-BXGPCEyL.js";import"./useSlots-PshumQhB.js";import"./attrs-MHE5gvkP.js";import"./VTextField-BVtiWYy0.js";import"./VField-DOXuyL5n.js";import"./index-Bvdor4wQ.js";import"./VLabel-BPHFbvxB.js";import"./VInput-DT7spkfJ.js";import"./VIcon-Cf7iXit6.js";import"./size-xPJcOEsw.js";import"./density-BO_3Fu6Z.js";import"./loader-CS1ocUGi.js";import"./VProgressLinear-0pMsV59u.js";import"./intersectionObserver-Ccqvfd_E.js";import"./rounded-BmqS52hG.js";import"./index-5jHbMU5G.js";import"./css-C8MPQhzd.js";import"./FSRouterLink-5eAAfS-F.js";import"./FSText-D9E-gXV9.js";import"./FSIcon-DaXlGfLM.js";import"./VProgressCircular-D_dJsYjM.js";import"./FSSelectField-CfTWLSJ_.js";import"./FSSlideGroup-Hp1I-UdC.js";import"./FSButtonNextIcon-C76xqR1E.js";import"./VSlideGroup-BvBP9dxP.js";import"./group-DY1Hs-_W.js";import"./VSlideGroupItem-BP2USI_k.js";import"./FSToggleSet-DPE67ExO.js";import"./FSWrapGroup-JYrtVcLu.js";import"./FSCheckbox-xRO4DLnd.js";import"./VCheckboxBtn-WI-wAUQo.js";import"./VSelectionControl-DVbBdQYJ.js";import"./index-DQw4OJGR.js";import"./FSFadeOut-CmsJ6mTA.js";import"./FSLoader-BCE0Ug7E.js";import"./elevation-C_ATaTfY.js";import"./FSRadio-j6SnXYAZ.js";import"./VSelect-BP5XsrlR.js";import"./VList-4MCYppF9.js";import"./border-C5_7ChDw.js";import"./variant-DrXXqKVK.js";import"./VImg-CDlrZXeL.js";import"./VDivider-Dhg9JtTj.js";import"./VMenu-sZm-xXtX.js";import"./VLocaleProvider-CL7okqWB.js";import"./VBtn-BlajxceP.js";import"./position-ucbMbeRD.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./time-mwo0bXzl.js";import"./times-CqUFey1a.js";const ae=U({name:"FSDateField",components:{FSDialogMenu:J,FSTextField:f,FSCalendar:W,FSButton:s,FSCard:X,FSMenu:Y,FSCol:d},props:{label:{type:String,required:!1,default:null},description:{type:String,required:!1,default:null},modelValue:{type:Number,required:!1,default:null},color:{type:String,required:!1,default:T.Primary},hideHeader:{type:Boolean,required:!1,default:!1},required:{type:Boolean,required:!1,default:!1},rules:{type:Array,required:!1,default:()=>[]},disabled:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e,{emit:a}){const{epochToLongDateFormat:h}=x(),{validateOn:V,getMessages:D}=_(),{isExtraSmall:C}=ee(),i=v(!1),m=v(!1),t=v(e.modelValue),b=H(()=>D(e.modelValue,e.rules)),r=()=>{e.disabled||(i.value=!0)},u=()=>{a("update:modelValue",null),t.value=null},n=()=>{a("update:modelValue",t.value),i.value=!1,m.value=!1};return G(()=>e.modelValue,()=>{K.isEqual(t.value,e.modelValue)||(t.value=e.modelValue)}),{props:e,isExtraSmall:C,validateOn:V,ColorEnum:T,innerDate:t,messages:b,dialog:i,menu:m,epochToLongDateFormat:h,openMobileOverlay:r,onSubmit:n,onClear:u}}});function le(e,a,h,V,D,C){const i=p("FSCalendar"),m=p("FSDialogMenu"),t=p("FSCard"),b=p("FSMenu");return S(),w(d,null,{default:l(()=>[e.isExtraSmall?(S(),N(z,{key:0},[o(f,{class:"fs-date-field",label:e.props.label,description:e.props.description,color:e.props.color,hideHeader:e.props.hideHeader,required:e.props.required,disabled:e.props.disabled,readonly:!0,rules:e.props.rules,messages:e.messages,validateOn:e.validateOn,validationValue:e.props.modelValue,modelValue:e.epochToLongDateFormat(e.props.modelValue),"onUpdate:modelValue":e.onClear,onClick:e.openMobileOverlay},q({"prepend-inner":l(()=>[F(e.$slots,"prepend-inner",{},()=>[o(s,{variant:"icon",icon:"mdi-calendar",disabled:e.props.disabled,color:e.ColorEnum.Dark,onClick:e.openMobileOverlay},null,8,["disabled","color","onClick"])])]),_:2},[k(e.$slots,(r,u)=>({name:u,fn:l(n=>[F(e.$slots,u,R(A(n)))])}))]),1032,["label","description","color","hideHeader","required","disabled","rules","messages","validateOn","validationValue","modelValue","onUpdate:modelValue","onClick"]),o(m,{modelValue:e.dialog,"onUpdate:modelValue":a[1]||(a[1]=r=>e.dialog=r)},{body:l(()=>[o(d,{width:"hug"},{default:l(()=>[o(i,{color:e.props.color,modelValue:e.innerDate,"onUpdate:modelValue":a[0]||(a[0]=r=>e.innerDate=r)},null,8,["color","modelValue"]),o(s,{width:"100%",color:e.props.color,label:e.$tr("ui.common.validate","Validate"),onClick:e.onSubmit},null,8,["color","label","onClick"])]),_:1})]),_:1},8,["modelValue"])],64)):(S(),w(b,{key:1,"min-width":"300px",closeOnContentClick:!1,modelValue:e.menu&&!e.props.disabled,"onUpdate:modelValue":a[3]||(a[3]=r=>e.menu=r)},{activator:l(({props:r})=>[o(f,I({class:"fs-date-field",label:e.props.label,description:e.props.description,color:e.props.color,hideHeader:e.props.hideHeader,required:e.props.required,disabled:e.props.disabled,readonly:!0,rules:e.props.rules,messages:e.messages,validateOn:e.validateOn,validationValue:e.props.modelValue,modelValue:e.epochToLongDateFormat(e.props.modelValue),"onUpdate:modelValue":e.onClear},r),q({"prepend-inner":l(()=>[F(e.$slots,"prepend-inner",{},()=>[o(s,{variant:"icon",icon:"mdi-calendar",disabled:e.props.disabled,color:e.ColorEnum.Dark},null,8,["disabled","color"])])]),_:2},[k(e.$slots,(u,n)=>({name:n,fn:l(P=>[F(e.$slots,n,R(A(P)))])}))]),1040,["label","description","color","hideHeader","required","disabled","rules","messages","validateOn","validationValue","modelValue","onUpdate:modelValue"])]),default:l(()=>[o(t,{padding:"8px",elevation:!0,border:!1},{default:l(()=>[o(d,{width:"hug"},{default:l(()=>[o(i,{color:e.props.color,modelValue:e.innerDate,"onUpdate:modelValue":a[2]||(a[2]=r=>e.innerDate=r)},null,8,["color","modelValue"]),o(s,{width:"100%",color:e.props.color,label:e.$tr("ui.common.validate","Validate"),onClick:e.onSubmit},null,8,["color","label","onClick"])]),_:1})]),_:1})]),_:3},8,["modelValue"]))]),_:3})}const y=L(ae,[["render",le]]),Or={title:"Shared/Components/Input fields/DateField",component:y,tags:["autodocs"],argTypes:{}},g={args:{args:{setTimeZone:Q().setAppTimeZone,value1:null,value2:17012088e5,value3:17012088e5}},render:e=>({components:{FSDateField:y,FSButton:s,FSCol:d,FSRow:j},props:Object.keys(e),setup(){return{...e}},template:`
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
