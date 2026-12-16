import{af as c,ak as u,ar as r,al as l,an as n,ap as s,F as m,az as p,b as t,as as K,at as Q,B as d}from"./iframe-N_eZX91G.js";import{b as U}from"./properties-BMq2UD_t.js";import{_ as X,F as Y,a as ee,b as te,c as ne}from"./FSBaseView-CDBuCrlV.js";import{_ as a}from"./FSEntityView-Dm4dAFh1.js";import{_ as re}from"./FSText-BdWKA7sD.js";import{C as $}from"./useColors-DCqw6_4O.js";import{F as i}from"./FSCol-Bs5xjseE.js";import{F as _}from"./FSLoader-Bi3O1pRM.js";import{_ as O,a as G}from"./FSButtonRemove-uk0Xb-sR.js";import{_ as H}from"./FSRow-Cr7N7pe6.js";import{_ as oe}from"./FSImage-C4bveyB1.js";import"./preload-helper-Dp1pzeXC.js";import"./FSBreadcrumbs-BX_sBA0x.js";import"./vuetify-CTP8_15k.js";import"./FSSpan-CxZdmX1U.js";import"./useBreakpoints-YVsobryZ.js";import"./useSlots-BQMmUBEX.js";import"./FSIcon-CWXYB0Ys.js";import"./css-B6jVcL5O.js";import"./VIcon-D9X-vKoW.js";import"./color-CcxwSv-O.js";import"./size-t5A3ubR6.js";import"./router-CNMQSaeg.js";import"./density-CGzq8DKi.js";import"./rounded-sbOa14q5.js";import"./VDefaultsProvider-C_bkVv5R.js";import"./FSSlideGroup-CFQZMCd2.js";import"./FSButtonNextIcon-Cd2xWu1C.js";import"./FSButton-Bwbj26pX.js";import"./FSRouterLink-DAiQaDKM.js";import"./FSCard-Ci3-P-3B.js";import"./VProgressCircular-CFEaSesD.js";import"./intersectionObserver-BiGmHNAq.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-DKKjo6Gh.js";import"./index-D7R-gjYM.js";import"./group-DGuShm_D.js";import"./VSlideGroupItem-B6mUn909.js";import"./FSFadeOut-AVZkGDTU.js";import"./FSIconCard-BRuymwd_.js";import"./elevation-Bc4__Yqa.js";import"./FSImageUI-DwTwK_h7.js";import"./VImg-CaTLa4no.js";import"./transition-CSCRBuTx.js";import"./index-B9wc0nUu.js";import"./useImages-Cn108Sk9.js";import"./composableFactory-BWuivuWL.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CTkzEeDX.js";const ie=c({name:"EntityViewDefault",setup(){return{breadcrumbs:[{title:"Lorem",to:"/"},{title:"MIZAR CDC",disabled:!0}]}}});function ae(e,b,f,C,g,E){return r(),l(a,{title:e.$tr("ui.examples.mizar-cdc","MIZAR CDC"),subtitle:"93000000000000128751",breadcrumbs:e.breadcrumbs},{default:n(()=>[(r(),s(m,null,p(80,o=>t(re,{key:o},{default:n(()=>[K(Q(e.$tr("ui.examples.i-am-a-simple-text","I am a simple text")),1)]),_:1})),64))]),_:1},8,["title","breadcrumbs"])}const se=u(ie,[["render",ae]]),me=`<template>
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
          { title: 'Lorem', to: '/' },
          { title: 'MIZAR CDC', disabled: true }
        ];

    return {
      breadcrumbs
    };
  }
});
<\/script>
`,pe=c({name:"EntityViewVariation0",setup(){return{ColorEnum:$,breadcrumbs:[{title:"Lorem",to:"/"},{title:"MIZAR CDC",disabled:!0}]}}});function ce(e,b,f,C,g,E){return r(),l(a,{title:e.$tr("ui.examples.mizar-cdc","MIZAR CDC"),subtitle:"93000000000000128751",description:e.$tr("ui.examples.description-d-un-four-mizar-sous","Description d'un four Mizar sous Lorem Ipsum en maquettes."),imageCover:!0,icon:"mdi-chemical-weapon",iconBackgroundColors:["#FF0000","#0000FF"],iconBackgroundVariant:"gradient",iconBorder:!1,iconColor:e.ColorEnum.Dark,breadcrumbs:e.breadcrumbs},{toolbar:n(()=>[t(O),t(G)]),default:n(()=>[t(i,{gap:"32px"},{default:n(()=>[(r(),s(m,null,p(5,o=>t(i,{key:o,gap:"16px"},{default:n(()=>[t(_,{variant:"text-h3"}),t(i,null,{default:n(()=>[(r(),s(m,null,p(4,J=>t(_,{variant:"text-body"})),64))]),_:1})]),_:1})),64))]),_:1})]),_:1},8,["title","description","iconColor","breadcrumbs"])}const ue=u(pe,[["render",ce]]),le=`<template>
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
          { title: 'Lorem', to: '/' },
          { title: 'MIZAR CDC', disabled: true }
        ];

    return {
      ColorEnum,
      breadcrumbs
    };
  }
});
<\/script>
`,de=c({name:"EntityViewVariation1",setup(){return{ColorEnum:$}}});function be(e,b,f,C,g,E){return r(),l(i,{gap:"10px"},{default:n(()=>[t(H,{gap:"10px",wrap:!1},{default:n(()=>[t(a,{title:"MIZAR CDC",subtitle:"93000000000000128751",description:null,imageId:null,imageCover:!0,icon:"mdi-chemical-weapon",color:e.ColorEnum.Primary},null,8,["color"])]),_:1})]),_:1})}const fe=u(de,[["render",be]]),Ce=`<template>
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
`,ge=c({name:"EntityViewVariation2",setup(){return{ColorEnum:$}}});function Ee(e,b,f,C,g,E){return r(),l(i,{gap:"10px"},{default:n(()=>[t(H,{gap:"10px",wrap:!1},{default:n(()=>[t(a,{title:"MIZAR CDC With a longer title",subtitle:null,description:null,imageId:null,imageCover:!0,icon:"mdi-chemical-weapon",color:e.ColorEnum.Error,iconBackgroundColors:["#A0FFA0","#A0A0FF"],iconBackgroundVariant:"gradient"},null,8,["color"])]),_:1})]),_:1})}const Ve=u(ge,[["render",Ee]]),Fe=`<template>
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
`,Se=c({name:"EntityViewExtensionMock",setup(){return{ColorEnum:$,breadcrumbs:[{title:"Lorem",to:"/"},{title:"MIZAR CDC",disabled:!0}]}}});function we(e,b,f,C,g,E){return r(),l(a,{title:e.$tr("ui.examples.extension","Extension"),subtitle:e.$tr("ui.examples.subtitle-extttttttttt","subtitle extttttttttt"),description:e.$tr("ui.examples.description-d-une-extension-lorem-ipsum","Description d'une extension Lorem Ipsum en maquettes."),imageId:"1",imageCover:!0,icon:"mdi-chemical-weapon",color:e.ColorEnum.Primary,breadcrumbs:e.breadcrumbs},{toolbar:n(()=>[t(O),t(G)]),image:n(({actualImageSize:o})=>[t(oe,{imageId:"1",cover:!0,height:o,width:o},null,8,["height","width"])]),default:n(()=>[t(i,{gap:"32px"},{default:n(()=>[(r(),s(m,null,p(5,o=>t(i,{key:o,gap:"16px"},{default:n(()=>[t(_,{variant:"text-h3"}),t(i,null,{default:n(()=>[(r(),s(m,null,p(4,J=>t(_,{variant:"text-body"})),64))]),_:1})]),_:1})),64))]),_:1})]),_:1},8,["title","subtitle","description","color","breadcrumbs"])}const xe=u(Se,[["render",we]]),ye=`<template>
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
          { title: 'Lorem', to: '/' },
          { title: 'MIZAR CDC', disabled: true }
        ];

    return {
      ColorEnum,
      breadcrumbs
    };
  }
});
<\/script>
`,Ft={title:"Shared/Components/views/EntityView",component:a,tags:["autodocs"],argTypes:{...U([X,Y,ee,te,ne],a)}},V={args:{title:"MIZAR CDC",subtitle:"93000000000000128751"}},F={render:()=>d(se),parameters:{controls:{disable:!0},docs:{source:{code:me}}}},S={render:()=>d(ue),parameters:{controls:{disable:!0},docs:{source:{code:le}}}},w={render:()=>d(fe),parameters:{controls:{disable:!0},docs:{source:{code:Ce}}}},x={render:()=>d(Ve),parameters:{controls:{disable:!0},docs:{source:{code:Fe}}}},y={render:()=>d(xe),parameters:{controls:{disable:!0},docs:{source:{code:ye}}}},St=["Playground","Default","Variation0","Variation1","Variation2","ExtensionMock"];var h,v,I;V.parameters={...V.parameters,docs:{...(h=V.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    title: "MIZAR CDC",
    subtitle: "93000000000000128751"
  }
}`,...(I=(v=V.parameters)==null?void 0:v.docs)==null?void 0:I.source}}};var D,k,M;F.parameters={...F.parameters,docs:{...(D=F.parameters)==null?void 0:D.docs,source:{originalSource:`{
  render: () => h(EntityViewDefault),
  parameters: { controls: { disable: true }, docs: { source: { code: EntityViewDefaultSource } } }
}`,...(M=(k=F.parameters)==null?void 0:k.docs)==null?void 0:M.source}}};var A,B,R;S.parameters={...S.parameters,docs:{...(A=S.parameters)==null?void 0:A.docs,source:{originalSource:`{
  render: () => h(EntityViewVariation0),
  parameters: { controls: { disable: true }, docs: { source: { code: EntityViewVariation0Source } } }
}`,...(R=(B=S.parameters)==null?void 0:B.docs)==null?void 0:R.source}}};var L,Z,z;w.parameters={...w.parameters,docs:{...(L=w.parameters)==null?void 0:L.docs,source:{originalSource:`{
  render: () => h(EntityViewVariation1),
  parameters: { controls: { disable: true }, docs: { source: { code: EntityViewVariation1Source } } }
}`,...(z=(Z=w.parameters)==null?void 0:Z.docs)==null?void 0:z.source}}};var P,T,j;x.parameters={...x.parameters,docs:{...(P=x.parameters)==null?void 0:P.docs,source:{originalSource:`{
  render: () => h(EntityViewVariation2),
  parameters: { controls: { disable: true }, docs: { source: { code: EntityViewVariation2Source } } }
}`,...(j=(T=x.parameters)==null?void 0:T.docs)==null?void 0:j.source}}};var q,N,W;y.parameters={...y.parameters,docs:{...(q=y.parameters)==null?void 0:q.docs,source:{originalSource:`{
  render: () => h(EntityViewExtensionMock),
  parameters: { controls: { disable: true }, docs: { source: { code: EntityViewExtensionMockSource } } }
}`,...(W=(N=y.parameters)==null?void 0:N.docs)==null?void 0:W.source}}};export{F as Default,y as ExtensionMock,V as Playground,S as Variation0,w as Variation1,x as Variation2,St as __namedExportsOrder,Ft as default};
