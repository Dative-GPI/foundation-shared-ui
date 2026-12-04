import{aa as V,a4 as Le,r as a,c as F,ag as w,ah as c,aj as n,an as m,al as K,F as X,av as N,as as b,b as s,am as B,ao as Y,ap as Z,m as U,ai as Ie,at as Te,au as Re,Q as je}from"./iframe-D8phHAxG.js";import{a as Qe,b as Ge}from"./properties-Qw-O9fbT.js";import{F as _}from"./FSTranslateField-Afk5hbZ2.js";import{_ as Me}from"./FSPagination-Q_bgcPI1.js";import{_ as h}from"./FSFadeOut-PafrrtYq.js";import{F as p}from"./FSButton-DWPN6ylZ.js";import{F as E}from"./FSForm-CBj6davl.js";import{F as y}from"./FSCol-BbYZQNrG.js";import{F as g}from"./FSRow-DNEYkt72.js";import{_ as k}from"./FSSpan-5deBeXaD.js";import{_ as Pe,a as Ae}from"./FSTab-D9xWvf_z.js";import{F as ee}from"./FSIcon-CZJwt2jm.js";import{_ as He}from"./FSWindow-C2W7wy25.js";import{C as v}from"./useColors-DVdtQ7FF.js";import{D as Je,b as Ke,F as Xe}from"./FSCard-D6zrEzCn.js";import{u as Ne}from"./useBreakpoints-8x5inhSQ.js";import{F as S,a as Ye}from"./FSDialog-gdO5dJSX.js";import W from"./FSTextField-Nd_tPNVP.js";import{_ as Ze}from"./FSDialogSubmit-a_9iqp__.js";import{F as xe}from"./FSDialogRemove-Bw6csn9i.js";import{F as _e}from"./FSChip-BCOKph1p.js";import{F as x}from"./FSText-BQXKAHto.js";import"./preload-helper-Dp1pzeXC.js";import"./useSlots-BbVg3zx4.js";import"./css-6AmbDtvG.js";import"./FSRouterLink-BSVYE6Pe.js";import"./attrs-MHE5gvkP.js";import"./VProgressCircular-BFtFwPSB.js";import"./color-B7y0ijVh.js";import"./intersectionObserver-BzXSzSP9.js";import"./size-uXDBcgdp.js";import"./VInput-CqaP9v1g.js";import"./VIcon-CVN2DWbN.js";import"./index-DjGoTPr7.js";import"./transition-zBH6gLA1.js";import"./density-D6dIbi6y.js";import"./forwardRefs-C-GTDzx5.js";import"./VWindowItem-swqp9a2T.js";import"./group-8JIuoJiM.js";import"./lazy-RonyF57a.js";import"./VBtn-CgxPacH6.js";import"./border-DxkjDhO0.js";import"./elevation-HIVNgnQq.js";import"./rounded-ClCisKvx.js";import"./variant-CfiBIABN.js";import"./loader-BgFcNljJ.js";import"./VProgressLinear-r5tY0tfC.js";import"./anchor-CvqH9JUs.js";import"./position-BAtZm6P0.js";import"./router-xr1CfVad.js";import"./index-Deb6ziTb.js";import"./VDefaultsProvider-kvFsUXJ9.js";import"./VSlideGroup-DAUkZ3eS.js";import"./scopeId-B2G4rueF.js";import"./easing-DY7PVvcf.js";import"./VDialog-BEySGH5j.js";import"./VOverlay-CVwyCHaz.js";import"./dialog-transition-C7HzX9Vd.js";import"./FSBaseField-ChbcRiMv.js";import"./useRules-CfCmZpMj.js";import"./VTextField-RtN5gHgu.js";import"./VField-BiQu1JKb.js";import"./VLabel-De0wznIc.js";import"./index-C-jEX435.js";const et=V({name:"FSDialogMultiFormBody",components:{FSPagination:Me,FSFadeOut:h,FSButton:p,FSForm:E,FSCol:y,FSRow:g,FSSpan:k,FSTabs:Ae,FSTab:Pe,FSIcon:ee,FSWindow:He},props:{subtitle:{type:String,required:!1,default:null},width:{type:[Array,String,Number],required:!1,default:"auto"},variant:{type:String,required:!1,default:Ke.Submit},steps:{type:Number,required:!0},showCancelButton:{type:Boolean,required:!1,default:!0},cancelButtonPrependIcon:{type:String,required:!1,default:null},cancelButtonLabel:{type:String,required:!1,default:null},cancelButtonAppendIcon:{type:String,required:!1,default:null},cancelButtonVariant:{type:String,required:!1,default:"standard"},cancelButtonColor:{type:String,required:!1,default:v.Light},showSubmitButton:{type:Boolean,required:!1,default:!0},submitButtonPrependIcon:{type:String,required:!1,default:null},submitButtonLabel:{type:String,required:!1,default:null},submitButtonAppendIcon:{type:String,required:!1,default:null},submitButtonVariant:{type:String,required:!1,default:"full"},submitButtonColor:{type:String,required:!1,default:v.Primary},load:{type:Boolean,required:!1,default:!1},disabled:{type:Boolean,required:!1,default:!1},mode:{type:String,required:!1,default:Je.Pagination},tabsColor:{type:String,required:!1,default:v.Primary}},emits:["click:cancelButton","click:submitButton"],setup(e,{emit:t,slots:o}){const{isMobileSized:r}=Ne(),{$tr:i}=Le(),u=a(1),l=a(!1),d=a(Array.from({length:e.steps},()=>!1)),f=D=>!!o[D],z=F(()=>{const D={};for(let O=1;O<=e.steps;O++)D[`tab-${O}-icon`]=f(`tab-${O}-icon`);return D}),j=F(()=>`calc(100vh - 42px - ${48+(r.value?24:32)+24+(e.subtitle?(r.value?16:20)+8:0)+(e.steps>1?28:0)+(r.value?36:40)+24}px)`),Q=F(()=>u.value===1?e.cancelButtonLabel??i("ui.common.cancel","Cancel"):i("ui.common.back","Back")),G=F(()=>u.value===e.steps?e.submitButtonLabel??i("ui.common.validate","Validate"):i("ui.common.next","Next")),J=F(()=>u.value===e.steps?e.submitButtonVariant??"full":"standard");return{props:e,previousButtonLabel:Q,nextButtonVariant:J,nextButtonLabel:G,currentStep:u,ColorEnum:v,maxHeight:j,valids:d,valid:l,tabIconSlots:z,onPrevious:()=>{u.value>1?u.value--:t("click:cancelButton")},onSubmit:()=>{if(l.value)switch(u.value){case e.steps:t("click:submitButton");break;default:u.value++;break}}}}});function tt(e,t,o,r,i,u){return m(),c(y,{gap:"24px"},{default:n(()=>[e.props.mode==="pagination"?(m(),c(Me,{key:0,width:"calc(100% - 16px)",pages:e.props.steps,modelValue:e.currentStep-1},null,8,["pages","modelValue"])):e.props.mode==="tabs"?(m(),c(Ae,{key:1,tab:e.currentStep-1,color:e.props.tabsColor,"onUpdate:tab":t[0]||(t[0]=l=>e.currentStep=l+1)},{default:n(()=>[(m(!0),K(X,null,N(e.props.steps,(l,d)=>(m(),c(Pe,{key:d},{default:n(()=>[b(e.$slots,`tab-${d+1}`,{},()=>[s(g,null,{default:n(()=>[e.tabIconSlots[`tab-${d+1}-icon`]?(m(),c(ee,{key:0},{default:n(()=>[b(e.$slots,`tab-${d+1}-icon`)]),_:2},1024)):B("",!0),s(k,{font:d+1===e.currentStep?"text-button":"text-body"},{default:n(()=>[b(e.$slots,`tab-${d+1}-label`,{},()=>[Y(Z(e.$tr("ui.tabs.step.default","Step {0}",l)),1)])]),_:2},1032,["font"])]),_:2},1024)])]),_:2},1024))),128))]),_:3},8,["tab","color"])):B("",!0),s(He,{width:"100%",modelValue:e.currentStep-1},{default:n(()=>[(m(!0),K(X,null,N(e.props.steps,(l,d)=>(m(),c(E,{variant:e.props.variant,key:d,onSubmit:e.onSubmit,modelValue:e.valid,"onUpdate:modelValue":t[2]||(t[2]=f=>e.valid=f)},{default:n(()=>[s(y,{gap:"24px"},{default:n(()=>[s(h,{maxHeight:e.maxHeight},{default:n(()=>[b(e.$slots,`step-${l}`)]),_:2},1032,["maxHeight"]),s(g,null,{default:n(()=>[b(e.$slots,"left-footer"),s(g,{class:"fs-dialog-actions",align:"top-right",wrap:!1},{default:n(()=>[e.props.showCancelButton||e.currentStep>1?(m(),c(p,{key:0,prependIcon:e.props.cancelButtonPrependIcon,appendIcon:e.props.cancelButtonAppendIcon,variant:e.props.cancelButtonVariant,color:e.props.cancelButtonColor,label:e.previousButtonLabel,onClick:t[1]||(t[1]=f=>e.onPrevious())},null,8,["prependIcon","appendIcon","variant","color","label"])):B("",!0),e.props.showSubmitButton||e.currentStep<e.props.steps?(m(),c(p,{key:1,type:"submit",prependIcon:e.props.submitButtonPrependIcon,appendIcon:e.props.submitButtonAppendIcon,color:e.props.submitButtonColor,variant:e.nextButtonVariant,disabled:e.props.disabled,label:e.nextButtonLabel,load:e.props.load},null,8,["prependIcon","appendIcon","color","variant","disabled","label","load"])):B("",!0)]),_:1})]),_:3})]),_:2},1024)]),_:2},1032,["variant","onSubmit","modelValue"]))),128))]),_:3},8,["modelValue"])]),_:3})}const Ue=w(et,[["render",tt]]),lt=V({name:"FSDialogMultiForm",components:{FSDialogMultiFormBody:Ue,FSDialog:S},props:{title:{type:String,required:!1,default:null},subtitle:{type:String,required:!1,default:null},width:{type:[Array,String,Number],required:!1,default:"auto"},modelValue:{type:Boolean,required:!1,default:!1},steps:{type:Number,required:!0}},emits:["update:modelValue","click:submitButton"],setup(e){return{props:e}}});function at(e,t,o,r,i,u){return m(),c(S,U({subtitle:e.props.subtitle,title:e.props.title,width:e.props.width,modelValue:e.props.modelValue,"onUpdate:modelValue":t[2]||(t[2]=l=>e.$emit("update:modelValue",l))},e.$attrs),{body:n(()=>[s(Ue,U({subtitle:e.props.subtitle,steps:e.props.steps,"onClick:submitButton":t[0]||(t[0]=l=>e.$emit("click:submitButton")),"onClick:cancelButton":t[1]||(t[1]=l=>e.$emit("update:modelValue",!1))},e.$attrs),Ie({_:2},[N(e.$slots,(l,d)=>({name:d,fn:n(f=>[b(e.$slots,d,Te(Re(f)))])}))]),1040,["subtitle","steps"])]),_:3},16,["subtitle","title","width","modelValue"])}const Ee=w(lt,[["render",at]]),ot=V({name:"FSDialogFormBody",components:{FSFadeOut:h,FSButton:p,FSForm:E,FSCol:y,FSRow:g},props:{variant:{type:String,required:!1,default:"submit"},subtitle:{type:String,required:!1,default:null},showCancelButton:{type:Boolean,required:!1,default:!0},cancelButtonPrependIcon:{type:String,required:!1,default:null},cancelButtonLabel:{type:String,required:!1,default:null},cancelButtonAppendIcon:{type:String,required:!1,default:null},cancelButtonVariant:{type:String,required:!1,default:"standard"},cancelButtonColor:{type:String,required:!1,default:v.Light},showSubmitButton:{type:Boolean,required:!1,default:!0},submitButtonPrependIcon:{type:String,required:!1,default:null},submitButtonLabel:{type:String,required:!1,default:null},submitButtonAppendIcon:{type:String,required:!1,default:null},submitButtonVariant:{type:String,required:!1,default:"full"},submitButtonColor:{type:String,required:!1,default:v.Primary},validateButtonPrependIcon:{type:String,required:!1,default:null},validateButtonLabel:{type:String,required:!1,default:null},validateButtonAppendIcon:{type:String,required:!1,default:null},validateButtonVariant:{type:String,required:!1,default:"standard"},validateButtonColor:{type:String,required:!1,default:v.Light},validation:{type:Boolean,required:!1,default:!1},load:{type:Boolean,required:!1,default:!1},disabled:{type:Boolean,required:!1,default:!1}},emits:["click:cancelButton","click:submitButton","click:validateButton","update:isValidForm"],setup(e,{emit:t}){const{isMobileSized:o}=Ne(),{$tr:r}=Le(),i=a(null),u=a(null),l=F(()=>`calc(100vh - 42px - ${48+(o.value?24:32)+24+(e.subtitle?(o.value?16:20)+8:0)+(o.value?36:40)+24}px)`),d=F(()=>e.cancelButtonLabel??r("ui.common.cancel","Cancel")),f=F(()=>e.submitButtonLabel??r("ui.common.submit","Submit")),z=F(()=>e.validateButtonLabel??r("ui.common.validate","Validate")),j=()=>{i.value&&i.value.resetValidation()},Q=async()=>{if(i.value)return await i.value.validate()},G=()=>{u.value&&t("click:submitButton")},J=()=>{t("click:validateButton")};return je(()=>u.value,()=>{t("update:isValidForm",u.value)},{immediate:!0}),{props:e,resetFormValidation:j,validateLabel:z,validateForm:Q,isValidForm:u,cancelLabel:d,submitLabel:f,onValidate:J,ColorEnum:v,maxHeight:l,onSubmit:G,formRef:i}}});function nt(e,t,o,r,i,u){return e.props.validation?(m(),c(y,{key:1,gap:"24px"},{default:n(()=>[s(h,{maxHeight:e.maxHeight},{default:n(()=>[b(e.$slots,"validation")]),_:3},8,["maxHeight"]),s(g,null,{default:n(()=>[b(e.$slots,"left-footer"),s(g,{class:"fs-dialog-actions",align:"top-right",wrap:!1},{default:n(()=>[s(p,{prependIcon:e.props.validateButtonPrependIcon,appendIcon:e.props.validateButtonAppendIcon,variant:e.props.validateButtonVariant,color:e.props.validateButtonColor,label:e.validateLabel,onClick:e.onValidate},null,8,["prependIcon","appendIcon","variant","color","label","onClick"])]),_:1})]),_:3})]),_:3})):(m(),c(E,{key:0,ref:"formRef",variant:e.props.variant,onSubmit:e.onSubmit,modelValue:e.isValidForm,"onUpdate:modelValue":t[1]||(t[1]=l=>e.isValidForm=l)},{default:n(()=>[s(y,{gap:"24px"},{default:n(()=>[s(h,{maxHeight:e.maxHeight},{default:n(()=>[b(e.$slots,"body")]),_:3},8,["maxHeight"]),s(g,null,{default:n(()=>[b(e.$slots,"left-footer"),e.props.showCancelButton||e.props.showSubmitButton?(m(),c(g,{key:0,class:"fs-dialog-actions",align:"top-right",wrap:!1},{default:n(()=>[e.props.showCancelButton?(m(),c(p,{key:0,prependIcon:e.props.cancelButtonPrependIcon,appendIcon:e.props.cancelButtonAppendIcon,variant:e.props.cancelButtonVariant,color:e.props.cancelButtonColor,label:e.cancelLabel,onClick:t[0]||(t[0]=()=>e.$emit("click:cancelButton",!1))},null,8,["prependIcon","appendIcon","variant","color","label"])):B("",!0),e.props.showSubmitButton?(m(),c(p,{key:1,type:"submit",prependIcon:e.props.submitButtonPrependIcon,appendIcon:e.props.submitButtonAppendIcon,variant:e.props.submitButtonVariant,color:e.props.submitButtonColor,disabled:e.props.disabled,label:e.submitLabel,load:e.props.load},null,8,["prependIcon","appendIcon","variant","color","disabled","label","load"])):B("",!0)]),_:1})):B("",!0)]),_:3})]),_:3})]),_:3},8,["variant","onSubmit","modelValue"]))}const We=w(ot,[["render",nt]]),rt=V({name:"FSDialogForm",components:{FSDialogFormBody:We,FSDialog:S},props:{title:{type:String,required:!1,default:null},subtitle:{type:String,required:!1,default:null},modelValue:{type:Boolean,required:!1,default:!1},validation:{type:Boolean,required:!1,default:!1},width:{type:[Array,String,Number],required:!1,default:"auto"}},emits:["update:modelValue","click:validateButton","click:submitButton"],setup(e,{emit:t}){const o=a(null),r=a(!1);return{props:e,resetFormValidation:()=>{o.value&&o.value.resetFormValidation()},validateForm:async()=>{if(o.value)return await o.value.validateForm()},isValidForm:r,onValidate:()=>{t("click:validateButton"),t("update:modelValue",!1)},bodyRef:o,onClose:()=>{e.validation&&t("click:validateButton"),t("update:modelValue",!1)}}}});function it(e,t,o,r,i,u){return m(),c(S,U({subtitle:e.props.subtitle,title:e.props.title,width:e.props.width,modelValue:e.props.modelValue,"onUpdate:modelValue":e.onClose},e.$attrs),{body:n(()=>[s(We,U({ref:"bodyRef"},e.$attrs,{subtitle:e.props.subtitle,validation:e.props.validation,"onClick:cancelButton":t[0]||(t[0]=l=>e.$emit("update:modelValue",!1)),"onClick:submitButton":t[1]||(t[1]=l=>e.$emit("click:submitButton")),"onClick:validateButton":e.onValidate,"onUpdate:isValidForm":t[2]||(t[2]=l=>e.isValidForm=l)}),Ie({_:2},[N(e.$slots,(l,d)=>({name:d,fn:n(f=>[b(e.$slots,d,Te(Re(f)))])}))]),1040,["subtitle","validation","onClick:validateButton"])]),_:3},16,["subtitle","title","width","modelValue","onUpdate:modelValue"])}const C=w(rt,[["render",it]]),st=V({name:"DialogFormRef",components:{FSDialogForm:C,FSTranslateField:_,FSButton:p,FSText:x},setup(){const e=a(null),t=a(null),o=a(!1),r=a("");return{resetValidation:()=>{e.value&&e.value.resetFormValidation()},isValidForm:t,dialogRef:e,validate:async()=>{if(e.value){if(!(await e.value.validateForm()).valid)return;console.log("validated")}},value:o,label:r}}});function ut(e,t,o,r,i,u){return m(),K(X,null,[s(p,{color:"primary",label:"Manual validation dialog",onClick:t[0]||(t[0]=()=>e.value=!0)}),s(C,{ref:"dialogRef",width:"500px",title:"Manual validation dialog",modelValue:e.value,"onUpdate:modelValue":t[4]||(t[4]=l=>e.value=l),"onUpdate:isValidForm":t[5]||(t[5]=l=>e.isValidForm=l)},{body:n(()=>[s(_,{label:"Label 5",required:!0,rules:[l=>!!l||"Label is required"],modelValue:e.label,"onUpdate:modelValue":t[1]||(t[1]=l=>e.label=l)},null,8,["rules","modelValue"]),s(p,{label:"ValidateForm",onClick:t[2]||(t[2]=l=>e.validate())}),s(p,{label:"ResetFormValidation",onClick:t[3]||(t[3]=l=>e.resetValidation())}),s(x,null,{default:n(()=>[Y(" The current validity of the form is: "+Z(e.isValidForm==!0),1)]),_:1}),s(x,null,{default:n(()=>[Y(" The dialogRef is null : "+Z(e.dialogRef==null),1)]),_:1})]),_:1},8,["modelValue"])],64)}const dt=w(st,[["render",ut]]),hl={title:"Shared/Components/Dialog",component:S,tags:["autodocs"],argTypes:{...Ge([Ye],S),...Qe(S)}},$={render:e=>({components:{FSDialog:S},setup(){return{args:e}},template:`
      <FSDialog
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:!0,title:"Basic dialog",width:"500px"}},q={render:e=>({components:{FSDialogSubmit:Ze,FSSpan:k,FSButton:p},setup(){const t=a(!1);return{args:e,dialogOpen:t}},template:`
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
    `}),args:{width:"500px",title:"Form 1",showCancelButton:!0,showSubmitButton:!0}},L={render:e=>({components:{FSDialogForm:C,FSTextField:W,FSButton:p,FSRow:g},setup(){const t=a(!1),o=a("");return{args:e,dialogOpen:t,label:o}},template:`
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
    `}),args:{width:"500px",title:"Form 1",subtitle:"Fill the form"}},I={render:e=>({components:{FSDialogForm:C,FSTextField:W,FSSpan:k,FSButton:p},setup(){const t=a(!1),o=a(!1),r=a("");return{args:e,dialogOpen:t,validation:o,label:r}},template:`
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
    `}),args:{width:"500px",title:"Form with validation",subtitle:"Fill the form"}},T={render:e=>({components:{FSDialogForm:C,FSTranslateField:_,FSButton:p},setup(){const t=a(!1),o=a("");return{args:e,dialogOpen:t,label:o}},template:`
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
    `}),args:{width:"500px",title:"No buttons dialog",showCancelButton:!1,showSubmitButton:!1}},R={render:()=>({components:{DialogFormRef:dt},template:"<DialogFormRef />"})},M={render:e=>({components:{FSDialogMultiForm:Ee,FSTextField:W,FSButton:p},setup(){const t=a(!1),o=a(""),r=a(""),i=a("");return{args:e,dialogOpen:t,label1:o,label2:r,label3:i}},template:`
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
    `}),args:{width:"500px",title:"Form 1",subtitle:"3 pages form",showCancelButton:!0,showSubmitButton:!0,steps:3}},P={render:e=>({components:{FSDialogRemove:xe,FSButton:p,FSRow:g},setup(){const t=a(!1),o=a(!1),r=a(!1),i=a(!1),u=a(!1),l=a(!1);return{args:e,dialog1:t,removing1:o,dialog2:r,removing2:i,dialog3:u,removing3:l}},template:`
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
    `}),args:{}},A={render:e=>({components:{FSDialog:S,FSFadeOut:h,FSCard:Xe,FSCol:y,FSSpan:k,FSButton:p},setup(){const t=a(!1);return{args:e,dialogOpen:t}},template:`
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
    `}),args:{title:"Form 1",fullscreen:!0,width:"100%"}},H={render:e=>({components:{FSDialogMultiForm:Ee,FSTextField:W,FSButton:p,FSRow:g,FSSpan:k,FSIcon:ee,FSChip:_e},setup(){const t=a(!1),o=a(""),r=a(""),i=a("");return{args:e,dialogOpen:t,label1:o,label2:r,label3:i}},template:`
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
    `}),args:{width:"500px",title:"Form 1",subtitle:"3 pages form",showCancelButton:!0,showSubmitButton:!0,steps:3,mode:"tabs"}},kl=["Default","Submit","Form","FormWithValidation","FormNoButtons","FormRef","MultipleForm","Remove","FullScreen","TabsForm"];var te,le,ae;$.parameters={...$.parameters,docs:{...(te=$.parameters)==null?void 0:te.docs,source:{originalSource:`{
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
}`,...(ae=(le=$.parameters)==null?void 0:le.docs)==null?void 0:ae.source}}};var oe,ne,re;q.parameters={...q.parameters,docs:{...(oe=q.parameters)==null?void 0:oe.docs,source:{originalSource:`{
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
}`,...(re=(ne=q.parameters)==null?void 0:ne.docs)==null?void 0:re.source}}};var ie,se,ue;L.parameters={...L.parameters,docs:{...(ie=L.parameters)==null?void 0:ie.docs,source:{originalSource:`{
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
}`,...(ue=(se=L.parameters)==null?void 0:se.docs)==null?void 0:ue.source}}};var de,pe,me;I.parameters={...I.parameters,docs:{...(de=I.parameters)==null?void 0:de.docs,source:{originalSource:`{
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
}`,...(me=(pe=I.parameters)==null?void 0:pe.docs)==null?void 0:me.source}}};var ce,ge,be;T.parameters={...T.parameters,docs:{...(ce=T.parameters)==null?void 0:ce.docs,source:{originalSource:`{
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
}`,...(be=(ge=T.parameters)==null?void 0:ge.docs)==null?void 0:be.source}}};var fe,Fe,Se;R.parameters={...R.parameters,docs:{...(fe=R.parameters)==null?void 0:fe.docs,source:{originalSource:`{
  render: () => ({
    components: { DialogFormRef },
    template: \`<DialogFormRef />\`,
  }),
}`,...(Se=(Fe=R.parameters)==null?void 0:Fe.docs)==null?void 0:Se.source}}};var ve,Be,ye;M.parameters={...M.parameters,docs:{...(ve=M.parameters)==null?void 0:ve.docs,source:{originalSource:`{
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
}`,...(ye=(Be=M.parameters)==null?void 0:Be.docs)==null?void 0:ye.source}}};var he,ke,De;P.parameters={...P.parameters,docs:{...(he=P.parameters)==null?void 0:he.docs,source:{originalSource:`{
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
}`,...(De=(ke=P.parameters)==null?void 0:ke.docs)==null?void 0:De.source}}};var Ve,we,Ce;A.parameters={...A.parameters,docs:{...(Ve=A.parameters)==null?void 0:Ve.docs,source:{originalSource:`{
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
}`,...(Ce=(we=A.parameters)==null?void 0:we.docs)==null?void 0:Ce.source}}};var Oe,$e,qe;H.parameters={...H.parameters,docs:{...(Oe=H.parameters)==null?void 0:Oe.docs,source:{originalSource:`{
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
}`,...(qe=($e=H.parameters)==null?void 0:$e.docs)==null?void 0:qe.source}}};export{$ as Default,L as Form,T as FormNoButtons,R as FormRef,I as FormWithValidation,A as FullScreen,M as MultipleForm,P as Remove,q as Submit,H as TabsForm,kl as __namedExportsOrder,hl as default};
