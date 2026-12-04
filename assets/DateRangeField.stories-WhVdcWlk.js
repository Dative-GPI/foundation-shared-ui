import{ad as Z,r as S,c as v,Q as j,_ as E,ae as O,aj as P,b as i,ag as G,aw as H,ah as u,m as K,F as U,al as f,am as z,ar as y,as as I,at as L,a5 as M}from"./iframe-Bns9NQvz.js";import{F as N}from"./FSDialogSubmit-D4ebJF9W.js";import{F as Q}from"./FSCalendarTwin-9LB9xydc.js";import k from"./FSTextField-CyO0HPs8.js";import{F as p}from"./FSButton-Cxf3xCJ4.js";import{C as R}from"./useColors-DMslDC7c.js";import{u as J}from"./useRules-DOLDUG5s.js";import{u as W}from"./useDateFormat-BvjdjJ-Q.js";import{F as X}from"./FSForm-BJsscwr4.js";import{F as A}from"./FSCol-BisTvxip.js";import{F as T}from"./FSRow-BXtkxrak.js";import{D as Y}from"./rules-4V9-SyZH.js";import"./preload-helper-Dp1pzeXC.js";import"./FSFadeOut-C3ICZZWc.js";import"./useBreakpoints-CjVfPaIT.js";import"./css-BndYlxap.js";import"./FSDialog-DrJiPguq.js";import"./FSCard-56BXbROH.js";import"./FSRouterLink--Gzry7sP.js";import"./VProgressCircular-qEQFvE5y.js";import"./color-CsOgBmzK.js";import"./intersectionObserver-BY0nEVbd.js";import"./size-BQfbS-ay.js";import"./FSText-BTB6CV5U.js";import"./useSlots-CBaAnHrY.js";import"./VDialog-DbGyFCi4.js";import"./VOverlay-BnYE_mqJ.js";import"./easing-DY7PVvcf.js";import"./anchor-DRO528L2.js";import"./lazy-Bqch8qpe.js";import"./router-0hoWCn6U.js";import"./scopeId-CjhUNWqp.js";import"./transition-C8IOkPaZ.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DdGZtZ0M.js";import"./VDefaultsProvider-WoZXdPOe.js";import"./FSSelectField-DUM_Ln-L.js";import"./FSDialogMenu-BEHqxeXN.js";import"./FSSlideGroup-56Hk-Ipe.js";import"./FSButtonNextIcon-uaq-YbQ5.js";import"./VSlideGroup-DbLMVU2T.js";import"./index-7Dv9tkVR.js";import"./group-BB8kWo1e.js";import"./VIcon-Ctw1uxON.js";import"./VSlideGroupItem-Dyy2fxwu.js";import"./FSToggleSet-DBDHPobp.js";import"./FSWrapGroup-DBa4qSd2.js";import"./VInput-COJnSzAm.js";import"./density-Ck3Cgj2J.js";import"./FSBaseField-CR5JCyEZ.js";import"./FSSpan-BnfpebKd.js";import"./FSCheckbox-DD0P6lia.js";import"./FSIcon-BvPbSLLd.js";import"./VCheckboxBtn-CgsYi_hl.js";import"./VSelectionControl-CWX15DCV.js";import"./index-CkJBgXCJ.js";import"./VLabel-CkDZnaC1.js";import"./FSLoader-BpePMl0Q.js";import"./elevation--aePn05g.js";import"./FSRadio-yuyi4_hj.js";import"./VSelect-BmOAxEBd.js";import"./VTextField-1IaMFE0y.js";import"./VField-umRrF5jY.js";import"./loader-VtoTlu5j.js";import"./VProgressLinear-BPrzk_ow.js";import"./rounded-DRXG9ws9.js";import"./index-D-xfs-_K.js";import"./VList-DkBFUun_.js";import"./border-Dyg7DZSZ.js";import"./variant-BDAFCXz4.js";import"./VImg-d5paW-Z_.js";import"./VDivider-BIVBcdtM.js";import"./VMenu-CNL8KkVA.js";import"./VLocaleProvider-5kd7Kwj-.js";import"./VBtn-DsOa8P18.js";import"./position-DrIlzl13.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./time-DGc2y0A7.js";import"./times-CqUFey1a.js";const x=Z({name:"FSDateRangeField",components:{FSDialogSubmit:N,FSCalendarTwin:Q,FSTextField:k,FSButton:p},props:{label:{type:String,required:!1,default:null},description:{type:String,required:!1,default:null},modelValue:{type:Array,required:!1,default:null},color:{type:String,required:!1,default:R.Primary},hideHeader:{type:Boolean,required:!1,default:!1},required:{type:Boolean,required:!1,default:!1},rules:{type:Array,required:!1,default:()=>[]},disabled:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e,{emit:r}){const{validateOn:F,getMessages:c}=J(),{epochToShortDateFormat:b}=W(),t=S(!1),a=S(e.modelValue),d=v(()=>!e.modelValue||!Array.isArray(e.modelValue)||!e.modelValue.length?"":e.modelValue.map(B=>b(B)).join(" - ")),o=v(()=>c(e.modelValue,e.rules,!0)),l=()=>{e.disabled||(t.value=!0)},m=()=>{r("update:modelValue",null),a.value=null},$=()=>{r("update:modelValue",a.value),t.value=!1};return j(()=>e.modelValue,()=>{E.isEqual(a.value,e.modelValue)||(a.value=e.modelValue)}),{toShortDateFormat:d,innerDateRange:a,validateOn:F,ColorEnum:R,messages:o,dialog:t,onClick:l,onClear:m,onSubmit:$}}});function _(e,r,F,c,b,t){const a=f("FSCalendarTwin"),d=f("FSDialogSubmit");return z(),P(U,null,[i(k,K({class:"fs-date-field",label:e.$props.label,description:e.$props.description,color:e.$props.color,hideHeader:e.$props.hideHeader,required:e.$props.required,disabled:e.$props.disabled,readonly:!0,rules:e.$props.rules,messages:e.messages,validateOn:e.validateOn,validationValue:e.$props.modelValue,modelValue:e.toShortDateFormat,onClick:e.onClick,"onUpdate:modelValue":e.onClear},e.$attrs),G({"prepend-inner":u(()=>[y(e.$slots,"prepend-inner",{},()=>[i(p,{variant:"icon",icon:"mdi-calendar",disabled:e.$props.disabled,color:e.ColorEnum.Dark},null,8,["disabled","color"])])]),_:2},[H(e.$slots,(o,l)=>({name:l,fn:u(m=>[y(e.$slots,l,I(L(m)))])}))]),1040,["label","description","color","hideHeader","required","disabled","rules","messages","validateOn","validationValue","modelValue","onClick","onUpdate:modelValue"]),i(d,{title:e.$props.label,submitButtonColor:e.$props.color,"onClick:submitButton":e.onSubmit,modelValue:e.dialog,"onUpdate:modelValue":r[1]||(r[1]=o=>e.dialog=o)},{body:u(()=>[i(a,{color:e.$props.color,modelValue:e.innerDateRange,"onUpdate:modelValue":r[0]||(r[0]=o=>e.innerDateRange=o)},null,8,["color","modelValue"])]),_:1},8,["title","submitButtonColor","onClick:submitButton","modelValue"])],64)}const g=O(x,[["render",_]]),Vr={title:"Shared/Components/Input fields/DateRangeField",component:g,tags:["autodocs"],argTypes:{}},n={args:{args:{setTimeZone:M().setAppTimeZone,value1:null,value2:[17040672e5,17356032e5],value3:[17040672e5,17356032e5]}},render:(e,{argTypes:r})=>({components:{FSDateRangeField:g,FSButton:p,FSCol:A,FSRow:T},props:Object.keys(r),setup(){return{...e}},template:`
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
      <FSDateRangeField
        label="Date range, primary color"
        v-model="args.value1"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSDateRangeField
        label="Required date range, warning color, with description"
        description="Description for this field"
        color="warning"
        :required="true"
        v-model="args.value2"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSDateRangeField
        label="Disabled date range, error color, with description"
        color="error"
        :disabled="true"
        v-model="args.value3"
      />
    </FSCol>`})},s={args:{args:{valid:!1,value1:null,value2:null,value3:null,rules:Y}},render:(e,{argTypes:r})=>({components:{FSForm:X,FSDateRangeField:g,FSCol:A,FSRow:T},props:Object.keys(r),setup(){return{...e}},template:`
    <FSForm v-model="args.valid">
      <FSCol>
        <FSRow>
          <div class="text-body">
            Form validity: {{ args.valid ?? "false" }}
          </div>
        </FSRow>
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSDateRangeField
          label="Rules: required"
          :rules="[args.rules.required()]"
          :required="true"
          v-model="args.value1"
        />
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSDateRangeField
          label="Rules: before 2024-01-31 00:00"
          :rules="[args.rules.max(1706738400000)]"
          :required="true"
          v-model="args.value2"
        />
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSDateRangeField
          label="Rules: required & before 2024-01-31 00:00 & after 2024-01-02 00:00"
          :rules="[args.rules.required(), args.rules.max(1706738400000), args.rules.min(1704146400000)]"
          :required="true"
          v-model="args.value3"
        />
      </FSCol>
    </FSForm>`})},kr=["Variations","Rules"];var h,D,w;n.parameters={...n.parameters,docs:{...(h=n.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    args: {
      setTimeZone: useAppTimeZone().setAppTimeZone,
      value1: null,
      value2: [1704067200000, 1735603200000],
      value3: [1704067200000, 1735603200000]
    }
  },
  render: (args, { argTypes }) => ({
    components: { FSDateRangeField, FSButton, FSCol, FSRow },
    props: Object.keys(argTypes),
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
      <FSDateRangeField
        label="Date range, primary color"
        v-model="args.value1"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSDateRangeField
        label="Required date range, warning color, with description"
        description="Description for this field"
        color="warning"
        :required="true"
        v-model="args.value2"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSDateRangeField
        label="Disabled date range, error color, with description"
        color="error"
        :disabled="true"
        v-model="args.value3"
      />
    </FSCol>\`
  })
}`,...(w=(D=n.parameters)==null?void 0:D.docs)==null?void 0:w.source}}};var q,C,V;s.parameters={...s.parameters,docs:{...(q=s.parameters)==null?void 0:q.docs,source:{originalSource:`{
  args: {
    args: {
      valid: false,
      value1: null,
      value2: null,
      value3: null,
      rules: DateRules
    }
  },
  render: (args, { argTypes }) => ({
    components: { FSForm, FSDateRangeField, FSCol, FSRow },
    props: Object.keys(argTypes),
    setup() {
      return { ...args };
    },
    template: \`
    <FSForm v-model="args.valid">
      <FSCol>
        <FSRow>
          <div class="text-body">
            Form validity: {{ args.valid ?? "false" }}
          </div>
        </FSRow>
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSDateRangeField
          label="Rules: required"
          :rules="[args.rules.required()]"
          :required="true"
          v-model="args.value1"
        />
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSDateRangeField
          label="Rules: before 2024-01-31 00:00"
          :rules="[args.rules.max(1706738400000)]"
          :required="true"
          v-model="args.value2"
        />
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSDateRangeField
          label="Rules: required & before 2024-01-31 00:00 & after 2024-01-02 00:00"
          :rules="[args.rules.required(), args.rules.max(1706738400000), args.rules.min(1704146400000)]"
          :required="true"
          v-model="args.value3"
        />
      </FSCol>
    </FSForm>\`
  })
}`,...(V=(C=s.parameters)==null?void 0:C.docs)==null?void 0:V.source}}};export{s as Rules,n as Variations,kr as __namedExportsOrder,Vr as default};
