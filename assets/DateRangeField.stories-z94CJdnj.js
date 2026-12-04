import{aa as j,r as S,c as v,Q as E,_ as O,ag as P,al as $,b as i,ai as G,ay as H,aj as u,m as K,F as U,an as f,ao as z,at as y,au as I,av as L,a6 as M}from"./iframe-DlyuLlRf.js";import{F as N}from"./FSDialogSubmit-C-O6v8KM.js";import{F as Q}from"./FSCalendarTwin-DDEZRTow.js";import k from"./FSTextField-D0PPDsxX.js";import{F as p}from"./FSButton-BWw-DcjC.js";import{C as R}from"./useColors-DM2uc4hv.js";import{u as J}from"./useRules-YyaAnVFL.js";import{u as W}from"./useDateFormat-CliubZGt.js";import{F as X}from"./FSForm-BgBUlQZn.js";import{F as A}from"./FSCol-CyS6Xbs4.js";import{F as T}from"./FSRow-Bf0_rEGm.js";import{D as Y}from"./rules-CBZBphUG.js";import"./preload-helper-Dp1pzeXC.js";import"./FSFadeOut-BcG5oJmV.js";import"./useBreakpoints-Bo7Vz9Lm.js";import"./css-b9clbzqz.js";import"./FSDialog-BzhM9D-K.js";import"./FSCard-d-UG1ugV.js";import"./FSRouterLink-EjJeIo1b.js";import"./VProgressCircular-CiEv4GLy.js";import"./color-Cc7hPuSA.js";import"./intersectionObserver-CUWXNr_f.js";import"./size-BRtepytB.js";import"./FSText-BA6K_Ux5.js";import"./useSlots-BcMWqHgk.js";import"./VDialog-xsXXkEup.js";import"./VOverlay-mbKp0k7I.js";import"./easing-DY7PVvcf.js";import"./anchor-CrqI_jVN.js";import"./lazy-BpOh6EEu.js";import"./router-DjysLGqs.js";import"./scopeId-BMP1zl6p.js";import"./transition-DHy3m992.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-2REZvEKu.js";import"./VDefaultsProvider-BDL2LWlN.js";import"./FSSelectField-CfAWYplE.js";import"./FSDialogMenu-H3p2wm6W.js";import"./FSSlideGroup-BaZCbQ2G.js";import"./FSButtonNextIcon-BLtSzuAa.js";import"./VSlideGroup-DFlbS9hc.js";import"./index-USpEXbTj.js";import"./group-qwIezQ_B.js";import"./VIcon-8GWb4HvZ.js";import"./VSlideGroupItem-ZprH5EMo.js";import"./FSToggleSet-CKw7xbTw.js";import"./FSWrapGroup-DnXTQpu8.js";import"./VInput-DalkDNMl.js";import"./density-CYCKSToe.js";import"./FSBaseField-CWq941Es.js";import"./FSSpan-DCcJhXII.js";import"./FSCheckbox-CBr7kngP.js";import"./FSIcon-CkifHRCh.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-CMBtrcwJ.js";import"./VSelectionControl-D97FYtT4.js";import"./index-udpLoWau.js";import"./VLabel-CHLyZ6U8.js";import"./FSLoader-C-W6Bz2o.js";import"./elevation-JLz0Qlkt.js";import"./FSRadio-M98W3yTN.js";import"./VSelect-CemEdwwD.js";import"./VTextField-BU_cznCm.js";import"./VField-55e6gLBR.js";import"./loader-Dwzf3dWD.js";import"./VProgressLinear-BUuULMmj.js";import"./rounded-D8D6MXVY.js";import"./index-9C63Hyvt.js";import"./VList-CvKz0kz8.js";import"./border-B-xsIC4j.js";import"./variant-grU4c8dR.js";import"./VImg-BZ0w_P65.js";import"./VDivider-D-C-M01s.js";import"./VMenu-BUYag6TQ.js";import"./VLocaleProvider-CN02s0h5.js";import"./VBtn-CyG6XtxQ.js";import"./position-BvIKENM5.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./time-nRWAlk5e.js";import"./times-CqUFey1a.js";const x=j({name:"FSDateRangeField",components:{FSDialogSubmit:N,FSCalendarTwin:Q,FSTextField:k,FSButton:p},props:{label:{type:String,required:!1,default:null},description:{type:String,required:!1,default:null},modelValue:{type:Array,required:!1,default:null},color:{type:String,required:!1,default:R.Primary},hideHeader:{type:Boolean,required:!1,default:!1},required:{type:Boolean,required:!1,default:!1},rules:{type:Array,required:!1,default:()=>[]},disabled:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e,{emit:r}){const{validateOn:F,getMessages:c}=J(),{epochToShortDateFormat:b}=W(),t=S(!1),a=S(e.modelValue),d=v(()=>!e.modelValue||!Array.isArray(e.modelValue)||!e.modelValue.length?"":e.modelValue.map(Z=>b(Z)).join(" - ")),o=v(()=>c(e.modelValue,e.rules,!0)),l=()=>{e.disabled||(t.value=!0)},m=()=>{r("update:modelValue",null),a.value=null},B=()=>{r("update:modelValue",a.value),t.value=!1};return E(()=>e.modelValue,()=>{O.isEqual(a.value,e.modelValue)||(a.value=e.modelValue)}),{props:e,toShortDateFormat:d,innerDateRange:a,validateOn:F,ColorEnum:R,messages:o,dialog:t,onClick:l,onClear:m,onSubmit:B}}});function _(e,r,F,c,b,t){const a=f("FSCalendarTwin"),d=f("FSDialogSubmit");return z(),$(U,null,[i(k,K({class:"fs-date-field",label:e.props.label,description:e.props.description,color:e.props.color,hideHeader:e.props.hideHeader,required:e.props.required,disabled:e.props.disabled,readonly:!0,rules:e.props.rules,messages:e.messages,validateOn:e.validateOn,validationValue:e.props.modelValue,modelValue:e.toShortDateFormat,onClick:e.onClick,"onUpdate:modelValue":e.onClear},e.$attrs),G({"prepend-inner":u(()=>[y(e.$slots,"prepend-inner",{},()=>[i(p,{variant:"icon",icon:"mdi-calendar",disabled:e.props.disabled,color:e.ColorEnum.Dark},null,8,["disabled","color"])])]),_:2},[H(e.$slots,(o,l)=>({name:l,fn:u(m=>[y(e.$slots,l,I(L(m)))])}))]),1040,["label","description","color","hideHeader","required","disabled","rules","messages","validateOn","validationValue","modelValue","onClick","onUpdate:modelValue"]),i(d,{title:e.props.label,submitButtonColor:e.props.color,"onClick:submitButton":e.onSubmit,modelValue:e.dialog,"onUpdate:modelValue":r[1]||(r[1]=o=>e.dialog=o)},{body:u(()=>[i(a,{color:e.props.color,modelValue:e.innerDateRange,"onUpdate:modelValue":r[0]||(r[0]=o=>e.innerDateRange=o)},null,8,["color","modelValue"])]),_:1},8,["title","submitButtonColor","onClick:submitButton","modelValue"])],64)}const g=P(x,[["render",_]]),kr={title:"Shared/Components/Input fields/DateRangeField",component:g,tags:["autodocs"],argTypes:{}},n={args:{args:{setTimeZone:M().setAppTimeZone,value1:null,value2:[17040672e5,17356032e5],value3:[17040672e5,17356032e5]}},render:e=>({components:{FSDateRangeField:g,FSButton:p,FSCol:A,FSRow:T},props:Object.keys(e),setup(){return{...e}},template:`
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
    </FSCol>`})},s={args:{args:{valid:!1,value1:null,value2:null,value3:null,rules:Y}},render:e=>({components:{FSForm:X,FSDateRangeField:g,FSCol:A,FSRow:T},props:Object.keys(e),setup(){return{...e}},template:`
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
    </FSForm>`})},Ar=["Variations","Rules"];var h,D,w;n.parameters={...n.parameters,docs:{...(h=n.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    args: {
      setTimeZone: useAppTimeZone().setAppTimeZone,
      value1: null,
      value2: [1704067200000, 1735603200000],
      value3: [1704067200000, 1735603200000]
    }
  },
  render: (args) => ({
    components: { FSDateRangeField, FSButton, FSCol, FSRow },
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
  render: (args) => ({
    components: { FSForm, FSDateRangeField, FSCol, FSRow },
    props: Object.keys(args),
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
}`,...(V=(C=s.parameters)==null?void 0:C.docs)==null?void 0:V.source}}};export{s as Rules,n as Variations,Ar as __namedExportsOrder,kr as default};
