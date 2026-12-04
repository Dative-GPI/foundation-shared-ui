import{aa as H,aS as K,r as h,c as N,Q,ag as J,al as w,b as a,ai as M,av as C,aj as o,m as W,F as V,an as S,as as q,at as X,au as Y,ah as Z,az as _,ao as A,ap as R}from"./iframe-B-aTjdgU.js";import{_ as j}from"./FSDialogSubmit-D9-8ppWR.js";import{_ as b}from"./FSTextArea-B9wtNAQ4.js";import{F as P}from"./FSButton-CnMC0QuD.js";import{F as O}from"./FSIcon-kYxhQpBa.js";import{_ as G}from"./FSSpan-C0hD_rtU.js";import{F}from"./FSRow-CA_gLnG8.js";import{C as p,u as ee}from"./useColors-CjhsT2PJ.js";import{F as v}from"./FSCol-CbFaK-Y1.js";import{F as te}from"./FSForm-zbBMr3d-.js";import{a as re}from"./rules-DI93F40R.js";import"./preload-helper-Dp1pzeXC.js";import"./FSFadeOut-DnPgUn2-.js";import"./useBreakpoints-BUlwDCMl.js";import"./css-B_AZAk4r.js";import"./FSDialog-Bw5cr8YC.js";import"./FSCard-BZg6SCzt.js";import"./FSRouterLink-qMGg9vPi.js";import"./VProgressCircular-BVXw5LOz.js";import"./color-CmU1hPGL.js";import"./intersectionObserver-DeAXVn_K.js";import"./size-DBAVtyfh.js";import"./FSText-C9yQxUsL.js";import"./useSlots-BVnWFlln.js";import"./VDialog-Dd0kOxsW.js";import"./VOverlay-m43Qd8Ie.js";import"./easing-DY7PVvcf.js";import"./anchor-CUFzslut.js";import"./lazy-Ba4sW-ox.js";import"./router-4VCx4_Ap.js";import"./scopeId-yDI1GnDA.js";import"./transition-6b1RHmDX.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CgoHC2GQ.js";import"./VDefaultsProvider-D5yqZOZX.js";import"./FSBaseField-DTaVVJzy.js";import"./useRules-JJhMymbD.js";import"./attrs-MHE5gvkP.js";import"./VField-Bf5xefs5.js";import"./index-DFnmWODV.js";import"./VLabel-B-9cqiXH.js";import"./VInput-D4_Ml9uG.js";import"./VIcon-pB5lRje4.js";import"./density-CdvoM63E.js";import"./loader-Da8VCqo0.js";import"./VProgressLinear-DhKv4yer.js";import"./rounded-Da_MCWre.js";import"./index-X_8bFy3h.js";import"./time-VB47T_lz.js";import"./times-CqUFey1a.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./useDateFormat-ZPr8rFgC.js";import"./startOfDay-C4pDH4rb.js";const ae=H({name:"FSTranslateTextArea",components:{FSDialogSubmit:j,FSTextArea:b,FSButton:P,FSIcon:O,FSSpan:G,FSRow:F},props:{buttonPrependIcon:{type:String,required:!1,default:"mdi-translate"},buttonLabel:{type:String,required:!1,default:null},buttonAppendIcon:{type:String,required:!1,default:null},buttonVariant:{type:String,required:!1,default:"standard"},modelValue:{type:String,required:!1,default:null},property:{type:String,required:!1,default:"label"},translations:{type:Array,required:!1,default:()=>[]},buttonColor:{type:String,required:!1,default:p.Primary},disabled:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue","update:translations"],setup(e,{emit:l}){const{languages:T}=K(),{getColors:f}=ee(),c=h(!1),r=h(e.translations),t=f(p.Light),i=f(p.Dark),d=N(()=>e.disabled?{"--fs-translate-field-color":t.dark}:{"--fs-translate-field-color":i.base}),L=n=>{if(!r.value)return"";const s=r.value.find(u=>u.languageCode===n);return!s||!s[e.property]?"":s[e.property]??""},U=(n,s)=>{if(!r.value){r.value=[{languageCode:n,[e.property]:s}];return}const u=r.value.find(E=>E.languageCode===n);u?u[e.property]=s:r.value.push({languageCode:n,[e.property]:s})},z=()=>{c.value=!1,e.disabled||l("update:translations",r.value)};return Q(()=>e.translations,n=>{r.value=n},{immediate:!0,deep:!0}),{props:e,innerTranslations:r,ColorEnum:p,languages:T,dialog:c,style:d,getTranslation:L,setTranslation:U,onSubmit:z}}});function oe(e,l,T,f,c,r){return S(),w(V,null,[a(b,W({disabled:e.props.disabled,modelValue:e.props.modelValue,"onUpdate:modelValue":l[1]||(l[1]=t=>e.$emit("update:modelValue",t))},e.$attrs),M({append:o(()=>[a(P,{height:"100%",style:{},prependIcon:e.props.buttonPrependIcon,appendIcon:e.props.buttonAppendIcon,variant:e.props.buttonVariant,color:e.props.buttonColor,onClick:l[0]||(l[0]=t=>e.dialog=!0)},null,8,["prependIcon","appendIcon","variant","color"]),q(e.$slots,"append")]),_:2},[C(e.$slots,(t,i)=>({name:i,fn:o(d=>[q(e.$slots,i,X(Y(d)))])}))]),1040,["disabled","modelValue"]),a(j,{title:e.$tr("translate-text-area.title","Handle translations"),submitButtonColor:e.props.buttonColor,"onClick:submitButton":e.onSubmit,modelValue:e.dialog,"onUpdate:modelValue":l[2]||(l[2]=t=>e.dialog=t)},{body:o(()=>[a(v,{gap:"32px"},{default:o(()=>[a(b,{label:e.$tr("ui.common.default-value","Default value"),disabled:!0,rows:e.$attrs.rows,modelValue:e.props.modelValue},null,8,["label","rows","modelValue"]),a(v,{gap:"20px"},{default:o(()=>[(S(!0),w(V,null,C(e.languages,(t,i)=>(S(),Z(b,{disabled:e.props.disabled,key:i,modelValue:e.getTranslation(t.code),rows:e.$attrs.rows,"onUpdate:modelValue":d=>e.setTranslation(t.code,d)},{label:o(()=>[a(F,{wrap:!1,align:"center-left"},{default:o(()=>[a(G,{font:"text-overline",style:_(e.style)},{default:o(()=>[A(R(e.$tr("translate-field.translate-in","Translate in {0}",t.label)),1)]),_:2},1032,["style"]),a(O,null,{default:o(()=>[A(R(t.icon),1)]),_:2},1024)]),_:2},1024)]),_:2},1032,["disabled","modelValue","rows","onUpdate:modelValue"]))),128))]),_:1})]),_:1})]),_:1},8,["title","submitButtonColor","onClick:submitButton","modelValue"])],64)}const y=J(ae,[["render",oe]]),lt={title:"Shared/Components/Input fields/TranslateTextArea",component:y,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},m={args:{args:{value1:null,translations1:null,value2:"Hello there",translations2:[{languageCode:"fr-FR",label:"Bonjour ici"}],value3:"General Kenobi",translations3:[]}},render:e=>({components:{FSTranslateTextArea:y,FSCol:v},props:Object.keys(e),setup(){return{...e}},template:`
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
    </FSCol>`})},g={args:{args:{valid:!1,value1:"",translations1:null,value2:"",translations2:null,rules:re}},render:e=>({components:{FSForm:te,FSTranslateTextArea:y,FSCol:v,FSRow:F},props:Object.keys(e),setup(){return{...e}},template:`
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
    </FSForm>`})},nt=["Variations","Rules"];var k,x,$;m.parameters={...m.parameters,docs:{...(k=m.parameters)==null?void 0:k.docs,source:{originalSource:`{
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
}`,...($=(x=m.parameters)==null?void 0:x.docs)==null?void 0:$.source}}};var B,I,D;g.parameters={...g.parameters,docs:{...(B=g.parameters)==null?void 0:B.docs,source:{originalSource:`{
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
}`,...(D=(I=g.parameters)==null?void 0:I.docs)==null?void 0:D.source}}};export{g as Rules,m as Variations,nt as __namedExportsOrder,lt as default};
