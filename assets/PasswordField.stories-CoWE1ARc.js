import{ad as q,r as R,c as n,ae as k,af as x,ag as $,aw as V,ah as g,m as D,am as T,ar as F,as as O,at as j,b as B}from"./iframe-DGrE3sco.js";import y from"./FSTextField-BMvfRZ8P.js";import{F as C}from"./FSButton-CtM9feb2.js";import{u as E,C as p}from"./useColors-aktergZq.js";import{F as G}from"./FSForm-Bb3Mul8W.js";import{F as P}from"./FSCol-B4lut_Yk.js";import{F as H}from"./FSRow-Ccnaq1UN.js";import{a as K}from"./rules-CJh0hIj2.js";import"./preload-helper-Dp1pzeXC.js";import"./FSBaseField-D_dO2cBO.js";import"./FSSpan-C9ZQ8dZv.js";import"./useBreakpoints-ShZ6aliv.js";import"./useSlots-C5a0tuM-.js";import"./useRules-C5gkZ8R5.js";import"./VTextField-YwKa6Hf1.js";import"./VField-wPiBzKt3.js";import"./index-CWwdxThY.js";import"./transition-lEJicoeG.js";import"./VLabel-DEzKMAP_.js";import"./VInput-CmJbNFlQ.js";import"./VIcon-B6Rfdn3W.js";import"./color-DsfGJZ6Z.js";import"./size-DTposuRR.js";import"./density-DyGLdfAA.js";import"./loader-C9-5g6D5.js";import"./VProgressLinear-C-aZ_95_.js";import"./intersectionObserver-R5_4huu0.js";import"./anchor-DhP_U-tY.js";import"./rounded-D6dLEKrX.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DUeChZyb.js";import"./forwardRefs-C-GTDzx5.js";import"./index-CWr6aFMC.js";import"./css-Bz4_iJT-.js";import"./FSRouterLink-BA5iOh5w.js";import"./FSText-DPNvdYH1.js";import"./FSIcon-CR-ALsl0.js";import"./FSCard-BNvHxZT9.js";import"./VProgressCircular-DMX7k46v.js";import"./time-CewNuAye.js";import"./times-CqUFey1a.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./useDateFormat-CYd3a6J5.js";import"./startOfDay-C4pDH4rb.js";const L=q({name:"FSPasswordField",components:{FSTextField:y,FSButton:C},props:{modelValue:{type:String,required:!1,default:null},disabled:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{getColors:r}=E(),i=r(p.Light),d=r(p.Dark),s=R(!0),m=n(()=>e.disabled?{"--fs-password-field-cursor":"default","--fs-password-field-color":i.dark,"--fs-password-field-hover-color":i.dark}:{"--fs-password-field-cursor":"pointer","--fs-password-field-color":d.base,"--fs-password-field-hover-color":d.dark}),o=n(()=>s.value?"password":"text"),a=n(()=>s.value?"mdi-eye-off-outline":"mdi-eye-outline");return{ColorEnum:p,type:o,icon:a,style:m,onToggle:()=>{e.disabled||(s.value=!s.value)}}}});function z(e,r,i,d,s,m){return T(),x(y,D({type:e.type,disabled:e.$props.disabled,modelValue:e.$props.modelValue,"onUpdate:modelValue":r[0]||(r[0]=o=>e.$emit("update:modelValue",o))},e.$attrs),$({"append-inner":g(()=>[B(C,{variant:"icon",disabled:e.$props.disabled,color:e.ColorEnum.Dark,icon:e.icon,onClick:e.onToggle},null,8,["disabled","color","icon","onClick"]),F(e.$slots,"append-inner")]),_:2},[V(e.$slots,(o,a)=>({name:a,fn:g(c=>[F(e.$slots,a,O(j(c)))])}))]),1040,["type","disabled","modelValue"])}const u=k(L,[["render",z]]),Oe={title:"Shared/Components/Input fields/PasswordField",component:u,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},t={args:{args:{value1:null,value2:"Hello there",value3:"General Kenobi"}},render:e=>({components:{FSPasswordField:u,FSCol:P},props:Object.keys(e),setup(){return{...e}},template:`
    <FSCol>
      <FSPasswordField
        label="Password"
        v-model="args.value1"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSPasswordField
        label="Required password, with description"
        description="Description for this field"
        :required="true"
        v-model="args.value2"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSPasswordField
        label="Disabled password, with description"
        description="Disabled description"
        :disabled="true"
        v-model="args.value3"
      />
    </FSCol>`})},l={args:{args:{valid:!1,value1:"",value2:"",value3:"",rules:K}},render:e=>({components:{FSForm:G,FSPasswordField:u,FSCol:P,FSRow:H},props:Object.keys(e),setup(){return{...e}},template:`
    <FSForm v-model="args.valid">
      <FSCol>
        <FSRow>
          <div class="text-body">
            Form validity: {{ args.valid ?? "false" }}
          </div>
        </FSRow>
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSPasswordField
          label="Rules: required & min 10 characters"
          :rules="[args.rules.required(), args.rules.min(10)]"
          :required="true"
          v-model="args.value1"
        />
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSPasswordField
          label="Rules: max 10 characters"
          :rules="[args.rules.max(10)]"
          :required="true"
          v-model="args.value2"
        />
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSPasswordField
          label="Rules: required & min 10 characters & at least one special & at least one uppercase & at least one lowercase & at least one digit"
          :rules="[args.rules.required(), args.rules.min(10), args.rules.special(), args.rules.uppercase(), args.rules.lowercase(), args.rules.digit()]"
          :required="true"
          v-model="args.value3"
        />
      </FSCol>
    </FSForm>`})},je=["Variations","Rules"];var v,b,w;t.parameters={...t.parameters,docs:{...(v=t.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    args: {
      value1: null,
      value2: "Hello there",
      value3: "General Kenobi"
    }
  },
  render: (args) => ({
    components: { FSPasswordField, FSCol },
    props: Object.keys(args),
    setup() {
      return { ...args };
    },
    template: \`
    <FSCol>
      <FSPasswordField
        label="Password"
        v-model="args.value1"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSPasswordField
        label="Required password, with description"
        description="Description for this field"
        :required="true"
        v-model="args.value2"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSPasswordField
        label="Disabled password, with description"
        description="Disabled description"
        :disabled="true"
        v-model="args.value3"
      />
    </FSCol>\`
  })
}`,...(w=(b=t.parameters)==null?void 0:b.docs)==null?void 0:w.source}}};var f,S,h;l.parameters={...l.parameters,docs:{...(f=l.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    args: {
      valid: false,
      value1: "",
      value2: "",
      value3: "",
      rules: TextRules
    }
  },
  render: (args) => ({
    components: { FSForm, FSPasswordField, FSCol, FSRow },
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
        <FSPasswordField
          label="Rules: required & min 10 characters"
          :rules="[args.rules.required(), args.rules.min(10)]"
          :required="true"
          v-model="args.value1"
        />
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSPasswordField
          label="Rules: max 10 characters"
          :rules="[args.rules.max(10)]"
          :required="true"
          v-model="args.value2"
        />
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSPasswordField
          label="Rules: required & min 10 characters & at least one special & at least one uppercase & at least one lowercase & at least one digit"
          :rules="[args.rules.required(), args.rules.min(10), args.rules.special(), args.rules.uppercase(), args.rules.lowercase(), args.rules.digit()]"
          :required="true"
          v-model="args.value3"
        />
      </FSCol>
    </FSForm>\`
  })
}`,...(h=(S=l.parameters)==null?void 0:S.docs)==null?void 0:h.source}}};export{l as Rules,t as Variations,je as __namedExportsOrder,Oe as default};
