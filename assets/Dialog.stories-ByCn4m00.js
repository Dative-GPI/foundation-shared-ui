import{aa as O,a4 as $e,r as l,c as B,ag as $,ah as F,aj as n,an as v,ao as c,al as K,F as X,ay as E,at as f,b as s,am as D,ap as Y,aq as Z,m as W,ai as qe,au as Te,av as Le,Q as Ee}from"./iframe-DlyuLlRf.js";import{a as We,b as ze}from"./properties-Qw-O9fbT.js";import{F as Ie}from"./FSTranslateField-D3qGY5aM.js";import{F as je}from"./FSPagination-B7gjgnna.js";import{_ as V}from"./FSFadeOut-BcG5oJmV.js";import{F as p}from"./FSButton-BWw-DcjC.js";import{F as Re}from"./FSForm-BgBUlQZn.js";import{F as k}from"./FSCol-CyS6Xbs4.js";import{F as b}from"./FSRow-Bf0_rEGm.js";import{_ as w}from"./FSSpan-DCcJhXII.js";import{_ as Me,a as Pe}from"./FSTab-hHjdH6cl.js";import{F as x}from"./FSIcon-CkifHRCh.js";import{_ as Ae}from"./FSWindow-D6cXl14o.js";import{C as y}from"./useColors-DM2uc4hv.js";import{D as Qe,b as Ge,F as Je}from"./FSCard-d-UG1ugV.js";import{u as He}from"./useBreakpoints-Bo7Vz9Lm.js";import{F as h,a as Ke}from"./FSDialog-BzhM9D-K.js";import z from"./FSTextField-D0PPDsxX.js";import{F as Xe}from"./FSDialogSubmit-C-O6v8KM.js";import{F as Ye}from"./FSDialogRemove-dZ3uDUqG.js";import{F as Ze}from"./FSChip-BXWBBx-f.js";import{F as xe}from"./FSText-BA6K_Ux5.js";import"./preload-helper-Dp1pzeXC.js";import"./useSlots-BcMWqHgk.js";import"./css-b9clbzqz.js";import"./FSRouterLink-EjJeIo1b.js";import"./attrs-MHE5gvkP.js";import"./VProgressCircular-CiEv4GLy.js";import"./color-Cc7hPuSA.js";import"./intersectionObserver-CUWXNr_f.js";import"./size-BRtepytB.js";import"./VInput-DalkDNMl.js";import"./VIcon-8GWb4HvZ.js";import"./index-USpEXbTj.js";import"./transition-DHy3m992.js";import"./density-CYCKSToe.js";import"./forwardRefs-C-GTDzx5.js";import"./VWindowItem-BmLNwxZk.js";import"./group-qwIezQ_B.js";import"./lazy-BpOh6EEu.js";import"./VBtn-CyG6XtxQ.js";import"./border-B-xsIC4j.js";import"./elevation-JLz0Qlkt.js";import"./rounded-D8D6MXVY.js";import"./variant-grU4c8dR.js";import"./loader-Dwzf3dWD.js";import"./VProgressLinear-BUuULMmj.js";import"./anchor-CrqI_jVN.js";import"./position-BvIKENM5.js";import"./router-DjysLGqs.js";import"./index-udpLoWau.js";import"./VDefaultsProvider-BDL2LWlN.js";import"./VSlideGroup-DFlbS9hc.js";import"./scopeId-BMP1zl6p.js";import"./easing-DY7PVvcf.js";import"./VDialog-xsXXkEup.js";import"./VOverlay-mbKp0k7I.js";import"./dialog-transition-2REZvEKu.js";import"./FSBaseField-CWq941Es.js";import"./useRules-YyaAnVFL.js";import"./VTextField-BU_cznCm.js";import"./VField-55e6gLBR.js";import"./VLabel-CHLyZ6U8.js";import"./index-9C63Hyvt.js";const _e=O({name:"FSDialogMultiFormBody",components:{FSPagination:je,FSFadeOut:V,FSButton:p,FSForm:Re,FSCol:k,FSRow:b,FSSpan:w,FSTabs:Pe,FSTab:Me,FSIcon:x,FSWindow:Ae},props:{subtitle:{type:String,required:!1,default:null},width:{type:[Array,String,Number],required:!1,default:"auto"},variant:{type:String,required:!1,default:Ge.Submit},steps:{type:Number,required:!0},showCancelButton:{type:Boolean,required:!1,default:!0},cancelButtonPrependIcon:{type:String,required:!1,default:null},cancelButtonLabel:{type:String,required:!1,default:null},cancelButtonAppendIcon:{type:String,required:!1,default:null},cancelButtonVariant:{type:String,required:!1,default:"standard"},cancelButtonColor:{type:String,required:!1,default:y.Light},showSubmitButton:{type:Boolean,required:!1,default:!0},submitButtonPrependIcon:{type:String,required:!1,default:null},submitButtonLabel:{type:String,required:!1,default:null},submitButtonAppendIcon:{type:String,required:!1,default:null},submitButtonVariant:{type:String,required:!1,default:"full"},submitButtonColor:{type:String,required:!1,default:y.Primary},load:{type:Boolean,required:!1,default:!1},disabled:{type:Boolean,required:!1,default:!1},mode:{type:String,required:!1,default:Qe.Pagination},tabsColor:{type:String,required:!1,default:y.Primary}},emits:["click:cancelButton","click:submitButton"],setup(e,{emit:t,slots:o}){const{isMobileSized:r}=He(),{$tr:i}=$e(),u=l(1),m=l(!1),g=l(Array.from({length:e.steps},()=>!1)),d=C=>!!o[C],a=B(()=>{const C={};for(let q=1;q<=e.steps;q++)C[`tab-${q}-icon`]=d(`tab-${q}-icon`);return C}),S=B(()=>`calc(100vh - 42px - ${48+(r.value?24:32)+24+(e.subtitle?(r.value?16:20)+8:0)+(e.steps>1?28:0)+(r.value?36:40)+24}px)`),Q=B(()=>u.value===1?e.cancelButtonLabel??i("ui.common.cancel","Cancel"):i("ui.common.back","Back")),G=B(()=>u.value===e.steps?e.submitButtonLabel??i("ui.common.validate","Validate"):i("ui.common.next","Next")),J=B(()=>u.value===e.steps?e.submitButtonVariant??"full":"standard");return{props:e,previousButtonLabel:Q,nextButtonVariant:J,nextButtonLabel:G,currentStep:u,ColorEnum:y,maxHeight:S,valids:g,valid:m,tabIconSlots:a,onPrevious:()=>{u.value>1?u.value--:t("click:cancelButton")},onSubmit:()=>{if(m.value)switch(u.value){case e.steps:t("click:submitButton");break;default:u.value++;break}}}}});function et(e,t,o,r,i,u){const m=v("FSPagination"),g=v("FSForm");return c(),F(k,{gap:"24px"},{default:n(()=>[e.props.mode==="pagination"?(c(),F(m,{key:0,width:"calc(100% - 16px)",pages:e.props.steps,modelValue:e.currentStep-1},null,8,["pages","modelValue"])):e.props.mode==="tabs"?(c(),F(Pe,{key:1,tab:e.currentStep-1,color:e.props.tabsColor,"onUpdate:tab":t[0]||(t[0]=d=>e.currentStep=d+1)},{default:n(()=>[(c(!0),K(X,null,E(e.props.steps,(d,a)=>(c(),F(Me,{key:a},{default:n(()=>[f(e.$slots,`tab-${a+1}`,{},()=>[s(b,null,{default:n(()=>[e.tabIconSlots[`tab-${a+1}-icon`]?(c(),F(x,{key:0},{default:n(()=>[f(e.$slots,`tab-${a+1}-icon`)]),_:2},1024)):D("",!0),s(w,{font:a+1===e.currentStep?"text-button":"text-body"},{default:n(()=>[f(e.$slots,`tab-${a+1}-label`,{},()=>[Y(Z(e.$tr("ui.tabs.step.default","Step {0}",d)),1)])]),_:2},1032,["font"])]),_:2},1024)])]),_:2},1024))),128))]),_:3},8,["tab","color"])):D("",!0),s(Ae,{width:"100%",modelValue:e.currentStep-1},{default:n(()=>[(c(!0),K(X,null,E(e.props.steps,(d,a)=>(c(),F(g,{variant:e.props.variant,key:a,onSubmit:e.onSubmit,modelValue:e.valid,"onUpdate:modelValue":t[2]||(t[2]=S=>e.valid=S)},{default:n(()=>[s(k,{gap:"24px"},{default:n(()=>[s(V,{maxHeight:e.maxHeight},{default:n(()=>[f(e.$slots,`step-${d}`)]),_:2},1032,["maxHeight"]),s(b,null,{default:n(()=>[f(e.$slots,"left-footer"),s(b,{class:"fs-dialog-actions",align:"top-right",wrap:!1},{default:n(()=>[e.props.showCancelButton||e.currentStep>1?(c(),F(p,{key:0,prependIcon:e.props.cancelButtonPrependIcon,appendIcon:e.props.cancelButtonAppendIcon,variant:e.props.cancelButtonVariant,color:e.props.cancelButtonColor,label:e.previousButtonLabel,onClick:t[1]||(t[1]=S=>e.onPrevious())},null,8,["prependIcon","appendIcon","variant","color","label"])):D("",!0),e.props.showSubmitButton||e.currentStep<e.props.steps?(c(),F(p,{key:1,type:"submit",prependIcon:e.props.submitButtonPrependIcon,appendIcon:e.props.submitButtonAppendIcon,color:e.props.submitButtonColor,variant:e.nextButtonVariant,disabled:e.props.disabled,label:e.nextButtonLabel,load:e.props.load},null,8,["prependIcon","appendIcon","color","variant","disabled","label","load"])):D("",!0)]),_:1})]),_:3})]),_:2},1024)]),_:2},1032,["variant","onSubmit","modelValue"]))),128))]),_:3},8,["modelValue"])]),_:3})}const tt=$(_e,[["render",et]]),lt=O({name:"FSDialogMultiForm",components:{FSDialogMultiFormBody:tt,FSDialog:h},props:{title:{type:String,required:!1,default:null},subtitle:{type:String,required:!1,default:null},width:{type:[Array,String,Number],required:!1,default:"auto"},modelValue:{type:Boolean,required:!1,default:!1},steps:{type:Number,required:!0}},emits:["update:modelValue","click:submitButton"],setup(e){return{props:e}}});function ot(e,t,o,r,i,u){const m=v("FSDialogMultiFormBody"),g=v("FSDialog");return c(),F(g,W({subtitle:e.props.subtitle,title:e.props.title,width:e.props.width,modelValue:e.props.modelValue,"onUpdate:modelValue":t[2]||(t[2]=d=>e.$emit("update:modelValue",d))},e.$attrs),{body:n(()=>[s(m,W({subtitle:e.props.subtitle,steps:e.props.steps,"onClick:submitButton":t[0]||(t[0]=d=>e.$emit("click:submitButton")),"onClick:cancelButton":t[1]||(t[1]=d=>e.$emit("update:modelValue",!1))},e.$attrs),qe({_:2},[E(e.$slots,(d,a)=>({name:a,fn:n(S=>[f(e.$slots,a,Te(Le(S)))])}))]),1040,["subtitle","steps"])]),_:3},16,["subtitle","title","width","modelValue"])}const Ne=$(lt,[["render",ot]]),at=O({name:"FSDialogFormBody",components:{FSFadeOut:V,FSButton:p,FSForm:Re,FSCol:k,FSRow:b},props:{variant:{type:String,required:!1,default:"submit"},subtitle:{type:String,required:!1,default:null},showCancelButton:{type:Boolean,required:!1,default:!0},cancelButtonPrependIcon:{type:String,required:!1,default:null},cancelButtonLabel:{type:String,required:!1,default:null},cancelButtonAppendIcon:{type:String,required:!1,default:null},cancelButtonVariant:{type:String,required:!1,default:"standard"},cancelButtonColor:{type:String,required:!1,default:y.Light},showSubmitButton:{type:Boolean,required:!1,default:!0},submitButtonPrependIcon:{type:String,required:!1,default:null},submitButtonLabel:{type:String,required:!1,default:null},submitButtonAppendIcon:{type:String,required:!1,default:null},submitButtonVariant:{type:String,required:!1,default:"full"},submitButtonColor:{type:String,required:!1,default:y.Primary},validateButtonPrependIcon:{type:String,required:!1,default:null},validateButtonLabel:{type:String,required:!1,default:null},validateButtonAppendIcon:{type:String,required:!1,default:null},validateButtonVariant:{type:String,required:!1,default:"standard"},validateButtonColor:{type:String,required:!1,default:y.Light},validation:{type:Boolean,required:!1,default:!1},load:{type:Boolean,required:!1,default:!1},disabled:{type:Boolean,required:!1,default:!1}},emits:["click:cancelButton","click:submitButton","click:validateButton","update:isValidForm"],setup(e,{emit:t}){const{isMobileSized:o}=He(),{$tr:r}=$e(),i=l(null),u=l(null),m=B(()=>`calc(100vh - 42px - ${48+(o.value?24:32)+24+(e.subtitle?(o.value?16:20)+8:0)+(o.value?36:40)+24}px)`),g=B(()=>e.cancelButtonLabel??r("ui.common.cancel","Cancel")),d=B(()=>e.submitButtonLabel??r("ui.common.submit","Submit")),a=B(()=>e.validateButtonLabel??r("ui.common.validate","Validate")),S=()=>{i.value&&i.value.resetValidation()},Q=async()=>{if(i.value)return await i.value.validate()},G=()=>{u.value&&t("click:submitButton")},J=()=>{t("click:validateButton")};return Ee(()=>u.value,()=>{t("update:isValidForm",u.value)},{immediate:!0}),{props:e,resetFormValidation:S,validateLabel:a,validateForm:Q,isValidForm:u,cancelLabel:g,submitLabel:d,onValidate:J,ColorEnum:y,maxHeight:m,onSubmit:G,formRef:i}}});function nt(e,t,o,r,i,u){const m=v("FSForm");return e.props.validation?(c(),F(k,{key:1,gap:"24px"},{default:n(()=>[s(V,{maxHeight:e.maxHeight},{default:n(()=>[f(e.$slots,"validation")]),_:3},8,["maxHeight"]),s(b,null,{default:n(()=>[f(e.$slots,"left-footer"),s(b,{class:"fs-dialog-actions",align:"top-right",wrap:!1},{default:n(()=>[s(p,{prependIcon:e.props.validateButtonPrependIcon,appendIcon:e.props.validateButtonAppendIcon,variant:e.props.validateButtonVariant,color:e.props.validateButtonColor,label:e.validateLabel,onClick:e.onValidate},null,8,["prependIcon","appendIcon","variant","color","label","onClick"])]),_:1})]),_:3})]),_:3})):(c(),F(m,{key:0,ref:"formRef",variant:e.props.variant,onSubmit:e.onSubmit,modelValue:e.isValidForm,"onUpdate:modelValue":t[1]||(t[1]=g=>e.isValidForm=g)},{default:n(()=>[s(k,{gap:"24px"},{default:n(()=>[s(V,{maxHeight:e.maxHeight},{default:n(()=>[f(e.$slots,"body")]),_:3},8,["maxHeight"]),s(b,null,{default:n(()=>[f(e.$slots,"left-footer"),e.props.showCancelButton||e.props.showSubmitButton?(c(),F(b,{key:0,class:"fs-dialog-actions",align:"top-right",wrap:!1},{default:n(()=>[e.props.showCancelButton?(c(),F(p,{key:0,prependIcon:e.props.cancelButtonPrependIcon,appendIcon:e.props.cancelButtonAppendIcon,variant:e.props.cancelButtonVariant,color:e.props.cancelButtonColor,label:e.cancelLabel,onClick:t[0]||(t[0]=()=>e.$emit("click:cancelButton",!1))},null,8,["prependIcon","appendIcon","variant","color","label"])):D("",!0),e.props.showSubmitButton?(c(),F(p,{key:1,type:"submit",prependIcon:e.props.submitButtonPrependIcon,appendIcon:e.props.submitButtonAppendIcon,variant:e.props.submitButtonVariant,color:e.props.submitButtonColor,disabled:e.props.disabled,label:e.submitLabel,load:e.props.load},null,8,["prependIcon","appendIcon","variant","color","disabled","label","load"])):D("",!0)]),_:1})):D("",!0)]),_:3})]),_:3})]),_:3},8,["variant","onSubmit","modelValue"]))}const rt=$(at,[["render",nt]]),it=O({name:"FSDialogForm",components:{FSDialogFormBody:rt,FSDialog:h},props:{title:{type:String,required:!1,default:null},subtitle:{type:String,required:!1,default:null},modelValue:{type:Boolean,required:!1,default:!1},validation:{type:Boolean,required:!1,default:!1},width:{type:[Array,String,Number],required:!1,default:"auto"}},emits:["update:modelValue","click:validateButton","click:submitButton"],setup(e,{emit:t}){const o=l(null),r=l(!1);return{props:e,resetFormValidation:()=>{o.value&&o.value.resetFormValidation()},validateForm:async()=>{if(o.value)return await o.value.validateForm()},isValidForm:r,onValidate:()=>{t("click:validateButton"),t("update:modelValue",!1)},bodyRef:o,onClose:()=>{e.validation&&t("click:validateButton"),t("update:modelValue",!1)}}}});function st(e,t,o,r,i,u){const m=v("FSDialogFormBody"),g=v("FSDialog");return c(),F(g,W({subtitle:e.props.subtitle,title:e.props.title,width:e.props.width,modelValue:e.props.modelValue,"onUpdate:modelValue":e.onClose},e.$attrs),{body:n(()=>[s(m,W({ref:"bodyRef"},e.$attrs,{subtitle:e.props.subtitle,validation:e.props.validation,"onClick:cancelButton":t[0]||(t[0]=d=>e.$emit("update:modelValue",!1)),"onClick:submitButton":t[1]||(t[1]=d=>e.$emit("click:submitButton")),"onClick:validateButton":e.onValidate,"onUpdate:isValidForm":t[2]||(t[2]=d=>e.isValidForm=d)}),qe({_:2},[E(e.$slots,(d,a)=>({name:a,fn:n(S=>[f(e.$slots,a,Te(Le(S)))])}))]),1040,["subtitle","validation","onClick:validateButton"])]),_:3},16,["subtitle","title","width","modelValue","onUpdate:modelValue"])}const j=$(it,[["render",st]]),ut=O({name:"DialogFormRef",components:{FSDialogForm:j,FSTranslateField:Ie,FSButton:p,FSText:xe},setup(){const e=l(null),t=l(null),o=l(!1),r=l("");return{resetValidation:()=>{e.value&&e.value.resetFormValidation()},isValidForm:t,dialogRef:e,validate:async()=>{if(e.value){if(!(await e.value.validateForm()).valid)return;console.log("validated")}},value:o,label:r}}});function dt(e,t,o,r,i,u){const m=v("FSTranslateField"),g=v("FSText"),d=v("FSDialogForm");return c(),K(X,null,[s(p,{color:"primary",label:"Manual validation dialog",onClick:t[0]||(t[0]=()=>e.value=!0)}),s(d,{ref:"dialogRef",width:"500px",title:"Manual validation dialog",modelValue:e.value,"onUpdate:modelValue":t[4]||(t[4]=a=>e.value=a),"onUpdate:isValidForm":t[5]||(t[5]=a=>e.isValidForm=a)},{body:n(()=>[s(m,{label:"Label 5",required:!0,rules:[a=>!!a||"Label is required"],modelValue:e.label,"onUpdate:modelValue":t[1]||(t[1]=a=>e.label=a)},null,8,["rules","modelValue"]),s(p,{label:"ValidateForm",onClick:t[2]||(t[2]=a=>e.validate())}),s(p,{label:"ResetFormValidation",onClick:t[3]||(t[3]=a=>e.resetValidation())}),s(g,null,{default:n(()=>[Y(" The current validity of the form is: "+Z(e.isValidForm==!0),1)]),_:1}),s(g,null,{default:n(()=>[Y(" The dialogRef is null : "+Z(e.dialogRef==null),1)]),_:1})]),_:1},8,["modelValue"])],64)}const pt=$(ut,[["render",dt]]),hl={title:"Shared/Components/Dialog",component:h,tags:["autodocs"],argTypes:{...ze([Ke],h),...We(h)}},T={render:e=>({components:{FSDialog:h},setup(){return{args:e}},template:`
      <FSDialog
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:!0,title:"Basic dialog",width:"500px"}},L={render:e=>({components:{FSDialogSubmit:Xe,FSSpan:w,FSButton:p},setup(){const t=l(!1);return{args:e,dialogOpen:t}},template:`
      <FSButton
        color="primary"
        label="Dialog submit"
        @click="dialogOpen = true"
      />
      <FSDialogSubmit
        v-model="dialogOpen"
        v-bind="args"
      >
        <template #body>
          <FSSpan v-for="i in 100" :key="i" style="min-height: fit-content">
            This is a submit dialog
          </FSSpan>
        </template>
      </FSDialogSubmit>
    `}),args:{width:"500px",title:"Form 1",showCancelButton:!0,showSubmitButton:!0}},I={render:e=>({components:{FSDialogForm:j,FSTextField:z,FSButton:p,FSRow:b},setup(){const t=l(!1),o=l("");return{args:e,dialogOpen:t,label:o}},template:`
      <FSButton
        color="primary"
        label="Dialog form"
        @click="dialogOpen = true"
      />
      <FSDialogForm
        v-model="dialogOpen"
        v-bind="args"
        @click:submitButton="dialogOpen = false"
      >
        <template #body>
          <FSTextField
            label="Label"
            :required="true"
            :rules="[v => !!v || 'Label is required']"
            v-model="label"
          />
        </template>
      </FSDialogForm>
    `}),args:{width:"500px",title:"Form 1",subtitle:"Fill the form"}},R={render:e=>({components:{FSDialogForm:j,FSTextField:z,FSSpan:w,FSButton:p},setup(){const t=l(!1),o=l(!1),r=l("");return{args:e,dialogOpen:t,validation:o,label:r}},template:`
      <FSButton
        color="primary"
        label="Dialog form with validation"
        @click="dialogOpen = true"
      />
      <FSDialogForm
        v-model="dialogOpen"
        v-bind="args"
        :validation="validation"
        @click:submitButton="validation = true"
        @click:validateButton="() => { validation = false; dialogOpen = false; }"
      >
        <template #body>
          <FSTextField
            label="Label"
            :required="true"
            :rules="[v => !!v || 'Label is required']"
            v-model="label"
          />
        </template>
        <template #validation>
          <FSSpan color="success">
            Validation done, you may close this dialog
          </FSSpan>
        </template>
      </FSDialogForm>
    `}),args:{width:"500px",title:"Form with validation",subtitle:"Fill the form"}},M={render:e=>({components:{FSDialogForm:j,FSTranslateField:Ie,FSButton:p},setup(){const t=l(!1),o=l("");return{args:e,dialogOpen:t,label:o}},template:`
      <FSButton
        color="primary"
        label="Disabled buttons dialog"
        @click="dialogOpen = true"
      />
      <FSDialogForm
        v-model="dialogOpen"
        v-bind="args"
      >
        <template #body>
          <FSTranslateField
            label="Label"
            :required="true"
            :rules="[v => !!v || 'Label is required']"
            v-model="label"
          />
        </template>
      </FSDialogForm>
    `}),args:{width:"500px",title:"No buttons dialog",showCancelButton:!1,showSubmitButton:!1}},P={render:()=>({components:{DialogFormRef:pt},template:"<DialogFormRef />"})},A={render:e=>({components:{FSDialogMultiForm:Ne,FSTextField:z,FSButton:p},setup(){const t=l(!1),o=l(""),r=l(""),i=l("");return{args:e,dialogOpen:t,label1:o,label2:r,label3:i}},template:`
      <FSButton
        color="primary"
        label="Dialog multiform"
        @click="dialogOpen = true"
      />
      <FSDialogMultiForm
        v-model="dialogOpen"
        v-bind="args"
        @click:submitButton="dialogOpen = false"
      >
        <template #step-1>
          <FSTextField label="Label 1" v-model="label1" />
        </template>
        <template #step-2>
          <FSTextField label="Label 2" v-model="label2" />
        </template>
        <template #step-3>
          <FSTextField label="Label 3" v-model="label3" />
        </template>
      </FSDialogMultiForm>
    `}),args:{width:"500px",title:"Form 1",subtitle:"3 pages form",showCancelButton:!0,showSubmitButton:!0,steps:3}},H={render:e=>({components:{FSDialogRemove:Ye,FSButton:p,FSRow:b},setup(){const t=l(!1),o=l(!1),r=l(!1),i=l(!1),u=l(!1),m=l(!1);return{args:e,dialog1:t,removing1:o,dialog2:r,removing2:i,dialog3:u,removing3:m}},template:`
      <FSRow gap="10px">
        <FSButton
          label="Dialog - singular"
          @click="dialog1 = true"
        />
        <FSButton
          label="Dialog - plural"
          @click="dialog2 = true"
        />
        <FSButton
          label="Dialog - large number"
          @click="dialog3 = true"
        />

        <FSDialogRemove
          v-model="dialog1"
          :removeTotal="1"
          :removing="removing1"
          @click:submitButton="removing1 = true"
        />
        <FSDialogRemove
          v-model="dialog2"
          :removeTotal="12"
          :removing="removing2"
          @click:submitButton="removing2 = true"
        />
        <FSDialogRemove
          v-model="dialog3"
          :removeTotal="9999999"
          :removing="removing3"
          @click:submitButton="removing3 = true"
        />
      </FSRow>
    `}),args:{}},N={render:e=>({components:{FSDialog:h,FSFadeOut:V,FSCard:Je,FSCol:k,FSSpan:w,FSButton:p},setup(){const t=l(!1);return{args:e,dialogOpen:t}},template:`
      <FSButton
        color="primary"
        label="Dialog fullscreen"
        @click="dialogOpen = true"
      />
      <FSDialog
        v-model="dialogOpen"
        v-bind="args"
      >
        <FSCard width="100%" height="100%" padding="20px" :border="false">
          <FSFadeOut maxHeight="100%" :scrollOutside="false">
            <FSCol>
              <FSSpan v-for="i in 100" :key="i" style="min-height: fit-content">
                This is a fullscreen dialog
              </FSSpan>
              <FSButton label="Close" @click="dialogOpen = false" />
            </FSCol>
          </FSFadeOut>
        </FSCard>
      </FSDialog>
    `}),args:{title:"Form 1",fullscreen:!0,width:"100%"}},U={render:e=>({components:{FSDialogMultiForm:Ne,FSTextField:z,FSButton:p,FSRow:b,FSSpan:w,FSIcon:x,FSChip:Ze},setup(){const t=l(!1),o=l(""),r=l(""),i=l("");return{args:e,dialogOpen:t,label1:o,label2:r,label3:i}},template:`
      <FSButton
        color="primary"
        label="Dialog multiform"
        @click="dialogOpen = true"
      />
      <FSDialogMultiForm
        v-model="dialogOpen"
        v-bind="args"
        @click:submitButton="dialogOpen = false"
      >
        <template #tab-1>
          <FSRow gap="8px">
            <FSIcon>mdi-cog</FSIcon>
            <FSSpan>Configuration</FSSpan>
            <FSChip label="2" />
          </FSRow>
        </template>
        <template #tab-2-icon>mdi-home</template>
        <template #tab-2-label>Home</template>
        <template #step-1>
          <FSTextField label="Label 1" v-model="label1" />
        </template>
        <template #step-2>
          <FSTextField label="Label 2" v-model="label2" />
        </template>
        <template #step-3>
          <FSTextField label="Label 3" v-model="label3" />
        </template>
      </FSDialogMultiForm>
    `}),args:{width:"500px",title:"Form 1",subtitle:"3 pages form",showCancelButton:!0,showSubmitButton:!0,steps:3,mode:"tabs"}},kl=["Default","Submit","Form","FormWithValidation","FormNoButtons","FormRef","MultipleForm","Remove","FullScreen","TabsForm"];var _,ee,te;T.parameters={...T.parameters,docs:{...(_=T.parameters)==null?void 0:_.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSDialog },
    setup() {
      return { args };
    },
    template: \`
      <FSDialog
        v-model="args.modelValue"
        v-bind="args"
      />
    \`,
  }),
  args: {
    modelValue: true,
    title: "Basic dialog",
    width: "500px",
  },
}`,...(te=(ee=T.parameters)==null?void 0:ee.docs)==null?void 0:te.source}}};var le,oe,ae;L.parameters={...L.parameters,docs:{...(le=L.parameters)==null?void 0:le.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSDialogSubmit, FSSpan, FSButton },
    setup() {
      const dialogOpen = ref(false);
      return { args, dialogOpen };
    },
    template: \`
      <FSButton
        color="primary"
        label="Dialog submit"
        @click="dialogOpen = true"
      />
      <FSDialogSubmit
        v-model="dialogOpen"
        v-bind="args"
      >
        <template #body>
          <FSSpan v-for="i in 100" :key="i" style="min-height: fit-content">
            This is a submit dialog
          </FSSpan>
        </template>
      </FSDialogSubmit>
    \`,
  }),
  args: {
    width: "500px",
    title: "Form 1",
    showCancelButton: true,
    showSubmitButton: true,
  },
}`,...(ae=(oe=L.parameters)==null?void 0:oe.docs)==null?void 0:ae.source}}};var ne,re,ie;I.parameters={...I.parameters,docs:{...(ne=I.parameters)==null?void 0:ne.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSDialogForm, FSTextField, FSButton, FSRow },
    setup() {
      const dialogOpen = ref(false);
      const label = ref("");
      return { args, dialogOpen, label };
    },
    template: \`
      <FSButton
        color="primary"
        label="Dialog form"
        @click="dialogOpen = true"
      />
      <FSDialogForm
        v-model="dialogOpen"
        v-bind="args"
        @click:submitButton="dialogOpen = false"
      >
        <template #body>
          <FSTextField
            label="Label"
            :required="true"
            :rules="[v => !!v || 'Label is required']"
            v-model="label"
          />
        </template>
      </FSDialogForm>
    \`,
  }),
  args: {
    width: "500px",
    title: "Form 1",
    subtitle: "Fill the form",
  },
}`,...(ie=(re=I.parameters)==null?void 0:re.docs)==null?void 0:ie.source}}};var se,ue,de;R.parameters={...R.parameters,docs:{...(se=R.parameters)==null?void 0:se.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSDialogForm, FSTextField, FSSpan, FSButton },
    setup() {
      const dialogOpen = ref(false);
      const validation = ref(false);
      const label = ref("");
      return { args, dialogOpen, validation, label };
    },
    template: \`
      <FSButton
        color="primary"
        label="Dialog form with validation"
        @click="dialogOpen = true"
      />
      <FSDialogForm
        v-model="dialogOpen"
        v-bind="args"
        :validation="validation"
        @click:submitButton="validation = true"
        @click:validateButton="() => { validation = false; dialogOpen = false; }"
      >
        <template #body>
          <FSTextField
            label="Label"
            :required="true"
            :rules="[v => !!v || 'Label is required']"
            v-model="label"
          />
        </template>
        <template #validation>
          <FSSpan color="success">
            Validation done, you may close this dialog
          </FSSpan>
        </template>
      </FSDialogForm>
    \`,
  }),
  args: {
    width: "500px",
    title: "Form with validation",
    subtitle: "Fill the form",
  },
}`,...(de=(ue=R.parameters)==null?void 0:ue.docs)==null?void 0:de.source}}};var pe,me,ce;M.parameters={...M.parameters,docs:{...(pe=M.parameters)==null?void 0:pe.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSDialogForm, FSTranslateField, FSButton },
    setup() {
      const dialogOpen = ref(false);
      const label = ref("");
      return { args, dialogOpen, label };
    },
    template: \`
      <FSButton
        color="primary"
        label="Disabled buttons dialog"
        @click="dialogOpen = true"
      />
      <FSDialogForm
        v-model="dialogOpen"
        v-bind="args"
      >
        <template #body>
          <FSTranslateField
            label="Label"
            :required="true"
            :rules="[v => !!v || 'Label is required']"
            v-model="label"
          />
        </template>
      </FSDialogForm>
    \`,
  }),
  args: {
    width: "500px",
    title: "No buttons dialog",
    showCancelButton: false,
    showSubmitButton: false,
  },
}`,...(ce=(me=M.parameters)==null?void 0:me.docs)==null?void 0:ce.source}}};var ge,Fe,be;P.parameters={...P.parameters,docs:{...(ge=P.parameters)==null?void 0:ge.docs,source:{originalSource:`{
  render: () => ({
    components: { DialogFormRef },
    template: \`<DialogFormRef />\`,
  }),
}`,...(be=(Fe=P.parameters)==null?void 0:Fe.docs)==null?void 0:be.source}}};var fe,Se,ve;A.parameters={...A.parameters,docs:{...(fe=A.parameters)==null?void 0:fe.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSDialogMultiForm, FSTextField, FSButton },
    setup() {
      const dialogOpen = ref(false);
      const label1 = ref("");
      const label2 = ref("");
      const label3 = ref("");
      return { args, dialogOpen, label1, label2, label3 };
    },
    template: \`
      <FSButton
        color="primary"
        label="Dialog multiform"
        @click="dialogOpen = true"
      />
      <FSDialogMultiForm
        v-model="dialogOpen"
        v-bind="args"
        @click:submitButton="dialogOpen = false"
      >
        <template #step-1>
          <FSTextField label="Label 1" v-model="label1" />
        </template>
        <template #step-2>
          <FSTextField label="Label 2" v-model="label2" />
        </template>
        <template #step-3>
          <FSTextField label="Label 3" v-model="label3" />
        </template>
      </FSDialogMultiForm>
    \`,
  }),
  args: {
    width: "500px",
    title: "Form 1",
    subtitle: "3 pages form",
    showCancelButton: true,
    showSubmitButton: true,
    steps: 3,
  },
}`,...(ve=(Se=A.parameters)==null?void 0:Se.docs)==null?void 0:ve.source}}};var Be,ye,De;H.parameters={...H.parameters,docs:{...(Be=H.parameters)==null?void 0:Be.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSDialogRemove, FSButton, FSRow },
    setup() {
      const dialog1 = ref(false);
      const removing1 = ref(false);
      const dialog2 = ref(false);
      const removing2 = ref(false);
      const dialog3 = ref(false);
      const removing3 = ref(false);
      return { args, dialog1, removing1, dialog2, removing2, dialog3, removing3 };
    },
    template: \`
      <FSRow gap="10px">
        <FSButton
          label="Dialog - singular"
          @click="dialog1 = true"
        />
        <FSButton
          label="Dialog - plural"
          @click="dialog2 = true"
        />
        <FSButton
          label="Dialog - large number"
          @click="dialog3 = true"
        />

        <FSDialogRemove
          v-model="dialog1"
          :removeTotal="1"
          :removing="removing1"
          @click:submitButton="removing1 = true"
        />
        <FSDialogRemove
          v-model="dialog2"
          :removeTotal="12"
          :removing="removing2"
          @click:submitButton="removing2 = true"
        />
        <FSDialogRemove
          v-model="dialog3"
          :removeTotal="9999999"
          :removing="removing3"
          @click:submitButton="removing3 = true"
        />
      </FSRow>
    \`,
  }),
  args: {},
}`,...(De=(ye=H.parameters)==null?void 0:ye.docs)==null?void 0:De.source}}};var he,ke,Ve;N.parameters={...N.parameters,docs:{...(he=N.parameters)==null?void 0:he.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSDialog, FSFadeOut, FSCard, FSCol, FSSpan, FSButton },
    setup() {
      const dialogOpen = ref(false);
      return { args, dialogOpen };
    },
    template: \`
      <FSButton
        color="primary"
        label="Dialog fullscreen"
        @click="dialogOpen = true"
      />
      <FSDialog
        v-model="dialogOpen"
        v-bind="args"
      >
        <FSCard width="100%" height="100%" padding="20px" :border="false">
          <FSFadeOut maxHeight="100%" :scrollOutside="false">
            <FSCol>
              <FSSpan v-for="i in 100" :key="i" style="min-height: fit-content">
                This is a fullscreen dialog
              </FSSpan>
              <FSButton label="Close" @click="dialogOpen = false" />
            </FSCol>
          </FSFadeOut>
        </FSCard>
      </FSDialog>
    \`,
  }),
  args: {
    title: "Form 1",
    fullscreen: true,
    width: "100%",
  },
}`,...(Ve=(ke=N.parameters)==null?void 0:ke.docs)==null?void 0:Ve.source}}};var we,Ce,Oe;U.parameters={...U.parameters,docs:{...(we=U.parameters)==null?void 0:we.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSDialogMultiForm, FSTextField, FSButton, FSRow, FSSpan, FSIcon, FSChip },
    setup() {
      const dialogOpen = ref(false);
      const label1 = ref("");
      const label2 = ref("");
      const label3 = ref("");
      return { args, dialogOpen, label1, label2, label3 };
    },
    template: \`
      <FSButton
        color="primary"
        label="Dialog multiform"
        @click="dialogOpen = true"
      />
      <FSDialogMultiForm
        v-model="dialogOpen"
        v-bind="args"
        @click:submitButton="dialogOpen = false"
      >
        <template #tab-1>
          <FSRow gap="8px">
            <FSIcon>mdi-cog</FSIcon>
            <FSSpan>Configuration</FSSpan>
            <FSChip label="2" />
          </FSRow>
        </template>
        <template #tab-2-icon>mdi-home</template>
        <template #tab-2-label>Home</template>
        <template #step-1>
          <FSTextField label="Label 1" v-model="label1" />
        </template>
        <template #step-2>
          <FSTextField label="Label 2" v-model="label2" />
        </template>
        <template #step-3>
          <FSTextField label="Label 3" v-model="label3" />
        </template>
      </FSDialogMultiForm>
    \`,
  }),
  args: {
    width: "500px",
    title: "Form 1",
    subtitle: "3 pages form",
    showCancelButton: true,
    showSubmitButton: true,
    steps: 3,
    mode: "tabs",
  },
}`,...(Oe=(Ce=U.parameters)==null?void 0:Ce.docs)==null?void 0:Oe.source}}};export{T as Default,I as Form,M as FormNoButtons,P as FormRef,R as FormWithValidation,N as FullScreen,A as MultipleForm,H as Remove,L as Submit,U as TabsForm,kl as __namedExportsOrder,hl as default};
