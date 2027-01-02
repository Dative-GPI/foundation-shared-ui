import{ai as u,an as c,au as r,ao as l,aq as n,as as s,F as m,aC as p,b as t,av as K,aw as Q,B as d}from"./iframe-BNPwdpDM.js";import{b as U}from"./properties-BMq2UD_t.js";import{F as X,a as Y,b as ee,c as te,d as ne}from"./FSBaseView-CdQK9QRp.js";import{_ as a}from"./FSEntityView-BXP_m1Gb.js";import{_ as re}from"./FSText-DeWK1YgR.js";import{C as $}from"./useColors-E_Q6oA-h.js";import{F as i}from"./FSCol-XFdQJ_Q2.js";import{F as _}from"./FSLoader-96bOnEed.js";import{_ as G,a as H}from"./FSButtonRemove-CyGTNReR.js";import{_ as J}from"./FSRow-C7DTK866.js";import{_ as oe}from"./FSImage-DW05nNj5.js";import"./preload-helper-Dp1pzeXC.js";import"./FSBreadcrumbs-BSvhiCRr.js";import"./FSSpan-BkweY3rZ.js";import"./useSlots-CDldhK88.js";import"./useTextFonts-DqeYydHx.js";import"./useBreakpoints-eb6EQl02.js";import"./FSIcon-jVq2Stqv.js";import"./css-Cp3D1Kes.js";import"./VIcon-0fn6ndsg.js";import"./color-B_cOBvLL.js";import"./size-CCpC8Yt6.js";import"./router-CT941tmh.js";import"./density-DodmD8N_.js";import"./rounded-BrsMGifT.js";import"./VDefaultsProvider-BqwWm-1I.js";import"./FSSlideGroup-BjmCFoRA.js";import"./FSButtonNextIcon-DvxUUNiT.js";import"./FSButton-If7Tyrs8.js";import"./FSRouterLink-CAS2BZex.js";import"./FSCard-DPHiPHiA.js";import"./VProgressCircular-I90Uds2h.js";import"./intersectionObserver-DbuePb3W.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-Bx_-m0Uy.js";import"./index-u4cVXQkS.js";import"./group-BzeQckm9.js";import"./VSlideGroupItem-Bv3I-MVg.js";import"./FSFadeOut-h6KMK7YX.js";import"./FSIconCard-BamSlWHW.js";import"./elevation-BRAlpqDz.js";import"./FSImageUI-C08dBthv.js";import"./useEagerImages-B3jaR1SU.js";import"./VImg-Bfop3LBs.js";import"./transition-cS2hT4Jz.js";import"./index-Bj9wjnnV.js";import"./useImages-BNLy8nZA.js";import"./composableFactory-C01m8vwd.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DuBWOfJp.js";const ie=u({name:"EntityViewDefault",setup(){return{breadcrumbs:[{title:"Lorem",to:"/"},{title:"MIZAR CDC",disabled:!0}]}}});function ae(e,b,C,f,g,E){return r(),l(a,{title:e.$tr("ui.examples.mizar-cdc","MIZAR CDC"),subtitle:"93000000000000128751",breadcrumbs:e.breadcrumbs},{default:n(()=>[(r(),s(m,null,p(80,o=>t(re,{key:o},{default:n(()=>[K(Q(e.$tr("ui.examples.i-am-a-simple-text","I am a simple text")),1)]),_:1})),64))]),_:1},8,["title","breadcrumbs"])}const se=c(ie,[["render",ae]]),me=`<template>
  <FSEntityView
    :title="$tr('ui.examples.mizar-cdc', 'MIZAR CDC')"
    subtitle="93000000000000128751"
    :breadcrumbs="breadcrumbs"
  >
    <template
      v-for="n in 80"
      :key="n"
    >
      <FSText>
        {{ $tr("ui.examples.i-am-a-simple-text", "I am a simple text") }}
      </FSText>
    </template>
  </FSEntityView>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "EntityViewDefault",
  setup() {
    const breadcrumbs = [
      { title: "Lorem", to: "/" },
      { title: "MIZAR CDC", disabled: true }
    ];

    return {
      breadcrumbs
    };
  }
});
<\/script>
`,pe=u({name:"EntityViewVariation0",setup(){return{ColorEnum:$,breadcrumbs:[{title:"Lorem",to:"/"},{title:"MIZAR CDC",disabled:!0}]}}});function ue(e,b,C,f,g,E){return r(),l(a,{title:e.$tr("ui.examples.mizar-cdc","MIZAR CDC"),subtitle:"93000000000000128751",description:e.$tr("ui.examples.description-d-un-four-mizar-sous","Description d'un four Mizar sous Lorem Ipsum en maquettes."),imageCover:!0,icon:"mdi-chemical-weapon",iconBackgroundColors:["#FF0000","#0000FF"],iconBackgroundVariant:"gradient",iconBorder:!1,iconColor:e.ColorEnum.Dark,breadcrumbs:e.breadcrumbs},{toolbar:n(()=>[t(G),t(H)]),default:n(()=>[t(i,{gap:"32px"},{default:n(()=>[(r(),s(m,null,p(5,o=>t(i,{key:o,gap:"16px"},{default:n(()=>[t(_,{variant:"text-h3"}),t(i,null,{default:n(()=>[(r(),s(m,null,p(4,h=>t(_,{key:h,variant:"text-body"})),64))]),_:1})]),_:1})),64))]),_:1})]),_:1},8,["title","description","iconColor","breadcrumbs"])}const ce=c(pe,[["render",ue]]),le=`<template>
  <FSEntityView
    :title="$tr('ui.examples.mizar-cdc', 'MIZAR CDC')"
    subtitle="93000000000000128751"
    :description="$tr('ui.examples.description-d-un-four-mizar-sous', 'Description d\\'un four Mizar sous Lorem Ipsum en maquettes.')"
    :imageCover="true"
    icon="mdi-chemical-weapon"
    :iconBackgroundColors="['#FF0000', '#0000FF']"
    iconBackgroundVariant="gradient"
    :iconBorder="false"
    :iconColor="ColorEnum.Dark"
    :breadcrumbs="breadcrumbs"
  >
    <template
      #toolbar
    >
      <FSButtonEdit />
      <FSButtonRemove />
    </template>
    <FSCol
      gap="32px"
    >
      <template
        v-for="n in 5"
        :key="n"
      >
        <FSCol
          gap="16px"
        >
          <FSLoader
            variant="text-h3"
          />
          <FSCol>
            <FSLoader
              v-for="j in 4"
              :key="j"
              variant="text-body"
            />
          </FSCol>
        </FSCol>
      </template>
    </FSCol>
  </FSEntityView>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "EntityViewVariation0",
  setup() {
    const breadcrumbs = [
      { title: "Lorem", to: "/" },
      { title: "MIZAR CDC", disabled: true }
    ];

    return {
      ColorEnum,
      breadcrumbs
    };
  }
});
<\/script>
`,de=u({name:"EntityViewVariation1",setup(){return{ColorEnum:$}}});function be(e,b,C,f,g,E){return r(),l(i,{gap:"10px"},{default:n(()=>[t(J,{gap:"10px",wrap:!1},{default:n(()=>[t(a,{title:"MIZAR CDC",subtitle:"93000000000000128751",description:null,imageId:null,imageCover:!0,icon:"mdi-chemical-weapon",color:e.ColorEnum.Primary},null,8,["color"])]),_:1})]),_:1})}const Ce=c(de,[["render",be]]),fe=`<template>
  <FSCol
    gap="10px"
  >
    <FSRow
      gap="10px"
      :wrap="false"
    >
      <FSEntityView
        title="MIZAR CDC"
        subtitle="93000000000000128751"
        :description="null"
        :imageId="null"
        :imageCover="true"
        icon="mdi-chemical-weapon"
        :color="ColorEnum.Primary"
      />
    </FSRow>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "EntityViewVariation1",
  setup() {
    return {
      ColorEnum
    };
  }
});
<\/script>
`,ge=u({name:"EntityViewVariation2",setup(){return{ColorEnum:$}}});function Ee(e,b,C,f,g,E){return r(),l(i,{gap:"10px"},{default:n(()=>[t(J,{gap:"10px",wrap:!1},{default:n(()=>[t(a,{title:"MIZAR CDC With a longer title",subtitle:null,description:null,imageId:null,imageCover:!0,icon:"mdi-chemical-weapon",color:e.ColorEnum.Error,iconBackgroundColors:["#A0FFA0","#A0A0FF"],iconBackgroundVariant:"gradient"},null,8,["color"])]),_:1})]),_:1})}const Ve=c(ge,[["render",Ee]]),Fe=`<template>
  <FSCol
    gap="10px"
  >
    <FSRow
      gap="10px"
      :wrap="false"
    >
      <FSEntityView
        title="MIZAR CDC With a longer title"
        :subtitle="null"
        :description="null"
        :imageId="null"
        :imageCover="true"
        icon="mdi-chemical-weapon"
        :color="ColorEnum.Error"
        :iconBackgroundColors="['#A0FFA0', '#A0A0FF']"
        iconBackgroundVariant="gradient"
      />
    </FSRow>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "EntityViewVariation2",
  setup() {
    return {
      ColorEnum
    };
  }
});
<\/script>
`,Se=u({name:"EntityViewExtensionMock",setup(){return{ColorEnum:$,breadcrumbs:[{title:"Lorem",to:"/"},{title:"MIZAR CDC",disabled:!0}]}}});function we(e,b,C,f,g,E){return r(),l(a,{title:e.$tr("ui.examples.extension","Extension"),subtitle:e.$tr("ui.examples.subtitle-extttttttttt","subtitle extttttttttt"),description:e.$tr("ui.examples.description-d-une-extension-lorem-ipsum","Description d'une extension Lorem Ipsum en maquettes."),imageId:"1",imageCover:!0,icon:"mdi-chemical-weapon",color:e.ColorEnum.Primary,breadcrumbs:e.breadcrumbs},{toolbar:n(()=>[t(G),t(H)]),image:n(({actualImageSize:o})=>[t(oe,{imageId:"1",cover:!0,height:o,width:o},null,8,["height","width"])]),default:n(()=>[t(i,{gap:"32px"},{default:n(()=>[(r(),s(m,null,p(5,o=>t(i,{key:o,gap:"16px"},{default:n(()=>[t(_,{variant:"text-h3"}),t(i,null,{default:n(()=>[(r(),s(m,null,p(4,h=>t(_,{key:h,variant:"text-body"})),64))]),_:1})]),_:1})),64))]),_:1})]),_:1},8,["title","subtitle","description","color","breadcrumbs"])}const xe=c(Se,[["render",we]]),ye=`<template>
  <FSEntityView
    :title="$tr('ui.examples.extension', 'Extension')"
    :subtitle="$tr('ui.examples.subtitle-extttttttttt', 'subtitle extttttttttt')"
    :description="$tr('ui.examples.description-d-une-extension-lorem-ipsum', 'Description d\\'une extension Lorem Ipsum en maquettes.')"
    imageId="1"
    :imageCover="true"
    icon="mdi-chemical-weapon"
    :color="ColorEnum.Primary"
    :breadcrumbs="breadcrumbs"
  >
    <template
      #toolbar
    >
      <FSButtonEdit />
      <FSButtonRemove />
    </template>
    <template
      #image="{ actualImageSize }"
    >
      <FSImage
        imageId="1"
        :cover="true"
        :height="actualImageSize"
        :width="actualImageSize"
      />
    </template>
    <FSCol
      gap="32px"
    >
      <template
        v-for="n in 5"
        :key="n"
      >
        <FSCol
          gap="16px"
        >
          <FSLoader
            variant="text-h3"
          />
          <FSCol>
            <FSLoader
              v-for="j in 4"
              :key="j"
              variant="text-body"
            />
          </FSCol>
        </FSCol>
      </template>
    </FSCol>
  </FSEntityView>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "EntityViewExtensionMock",
  setup() {
    const breadcrumbs = [
      { title: "Lorem", to: "/" },
      { title: "MIZAR CDC", disabled: true }
    ];

    return {
      ColorEnum,
      breadcrumbs
    };
  }
});
<\/script>
`,St={title:"Shared/Components/views/EntityView",component:a,tags:["autodocs"],argTypes:{...U([X,Y,ee,te,ne],a)}},V={args:{title:"MIZAR CDC",subtitle:"93000000000000128751"}},F={render:()=>d(se),parameters:{controls:{disable:!0},docs:{source:{code:me}}}},S={render:()=>d(ce),parameters:{controls:{disable:!0},docs:{source:{code:le}}}},w={render:()=>d(Ce),parameters:{controls:{disable:!0},docs:{source:{code:fe}}}},x={render:()=>d(Ve),parameters:{controls:{disable:!0},docs:{source:{code:Fe}}}},y={render:()=>d(xe),parameters:{controls:{disable:!0},docs:{source:{code:ye}}}},wt=["Playground","Default","Variation0","Variation1","Variation2","ExtensionMock"];var v,I,k;V.parameters={...V.parameters,docs:{...(v=V.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    title: "MIZAR CDC",
    subtitle: "93000000000000128751"
  }
}`,...(k=(I=V.parameters)==null?void 0:I.docs)==null?void 0:k.source}}};var D,M,A;F.parameters={...F.parameters,docs:{...(D=F.parameters)==null?void 0:D.docs,source:{originalSource:`{
  render: () => h(EntityViewDefault),
  parameters: { controls: { disable: true }, docs: { source: { code: EntityViewDefaultSource } } }
}`,...(A=(M=F.parameters)==null?void 0:M.docs)==null?void 0:A.source}}};var B,R,L;S.parameters={...S.parameters,docs:{...(B=S.parameters)==null?void 0:B.docs,source:{originalSource:`{
  render: () => h(EntityViewVariation0),
  parameters: { controls: { disable: true }, docs: { source: { code: EntityViewVariation0Source } } }
}`,...(L=(R=S.parameters)==null?void 0:R.docs)==null?void 0:L.source}}};var Z,z,P;w.parameters={...w.parameters,docs:{...(Z=w.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  render: () => h(EntityViewVariation1),
  parameters: { controls: { disable: true }, docs: { source: { code: EntityViewVariation1Source } } }
}`,...(P=(z=w.parameters)==null?void 0:z.docs)==null?void 0:P.source}}};var T,q,j;x.parameters={...x.parameters,docs:{...(T=x.parameters)==null?void 0:T.docs,source:{originalSource:`{
  render: () => h(EntityViewVariation2),
  parameters: { controls: { disable: true }, docs: { source: { code: EntityViewVariation2Source } } }
}`,...(j=(q=x.parameters)==null?void 0:q.docs)==null?void 0:j.source}}};var N,W,O;y.parameters={...y.parameters,docs:{...(N=y.parameters)==null?void 0:N.docs,source:{originalSource:`{
  render: () => h(EntityViewExtensionMock),
  parameters: { controls: { disable: true }, docs: { source: { code: EntityViewExtensionMockSource } } }
}`,...(O=(W=y.parameters)==null?void 0:W.docs)==null?void 0:O.source}}};export{F as Default,y as ExtensionMock,V as Playground,S as Variation0,w as Variation1,x as Variation2,wt as __namedExportsOrder,St as default};
