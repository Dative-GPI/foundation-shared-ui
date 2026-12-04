import{ad as Q,r as d,c as V,Q as j,ae as z,af as G,ah as h,al as y,am as J,b as g,an as K}from"./iframe-DXtIDDGi.js";import{a as L,b as X}from"./properties-Qw-O9fbT.js";import E from"./FSNumberField-D9hAfpaA.js";import{F as Y}from"./FSBaseField-CicpQd_5.js";import{_ as A}from"./FSSpan-Bp9Bjgpc.js";import{F as k}from"./FSRow-BXvpFw5b.js";import{u as Z}from"./useRules-A47m6nC8.js";import{N as M}from"./rules-CxxbxMpd.js";import{F as ee}from"./FSCol-Xbj7V-5e.js";import"./preload-helper-Dp1pzeXC.js";import"./FSTextField-ucnxP3l7.js";import"./FSButton-k88LjDrh.js";import"./FSRouterLink-CJmS8FXl.js";import"./FSText-CvrXZ9l8.js";import"./useColors-DbidNPa-.js";import"./useBreakpoints-NU2m1vFX.js";import"./useSlots-DAYNJ7Da.js";import"./FSIcon-DgFNltrl.js";import"./css-J5INed-7.js";import"./VIcon-CWz0YBAd.js";import"./color-CiZNKEHW.js";import"./size-BYy0uziP.js";import"./FSCard-C4Y7iaLs.js";import"./VProgressCircular-C78jtxRu.js";import"./intersectionObserver-DE_1t0jw.js";import"./VTextField-Dn2cPFL2.js";import"./VField-D0HKL7t8.js";import"./index-KqrmgjWc.js";import"./transition-9tt8Ko_E.js";import"./VLabel-rvESlPiW.js";import"./VInput-B-gvObcH.js";import"./density-DjRrwrpK.js";import"./loader-B4YLcC0o.js";import"./VProgressLinear-gGu_iJU0.js";import"./anchor-DI7QqZxQ.js";import"./rounded-CS5t-qw8.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DH5p6Q02.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Cb9y5HRs.js";import"./time-0W_jLT-5.js";import"./times-CqUFey1a.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./useDateFormat-TEzOQ1Eo.js";import"./startOfDay-C4pDH4rb.js";const re=Q({name:"FSDurationField",components:{FSNumberField:E,FSBaseField:Y,FSSpan:A,FSRow:k},props:{label:{type:String,required:!1,default:null},description:{type:String,required:!1,default:null},modelValue:{type:Number,required:!1,default:null},maxDuration:{type:Number,required:!1,default:null},minDuration:{type:Number,required:!1,default:null},hideHeader:{type:Boolean,required:!1,default:!1},required:{type:Boolean,required:!1,default:!1},rules:{type:Array,required:!1,default:()=>[]},messages:{type:Array,required:!1,default:null},disabled:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e,{emit:i}){const{getMessages:p}=Z(),t=60*1e3,a=60*t,l=d(null),n=d(null),c=V(()=>{const r=[...e.rules];if(e.required&&r.push(M.required()),e.minDuration!=null){const o=Math.floor(e.minDuration/a),u=Math.floor(e.minDuration%a/t),S=o>0?`${o}h${u.toString().padStart(2,"0")}`:`${u}min`;r.push(m=>m!=null&&m>=e.minDuration||`Min. ${S}`)}if(e.maxDuration!=null){const o=Math.floor(e.maxDuration/a),u=Math.floor(e.maxDuration%a/t),S=o>0?`${o}h${u.toString().padStart(2,"0")}`:`${u}min`;r.push(m=>m!=null&&m<=e.maxDuration||`Max. ${S}`)}return r}),I=V(()=>e.messages??p(e.modelValue,c.value)),O=()=>{if(e.modelValue==null){l.value=null,n.value=null;return}l.value=Math.floor(e.modelValue/a),n.value=Math.floor(e.modelValue%a/t)},D=()=>{const r=l.value??0,o=n.value??0;i("update:modelValue",r*a+o*t)},P=r=>{l.value=r,D()},W=r=>{r=Math.min(59,Math.max(0,r??0)),n.value=r,D()};return j(()=>e.modelValue,()=>{const r=l.value??0,o=n.value??0;r*a+o*t!==(e.modelValue??0)&&O()},{immediate:!0}),{NumberRules:M,innerHours:l,innerMinutes:n,durationRules:c,messages:I,onChangeHours:P,onChangeMinutes:W}}});function ae(e,i,p,t,a,l){const n=y("FSNumberField"),c=y("FSBaseField");return J(),G(c,{description:e.$props.description,hideHeader:e.$props.hideHeader,required:e.$props.required,disabled:e.$props.disabled,label:e.$props.label,messages:e.messages},{default:h(()=>[g(k,{wrap:!1,align:"center-left"},{default:h(()=>[g(n,{suffix:"h",hideHeader:!0,modelValue:e.innerHours,disabled:e.$props.disabled,rules:[()=>e.messages.length===0||""],"onUpdate:modelValue":e.onChangeHours},null,8,["modelValue","disabled","rules","onUpdate:modelValue"]),g(A,null,{default:h(()=>[...i[0]||(i[0]=[K(":",-1)])]),_:1}),g(n,{suffix:"min",hideHeader:!0,disabled:e.$props.disabled,rules:[()=>e.messages.length===0||""],modelValue:e.innerMinutes,"onUpdate:modelValue":e.onChangeMinutes},null,8,["disabled","rules","modelValue","onUpdate:modelValue"])]),_:1})]),_:1},8,["description","hideHeader","required","disabled","label","messages"])}const s=z(re,[["render",ae]]),Ke={title:"Shared/Components/Input fields/DurationField",component:s,tags:["autodocs"],argTypes:{...X([E],s),...L(s)}},f={args:{modelValue:54e5},render:e=>({components:{FSDurationField:s},setup(){return{args:e}},template:`
      <FSDurationField
        v-bind="args"
        v-model="args.modelValue"
      />
    `})},F={args:{modelValue:9e6,disabled:!0},render:e=>({components:{FSDurationField:s},setup(){return{args:e}},template:`
      <FSDurationField
        v-bind="args"
        v-model="args.modelValue"
      />
    `})},b={args:{modelValue:72e5,minDuration:36e5,maxDuration:288e5,label:"Duration (between 1h and 8h)"},render:e=>({components:{FSDurationField:s},setup(){return{args:e}},template:`
      <FSDurationField
        v-bind="args"
        v-model="args.modelValue"
      />
    `})},v={args:{modelValue:0},render:e=>({components:{FSDurationField:s,FSCol:ee},setup(){const i=d(0),p=d(54e5),t=d(9e6),a=d(288e5);return{args:e,value1:i,value2:p,value3:t,value4:a}},template:`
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
    `})},Le=["Default","Disabled","WithConstraints","Variations"];var $,q,C;f.parameters={...f.parameters,docs:{...($=f.parameters)==null?void 0:$.docs,source:{originalSource:`{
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
}`,...(C=(q=f.parameters)==null?void 0:q.docs)==null?void 0:C.source}}};var x,H,w;F.parameters={...F.parameters,docs:{...(x=F.parameters)==null?void 0:x.docs,source:{originalSource:`{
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
}`,...(w=(H=F.parameters)==null?void 0:H.docs)==null?void 0:w.source}}};var N,B,_;b.parameters={...b.parameters,docs:{...(N=b.parameters)==null?void 0:N.docs,source:{originalSource:`{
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
}`,...(_=(B=b.parameters)==null?void 0:B.docs)==null?void 0:_.source}}};var R,T,U;v.parameters={...v.parameters,docs:{...(R=v.parameters)==null?void 0:R.docs,source:{originalSource:`{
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
}`,...(U=(T=v.parameters)==null?void 0:T.docs)==null?void 0:U.source}}};export{f as Default,F as Disabled,v as Variations,b as WithConstraints,Le as __namedExportsOrder,Ke as default};
