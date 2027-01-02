import{ai as m,r as b,an as p,au as l,ao as c,aq as d,b as o,as as T,F as D,aC as N,av as F,aw as C,V as vn,c as bn,m as S,B as _,s as hn}from"./iframe-BNPwdpDM.js";import{_ as e}from"./FSButton-If7Tyrs8.js";import{C as gn,_ as Cn}from"./FSCard-DPHiPHiA.js";import{a as En,b as Rn}from"./properties-BMq2UD_t.js";import{C as i}from"./useColors-E_Q6oA-h.js";import{F as B}from"./FSCol-XFdQJ_Q2.js";import{_ as A}from"./FSButtonCheckbox-7rdmPMGw.js";import{_ as f}from"./FSRow-C7DTK866.js";import{_ as P}from"./FSIcon-jVq2Stqv.js";import{_ as M}from"./FSText-DeWK1YgR.js";import{_ as kn,b as In,a as wn}from"./FSButtonFileLabel-C3ebagZu.js";import{_ as yn,a as Ln}from"./FSButtonRemoveMini-Da71h6xY.js";import{_ as Vn}from"./FSButtonAddIcon-2VOPmID8.js";import{_ as Un}from"./FSButtonCancel-CI8959Sh.js";import{_ as Pn}from"./FSButtonCancelLabel-CnR2wigd.js";import{_ as Mn,a as Tn}from"./FSButtonRemove-CyGTNReR.js";import{_ as Dn}from"./FSButtonEditIcon-Ca94Fb9y.js";import{_ as Nn,a as An}from"./FSButtonNextIcon-DvxUUNiT.js";import{_ as zn}from"./FSButtonRemoveIcon-hFjERp6M.js";import{T as Wn,c as qn}from"./rules-fMR5rpGC.js";import{F as On}from"./FSCheckbox-CnCGcvLm.js";import{_ as Hn}from"./FSForm-EuUPriD1.js";import{F as Kn}from"./FSTagField-DB_FGfom.js";import{F as jn}from"./FSTextField-DppCt1gR.js";import{_ as v}from"./FSSpan-BkweY3rZ.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRouterLink-CAS2BZex.js";import"./attrs-MHE5gvkP.js";import"./VProgressCircular-I90Uds2h.js";import"./color-B_cOBvLL.js";import"./intersectionObserver-DbuePb3W.js";import"./size-CCpC8Yt6.js";import"./css-Cp3D1Kes.js";import"./useBreakpoints-eb6EQl02.js";import"./VIcon-0fn6ndsg.js";import"./useSlots-CDldhK88.js";import"./useTextFonts-DqeYydHx.js";import"./useFiles-D8xetHVt.js";import"./useAppAuthToken-DuBWOfJp.js";import"./base-CmdGny12.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-VLX0bg-c.js";import"./times-CqUFey1a.js";import"./useDateFormat-BXyvkYEW.js";import"./startOfDay-C4pDH4rb.js";import"./useRules-BaEZxeq_.js";import"./VCheckboxBtn-DxDKkZ8f.js";import"./VSelectionControl-Cc43_J2B.js";import"./density-DodmD8N_.js";import"./index-CW-9kUM4.js";import"./VLabel-BN-VgCSR.js";import"./VInput-VadDcZ20.js";import"./index-u4cVXQkS.js";import"./transition-cS2hT4Jz.js";import"./forwardRefs-C-GTDzx5.js";import"./FSTagGroup-CuFmc6wE.js";import"./FSSlideGroup-BjmCFoRA.js";import"./VSlideGroup-Bx_-m0Uy.js";import"./group-BzeQckm9.js";import"./VSlideGroupItem-Bv3I-MVg.js";import"./FSWrapGroup-DFAJC66A.js";import"./FSTag-Da97GnbK.js";import"./VBtn-BzQ9_tZh.js";import"./border-DXv5noI3.js";import"./elevation-BRAlpqDz.js";import"./rounded-BrsMGifT.js";import"./variant-C0YOlNu4.js";import"./loader-B8cja14h.js";import"./VProgressLinear-uamv-jB8.js";import"./location-DlS8qjy2.js";import"./anchor-BBlCQvvs.js";import"./position-BQ34b7QR.js";import"./router-CT941tmh.js";import"./VDefaultsProvider-BqwWm-1I.js";import"./FSBaseField-CB9ixHq7.js";import"./VTextField-DuYO7Ppd.js";import"./VField-DHfBhLTe.js";import"./easing-DY7PVvcf.js";import"./index-Bj9wjnnV.js";const Gn=m({name:"ButtonCheckbox",setup(){const n=b(!1),t=b(!1);return{ColorEnum:i,coloredChecked:t,checked:n}}});function Jn(n,t,a,u,r,s){return l(),c(B,null,{default:d(()=>[o(A,{label:n.$tr("ui.button-checkbox.default","Checkbox"),modelValue:n.checked,"onUpdate:modelValue":t[0]||(t[0]=$=>n.checked=$)},null,8,["label","modelValue"]),o(A,{label:n.$tr("ui.button-checkbox.colored","Checkbox colored"),color:n.ColorEnum.Success,modelValue:n.coloredChecked,"onUpdate:modelValue":t[1]||(t[1]=$=>n.coloredChecked=$)},null,8,["label","color","modelValue"])]),_:1})}const Yn=p(Gn,[["render",Jn]]),Qn=`<template>
  <FSCol>
    <FSButtonCheckbox
      :label="$tr('ui.button-checkbox.default', 'Checkbox')"
      v-model="checked"
    />
    <FSButtonCheckbox
      :label="$tr('ui.button-checkbox.colored', 'Checkbox colored')"
      :color="ColorEnum.Success"
      v-model="coloredChecked"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "ButtonCheckbox",
  setup() {
    const checked = ref(false);
    const coloredChecked = ref(false);

    return {
      ColorEnum,
      coloredChecked,
      checked
    };
  }
});
<\/script>
`,Xn=m({name:"ButtonColors",setup(){return{colors:[i.Light,i.Dark,i.Primary,i.Warning,i.Error,i.Success]}}});function Zn(n,t,a,u,r,s){return l(),c(B,null,{default:d(()=>[o(f,null,{default:d(()=>[(l(!0),T(D,null,N(n.colors,$=>(l(),c(e,{icon:"mdi-pencil",key:$,label:$,color:$},null,8,["label","color"]))),128))]),_:1}),o(f,null,{default:d(()=>[(l(!0),T(D,null,N(n.colors,$=>(l(),c(e,{icon:"mdi-pencil",variant:"full",key:$,label:$,color:$},null,8,["label","color"]))),128))]),_:1})]),_:1})}const xn=p(Xn,[["render",Zn]]),no=`<template>
  <FSCol>
    <FSRow>
      <FSButton
        v-for="color in colors"
        icon="mdi-pencil"
        :key="color"
        :label="color"
        :color="color"
      />
    </FSRow>
    <FSRow>
      <FSButton
        v-for="color in colors"
        icon="mdi-pencil"
        variant="full"
        :key="color"
        :label="color"
        :color="color"
      />
    </FSRow>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "ButtonColors",
  setup() {
    const colors = [ColorEnum.Light, ColorEnum.Dark, ColorEnum.Primary, ColorEnum.Warning, ColorEnum.Error, ColorEnum.Success];

    return {
      colors
    };
  }
});
<\/script>
`,oo=m({name:"ButtonContentVariant",setup(){return{CardVariants:gn,ColorEnum:i}}});function eo(n,t,a,u,r,s){return l(),c(Cn,{padding:"12px",variant:n.CardVariants.Standard,color:n.ColorEnum.Primary},{default:d(({contentVariant:$})=>[o(f,{align:"center-center"},{default:d(()=>[o(P,{color:n.ColorEnum.Success,variant:$},{default:d(()=>[...t[0]||(t[0]=[F(" mdi-plus-circle-outline ",-1)])]),_:1},8,["color","variant"]),o(M,{color:n.ColorEnum.Warning,variant:$},{default:d(()=>[F(C(n.$tr("ui.common.create","Create")),1)]),_:1},8,["color","variant"])]),_:2},1024)]),_:1},8,["variant","color"])}const to=p(oo,[["render",eo]]),ro=`<template>
  <FSCard
    padding="12px"
    :variant="CardVariants.Standard"
    :color="ColorEnum.Primary"
  >
    <template
      #default="{ contentVariant }"
    >
      <FSRow
        align="center-center"
      >
        <FSIcon
          :color="ColorEnum.Success"
          :variant="contentVariant"
        >
          mdi-plus-circle-outline
        </FSIcon>
        <FSText
          :color="ColorEnum.Warning"
          :variant="contentVariant"
        >
          {{ $tr("ui.common.create", "Create") }}
        </FSText>
      </FSRow>
    </template>
  </FSCard>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import { CardVariants, ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "ButtonContentVariant",
  setup() {
    return {
      CardVariants,
      ColorEnum
    };
  }
});
<\/script>
`,ao=m({name:"ButtonCustomSize",setup(){return{ColorEnum:i}}});function lo(n,t,a,u,r,s){return l(),c(B,{width:"200px"},{default:d(()=>[o(e,{variant:"full",width:"100%",label:n.$tr("ui.button-custom-size.long-label","A button with a long label that wraps"),color:n.ColorEnum.Primary},null,8,["label","color"]),o(e,{icon:"mdi-delete",direction:"column",height:"200px",width:"100%",variant:"full",label:n.$tr("ui.common.remove","Remove"),color:n.ColorEnum.Error},null,8,["label","color"])]),_:1})}const uo=p(ao,[["render",lo]]),co=`<template>
  <FSCol
    width="200px"
  >
    <FSButton
      variant="full"
      width="100%"
      :label="$tr('ui.button-custom-size.long-label', 'A button with a long label that wraps')"
      :color="ColorEnum.Primary"
    />
    <FSButton
      icon="mdi-delete"
      direction="column"
      height="200px"
      width="100%"
      variant="full"
      :label="$tr('ui.common.remove', 'Remove')"
      :color="ColorEnum.Error"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "ButtonCustomSize",
  setup() {
    return {
      ColorEnum
    };
  }
});
<\/script>
`,io=m({name:"ButtonFile",setup(){const{$tr:n}=vn(),t=b(null);return{fileName:bn(()=>{var r;return((r=t.value)==null?void 0:r.name)??n("ui.common.none","None")}),onUpload:r=>{t.value=r}}}});function so(n,t,a,u,r,s){return l(),c(B,null,{default:d(()=>[o(f,{align:"center-left"},{default:d(()=>[o(kn,{readFile:!1,"onUpdate:modelValue":n.onUpload},null,8,["onUpdate:modelValue"]),o(M,null,{default:d(()=>[F(C(n.$tr("ui.button-file.uploaded-file","Uploaded file: {0}",n.fileName)),1)]),_:1})]),_:1}),o(f,null,{default:d(()=>[o(In,{readFile:!1,"onUpdate:modelValue":n.onUpload},null,8,["onUpdate:modelValue"]),o(yn,{readFile:!1,"onUpdate:modelValue":n.onUpload},null,8,["onUpdate:modelValue"]),o(wn,{readFile:!1,"onUpdate:modelValue":n.onUpload},null,8,["onUpdate:modelValue"])]),_:1})]),_:1})}const mo=p(io,[["render",so]]),po=`<template>
  <FSCol>
    <FSRow
      align="center-left"
    >
      <FSButtonFile
        :readFile="false"
        @update:modelValue="onUpload"
      />
      <FSText>
        {{ $tr("ui.button-file.uploaded-file", "Uploaded file: {0}", fileName) }}
      </FSText>
    </FSRow>
    <FSRow>
      <FSButtonFileLabel
        :readFile="false"
        @update:modelValue="onUpload"
      />
      <FSButtonFileMini
        :readFile="false"
        @update:modelValue="onUpload"
      />
      <FSButtonFileIcon
        :readFile="false"
        @update:modelValue="onUpload"
      />
    </FSRow>
  </FSCol>
</template>

<script lang="ts">
import { computed, defineComponent, ref } from "vue";

import { useTranslations } from "@dative-gpi/bones-ui/composables";

export default defineComponent({
  name: "ButtonFile",
  setup() {
    const { $tr } = useTranslations();

    const file = ref<File | null>(null);

    const fileName = computed((): string => file.value?.name ?? $tr("ui.common.none", "None"));

    const onUpload = (value: File): void => {
      file.value = value;
    };

    return {
      fileName,
      onUpload
    };
  }
});
<\/script>
`,So=m({name:"ButtonLinks"});function $o(n,t,a,u,r,s){return l(),c(B,null,{default:d(()=>[o(e,{label:n.$tr("ui.button-links.route","Using a route"),to:{name:"Home",params:{deviceId:"1"},query:{search:"Device"}}},null,8,["label"]),o(e,{href:"https://www.google.fr",label:n.$tr("ui.button-links.url","Using an URL")},null,8,["label"]),o(e,{href:"https://www.google.fr",icon:"mdi-google",variant:"icon"})]),_:1})}const fo=p(So,[["render",$o]]),Fo=`<template>
  <FSCol>
    <FSButton
      :label="$tr('ui.button-links.route', 'Using a route')"
      :to="{ name: 'Home', params: { deviceId: '1' }, query: { search: 'Device' } }"
    />
    <FSButton
      href="https://www.google.fr"
      :label="$tr('ui.button-links.url', 'Using an URL')"
    />
    <FSButton
      href="https://www.google.fr"
      icon="mdi-google"
      variant="icon"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "ButtonLinks"
});
<\/script>
`,_o=m({name:"ButtonPredefined"}),Bo=m({name:"FSButtonAdd",components:{FSButton:e},setup(){return{ColorEnum:i}}});function bo(n,t,a,u,r,s){return l(),c(e,S({prependIcon:"mdi-plus-circle-outline",label:n.$tr("ui.common.add","Add"),color:n.ColorEnum.Primary},n.$attrs),null,16,["label","color"])}const Co=p(Bo,[["render",bo]]),vo=m({name:"FSButtonAddLabel",components:{FSButton:e},setup(){return{ColorEnum:i}}});function ho(n,t,a,u,r,s){return l(),c(e,S({label:n.$tr("ui.common.add","Add"),color:n.ColorEnum.Primary},n.$attrs),null,16,["label","color"])}const go=p(vo,[["render",ho]]),Eo=m({name:"FSButtonAddMini",components:{FSButton:e},setup(){return{ColorEnum:i}}});function Ro(n,t,a,u,r,s){return l(),c(e,S({prependIcon:"mdi-plus-circle-outline",color:n.ColorEnum.Primary},n.$attrs),null,16,["color"])}const ko=p(Eo,[["render",Ro]]),Io=m({name:"FSButtonCancelIcon",components:{FSButton:e},setup(){return{ColorEnum:i}}});function wo(n,t,a,u,r,s){return l(),c(e,S({icon:"mdi-cancel",variant:"icon",color:n.ColorEnum.Light},n.$attrs),null,16,["color"])}const yo=p(Io,[["render",wo]]),Lo=m({name:"FSButtonCancelMini",components:{FSButton:e},setup(){return{ColorEnum:i}}});function Vo(n,t,a,u,r,s){return l(),c(e,S({prependIcon:"mdi-cancel",color:n.ColorEnum.Light},n.$attrs),null,16,["color"])}const Uo=p(Lo,[["render",Vo]]),Po=m({name:"FSButtonDuplicate",components:{FSButton:e},setup(){return{ColorEnum:i}}});function Mo(n,t,a,u,r,s){return l(),c(e,S({prependIcon:"mdi-content-copy",label:n.$tr("ui.common.duplicate","Duplicate"),color:n.ColorEnum.Light},n.$attrs),null,16,["label","color"])}const To=p(Po,[["render",Mo]]),Do=m({name:"FSButtonDuplicateIcon",components:{FSButton:e},setup(){return{ColorEnum:i}}});function No(n,t,a,u,r,s){return l(),c(e,S({icon:"mdi-content-copy",variant:"icon",color:n.ColorEnum.Light},n.$attrs),null,16,["color"])}const Ao=p(Do,[["render",No]]),zo=m({name:"FSButtonDuplicateLabel",components:{FSButton:e},setup(){return{ColorEnum:i}}});function Wo(n,t,a,u,r,s){return l(),c(e,S({label:n.$tr("ui.common.duplicate","Duplicate"),color:n.ColorEnum.Light},n.$attrs),null,16,["label","color"])}const qo=p(zo,[["render",Wo]]),Oo=m({name:"FSButtonDuplicateMini",components:{FSButton:e},setup(){return{ColorEnum:i}}});function Ho(n,t,a,u,r,s){return l(),c(e,S({prependIcon:"mdi-content-copy",color:n.ColorEnum.Light},n.$attrs),null,16,["color"])}const Ko=p(Oo,[["render",Ho]]),jo=m({name:"FSButtonEditLabel",components:{FSButton:e},setup(){return{ColorEnum:i}}});function Go(n,t,a,u,r,s){return l(),c(e,S({label:n.$tr("ui.common.edit","Edit"),color:n.ColorEnum.Light},n.$attrs),null,16,["label","color"])}const Jo=p(jo,[["render",Go]]),Yo=m({name:"FSButtonEditMini",components:{FSButton:e},setup(){return{ColorEnum:i}}});function Qo(n,t,a,u,r,s){return l(),c(e,S({prependIcon:"mdi-pencil-outline",color:n.ColorEnum.Light},n.$attrs),null,16,["color"])}const Xo=p(Yo,[["render",Qo]]),Zo=m({name:"FSButtonNext",components:{FSButton:e},setup(){return{ColorEnum:i}}});function xo(n,t,a,u,r,s){return l(),c(e,S({appendIcon:"mdi-chevron-right",label:n.$tr("ui.common.next","Next"),color:n.ColorEnum.Primary},n.$attrs),null,16,["label","color"])}const ne=p(Zo,[["render",xo]]),oe=m({name:"FSButtonNextLabel",components:{FSButton:e},setup(){return{ColorEnum:i}}});function ee(n,t,a,u,r,s){return l(),c(e,S({label:n.$tr("ui.common.next","Next"),color:n.ColorEnum.Primary},n.$attrs),null,16,["label","color"])}const te=p(oe,[["render",ee]]),re=m({name:"FSButtonNextMini",components:{FSButton:e},setup(){return{ColorEnum:i}}});function ae(n,t,a,u,r,s){return l(),c(e,S({prependIcon:"mdi-chevron-right",color:n.ColorEnum.Primary},n.$attrs),null,16,["color"])}const le=p(re,[["render",ae]]),ue=m({name:"FSButtonPrevious",components:{FSButton:e},setup(){return{ColorEnum:i}}});function ce(n,t,a,u,r,s){return l(),c(e,S({prependIcon:"mdi-chevron-left",label:n.$tr("ui.common.previous","Previous"),color:n.ColorEnum.Primary},n.$attrs),null,16,["label","color"])}const ie=p(ue,[["render",ce]]),se=m({name:"FSButtonPreviousLabel",components:{FSButton:e},setup(){return{ColorEnum:i}}});function me(n,t,a,u,r,s){return l(),c(e,S({label:n.$tr("ui.common.previous","Previous"),color:n.ColorEnum.Primary},n.$attrs),null,16,["label","color"])}const pe=p(se,[["render",me]]),de=m({name:"FSButtonPreviousMini",components:{FSButton:e},setup(){return{ColorEnum:i}}});function Se(n,t,a,u,r,s){return l(),c(e,S({prependIcon:"mdi-chevron-left",color:n.ColorEnum.Primary},n.$attrs),null,16,["color"])}const $e=p(de,[["render",Se]]),fe=m({name:"FSButtonRedo",components:{FSButton:e},setup(){return{ColorEnum:i}}});function Fe(n,t,a,u,r,s){return l(),c(e,S({prependIcon:"mdi-redo-variant",label:n.$tr("ui.common.redo","Redo"),color:n.ColorEnum.Light},n.$attrs),null,16,["label","color"])}const _e=p(fe,[["render",Fe]]),Be=m({name:"FSButtonRedoIcon",components:{FSButton:e},setup(){return{ColorEnum:i}}});function be(n,t,a,u,r,s){return l(),c(e,S({icon:"mdi-redo-variant",variant:"icon",color:n.ColorEnum.Light},n.$attrs),null,16,["color"])}const Ce=p(Be,[["render",be]]),ve=m({name:"FSButtonRedoLabel",components:{FSButton:e},setup(){return{ColorEnum:i}}});function he(n,t,a,u,r,s){return l(),c(e,S({label:n.$tr("ui.common.redo","Redo"),color:n.ColorEnum.Light},n.$attrs),null,16,["label","color"])}const ge=p(ve,[["render",he]]),Ee=m({name:"FSButtonRedoMini",components:{FSButton:e},setup(){return{ColorEnum:i}}});function Re(n,t,a,u,r,s){return l(),c(e,S({prependIcon:"mdi-redo-variant",color:n.ColorEnum.Light},n.$attrs),null,16,["color"])}const ke=p(Ee,[["render",Re]]),Ie=m({name:"FSButtonRemoveLabel",components:{FSButton:e},setup(){return{ColorEnum:i}}});function we(n,t,a,u,r,s){return l(),c(e,S({label:n.$tr("ui.common.remove","Remove"),color:n.ColorEnum.Error},n.$attrs),null,16,["label","color"])}const ye=p(Ie,[["render",we]]),Le=m({name:"FSButtonSave",components:{FSButton:e},setup(){return{ColorEnum:i}}});function Ve(n,t,a,u,r,s){return l(),c(e,S({prependIcon:"mdi-content-save-outline",label:n.$tr("ui.common.save","Save"),color:n.ColorEnum.Primary},n.$attrs),null,16,["label","color"])}const Ue=p(Le,[["render",Ve]]),Pe=m({name:"FSButtonSaveIcon",components:{FSButton:e},setup(){return{ColorEnum:i}}});function Me(n,t,a,u,r,s){return l(),c(e,S({icon:"mdi-content-save-outline",variant:"icon",color:n.ColorEnum.Primary},n.$attrs),null,16,["color"])}const Te=p(Pe,[["render",Me]]),De=m({name:"FSButtonSaveLabel",components:{FSButton:e},setup(){return{ColorEnum:i}}});function Ne(n,t,a,u,r,s){return l(),c(e,S({label:n.$tr("ui.common.save","Save"),color:n.ColorEnum.Primary},n.$attrs),null,16,["label","color"])}const Ae=p(De,[["render",Ne]]),ze=m({name:"FSButtonSaveMini",components:{FSButton:e},setup(){return{ColorEnum:i}}});function We(n,t,a,u,r,s){return l(),c(e,S({prependIcon:"mdi-content-save-outline",color:n.ColorEnum.Primary},n.$attrs),null,16,["color"])}const qe=p(ze,[["render",We]]),Oe=m({name:"FSButtonSearch",components:{FSButton:e},setup(){return{ColorEnum:i}}});function He(n,t,a,u,r,s){return l(),c(e,S({prependIcon:"mdi-magnify",label:n.$tr("ui.common.search","Search"),color:n.ColorEnum.Primary},n.$attrs),null,16,["label","color"])}const Ke=p(Oe,[["render",He]]),je=m({name:"FSButtonSearchIcon",components:{FSButton:e},setup(){return{ColorEnum:i}}});function Ge(n,t,a,u,r,s){return l(),c(e,S({icon:"mdi-magnify",variant:"icon",color:n.ColorEnum.Primary},n.$attrs),null,16,["color"])}const Je=p(je,[["render",Ge]]),Ye=m({name:"FSButtonSearchLabel",components:{FSButton:e},setup(){return{ColorEnum:i}}});function Qe(n,t,a,u,r,s){return l(),c(e,S({label:n.$tr("ui.common.search","Search"),color:n.ColorEnum.Primary},n.$attrs),null,16,["label","color"])}const Xe=p(Ye,[["render",Qe]]),Ze=m({name:"FSButtonSearchMini",components:{FSButton:e},setup(){return{ColorEnum:i}}});function xe(n,t,a,u,r,s){return l(),c(e,S({prependIcon:"mdi-magnify",color:n.ColorEnum.Primary},n.$attrs),null,16,["color"])}const nt=p(Ze,[["render",xe]]),ot=m({name:"FSButtonUndo",components:{FSButton:e},setup(){return{ColorEnum:i}}});function et(n,t,a,u,r,s){return l(),c(e,S({prependIcon:"mdi-undo-variant",label:n.$tr("ui.common.undo","Undo"),color:n.ColorEnum.Light},n.$attrs),null,16,["label","color"])}const tt=p(ot,[["render",et]]),rt=m({name:"FSButtonUndoIcon",components:{FSButton:e},setup(){return{ColorEnum:i}}});function at(n,t,a,u,r,s){return l(),c(e,S({icon:"mdi-undo-variant",variant:"icon",color:n.ColorEnum.Light},n.$attrs),null,16,["color"])}const lt=p(rt,[["render",at]]),ut=m({name:"FSButtonUndoLabel",components:{FSButton:e},setup(){return{ColorEnum:i}}});function ct(n,t,a,u,r,s){return l(),c(e,S({label:n.$tr("ui.common.undo","Undo"),color:n.ColorEnum.Light},n.$attrs),null,16,["label","color"])}const it=p(ut,[["render",ct]]),st=m({name:"FSButtonUndoMini",components:{FSButton:e},setup(){return{ColorEnum:i}}});function mt(n,t,a,u,r,s){return l(),c(e,S({prependIcon:"mdi-undo-variant",color:n.ColorEnum.Light},n.$attrs),null,16,["color"])}const pt=p(st,[["render",mt]]),dt=m({name:"FSButtonUpdate",components:{FSButton:e},setup(){return{ColorEnum:i}}});function St(n,t,a,u,r,s){return l(),c(e,S({prependIcon:"mdi-pencil-outline",label:n.$tr("ui.common.update","Update"),color:n.ColorEnum.Primary},n.$attrs),null,16,["label","color"])}const $t=p(dt,[["render",St]]),ft=m({name:"FSButtonUpdateIcon",components:{FSButton:e},setup(){return{ColorEnum:i}}});function Ft(n,t,a,u,r,s){return l(),c(e,S({icon:"mdi-pencil-outline",variant:"icon",color:n.ColorEnum.Primary},n.$attrs),null,16,["color"])}const _t=p(ft,[["render",Ft]]),Bt=m({name:"FSButtonUpdateLabel",components:{FSButton:e},setup(){return{ColorEnum:i}}});function bt(n,t,a,u,r,s){return l(),c(e,S({label:n.$tr("ui.common.update","Update"),color:n.ColorEnum.Primary},n.$attrs),null,16,["label","color"])}const Ct=p(Bt,[["render",bt]]),vt=m({name:"FSButtonUpdateMini",components:{FSButton:e},setup(){return{ColorEnum:i}}});function ht(n,t,a,u,r,s){return l(),c(e,S({prependIcon:"mdi-pencil-outline",color:n.ColorEnum.Primary},n.$attrs),null,16,["color"])}const gt=p(vt,[["render",ht]]),Et=m({name:"FSButtonValidate",components:{FSButton:e},setup(){return{ColorEnum:i}}});function Rt(n,t,a,u,r,s){return l(),c(e,S({prependIcon:"mdi-check",label:n.$tr("ui.common.validate","Validate"),color:n.ColorEnum.Primary},n.$attrs),null,16,["label","color"])}const kt=p(Et,[["render",Rt]]),It=m({name:"FSButtonValidateIcon",components:{FSButton:e},setup(){return{ColorEnum:i}}});function wt(n,t,a,u,r,s){return l(),c(e,S({icon:"mdi-check",variant:"icon",color:n.ColorEnum.Primary},n.$attrs),null,16,["color"])}const yt=p(It,[["render",wt]]),Lt=m({name:"FSButtonValidateLabel",components:{FSButton:e},setup(){return{ColorEnum:i}}});function Vt(n,t,a,u,r,s){return l(),c(e,S({label:n.$tr("ui.common.validate","Validate"),color:n.ColorEnum.Primary},n.$attrs),null,16,["label","color"])}const Ut=p(Lt,[["render",Vt]]),Pt=m({name:"FSButtonValidateMini",components:{FSButton:e},setup(){return{ColorEnum:i}}});function Mt(n,t,a,u,r,s){return l(),c(e,S({prependIcon:"mdi-check",color:n.ColorEnum.Primary},n.$attrs),null,16,["color"])}const Tt=p(Pt,[["render",Mt]]);function Dt(n,t,a,u,r,s){return l(),c(B,null,{default:d(()=>[o(f,null,{default:d(()=>[o(Co),o(go),o(ko),o(Vn)]),_:1}),o(f,null,{default:d(()=>[o(Un),o(Pn),o(Uo),o(yo)]),_:1}),o(f,null,{default:d(()=>[o(To),o(qo),o(Ko),o(Ao)]),_:1}),o(f,null,{default:d(()=>[o(Mn),o(Jo),o(Xo),o(Dn)]),_:1}),o(f,null,{default:d(()=>[o(ne),o(te),o(le),o(Nn)]),_:1}),o(f,null,{default:d(()=>[o(ie),o(pe),o($e),o(An)]),_:1}),o(f,null,{default:d(()=>[o(_e),o(ge),o(ke),o(Ce)]),_:1}),o(f,null,{default:d(()=>[o(Tn),o(ye),o(Ln),o(zn)]),_:1}),o(f,null,{default:d(()=>[o(Ue),o(Ae),o(qe),o(Te)]),_:1}),o(f,null,{default:d(()=>[o(Ke),o(Xe),o(nt),o(Je)]),_:1}),o(f,null,{default:d(()=>[o(tt),o(it),o(pt),o(lt)]),_:1}),o(f,null,{default:d(()=>[o($t),o(Ct),o(gt),o(_t)]),_:1}),o(f,null,{default:d(()=>[o(kt),o(Ut),o(Tt),o(yt)]),_:1})]),_:1})}const Nt=p(_o,[["render",Dt]]),At=`<template>
  <FSCol>
    <FSRow>
      <FSButtonAdd />
      <FSButtonAddLabel />
      <FSButtonAddMini />
      <FSButtonAddIcon />
    </FSRow>
    <FSRow>
      <FSButtonCancel />
      <FSButtonCancelLabel />
      <FSButtonCancelMini />
      <FSButtonCancelIcon />
    </FSRow>
    <FSRow>
      <FSButtonDuplicate />
      <FSButtonDuplicateLabel />
      <FSButtonDuplicateMini />
      <FSButtonDuplicateIcon />
    </FSRow>
    <FSRow>
      <FSButtonEdit />
      <FSButtonEditLabel />
      <FSButtonEditMini />
      <FSButtonEditIcon />
    </FSRow>
    <FSRow>
      <FSButtonNext />
      <FSButtonNextLabel />
      <FSButtonNextMini />
      <FSButtonNextIcon />
    </FSRow>
    <FSRow>
      <FSButtonPrevious />
      <FSButtonPreviousLabel />
      <FSButtonPreviousMini />
      <FSButtonPreviousIcon />
    </FSRow>
    <FSRow>
      <FSButtonRedo />
      <FSButtonRedoLabel />
      <FSButtonRedoMini />
      <FSButtonRedoIcon />
    </FSRow>
    <FSRow>
      <FSButtonRemove />
      <FSButtonRemoveLabel />
      <FSButtonRemoveMini />
      <FSButtonRemoveIcon />
    </FSRow>
    <FSRow>
      <FSButtonSave />
      <FSButtonSaveLabel />
      <FSButtonSaveMini />
      <FSButtonSaveIcon />
    </FSRow>
    <FSRow>
      <FSButtonSearch />
      <FSButtonSearchLabel />
      <FSButtonSearchMini />
      <FSButtonSearchIcon />
    </FSRow>
    <FSRow>
      <FSButtonUndo />
      <FSButtonUndoLabel />
      <FSButtonUndoMini />
      <FSButtonUndoIcon />
    </FSRow>
    <FSRow>
      <FSButtonUpdate />
      <FSButtonUpdateLabel />
      <FSButtonUpdateMini />
      <FSButtonUpdateIcon />
    </FSRow>
    <FSRow>
      <FSButtonValidate />
      <FSButtonValidateLabel />
      <FSButtonValidateMini />
      <FSButtonValidateIcon />
    </FSRow>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "ButtonPredefined"
});
<\/script>
`,zt=m({name:"ButtonSubmitForm",setup(){const n=b(!1),t=b(""),a=b(!1),u=b([]),r=bn(()=>n.value.toString());return{ToggleRules:qn,TextRules:Wn,checked:a,validity:r,valid:n,text:t,tags:u,onClear:()=>{t.value="",a.value=!1,u.value=[]}}}});function Wt(n,t,a,u,r,s){return l(),c(Hn,{variant:"submit",modelValue:n.valid,"onUpdate:modelValue":t[3]||(t[3]=$=>n.valid=$)},{default:d(()=>[o(B,null,{default:d(()=>[o(M,null,{default:d(()=>[F(C(n.$tr("ui.button-submit-form.validity","Form validity: {0}",n.validity)),1)]),_:1}),o(jn,{hideHeader:!1,rules:[n.TextRules.required()],modelValue:n.text,"onUpdate:modelValue":t[0]||(t[0]=$=>n.text=$)},null,8,["rules","modelValue"]),o(On,{label:n.$tr("ui.button-submit-form.check","Please check this checkbox"),description:n.$tr("ui.button-submit-form.check-description","This checkbox is mandatory"),rules:[n.ToggleRules.required()],modelValue:n.checked,"onUpdate:modelValue":t[1]||(t[1]=$=>n.checked=$)},null,8,["label","description","rules","modelValue"]),o(Kn,{label:n.$tr("ui.common.tags","Tags"),modelValue:n.tags,"onUpdate:modelValue":t[2]||(t[2]=$=>n.tags=$)},null,8,["label","modelValue"]),o(f,null,{default:d(()=>[o(e,{type:"submit",label:n.$tr("ui.button-submit-form.submit","Submit form")},null,8,["label"]),o(e,{label:n.$tr("ui.button-submit-form.clear","Clear form"),onClick:n.onClear},null,8,["label","onClick"])]),_:1})]),_:1})]),_:1},8,["modelValue"])}const qt=p(zt,[["render",Wt]]),Ot=`<template>
  <FSForm
    variant="submit"
    v-model="valid"
  >
    <FSCol>
      <FSText>
        {{ $tr("ui.button-submit-form.validity", "Form validity: {0}", validity) }}
      </FSText>
      <FSTextField
        :hideHeader="false"
        :rules="[TextRules.required()]"
        v-model="text"
      />
      <FSCheckbox
        :label="$tr('ui.button-submit-form.check', 'Please check this checkbox')"
        :description="$tr('ui.button-submit-form.check-description', 'This checkbox is mandatory')"
        :rules="[ToggleRules.required()]"
        v-model="checked"
      />
      <FSTagField
        :label="$tr('ui.common.tags', 'Tags')"
        v-model="tags"
      />
      <FSRow>
        <FSButton
          type="submit"
          :label="$tr('ui.button-submit-form.submit', 'Submit form')"
        />
        <FSButton
          :label="$tr('ui.button-submit-form.clear', 'Clear form')"
          @click="onClear"
        />
      </FSRow>
    </FSCol>
  </FSForm>
</template>

<script lang="ts">
import { computed, defineComponent, ref } from "vue";

import { TextRules, ToggleRules } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "ButtonSubmitForm",
  setup() {
    const valid = ref(false);
    const text = ref("");
    const checked = ref(false);
    const tags = ref<string[]>([]);

    const validity = computed((): string => valid.value.toString());

    const onClear = (): void => {
      text.value = "";
      checked.value = false;
      tags.value = [];
    };

    return {
      ToggleRules,
      TextRules,
      checked,
      validity,
      valid,
      text,
      tags,
      onClear
    };
  }
});
<\/script>
`,Ht=m({name:"ButtonVariations",setup(){return{ColorEnum:i}}});function Kt(n,t,a,u,r,s){return l(),c(B,null,{default:d(()=>[o(f,null,{default:d(()=>[o(e,{color:n.ColorEnum.Primary},{prepend:d(()=>[o(P,{size:"l"},{default:d(()=>[...t[0]||(t[0]=[F(" mdi-plus-circle-outline ",-1)])]),_:1})]),default:d(()=>[o(v,null,{default:d(()=>[F(C(n.$tr("ui.common.create","Create")),1)]),_:1})]),_:1},8,["color"]),o(e,{color:n.ColorEnum.Warning},{default:d(()=>[o(v,null,{default:d(()=>[F(C(n.$tr("ui.common.enable","Enable")),1)]),_:1})]),_:1},8,["color"]),o(e,{color:n.ColorEnum.Error},{append:d(()=>[o(P,{size:"l"},{default:d(()=>[...t[1]||(t[1]=[F(" mdi-minus-circle-outline ",-1)])]),_:1})]),default:d(()=>[o(v,null,{default:d(()=>[F(C(n.$tr("ui.common.remove","Remove")),1)]),_:1})]),_:1},8,["color"]),o(e,{color:n.ColorEnum.Success},{prepend:d(()=>[o(P,{size:"l"},{default:d(()=>[...t[2]||(t[2]=[F(" mdi-pencil ",-1)])]),_:1})]),_:1},8,["color"]),o(e,{disabled:!0},{default:d(()=>[o(v,null,{default:d(()=>[F(C(n.$tr("ui.common.disabled","Disabled")),1)]),_:1})]),_:1})]),_:1}),o(f,null,{default:d(()=>[o(e,{prependIcon:"mdi-plus-circle-outline",variant:"full",label:n.$tr("ui.common.create","Create"),color:n.ColorEnum.Primary},null,8,["label","color"]),o(e,{variant:"full",label:n.$tr("ui.common.enable","Enable"),color:n.ColorEnum.Warning},null,8,["label","color"]),o(e,{appendIcon:"mdi-minus-circle-outline",variant:"full",label:n.$tr("ui.common.remove","Remove"),color:n.ColorEnum.Error},null,8,["label","color"]),o(e,{prependIcon:"mdi-pencil",variant:"full",color:n.ColorEnum.Success},null,8,["color"]),o(e,{variant:"full",label:n.$tr("ui.common.disabled","Disabled"),disabled:!0},null,8,["label"])]),_:1}),o(f,null,{default:d(()=>[o(e,{icon:"mdi-plus-circle-outline",variant:"icon",color:n.ColorEnum.Primary},null,8,["color"]),o(e,{icon:"mdi-eye-off-outline",variant:"icon",color:n.ColorEnum.Warning},null,8,["color"]),o(e,{icon:"mdi-minus-circle-outline",variant:"icon",color:n.ColorEnum.Error},null,8,["color"]),o(e,{icon:"mdi-pencil",variant:"icon",color:n.ColorEnum.Success},null,8,["color"]),o(e,{icon:"mdi-cancel",variant:"icon",disabled:!0})]),_:1})]),_:1})}const jt=p(Ht,[["render",Kt]]),Gt=`<template>
  <FSCol>
    <FSRow>
      <FSButton
        :color="ColorEnum.Primary"
      >
        <template
          #prepend
        >
          <FSIcon
            size="l"
          >
            mdi-plus-circle-outline
          </FSIcon>
        </template>
        <FSSpan>
          {{ $tr("ui.common.create", "Create") }}
        </FSSpan>
      </FSButton>
      <FSButton
        :color="ColorEnum.Warning"
      >
        <FSSpan>
          {{ $tr("ui.common.enable", "Enable") }}
        </FSSpan>
      </FSButton>
      <FSButton
        :color="ColorEnum.Error"
      >
        <FSSpan>
          {{ $tr("ui.common.remove", "Remove") }}
        </FSSpan>
        <template
          #append
        >
          <FSIcon
            size="l"
          >
            mdi-minus-circle-outline
          </FSIcon>
        </template>
      </FSButton>
      <FSButton
        :color="ColorEnum.Success"
      >
        <template
          #prepend
        >
          <FSIcon
            size="l"
          >
            mdi-pencil
          </FSIcon>
        </template>
      </FSButton>
      <FSButton
        :disabled="true"
      >
        <FSSpan>
          {{ $tr("ui.common.disabled", "Disabled") }}
        </FSSpan>
      </FSButton>
    </FSRow>
    <FSRow>
      <FSButton
        prependIcon="mdi-plus-circle-outline"
        variant="full"
        :label="$tr('ui.common.create', 'Create')"
        :color="ColorEnum.Primary"
      />
      <FSButton
        variant="full"
        :label="$tr('ui.common.enable', 'Enable')"
        :color="ColorEnum.Warning"
      />
      <FSButton
        appendIcon="mdi-minus-circle-outline"
        variant="full"
        :label="$tr('ui.common.remove', 'Remove')"
        :color="ColorEnum.Error"
      />
      <FSButton
        prependIcon="mdi-pencil"
        variant="full"
        :color="ColorEnum.Success"
      />
      <FSButton
        variant="full"
        :label="$tr('ui.common.disabled', 'Disabled')"
        :disabled="true"
      />
    </FSRow>
    <FSRow>
      <FSButton
        icon="mdi-plus-circle-outline"
        variant="icon"
        :color="ColorEnum.Primary"
      />
      <FSButton
        icon="mdi-eye-off-outline"
        variant="icon"
        :color="ColorEnum.Warning"
      />
      <FSButton
        icon="mdi-minus-circle-outline"
        variant="icon"
        :color="ColorEnum.Error"
      />
      <FSButton
        icon="mdi-pencil"
        variant="icon"
        :color="ColorEnum.Success"
      />
      <FSButton
        icon="mdi-cancel"
        variant="icon"
        :disabled="true"
      />
    </FSRow>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "ButtonVariations",
  setup() {
    return {
      ColorEnum
    };
  }
});
<\/script>
`;hn();const{expect:Jt,fn:Yt}=__STORYBOOK_MODULE_TEST__,va={title:"Shared/Components/Button",component:e,tags:["autodocs"],argTypes:{...Rn([Cn],e),...En(e),variant:{control:{type:"radio"},options:["standard","full","icon"]}}},h={args:{label:"I am a button",icon:"mdi-plus-circle-outline"},render:n=>({components:{FSButton:e},setup(){return{args:n}},template:`
    <FSButton v-bind="args" />`})},g={render:()=>_(jt),parameters:{controls:{disable:!0},docs:{source:{code:Gt}}}},E={render:()=>_(xn),parameters:{controls:{disable:!0},docs:{source:{code:no}}}},R={render:()=>_(to),parameters:{controls:{disable:!0},docs:{source:{code:ro}}}},k={render:()=>_(Nt),parameters:{controls:{disable:!0},docs:{source:{code:At}}}},I={render:()=>_(mo),parameters:{controls:{disable:!0},docs:{source:{code:po}}}},w={render:()=>_(fo),parameters:{controls:{disable:!0},docs:{source:{code:Fo}}}},y={render:()=>_(qt),parameters:{controls:{disable:!0},docs:{source:{code:Ot}}}},L={render:()=>_(Yn),parameters:{controls:{disable:!0},docs:{source:{code:Qn}}}},V={render:()=>_(uo),parameters:{controls:{disable:!0},docs:{source:{code:co}}}},U={args:{label:"Save",onClick:Yt()},play:async({canvas:n,userEvent:t,args:a})=>{await t.click(await n.findByRole("button",{name:"Save"})),await Jt(a.onClick).toHaveBeenCalledTimes(1)}},ha=["Default","Variations","ColorVariations","ContentVariant","Predefined","File","Links","Submit","Checkbox","CustomButton","ClickEmitsOnce"];var z,W,q;h.parameters={...h.parameters,docs:{...(z=h.parameters)==null?void 0:z.docs,source:{originalSource:`{
  args: {
    label: "I am a button",
    icon: "mdi-plus-circle-outline"
  },
  render: (args) => ({
    components: { FSButton },
    setup() {
      return { args };
    },
    template: \`
    <FSButton v-bind="args" />\`
  })
}`,...(q=(W=h.parameters)==null?void 0:W.docs)==null?void 0:q.source}}};var O,H,K;g.parameters={...g.parameters,docs:{...(O=g.parameters)==null?void 0:O.docs,source:{originalSource:`{
  render: () => h(ButtonVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: ButtonVariationsSource } } }
}`,...(K=(H=g.parameters)==null?void 0:H.docs)==null?void 0:K.source}}};var j,G,J;E.parameters={...E.parameters,docs:{...(j=E.parameters)==null?void 0:j.docs,source:{originalSource:`{
  render: () => h(ButtonColors),
  parameters: { controls: { disable: true }, docs: { source: { code: ButtonColorsSource } } }
}`,...(J=(G=E.parameters)==null?void 0:G.docs)==null?void 0:J.source}}};var Y,Q,X;R.parameters={...R.parameters,docs:{...(Y=R.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  render: () => h(ButtonContentVariant),
  parameters: { controls: { disable: true }, docs: { source: { code: ButtonContentVariantSource } } }
}`,...(X=(Q=R.parameters)==null?void 0:Q.docs)==null?void 0:X.source}}};var Z,x,nn;k.parameters={...k.parameters,docs:{...(Z=k.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  render: () => h(ButtonPredefined),
  parameters: { controls: { disable: true }, docs: { source: { code: ButtonPredefinedSource } } }
}`,...(nn=(x=k.parameters)==null?void 0:x.docs)==null?void 0:nn.source}}};var on,en,tn;I.parameters={...I.parameters,docs:{...(on=I.parameters)==null?void 0:on.docs,source:{originalSource:`{
  render: () => h(ButtonFile),
  parameters: { controls: { disable: true }, docs: { source: { code: ButtonFileSource } } }
}`,...(tn=(en=I.parameters)==null?void 0:en.docs)==null?void 0:tn.source}}};var rn,an,ln;w.parameters={...w.parameters,docs:{...(rn=w.parameters)==null?void 0:rn.docs,source:{originalSource:`{
  render: () => h(ButtonLinks),
  parameters: { controls: { disable: true }, docs: { source: { code: ButtonLinksSource } } }
}`,...(ln=(an=w.parameters)==null?void 0:an.docs)==null?void 0:ln.source}}};var un,cn,sn;y.parameters={...y.parameters,docs:{...(un=y.parameters)==null?void 0:un.docs,source:{originalSource:`{
  render: () => h(ButtonSubmitForm),
  parameters: { controls: { disable: true }, docs: { source: { code: ButtonSubmitFormSource } } }
}`,...(sn=(cn=y.parameters)==null?void 0:cn.docs)==null?void 0:sn.source}}};var mn,pn,dn;L.parameters={...L.parameters,docs:{...(mn=L.parameters)==null?void 0:mn.docs,source:{originalSource:`{
  render: () => h(ButtonCheckbox),
  parameters: { controls: { disable: true }, docs: { source: { code: ButtonCheckboxSource } } }
}`,...(dn=(pn=L.parameters)==null?void 0:pn.docs)==null?void 0:dn.source}}};var Sn,$n,fn;V.parameters={...V.parameters,docs:{...(Sn=V.parameters)==null?void 0:Sn.docs,source:{originalSource:`{
  render: () => h(ButtonCustomSize),
  parameters: { controls: { disable: true }, docs: { source: { code: ButtonCustomSizeSource } } }
}`,...(fn=($n=V.parameters)==null?void 0:$n.docs)==null?void 0:fn.source}}};var Fn,_n,Bn;U.parameters={...U.parameters,docs:{...(Fn=U.parameters)==null?void 0:Fn.docs,source:{originalSource:`{
  args: {
    label: "Save",
    onClick: fn()
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(await canvas.findByRole("button", { name: "Save" }));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  }
}`,...(Bn=(_n=U.parameters)==null?void 0:_n.docs)==null?void 0:Bn.source}}};export{L as Checkbox,U as ClickEmitsOnce,E as ColorVariations,R as ContentVariant,V as CustomButton,h as Default,I as File,w as Links,k as Predefined,y as Submit,g as Variations,ha as __namedExportsOrder,va as default};
