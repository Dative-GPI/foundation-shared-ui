import{aa as j,r as d,c as V,Q,ag as z,ah as G,aj as h,an as y,ao as J,b as g,ap as K}from"./iframe-o7GgpNdu.js";import{a as L,b as X}from"./properties-Qw-O9fbT.js";import E from"./FSNumberField-BifrBbFQ.js";import{F as Y}from"./FSBaseField-CStME5XA.js";import{_ as A}from"./FSSpan-Cp8O4g9-.js";import{F as k}from"./FSRow-DM2IM-Hj.js";import{u as Z}from"./useRules-CGVwkWbl.js";import{N as M}from"./rules-CWYLd42n.js";import{F as ee}from"./FSCol-CBBt1YBe.js";import"./preload-helper-Dp1pzeXC.js";import"./FSTextField-D3vmmlPh.js";import"./FSButton-CLru_L5p.js";import"./FSRouterLink-BG_A7DIL.js";import"./FSText-D0dKs_t9.js";import"./useColors-BNi1wxOe.js";import"./useBreakpoints-6tUIJjJR.js";import"./useSlots-CjW_5Cz9.js";import"./FSIcon-isME0-an.js";import"./css-A97KoUEy.js";import"./VIcon-D02Iicnb.js";import"./color-DDM4Y9pa.js";import"./size-DhAKDz45.js";import"./FSCard-Ddd0yIaT.js";import"./VProgressCircular-CtxYPqn-.js";import"./intersectionObserver-DX81dqJW.js";import"./attrs-MHE5gvkP.js";import"./VTextField-t15LRDsE.js";import"./VField-DONdCVzH.js";import"./index-gJ20pEED.js";import"./transition-D10ufFqv.js";import"./VLabel-DAzXnBvd.js";import"./VInput-A5Fv9amJ.js";import"./density-CZHwXjVL.js";import"./loader-BSh9PpMF.js";import"./VProgressLinear-DEDWrNei.js";import"./anchor-CyDNMOHR.js";import"./rounded-Cvb6P2KU.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-5t0ixeJt.js";import"./forwardRefs-C-GTDzx5.js";import"./index-XlQsFLJ6.js";import"./time-DTVqMH9T.js";import"./times-CqUFey1a.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./useDateFormat-DfJ51bRg.js";import"./startOfDay-C4pDH4rb.js";const re=j({name:"FSDurationField",components:{FSNumberField:E,FSBaseField:Y,FSSpan:A,FSRow:k},props:{label:{type:String,required:!1,default:null},description:{type:String,required:!1,default:null},modelValue:{type:Number,required:!1,default:null},maxDuration:{type:Number,required:!1,default:null},minDuration:{type:Number,required:!1,default:null},hideHeader:{type:Boolean,required:!1,default:!1},required:{type:Boolean,required:!1,default:!1},rules:{type:Array,required:!1,default:()=>[]},messages:{type:Array,required:!1,default:null},disabled:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e,{emit:i}){const{getMessages:p}=Z(),t=60*1e3,a=60*t,l=d(null),n=d(null),c=V(()=>{const r=[...e.rules];if(e.required&&r.push(M.required()),e.minDuration!=null){const o=Math.floor(e.minDuration/a),u=Math.floor(e.minDuration%a/t),S=o>0?`${o}h${u.toString().padStart(2,"0")}`:`${u}min`;r.push(m=>m!=null&&m>=e.minDuration||`Min. ${S}`)}if(e.maxDuration!=null){const o=Math.floor(e.maxDuration/a),u=Math.floor(e.maxDuration%a/t),S=o>0?`${o}h${u.toString().padStart(2,"0")}`:`${u}min`;r.push(m=>m!=null&&m<=e.maxDuration||`Max. ${S}`)}return r}),I=V(()=>e.messages??p(e.modelValue,c.value)),O=()=>{if(e.modelValue==null){l.value=null,n.value=null;return}l.value=Math.floor(e.modelValue/a),n.value=Math.floor(e.modelValue%a/t)},D=()=>{const r=l.value??0,o=n.value??0;i("update:modelValue",r*a+o*t)},P=r=>{l.value=r,D()},W=r=>{r=Math.min(59,Math.max(0,r??0)),n.value=r,D()};return Q(()=>e.modelValue,()=>{const r=l.value??0,o=n.value??0;r*a+o*t!==(e.modelValue??0)&&O()},{immediate:!0}),{props:e,NumberRules:M,innerHours:l,innerMinutes:n,durationRules:c,messages:I,onChangeHours:P,onChangeMinutes:W}}});function ae(e,i,p,t,a,l){const n=y("FSNumberField"),c=y("FSBaseField");return J(),G(c,{description:e.props.description,hideHeader:e.props.hideHeader,required:e.props.required,disabled:e.props.disabled,label:e.props.label,messages:e.messages},{default:h(()=>[g(k,{wrap:!1,align:"center-left"},{default:h(()=>[g(n,{suffix:"h",hideHeader:!0,modelValue:e.innerHours,disabled:e.props.disabled,rules:[()=>e.messages.length===0||""],"onUpdate:modelValue":e.onChangeHours},null,8,["modelValue","disabled","rules","onUpdate:modelValue"]),g(A,null,{default:h(()=>[...i[0]||(i[0]=[K(":",-1)])]),_:1}),g(n,{suffix:"min",hideHeader:!0,disabled:e.props.disabled,rules:[()=>e.messages.length===0||""],modelValue:e.innerMinutes,"onUpdate:modelValue":e.onChangeMinutes},null,8,["disabled","rules","modelValue","onUpdate:modelValue"])]),_:1})]),_:1},8,["description","hideHeader","required","disabled","label","messages"])}const s=z(re,[["render",ae]]),Le={title:"Shared/Components/Input fields/DurationField",component:s,tags:["autodocs"],argTypes:{...X([E],s),...L(s)}},f={args:{modelValue:54e5},render:e=>({components:{FSDurationField:s},setup(){return{args:e}},template:`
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
    `})},Xe=["Default","Disabled","WithConstraints","Variations"];var q,C,x;f.parameters={...f.parameters,docs:{...(q=f.parameters)==null?void 0:q.docs,source:{originalSource:`{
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
}`,...(x=(C=f.parameters)==null?void 0:C.docs)==null?void 0:x.source}}};var H,w,$;F.parameters={...F.parameters,docs:{...(H=F.parameters)==null?void 0:H.docs,source:{originalSource:`{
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
}`,...($=(w=F.parameters)==null?void 0:w.docs)==null?void 0:$.source}}};var N,B,_;b.parameters={...b.parameters,docs:{...(N=b.parameters)==null?void 0:N.docs,source:{originalSource:`{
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
}`,...(U=(T=v.parameters)==null?void 0:T.docs)==null?void 0:U.source}}};export{f as Default,F as Disabled,v as Variations,b as WithConstraints,Xe as __namedExportsOrder,Le as default};
