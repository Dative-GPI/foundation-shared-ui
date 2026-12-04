import{aa as H,aS as K,r as h,c as N,Q,ag as J,al as w,b as a,ai as M,av as C,aj as o,m as W,F as V,an as S,as as q,at as X,au as Y,ah as Z,az as _,ao as A,ap as R}from"./iframe-D8phHAxG.js";import{_ as j}from"./FSDialogSubmit-a_9iqp__.js";import{_ as b}from"./FSTextArea-CtabUIHx.js";import{F as P}from"./FSButton-DWPN6ylZ.js";import{F as O}from"./FSIcon-CZJwt2jm.js";import{_ as G}from"./FSSpan-5deBeXaD.js";import{F}from"./FSRow-DNEYkt72.js";import{C as p,u as ee}from"./useColors-DVdtQ7FF.js";import{F as v}from"./FSCol-BbYZQNrG.js";import{F as te}from"./FSForm-CBj6davl.js";import{a as re}from"./rules-DDyZ2jtU.js";import"./preload-helper-Dp1pzeXC.js";import"./FSFadeOut-PafrrtYq.js";import"./useBreakpoints-8x5inhSQ.js";import"./css-6AmbDtvG.js";import"./FSDialog-gdO5dJSX.js";import"./FSCard-D6zrEzCn.js";import"./FSRouterLink-BSVYE6Pe.js";import"./VProgressCircular-BFtFwPSB.js";import"./color-B7y0ijVh.js";import"./intersectionObserver-BzXSzSP9.js";import"./size-uXDBcgdp.js";import"./FSText-BQXKAHto.js";import"./useSlots-BbVg3zx4.js";import"./VDialog-BEySGH5j.js";import"./VOverlay-CVwyCHaz.js";import"./easing-DY7PVvcf.js";import"./anchor-CvqH9JUs.js";import"./lazy-RonyF57a.js";import"./router-xr1CfVad.js";import"./scopeId-B2G4rueF.js";import"./transition-zBH6gLA1.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C7HzX9Vd.js";import"./VDefaultsProvider-kvFsUXJ9.js";import"./FSBaseField-ChbcRiMv.js";import"./useRules-CfCmZpMj.js";import"./attrs-MHE5gvkP.js";import"./VField-BiQu1JKb.js";import"./index-DjGoTPr7.js";import"./VLabel-De0wznIc.js";import"./VInput-CqaP9v1g.js";import"./VIcon-CVN2DWbN.js";import"./density-D6dIbi6y.js";import"./loader-BgFcNljJ.js";import"./VProgressLinear-r5tY0tfC.js";import"./rounded-ClCisKvx.js";import"./index-C-jEX435.js";import"./time-BhRSvVnG.js";import"./times-CqUFey1a.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./useDateFormat-Cvbeu5Fd.js";import"./startOfDay-C4pDH4rb.js";const ae=H({name:"FSTranslateTextArea",components:{FSDialogSubmit:j,FSTextArea:b,FSButton:P,FSIcon:O,FSSpan:G,FSRow:F},props:{buttonPrependIcon:{type:String,required:!1,default:"mdi-translate"},buttonLabel:{type:String,required:!1,default:null},buttonAppendIcon:{type:String,required:!1,default:null},buttonVariant:{type:String,required:!1,default:"standard"},modelValue:{type:String,required:!1,default:null},property:{type:String,required:!1,default:"label"},translations:{type:Array,required:!1,default:()=>[]},buttonColor:{type:String,required:!1,default:p.Primary},disabled:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue","update:translations"],setup(e,{emit:l}){const{languages:T}=K(),{getColors:f}=ee(),c=h(!1),r=h(e.translations),t=f(p.Light),i=f(p.Dark),d=N(()=>e.disabled?{"--fs-translate-field-color":t.dark}:{"--fs-translate-field-color":i.base}),L=n=>{if(!r.value)return"";const s=r.value.find(u=>u.languageCode===n);return!s||!s[e.property]?"":s[e.property]??""},U=(n,s)=>{if(!r.value){r.value=[{languageCode:n,[e.property]:s}];return}const u=r.value.find(E=>E.languageCode===n);u?u[e.property]=s:r.value.push({languageCode:n,[e.property]:s})},z=()=>{c.value=!1,e.disabled||l("update:translations",r.value)};return Q(()=>e.translations,n=>{r.value=n},{immediate:!0,deep:!0}),{props:e,innerTranslations:r,ColorEnum:p,languages:T,dialog:c,style:d,getTranslation:L,setTranslation:U,onSubmit:z}}});function oe(e,l,T,f,c,r){return S(),w(V,null,[a(b,W({disabled:e.props.disabled,modelValue:e.props.modelValue,"onUpdate:modelValue":l[1]||(l[1]=t=>e.$emit("update:modelValue",t))},e.$attrs),M({append:o(()=>[a(P,{height:"100%",style:{},prependIcon:e.props.buttonPrependIcon,appendIcon:e.props.buttonAppendIcon,variant:e.props.buttonVariant,color:e.props.buttonColor,onClick:l[0]||(l[0]=t=>e.dialog=!0)},null,8,["prependIcon","appendIcon","variant","color"]),q(e.$slots,"append")]),_:2},[C(e.$slots,(t,i)=>({name:i,fn:o(d=>[q(e.$slots,i,X(Y(d)))])}))]),1040,["disabled","modelValue"]),a(j,{title:e.$tr("translate-text-area.title","Handle translations"),submitButtonColor:e.props.buttonColor,"onClick:submitButton":e.onSubmit,modelValue:e.dialog,"onUpdate:modelValue":l[2]||(l[2]=t=>e.dialog=t)},{body:o(()=>[a(v,{gap:"32px"},{default:o(()=>[a(b,{label:e.$tr("ui.common.default-value","Default value"),disabled:!0,rows:e.$attrs.rows,modelValue:e.props.modelValue},null,8,["label","rows","modelValue"]),a(v,{gap:"20px"},{default:o(()=>[(S(!0),w(V,null,C(e.languages,(t,i)=>(S(),Z(b,{disabled:e.props.disabled,key:i,modelValue:e.getTranslation(t.code),rows:e.$attrs.rows,"onUpdate:modelValue":d=>e.setTranslation(t.code,d)},{label:o(()=>[a(F,{wrap:!1,align:"center-left"},{default:o(()=>[a(G,{font:"text-overline",style:_(e.style)},{default:o(()=>[A(R(e.$tr("translate-field.translate-in","Translate in {0}",t.label)),1)]),_:2},1032,["style"]),a(O,null,{default:o(()=>[A(R(t.icon),1)]),_:2},1024)]),_:2},1024)]),_:2},1032,["disabled","modelValue","rows","onUpdate:modelValue"]))),128))]),_:1})]),_:1})]),_:1},8,["title","submitButtonColor","onClick:submitButton","modelValue"])],64)}const y=J(ae,[["render",oe]]),lt={title:"Shared/Components/Input fields/TranslateTextArea",component:y,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},m={args:{args:{value1:null,translations1:null,value2:"Hello there",translations2:[{languageCode:"fr-FR",label:"Bonjour ici"}],value3:"General Kenobi",translations3:[]}},render:e=>({components:{FSTranslateTextArea:y,FSCol:v},props:Object.keys(e),setup(){return{...e}},template:`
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
