import{af as H,aT as z,r as w,c as K,Q as N,ag as Q,al as C,b as a,ai as J,ay as $,aj as o,m as M,F as V,an as q,ao as F,at as A,au as W,av as X,ah as Y,aL as Z,ap as R,aq as x}from"./iframe-Mi2eNX2m.js";import{F as _}from"./FSDialogSubmit-kY0ayqfw.js";import{F as ee}from"./FSTextArea-DB2YJbfm.js";import{F as L}from"./FSButton-AWxWEMZe.js";import{F as O}from"./FSIcon-y6WkFsx5.js";import{_ as G}from"./FSSpan-BB0fkNzc.js";import{F as y}from"./FSRow-DwHOXwQy.js";import{C as m,u as te}from"./useColors-ID7wYEyi.js";import{F as v}from"./FSCol-BOD_w1bJ.js";import{F as re}from"./FSForm-CD6mJN76.js";import{a as ae}from"./rules-BEFElvYU.js";import"./preload-helper-Dp1pzeXC.js";import"./FSFadeOut-BFFTSpvg.js";import"./useBreakpoints-C_woxSra.js";import"./css-CPtEQI-m.js";import"./FSDialog-CPo28q0K.js";import"./FSCard-Bi3yHnRH.js";import"./FSRouterLink-rgKTqnzA.js";import"./VProgressCircular-BxvNHW1P.js";import"./color-D0eHgHfR.js";import"./intersectionObserver-CjPH3Pov.js";import"./size-Me_OVGVz.js";import"./FSText-nAnQandJ.js";import"./useSlots-SJVUhN_d.js";import"./VDialog-C6ZvKHkL.js";import"./VOverlay-IHTCszhz.js";import"./easing-DY7PVvcf.js";import"./anchor-q-uUiDsq.js";import"./lazy-CkC6JbMR.js";import"./router-BfjfGIyX.js";import"./scopeId-BBUTI6pF.js";import"./transition-Bz-WQG0V.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DVzKEBXs.js";import"./VDefaultsProvider-D61k8P8W.js";import"./FSBaseField-hVnOEn1q.js";import"./useRules-C18I3UL8.js";import"./VField-J2ehurFp.js";import"./index-DzpMdIL-.js";import"./VLabel-USvNaPl3.js";import"./VInput-FfklJrH8.js";import"./VIcon-CALWg0qU.js";import"./density-DwCNQOys.js";import"./loader-hGVh0Fuq.js";import"./VProgressLinear-CG-KPv0d.js";import"./rounded-SLYbuqW-.js";import"./index-KutvwFBR.js";import"./time-D-l-SdYT.js";import"./times-CqUFey1a.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./useDateFormat-0wJUjE-G.js";import"./startOfDay-C4pDH4rb.js";const oe=H({name:"FSTranslateTextArea",components:{FSDialogSubmit:_,FSTextArea:ee,FSButton:L,FSIcon:O,FSSpan:G,FSRow:y},props:{buttonPrependIcon:{type:String,required:!1,default:"mdi-translate"},buttonLabel:{type:String,required:!1,default:null},buttonAppendIcon:{type:String,required:!1,default:null},buttonVariant:{type:String,required:!1,default:"standard"},modelValue:{type:String,required:!1,default:null},property:{type:String,required:!1,default:"label"},translations:{type:Array,required:!1,default:()=>[]},buttonColor:{type:String,required:!1,default:m.Primary},disabled:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue","update:translations"],setup(e,{emit:l}){const{languages:h}=z(),{getColors:f}=te(),c=w(!1),r=w(e.translations),d=f(m.Light),S=f(m.Dark),t=K(()=>e.disabled?{"--fs-translate-field-color":d.dark}:{"--fs-translate-field-color":S.base}),i=n=>{if(!r.value)return"";const s=r.value.find(p=>p.languageCode===n);return!s||!s[e.property]?"":s[e.property]??""},u=(n,s)=>{if(!r.value){r.value=[{languageCode:n,[e.property]:s}];return}const p=r.value.find(E=>E.languageCode===n);p?p[e.property]=s:r.value.push({languageCode:n,[e.property]:s})},U=()=>{c.value=!1,e.disabled||l("update:translations",r.value)};return N(()=>e.translations,n=>{r.value=n},{immediate:!0,deep:!0}),{innerTranslations:r,ColorEnum:m,languages:h,dialog:c,style:t,getTranslation:i,setTranslation:u,onSubmit:U}}});function le(e,l,h,f,c,r){const d=q("FSTextArea"),S=q("FSDialogSubmit");return F(),C(V,null,[a(d,M({disabled:e.$props.disabled,modelValue:e.$props.modelValue,"onUpdate:modelValue":l[1]||(l[1]=t=>e.$emit("update:modelValue",t))},e.$attrs),J({append:o(()=>[a(L,{height:"100%",style:{},prependIcon:e.$props.buttonPrependIcon,appendIcon:e.$props.buttonAppendIcon,variant:e.$props.buttonVariant,color:e.$props.buttonColor,onClick:l[0]||(l[0]=t=>e.dialog=!0)},null,8,["prependIcon","appendIcon","variant","color"]),A(e.$slots,"append")]),_:2},[$(e.$slots,(t,i)=>({name:i,fn:o(u=>[A(e.$slots,i,W(X(u)))])}))]),1040,["disabled","modelValue"]),a(S,{title:e.$tr("translate-text-area.title","Handle translations"),submitButtonColor:e.$props.buttonColor,"onClick:submitButton":e.onSubmit,modelValue:e.dialog,"onUpdate:modelValue":l[2]||(l[2]=t=>e.dialog=t)},{body:o(()=>[a(v,{gap:"32px"},{default:o(()=>[a(d,{label:e.$tr("ui.common.default-value","Default value"),disabled:!0,rows:e.$attrs.rows,modelValue:e.$props.modelValue},null,8,["label","rows","modelValue"]),a(v,{gap:"20px"},{default:o(()=>[(F(!0),C(V,null,$(e.languages,(t,i)=>(F(),Y(d,{disabled:e.$props.disabled,key:i,modelValue:e.getTranslation(t.code),rows:e.$attrs.rows,"onUpdate:modelValue":u=>e.setTranslation(t.code,u)},{label:o(()=>[a(y,{wrap:!1,align:"center-left"},{default:o(()=>[a(G,{font:"text-overline",style:Z(e.style)},{default:o(()=>[R(x(e.$tr("translate-field.translate-in","Translate in {0}",t.label)),1)]),_:2},1032,["style"]),a(O,null,{default:o(()=>[R(x(t.icon),1)]),_:2},1024)]),_:2},1024)]),_:2},1032,["disabled","modelValue","rows","onUpdate:modelValue"]))),128))]),_:1})]),_:1})]),_:1},8,["title","submitButtonColor","onClick:submitButton","modelValue"])],64)}const T=Q(oe,[["render",le]]),lt={title:"Shared/Components/Input fields/TranslateTextArea",component:T,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},g={args:{args:{value1:null,translations1:null,value2:"Hello there",translations2:[{languageCode:"fr-FR",label:"Bonjour ici"}],value3:"General Kenobi",translations3:[]}},render:e=>({components:{FSTranslateTextArea:T,FSCol:v},props:Object.keys(e),setup(){return{...e}},template:`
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
    </FSCol>`})},b={args:{args:{valid:!1,value1:"",translations1:null,value2:"",translations2:null,rules:ae}},render:e=>({components:{FSForm:re,FSTranslateTextArea:T,FSCol:v,FSRow:y},props:Object.keys(e),setup(){return{...e}},template:`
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
