import{aa as G,r as g,c as K,Q as L,_ as N,ag as z,ah as V,aj as a,an as F,al as I,F as Q,b as o,ai as D,as as d,av as w,at as q,au as C,m as J,a6 as W}from"./iframe-D8phHAxG.js";import{_ as E}from"./FSDialogMenu-AqlJfOA0.js";import b from"./FSTextField-Nd_tPNVP.js";import{_ as v}from"./FSCalendar-ZMrlhOr8.js";import{F as s}from"./FSButton-DWPN6ylZ.js";import{F as $}from"./FSCard-D6zrEzCn.js";import{_ as j}from"./FSMenu-CGkEZsSB.js";import{F as n}from"./FSCol-BbYZQNrG.js";import{C as k}from"./useColors-DVdtQ7FF.js";import{u as X}from"./useDateFormat-Cvbeu5Fd.js";import{u as Y}from"./useRules-CfCmZpMj.js";import{u as x}from"./useBreakpoints-8x5inhSQ.js";import{F as _}from"./FSForm-CBj6davl.js";import{F as M}from"./FSRow-DNEYkt72.js";import{D as ee}from"./rules-DDyZ2jtU.js";import"./preload-helper-Dp1pzeXC.js";import"./VDialog-BEySGH5j.js";import"./VOverlay-CVwyCHaz.js";import"./easing-DY7PVvcf.js";import"./anchor-CvqH9JUs.js";import"./color-B7y0ijVh.js";import"./lazy-RonyF57a.js";import"./router-xr1CfVad.js";import"./scopeId-B2G4rueF.js";import"./transition-zBH6gLA1.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C7HzX9Vd.js";import"./VDefaultsProvider-kvFsUXJ9.js";import"./FSBaseField-ChbcRiMv.js";import"./FSSpan-5deBeXaD.js";import"./useSlots-BbVg3zx4.js";import"./attrs-MHE5gvkP.js";import"./VTextField-RtN5gHgu.js";import"./VField-BiQu1JKb.js";import"./index-DjGoTPr7.js";import"./VLabel-De0wznIc.js";import"./VInput-CqaP9v1g.js";import"./VIcon-CVN2DWbN.js";import"./size-uXDBcgdp.js";import"./density-D6dIbi6y.js";import"./loader-BgFcNljJ.js";import"./VProgressLinear-r5tY0tfC.js";import"./intersectionObserver-BzXSzSP9.js";import"./rounded-ClCisKvx.js";import"./index-C-jEX435.js";import"./css-6AmbDtvG.js";import"./FSRouterLink-BSVYE6Pe.js";import"./FSText-BQXKAHto.js";import"./FSIcon-CZJwt2jm.js";import"./VProgressCircular-BFtFwPSB.js";import"./FSSelectField-BkyIQlbF.js";import"./FSSlideGroup-Y7fMeMGX.js";import"./FSButtonNextIcon-ChvM0kXs.js";import"./VSlideGroup-DAUkZ3eS.js";import"./group-8JIuoJiM.js";import"./VSlideGroupItem-BOr0F1UM.js";import"./FSToggleSet-BGoO0lhL.js";import"./FSWrapGroup-BdxHCYIg.js";import"./FSCheckbox-B1rqAk5J.js";import"./VCheckboxBtn-S_5wUNet.js";import"./VSelectionControl-BGj84Yk7.js";import"./index-Deb6ziTb.js";import"./FSFadeOut-PafrrtYq.js";import"./FSLoader-lKGC1SNL.js";import"./elevation-HIVNgnQq.js";import"./FSRadio-BDQssvKd.js";import"./VSelect-BYpre1no.js";import"./VList-BYB-nkog.js";import"./border-DxkjDhO0.js";import"./variant-CfiBIABN.js";import"./VImg-D-mh1uH4.js";import"./VDivider-dyDhLdS0.js";import"./VMenu-D1pjVpoz.js";import"./VLocaleProvider-DZpxu4kX.js";import"./VBtn-CgxPacH6.js";import"./position-BAtZm6P0.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./time-BhRSvVnG.js";import"./times-CqUFey1a.js";const re=G({name:"FSDateField",components:{FSDialogMenu:E,FSTextField:b,FSCalendar:v,FSButton:s,FSCard:$,FSMenu:j,FSCol:n},props:{label:{type:String,required:!1,default:null},description:{type:String,required:!1,default:null},modelValue:{type:Number,required:!1,default:null},color:{type:String,required:!1,default:k.Primary},hideHeader:{type:Boolean,required:!1,default:!1},required:{type:Boolean,required:!1,default:!1},rules:{type:Array,required:!1,default:()=>[]},disabled:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e,{emit:l}){const{epochToLongDateFormat:f}=X(),{validateOn:S,getMessages:y}=Y(),{isExtraSmall:h}=x(),r=g(!1),i=g(!1),t=g(e.modelValue),p=K(()=>y(e.modelValue,e.rules)),P=()=>{e.disabled||(r.value=!0)},U=()=>{l("update:modelValue",null),t.value=null},H=()=>{l("update:modelValue",t.value),r.value=!1,i.value=!1};return L(()=>e.modelValue,()=>{N.isEqual(t.value,e.modelValue)||(t.value=e.modelValue)}),{props:e,isExtraSmall:h,validateOn:S,ColorEnum:k,innerDate:t,messages:p,dialog:r,menu:i,epochToLongDateFormat:f,openMobileOverlay:P,onSubmit:H,onClear:U}}});function oe(e,l,f,S,y,h){return F(),V(n,null,{default:a(()=>[e.isExtraSmall?(F(),I(Q,{key:0},[o(b,{class:"fs-date-field",label:e.props.label,description:e.props.description,color:e.props.color,hideHeader:e.props.hideHeader,required:e.props.required,disabled:e.props.disabled,readonly:!0,rules:e.props.rules,messages:e.messages,validateOn:e.validateOn,validationValue:e.props.modelValue,modelValue:e.epochToLongDateFormat(e.props.modelValue),"onUpdate:modelValue":e.onClear,onClick:e.openMobileOverlay},D({"prepend-inner":a(()=>[d(e.$slots,"prepend-inner",{},()=>[o(s,{variant:"icon",icon:"mdi-calendar",disabled:e.props.disabled,color:e.ColorEnum.Dark,onClick:e.openMobileOverlay},null,8,["disabled","color","onClick"])])]),_:2},[w(e.$slots,(r,i)=>({name:i,fn:a(t=>[d(e.$slots,i,q(C(t)))])}))]),1032,["label","description","color","hideHeader","required","disabled","rules","messages","validateOn","validationValue","modelValue","onUpdate:modelValue","onClick"]),o(E,{modelValue:e.dialog,"onUpdate:modelValue":l[1]||(l[1]=r=>e.dialog=r)},{body:a(()=>[o(n,{width:"hug"},{default:a(()=>[o(v,{color:e.props.color,modelValue:e.innerDate,"onUpdate:modelValue":l[0]||(l[0]=r=>e.innerDate=r)},null,8,["color","modelValue"]),o(s,{width:"100%",color:e.props.color,label:e.$tr("ui.common.validate","Validate"),onClick:e.onSubmit},null,8,["color","label","onClick"])]),_:1})]),_:1},8,["modelValue"])],64)):(F(),V(j,{key:1,"min-width":"300px",closeOnContentClick:!1,modelValue:e.menu&&!e.props.disabled,"onUpdate:modelValue":l[3]||(l[3]=r=>e.menu=r)},{activator:a(({props:r})=>[o(b,J({class:"fs-date-field",label:e.props.label,description:e.props.description,color:e.props.color,hideHeader:e.props.hideHeader,required:e.props.required,disabled:e.props.disabled,readonly:!0,rules:e.props.rules,messages:e.messages,validateOn:e.validateOn,validationValue:e.props.modelValue,modelValue:e.epochToLongDateFormat(e.props.modelValue),"onUpdate:modelValue":e.onClear},r),D({"prepend-inner":a(()=>[d(e.$slots,"prepend-inner",{},()=>[o(s,{variant:"icon",icon:"mdi-calendar",disabled:e.props.disabled,color:e.ColorEnum.Dark},null,8,["disabled","color"])])]),_:2},[w(e.$slots,(i,t)=>({name:t,fn:a(p=>[d(e.$slots,t,q(C(p)))])}))]),1040,["label","description","color","hideHeader","required","disabled","rules","messages","validateOn","validationValue","modelValue","onUpdate:modelValue"])]),default:a(()=>[o($,{padding:"8px",elevation:!0,border:!1},{default:a(()=>[o(n,{width:"hug"},{default:a(()=>[o(v,{color:e.props.color,modelValue:e.innerDate,"onUpdate:modelValue":l[2]||(l[2]=r=>e.innerDate=r)},null,8,["color","modelValue"]),o(s,{width:"100%",color:e.props.color,label:e.$tr("ui.common.validate","Validate"),onClick:e.onSubmit},null,8,["color","label","onClick"])]),_:1})]),_:1})]),_:3},8,["modelValue"]))]),_:3})}const c=z(re,[["render",oe]]),Tr={title:"Shared/Components/Input fields/DateField",component:c,tags:["autodocs"],argTypes:{}},u={args:{args:{setTimeZone:W().setAppTimeZone,value1:null,value2:17012088e5,value3:17012088e5}},render:e=>({components:{FSDateField:c,FSButton:s,FSCol:n,FSRow:M},props:Object.keys(e),setup(){return{...e}},template:`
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
      <FSDateField
        label="Date, primary color"
        v-model="args.value1"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSDateField
        label="Required date, warning color, with description"
        description="Description for this field"
        color="warning"
        :required="true"
        v-model="args.value2"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSDateField
        label="Disabled date, error color, with description"
        color="error"
        :disabled="true"
        v-model="args.value3"
      />
    </FSCol>`})},m={args:{args:{valid:!1,value1:null,value2:null,value3:null,rules:ee}},render:e=>({components:{FSForm:_,FSDateField:c,FSCol:n,FSRow:M},props:Object.keys(e),setup(){return{...e}},template:`
    <FSForm v-model="args.valid" variant="standard">
      <FSCol>
        <FSRow>
          <div class="text-body">
            Form validity: {{ args.valid ?? "false" }}
          </div>
        </FSRow>
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSDateField
          label="Rules: required"
          :rules="[args.rules.required()]"
          :required="true"
          v-model="args.value1"
        />
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSDateField
          label="Rules: before 2024-01-31 00:00"
          :rules="[args.rules.max(1706738400000)]"
          :required="true"
          v-model="args.value2"
        />
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSDateField
          label="Rules: required & before 2024-01-31 00:00 & after 2024-01-02 00:00"
          :rules="[args.rules.required(), args.rules.max(1706738400000), args.rules.min(1704146400000)]"
          :required="true"
          v-model="args.value3"
        />
      </FSCol>
    </FSForm>`})},Br=["Variations","Rules"];var R,A,T;u.parameters={...u.parameters,docs:{...(R=u.parameters)==null?void 0:R.docs,source:{originalSource:`{
  args: {
    args: {
      setTimeZone: useAppTimeZone().setAppTimeZone,
      value1: null,
      value2: 1701208800000,
      value3: 1701208800000
    }
  },
  render: (args) => ({
    components: { FSDateField, FSButton, FSCol, FSRow },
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
      <FSDateField
        label="Date, primary color"
        v-model="args.value1"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSDateField
        label="Required date, warning color, with description"
        description="Description for this field"
        color="warning"
        :required="true"
        v-model="args.value2"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSDateField
        label="Disabled date, error color, with description"
        color="error"
        :disabled="true"
        v-model="args.value3"
      />
    </FSCol>\`
  })
}`,...(T=(A=u.parameters)==null?void 0:A.docs)==null?void 0:T.source}}};var B,O,Z;m.parameters={...m.parameters,docs:{...(B=m.parameters)==null?void 0:B.docs,source:{originalSource:`{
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
    components: { FSForm, FSDateField, FSCol, FSRow },
    props: Object.keys(args),
    setup() {
      return { ...args };
    },
    template: \`
    <FSForm v-model="args.valid" variant="standard">
      <FSCol>
        <FSRow>
          <div class="text-body">
            Form validity: {{ args.valid ?? "false" }}
          </div>
        </FSRow>
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSDateField
          label="Rules: required"
          :rules="[args.rules.required()]"
          :required="true"
          v-model="args.value1"
        />
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSDateField
          label="Rules: before 2024-01-31 00:00"
          :rules="[args.rules.max(1706738400000)]"
          :required="true"
          v-model="args.value2"
        />
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSDateField
          label="Rules: required & before 2024-01-31 00:00 & after 2024-01-02 00:00"
          :rules="[args.rules.required(), args.rules.max(1706738400000), args.rules.min(1704146400000)]"
          :required="true"
          v-model="args.value3"
        />
      </FSCol>
    </FSForm>\`
  })
}`,...(Z=(O=m.parameters)==null?void 0:O.docs)==null?void 0:Z.source}}};export{m as Rules,u as Variations,Br as __namedExportsOrder,Tr as default};
