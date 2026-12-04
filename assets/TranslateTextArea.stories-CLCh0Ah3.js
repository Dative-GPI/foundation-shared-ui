import{ad as H,aR as z,r as w,c as K,Q as N,ae as J,aj as C,b as a,ag as Q,aw as $,ah as o,m as M,F as V,al as A,am as F,ar as q,as as W,at as X,af as Y,aJ as Z,an as R,ao as x}from"./iframe-DGrE3sco.js";import{F as _}from"./FSDialogSubmit-q3DmFIPs.js";import{F as ee}from"./FSTextArea-CaI_wY42.js";import{F as O}from"./FSButton-CtM9feb2.js";import{F as G}from"./FSIcon-CR-ALsl0.js";import{_ as L}from"./FSSpan-C9ZQ8dZv.js";import{F as y}from"./FSRow-Ccnaq1UN.js";import{C as m,u as te}from"./useColors-aktergZq.js";import{F as f}from"./FSCol-B4lut_Yk.js";import{F as re}from"./FSForm-Bb3Mul8W.js";import{a as ae}from"./rules-CJh0hIj2.js";import"./preload-helper-Dp1pzeXC.js";import"./FSFadeOut-jZUJ09kn.js";import"./useBreakpoints-ShZ6aliv.js";import"./css-Bz4_iJT-.js";import"./FSDialog-D_H5ZYs3.js";import"./FSCard-BNvHxZT9.js";import"./FSRouterLink-BA5iOh5w.js";import"./VProgressCircular-DMX7k46v.js";import"./color-DsfGJZ6Z.js";import"./intersectionObserver-R5_4huu0.js";import"./size-DTposuRR.js";import"./FSText-DPNvdYH1.js";import"./useSlots-C5a0tuM-.js";import"./VDialog-DtImvBTD.js";import"./VOverlay-Cnb4h0O1.js";import"./easing-DY7PVvcf.js";import"./anchor-DhP_U-tY.js";import"./lazy-DWM--laN.js";import"./router-_AjY-pdN.js";import"./scopeId-Daeg8USE.js";import"./transition-lEJicoeG.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DayDqd7v.js";import"./VDefaultsProvider-DUeChZyb.js";import"./FSBaseField-D_dO2cBO.js";import"./useRules-C5gkZ8R5.js";import"./VField-wPiBzKt3.js";import"./index-CWwdxThY.js";import"./VLabel-DEzKMAP_.js";import"./VInput-CmJbNFlQ.js";import"./VIcon-B6Rfdn3W.js";import"./density-DyGLdfAA.js";import"./loader-C9-5g6D5.js";import"./VProgressLinear-C-aZ_95_.js";import"./rounded-D6dLEKrX.js";import"./index-CWr6aFMC.js";import"./time-CewNuAye.js";import"./times-CqUFey1a.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./useDateFormat-CYd3a6J5.js";import"./startOfDay-C4pDH4rb.js";const oe=H({name:"FSTranslateTextArea",components:{FSDialogSubmit:_,FSTextArea:ee,FSButton:O,FSIcon:G,FSSpan:L,FSRow:y},props:{buttonPrependIcon:{type:String,required:!1,default:"mdi-translate"},buttonLabel:{type:String,required:!1,default:null},buttonAppendIcon:{type:String,required:!1,default:null},buttonVariant:{type:String,required:!1,default:"standard"},modelValue:{type:String,required:!1,default:null},property:{type:String,required:!1,default:"label"},translations:{type:Array,required:!1,default:()=>[]},buttonColor:{type:String,required:!1,default:m.Primary},disabled:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue","update:translations"],setup(e,{emit:l}){const{languages:h}=z(),{getColors:v}=te(),c=w(!1),r=w(e.translations),d=v(m.Light),S=v(m.Dark),t=K(()=>e.disabled?{"--fs-translate-field-color":d.dark}:{"--fs-translate-field-color":S.base}),i=n=>{if(!r.value)return"";const s=r.value.find(p=>p.languageCode===n);return!s||!s[e.property]?"":s[e.property]??""},u=(n,s)=>{if(!r.value){r.value=[{languageCode:n,[e.property]:s}];return}const p=r.value.find(E=>E.languageCode===n);p?p[e.property]=s:r.value.push({languageCode:n,[e.property]:s})},U=()=>{c.value=!1,e.disabled||l("update:translations",r.value)};return N(()=>e.translations,n=>{r.value=n},{immediate:!0,deep:!0}),{innerTranslations:r,ColorEnum:m,languages:h,dialog:c,style:t,getTranslation:i,setTranslation:u,onSubmit:U}}});function le(e,l,h,v,c,r){const d=A("FSTextArea"),S=A("FSDialogSubmit");return F(),C(V,null,[a(d,M({disabled:e.$props.disabled,modelValue:e.$props.modelValue,"onUpdate:modelValue":l[1]||(l[1]=t=>e.$emit("update:modelValue",t))},e.$attrs),Q({append:o(()=>[a(O,{height:"100%",style:{},prependIcon:e.$props.buttonPrependIcon,appendIcon:e.$props.buttonAppendIcon,variant:e.$props.buttonVariant,color:e.$props.buttonColor,onClick:l[0]||(l[0]=t=>e.dialog=!0)},null,8,["prependIcon","appendIcon","variant","color"]),q(e.$slots,"append")]),_:2},[$(e.$slots,(t,i)=>({name:i,fn:o(u=>[q(e.$slots,i,W(X(u)))])}))]),1040,["disabled","modelValue"]),a(S,{title:e.$tr("translate-text-area.title","Handle translations"),submitButtonColor:e.$props.buttonColor,"onClick:submitButton":e.onSubmit,modelValue:e.dialog,"onUpdate:modelValue":l[2]||(l[2]=t=>e.dialog=t)},{body:o(()=>[a(f,{gap:"32px"},{default:o(()=>[a(d,{label:e.$tr("ui.common.default-value","Default value"),disabled:!0,rows:e.$attrs.rows,modelValue:e.$props.modelValue},null,8,["label","rows","modelValue"]),a(f,{gap:"20px"},{default:o(()=>[(F(!0),C(V,null,$(e.languages,(t,i)=>(F(),Y(d,{disabled:e.$props.disabled,key:i,modelValue:e.getTranslation(t.code),rows:e.$attrs.rows,"onUpdate:modelValue":u=>e.setTranslation(t.code,u)},{label:o(()=>[a(y,{wrap:!1,align:"center-left"},{default:o(()=>[a(L,{font:"text-overline",style:Z(e.style)},{default:o(()=>[R(x(e.$tr("translate-field.translate-in","Translate in {0}",t.label)),1)]),_:2},1032,["style"]),a(G,null,{default:o(()=>[R(x(t.icon),1)]),_:2},1024)]),_:2},1024)]),_:2},1032,["disabled","modelValue","rows","onUpdate:modelValue"]))),128))]),_:1})]),_:1})]),_:1},8,["title","submitButtonColor","onClick:submitButton","modelValue"])],64)}const T=J(oe,[["render",le]]),lt={title:"Shared/Components/Input fields/TranslateTextArea",component:T,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},g={args:{args:{value1:null,translations1:null,value2:"Hello there",translations2:[{languageCode:"fr-FR",label:"Bonjour ici"}],value3:"General Kenobi",translations3:[]}},render:e=>({components:{FSTranslateTextArea:T,FSCol:f},props:Object.keys(e),setup(){return{...e}},template:`
    <FSCol>
      <FSTranslateTextArea
        label="Translation"
        v-model="args.value1"
        v-model:translations="args.translations1"
        :rows="4"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSTranslateTextArea
        label="Required translation, with description"
        description="Description for this field"
        :required="true"
        :autoGrow="false"
        v-model="args.value2"
        v-model:translations="args.translations2"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSTranslateTextArea
        label="Disabled translation, with description"
        description="description"
        :disabled="true"
        v-model="args.value3"
        v-model:translations="args.translations3"
      />
    </FSCol>`})},b={args:{args:{valid:!1,value1:"",translations1:null,value2:"",translations2:null,rules:ae}},render:e=>({components:{FSForm:re,FSTranslateTextArea:T,FSCol:f,FSRow:y},props:Object.keys(e),setup(){return{...e}},template:`
    <FSForm v-model="args.valid">
      <FSCol>
        <FSRow>
          <div class="text-body">
            Form validity: {{ args.valid ?? "false" }}
          </div>
        </FSRow>
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSTranslateTextArea
          label="Rules: required & min 10 characters"
          :rules="[args.rules.required(), args.rules.min(10)]"
          :required="true"
          v-model="args.value1"
          v-model="args.translations1"
        />
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSTranslateTextArea
          label="Rules: max 10 characters"
          :rules="[args.rules.max(10)]"
          :required="true"
          v-model="args.value2"
          v-model="args.translations2"
        />
      </FSCol>
    </FSForm>`})},nt=["Variations","Rules"];var k,B,D;g.parameters={...g.parameters,docs:{...(k=g.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    args: {
      value1: null,
      translations1: null,
      value2: "Hello there",
      translations2: [{ languageCode: "fr-FR", label: "Bonjour ici" }],
      value3: "General Kenobi",
      translations3: []
    }
  },
  render: (args) => ({
    components: { FSTranslateTextArea, FSCol },
    props: Object.keys(args),
    setup() {
      return { ...args };
    },
    template: \`
    <FSCol>
      <FSTranslateTextArea
        label="Translation"
        v-model="args.value1"
        v-model:translations="args.translations1"
        :rows="4"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSTranslateTextArea
        label="Required translation, with description"
        description="Description for this field"
        :required="true"
        :autoGrow="false"
        v-model="args.value2"
        v-model:translations="args.translations2"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSTranslateTextArea
        label="Disabled translation, with description"
        description="description"
        :disabled="true"
        v-model="args.value3"
        v-model:translations="args.translations3"
      />
    </FSCol>\`
  })
}`,...(D=(B=g.parameters)==null?void 0:B.docs)==null?void 0:D.source}}};var I,j,P;b.parameters={...b.parameters,docs:{...(I=b.parameters)==null?void 0:I.docs,source:{originalSource:`{
  args: {
    args: {
      valid: false,
      value1: "",
      translations1: null,
      value2: "",
      translations2: null,
      rules: TextRules
    }
  },
  render: (args) => ({
    components: { FSForm, FSTranslateTextArea, FSCol, FSRow },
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
        <FSTranslateTextArea
          label="Rules: required & min 10 characters"
          :rules="[args.rules.required(), args.rules.min(10)]"
          :required="true"
          v-model="args.value1"
          v-model="args.translations1"
        />
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSTranslateTextArea
          label="Rules: max 10 characters"
          :rules="[args.rules.max(10)]"
          :required="true"
          v-model="args.value2"
          v-model="args.translations2"
        />
      </FSCol>
    </FSForm>\`
  })
}`,...(P=(j=b.parameters)==null?void 0:j.docs)==null?void 0:P.source}}};export{b as Rules,g as Variations,nt as __namedExportsOrder,lt as default};
