import{aa as j,r as d,c as y,Q,ag as z,ah as G,aj as h,an as J,b as c,ao as K}from"./iframe-B-aTjdgU.js";import{a as L,b as X}from"./properties-Qw-O9fbT.js";import v from"./FSNumberField-CBwCZ83-.js";import{_ as E}from"./FSBaseField-DTaVVJzy.js";import{_ as A}from"./FSSpan-C0hD_rtU.js";import{F as k}from"./FSRow-CA_gLnG8.js";import{u as Y}from"./useRules-JJhMymbD.js";import{N as M}from"./rules-DI93F40R.js";import{F as Z}from"./FSCol-CbFaK-Y1.js";import"./preload-helper-Dp1pzeXC.js";import"./FSTextField-CFF1H_s6.js";import"./FSButton-CnMC0QuD.js";import"./FSRouterLink-qMGg9vPi.js";import"./FSText-C9yQxUsL.js";import"./useColors-CjhsT2PJ.js";import"./useBreakpoints-BUlwDCMl.js";import"./useSlots-BVnWFlln.js";import"./FSIcon-kYxhQpBa.js";import"./css-B_AZAk4r.js";import"./VIcon-pB5lRje4.js";import"./color-CmU1hPGL.js";import"./size-DBAVtyfh.js";import"./FSCard-BZg6SCzt.js";import"./VProgressCircular-BVXw5LOz.js";import"./intersectionObserver-DeAXVn_K.js";import"./attrs-MHE5gvkP.js";import"./VTextField-C-txpP_I.js";import"./VField-Bf5xefs5.js";import"./index-DFnmWODV.js";import"./transition-6b1RHmDX.js";import"./VLabel-B-9cqiXH.js";import"./VInput-D4_Ml9uG.js";import"./density-CdvoM63E.js";import"./loader-Da8VCqo0.js";import"./VProgressLinear-DhKv4yer.js";import"./anchor-CUFzslut.js";import"./rounded-Da_MCWre.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-D5yqZOZX.js";import"./forwardRefs-C-GTDzx5.js";import"./index-X_8bFy3h.js";import"./time-VB47T_lz.js";import"./times-CqUFey1a.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./useDateFormat-ZPr8rFgC.js";import"./startOfDay-C4pDH4rb.js";const ee=j({name:"FSDurationField",components:{FSNumberField:v,FSBaseField:E,FSSpan:A,FSRow:k},props:{label:{type:String,required:!1,default:null},description:{type:String,required:!1,default:null},modelValue:{type:Number,required:!1,default:null},maxDuration:{type:Number,required:!1,default:null},minDuration:{type:Number,required:!1,default:null},hideHeader:{type:Boolean,required:!1,default:!1},required:{type:Boolean,required:!1,default:!1},rules:{type:Array,required:!1,default:()=>[]},messages:{type:Array,required:!1,default:null},disabled:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e,{emit:s}){const{getMessages:p}=Y(),t=60*1e3,a=60*t,o=d(null),i=d(null),D=y(()=>{const r=[...e.rules];if(e.required&&r.push(M.required()),e.minDuration!=null){const n=Math.floor(e.minDuration/a),u=Math.floor(e.minDuration%a/t),S=n>0?`${n}h${u.toString().padStart(2,"0")}`:`${u}min`;r.push(m=>m!=null&&m>=e.minDuration||`Min. ${S}`)}if(e.maxDuration!=null){const n=Math.floor(e.maxDuration/a),u=Math.floor(e.maxDuration%a/t),S=n>0?`${n}h${u.toString().padStart(2,"0")}`:`${u}min`;r.push(m=>m!=null&&m<=e.maxDuration||`Max. ${S}`)}return r}),I=y(()=>e.messages??p(e.modelValue,D.value)),O=()=>{if(e.modelValue==null){o.value=null,i.value=null;return}o.value=Math.floor(e.modelValue/a),i.value=Math.floor(e.modelValue%a/t)},V=()=>{const r=o.value??0,n=i.value??0;s("update:modelValue",r*a+n*t)},P=r=>{o.value=r,V()},W=r=>{r=Math.min(59,Math.max(0,r??0)),i.value=r,V()};return Q(()=>e.modelValue,()=>{const r=o.value??0,n=i.value??0;r*a+n*t!==(e.modelValue??0)&&O()},{immediate:!0}),{props:e,NumberRules:M,innerHours:o,innerMinutes:i,durationRules:D,messages:I,onChangeHours:P,onChangeMinutes:W}}});function re(e,s,p,t,a,o){return J(),G(E,{description:e.props.description,hideHeader:e.props.hideHeader,required:e.props.required,disabled:e.props.disabled,label:e.props.label,messages:e.messages},{default:h(()=>[c(k,{wrap:!1,align:"center-left"},{default:h(()=>[c(v,{suffix:"h",hideHeader:!0,modelValue:e.innerHours,disabled:e.props.disabled,rules:[()=>e.messages.length===0||""],"onUpdate:modelValue":e.onChangeHours},null,8,["modelValue","disabled","rules","onUpdate:modelValue"]),c(A,null,{default:h(()=>[...s[0]||(s[0]=[K(":",-1)])]),_:1}),c(v,{suffix:"min",hideHeader:!0,disabled:e.props.disabled,rules:[()=>e.messages.length===0||""],modelValue:e.innerMinutes,"onUpdate:modelValue":e.onChangeMinutes},null,8,["disabled","rules","modelValue","onUpdate:modelValue"])]),_:1})]),_:1},8,["description","hideHeader","required","disabled","label","messages"])}const l=z(ee,[["render",re]]),Ke={title:"Shared/Components/Input fields/DurationField",component:l,tags:["autodocs"],argTypes:{...X([v],l),...L(l)}},g={args:{modelValue:54e5},render:e=>({components:{FSDurationField:l},setup(){return{args:e}},template:`
      <FSDurationField
        v-bind="args"
        v-model="args.modelValue"
      />
    `})},f={args:{modelValue:9e6,disabled:!0},render:e=>({components:{FSDurationField:l},setup(){return{args:e}},template:`
      <FSDurationField
        v-bind="args"
        v-model="args.modelValue"
      />
    `})},F={args:{modelValue:72e5,minDuration:36e5,maxDuration:288e5,label:"Duration (between 1h and 8h)"},render:e=>({components:{FSDurationField:l},setup(){return{args:e}},template:`
      <FSDurationField
        v-bind="args"
        v-model="args.modelValue"
      />
    `})},b={args:{modelValue:0},render:e=>({components:{FSDurationField:l,FSCol:Z},setup(){const s=d(0),p=d(54e5),t=d(9e6),a=d(288e5);return{args:e,value1:s,value2:p,value3:t,value4:a}},template:`
      <FSCol gap="20px">
        <FSDurationField
          v-model="value1"
        />
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSDurationField
          :required="true"
          v-model="value2"
        />
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSDurationField
          :disabled="true"
          v-model="value3"
        />
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSDurationField
          :minDuration="3600000"
          :maxDuration="36000000"
          v-model="value4"
        />
      </FSCol>
    `})},Le=["Default","Disabled","WithConstraints","Variations"];var q,C,x;g.parameters={...g.parameters,docs:{...(q=g.parameters)==null?void 0:q.docs,source:{originalSource:`{
  args: {
    modelValue: 5400000
  },
  render: (args) => ({
    components: { FSDurationField },
    setup() {
      return { args };
    },
    template: \`
      <FSDurationField
        v-bind="args"
        v-model="args.modelValue"
      />
    \`
  }),
}`,...(x=(C=g.parameters)==null?void 0:C.docs)==null?void 0:x.source}}};var H,w,$;f.parameters={...f.parameters,docs:{...(H=f.parameters)==null?void 0:H.docs,source:{originalSource:`{
  args: {
    modelValue: 9000000,
    disabled: true
  },
  render: (args) => ({
    components: { FSDurationField },
    setup() {
      return { args };
    },
    template: \`
      <FSDurationField
        v-bind="args"
        v-model="args.modelValue"
      />
    \`
  }),
}`,...($=(w=f.parameters)==null?void 0:w.docs)==null?void 0:$.source}}};var N,_,B;F.parameters={...F.parameters,docs:{...(N=F.parameters)==null?void 0:N.docs,source:{originalSource:`{
  args: {
    modelValue: 7200000,
    minDuration: 3600000,
    maxDuration: 28800000,
    label: "Duration (between 1h and 8h)"
  },
  render: (args) => ({
    components: { FSDurationField },
    setup() {
      return { args };
    },
    template: \`
      <FSDurationField
        v-bind="args"
        v-model="args.modelValue"
      />
    \`
  }),
}`,...(B=(_=F.parameters)==null?void 0:_.docs)==null?void 0:B.source}}};var R,T,U;b.parameters={...b.parameters,docs:{...(R=b.parameters)==null?void 0:R.docs,source:{originalSource:`{
  args: {
    modelValue: 0
  },
  render: (args) => ({
    components: { FSDurationField, FSCol },
    setup() {
      const value1 = ref(0);
      const value2 = ref(5400000);
      const value3 = ref(9000000);
      const value4 = ref(28800000);
      return { args, value1, value2, value3, value4 };
    },
    template: \`
      <FSCol gap="20px">
        <FSDurationField
          v-model="value1"
        />
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSDurationField
          :required="true"
          v-model="value2"
        />
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSDurationField
          :disabled="true"
          v-model="value3"
        />
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSDurationField
          :minDuration="3600000"
          :maxDuration="36000000"
          v-model="value4"
        />
      </FSCol>
    \`
  }),
}`,...(U=(T=b.parameters)==null?void 0:T.docs)==null?void 0:U.source}}};export{g as Default,f as Disabled,b as Variations,F as WithConstraints,Le as __namedExportsOrder,Ke as default};
