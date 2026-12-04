import{ad as H,aR as z,r as w,c as K,Q as N,ae as J,aj as C,b as o,ag as Q,aw as $,ah as l,m as M,F as V,al as A,am as F,ar as q,as as W,at as X,af as Y,aJ as Z,an as R,ao as x}from"./iframe-BA_5j3Yx.js";import{F as _}from"./FSDialogSubmit-DX7v-bQC.js";import{F as ee}from"./FSTextArea-UlliV-Mn.js";import{F as O}from"./FSButton-KNHNJCt6.js";import{F as G}from"./FSIcon-VHWSg40z.js";import{_ as L}from"./FSSpan-B4FaiMu-.js";import{F as y}from"./FSRow-DXg4tkDj.js";import{C as m,u as te}from"./useColors-DoMEMiiA.js";import{F as f}from"./FSCol-DsQBcOF1.js";import{F as re}from"./FSForm-BW20bAAP.js";import{a as ae}from"./rules-D0fAihRB.js";import"./preload-helper-Dp1pzeXC.js";import"./FSFadeOut-D_aY6XOv.js";import"./useBreakpoints-D9vy3l3Y.js";import"./css-BG3pk8St.js";import"./FSDialog-DDis1LZv.js";import"./FSCard-lj7OQw6v.js";import"./FSRouterLink-BYy7ekAH.js";import"./VProgressCircular-C_aG1KR6.js";import"./color-D0naL10Y.js";import"./intersectionObserver-BPbDnlb2.js";import"./size-CIMC8sfB.js";import"./FSText-D7oq31NB.js";import"./useSlots-198ZAz2t.js";import"./VDialog-C4B9kc5o.js";import"./VOverlay-CRZbzWX5.js";import"./easing-DY7PVvcf.js";import"./anchor-BH1qGRT6.js";import"./lazy-ChmA0NFJ.js";import"./router-DZE3r695.js";import"./scopeId-DoDtofjg.js";import"./transition-D8CuXEPr.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DRNlfdWm.js";import"./VDefaultsProvider-B9PItuzT.js";import"./FSBaseField-BqsZ3yfA.js";import"./useRules-ilGMijOd.js";import"./VField-D-JQiGZd.js";import"./index-BKzF_qPE.js";import"./VLabel-ClZrJ-dm.js";import"./VInput-PIBurckS.js";import"./VIcon-cOSes0AN.js";import"./density-CwoznOpw.js";import"./loader-N-DgLuGw.js";import"./VProgressLinear-5SaN0y5Y.js";import"./rounded-FgSGa9rN.js";import"./index-B8NMjeEA.js";import"./time-Bx5qGCzd.js";import"./times-CqUFey1a.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./useDateFormat-CSG9dFK0.js";import"./startOfDay-C4pDH4rb.js";const oe=H({name:"FSTranslateTextArea",components:{FSDialogSubmit:_,FSTextArea:ee,FSButton:O,FSIcon:G,FSSpan:L,FSRow:y},props:{buttonPrependIcon:{type:String,required:!1,default:"mdi-translate"},buttonLabel:{type:String,required:!1,default:null},buttonAppendIcon:{type:String,required:!1,default:null},buttonVariant:{type:String,required:!1,default:"standard"},modelValue:{type:String,required:!1,default:null},property:{type:String,required:!1,default:"label"},translations:{type:Array,required:!1,default:()=>[]},buttonColor:{type:String,required:!1,default:m.Primary},disabled:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue","update:translations"],setup(e,{emit:t}){const{languages:h}=z(),{getColors:v}=te(),c=w(!1),a=w(e.translations),d=v(m.Light),S=v(m.Dark),r=K(()=>e.disabled?{"--fs-translate-field-color":d.dark}:{"--fs-translate-field-color":S.base}),i=n=>{if(!a.value)return"";const s=a.value.find(p=>p.languageCode===n);return!s||!s[e.property]?"":s[e.property]??""},u=(n,s)=>{if(!a.value){a.value=[{languageCode:n,[e.property]:s}];return}const p=a.value.find(E=>E.languageCode===n);p?p[e.property]=s:a.value.push({languageCode:n,[e.property]:s})},U=()=>{c.value=!1,e.disabled||t("update:translations",a.value)};return N(()=>e.translations,n=>{a.value=n},{immediate:!0,deep:!0}),{innerTranslations:a,ColorEnum:m,languages:h,dialog:c,style:r,getTranslation:i,setTranslation:u,onSubmit:U}}});function le(e,t,h,v,c,a){const d=A("FSTextArea"),S=A("FSDialogSubmit");return F(),C(V,null,[o(d,M({disabled:e.$props.disabled,modelValue:e.$props.modelValue,"onUpdate:modelValue":t[1]||(t[1]=r=>e.$emit("update:modelValue",r))},e.$attrs),Q({append:l(()=>[o(O,{height:"100%",style:{},prependIcon:e.$props.buttonPrependIcon,appendIcon:e.$props.buttonAppendIcon,variant:e.$props.buttonVariant,color:e.$props.buttonColor,onClick:t[0]||(t[0]=r=>e.dialog=!0)},null,8,["prependIcon","appendIcon","variant","color"]),q(e.$slots,"append")]),_:2},[$(e.$slots,(r,i)=>({name:i,fn:l(u=>[q(e.$slots,i,W(X(u)))])}))]),1040,["disabled","modelValue"]),o(S,{title:e.$tr("translate-text-area.title","Handle translations"),submitButtonColor:e.$props.buttonColor,"onClick:submitButton":e.onSubmit,modelValue:e.dialog,"onUpdate:modelValue":t[2]||(t[2]=r=>e.dialog=r)},{body:l(()=>[o(f,{gap:"32px"},{default:l(()=>[o(d,{label:e.$tr("ui.common.default-value","Default value"),disabled:!0,rows:e.$attrs.rows,modelValue:e.$props.modelValue},null,8,["label","rows","modelValue"]),o(f,{gap:"20px"},{default:l(()=>[(F(!0),C(V,null,$(e.languages,(r,i)=>(F(),Y(d,{disabled:e.$props.disabled,key:i,modelValue:e.getTranslation(r.code),rows:e.$attrs.rows,"onUpdate:modelValue":u=>e.setTranslation(r.code,u)},{label:l(()=>[o(y,{wrap:!1,align:"center-left"},{default:l(()=>[o(L,{font:"text-overline",style:Z(e.style)},{default:l(()=>[R(x(e.$tr("translate-field.translate-in","Translate in {0}",r.label)),1)]),_:2},1032,["style"]),o(G,null,{default:l(()=>[R(x(r.icon),1)]),_:2},1024)]),_:2},1024)]),_:2},1032,["disabled","modelValue","rows","onUpdate:modelValue"]))),128))]),_:1})]),_:1})]),_:1},8,["title","submitButtonColor","onClick:submitButton","modelValue"])],64)}const T=J(oe,[["render",le]]),lt={title:"Shared/Components/Input fields/TranslateTextArea",component:T,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},g={args:{args:{value1:null,translations1:null,value2:"Hello there",translations2:[{languageCode:"fr-FR",label:"Bonjour ici"}],value3:"General Kenobi",translations3:[]}},render:(e,{argTypes:t})=>({components:{FSTranslateTextArea:T,FSCol:f},props:Object.keys(t),setup(){return{...e}},template:`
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
    </FSCol>`})},b={args:{args:{valid:!1,value1:"",translations1:null,value2:"",translations2:null,rules:ae}},render:(e,{argTypes:t})=>({components:{FSForm:re,FSTranslateTextArea:T,FSCol:f,FSRow:y},props:Object.keys(t),setup(){return{...e}},template:`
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
  render: (args, { argTypes }) => ({
    components: { FSTranslateTextArea, FSCol },
    props: Object.keys(argTypes),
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
  render: (args, { argTypes }) => ({
    components: { FSForm, FSTranslateTextArea, FSCol, FSRow },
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
