import{ag as m,ah as c,ai as p,aj as U,aw as s,m as X,ao as r,ak as n,at as Y,au as ee,av as te,am as C,F as g,b as t,ap as ne,aq as re,B as E}from"./iframe-CpDIKE2Z.js";import{b as oe}from"./properties-BMq2UD_t.js";import{_ as v,F as ie,a as ae,b as se,c as me}from"./FSBaseView-BBCDcSa8.js";import{_ as ce}from"./FSText-BYQC3Ic2.js";import{C as h}from"./useColors-XCLOboem.js";import{F as i}from"./FSCol-DM-J39u1.js";import{F as $}from"./FSLoader-aHYATYPz.js";import{F as H,a as J}from"./FSButtonRemove-CANfNiRu.js";import{_ as K}from"./FSRow-D5S1YHua.js";import{_ as pe}from"./FSImage-C1_XnftG.js";import"./preload-helper-Dp1pzeXC.js";import"./FSBreadcrumbs-Xv9Gk020.js";import"./vuetify-CTP8_15k.js";import"./FSSpan-BxheYAw6.js";import"./useBreakpoints-DKl2tYbW.js";import"./useSlots-DX8zQT0g.js";import"./FSIcon-Cv5b5_mw.js";import"./css-jWT5Crki.js";import"./VIcon-CmS8jMLd.js";import"./color-BSsA12K0.js";import"./size-Ch-ygs-7.js";import"./router-CtJoThph.js";import"./density-mEOx1O6m.js";import"./rounded-Bk_lWwAF.js";import"./VDefaultsProvider-LtlPQT8h.js";import"./FSSlideGroup-DT9QXq1I.js";import"./FSButtonNextIcon-nC_vWJfl.js";import"./FSButton-BBG0Vx0J.js";import"./FSRouterLink-Dks8Xst3.js";import"./FSCard-Ds5lcq4K.js";import"./VProgressCircular-C-2cwn3Q.js";import"./intersectionObserver-CXRPiDim.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-B0ZZC1ea.js";import"./index-DKawZ-AP.js";import"./group-Yu_s0qwh.js";import"./VSlideGroupItem-gfRf4CJu.js";import"./FSFadeOut-dwHSO3Y1.js";import"./FSIconCard-BMszmdLv.js";import"./elevation-DDQ2H167.js";import"./FSImageUI-C90yUoFo.js";import"./VImg-B9p2f7Ku.js";import"./transition-BWXIfkkm.js";import"./index-D8nFqSiv.js";import"./useImages-D551mR1G.js";import"./composableFactory-C6CCQpHC.js";import"./base-CmdGny12.js";import"./useAppAuthToken-Cvd0PZst.js";const ue=m({name:"FSEntityView",components:{FSBaseView:v}});function le(e,u,l,d,b,f){return r(),p(v,X({variant:"entity"},e.$attrs),U({_:2},[s(e.$slots,(o,S)=>({name:S,fn:n(Q=>[Y(e.$slots,S,ee(te(Q)))])}))]),1040)}const a=c(ue,[["render",le]]),de=m({name:"EntityViewDefault",setup(){return{breadcrumbs:[{title:"Lorem",to:"/"},{title:"MIZAR CDC",disabled:!0}]}}});function be(e,u,l,d,b,f){return r(),p(a,{title:e.$tr("ui.examples.mizar-cdc","MIZAR CDC"),subtitle:"93000000000000128751",breadcrumbs:e.breadcrumbs},{default:n(()=>[(r(),C(g,null,s(80,o=>t(ce,{key:o},{default:n(()=>[ne(re(e.$tr("ui.examples.i-am-a-simple-text","I am a simple text")),1)]),_:1})),64))]),_:1},8,["title","breadcrumbs"])}const fe=c(de,[["render",be]]),Ce=`<template>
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
`,ge=m({name:"EntityViewVariation0",setup(){return{ColorEnum:h,breadcrumbs:[{title:"Lorem",to:"/"},{title:"MIZAR CDC",disabled:!0}]}}});function Ee(e,u,l,d,b,f){return r(),p(a,{title:e.$tr("ui.examples.mizar-cdc","MIZAR CDC"),subtitle:"93000000000000128751",description:e.$tr("ui.examples.description-d-un-four-mizar-sous","Description d'un four Mizar sous Lorem Ipsum en maquettes."),imageCover:!0,icon:"mdi-chemical-weapon",iconBackgroundColors:["#FF0000","#0000FF"],iconBackgroundVariant:"gradient",iconBorder:!1,iconColor:e.ColorEnum.Dark,breadcrumbs:e.breadcrumbs},{toolbar:n(()=>[t(H),t(J)]),default:n(()=>[t(i,{gap:"32px"},{default:n(()=>[(r(),C(g,null,s(5,o=>t(i,{key:o,gap:"16px"},{default:n(()=>[t($,{variant:"text-h3"}),t(i,null,{default:n(()=>[(r(),C(g,null,s(4,S=>t($,{variant:"text-body"})),64))]),_:1})]),_:1})),64))]),_:1})]),_:1},8,["title","description","iconColor","breadcrumbs"])}const Se=c(ge,[["render",Ee]]),Ve=`<template>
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
`,Fe=m({name:"EntityViewVariation1",setup(){return{ColorEnum:h}}});function we(e,u,l,d,b,f){return r(),p(i,{gap:"10px"},{default:n(()=>[t(K,{gap:"10px",wrap:!1},{default:n(()=>[t(a,{title:"MIZAR CDC",subtitle:"93000000000000128751",description:null,imageId:null,imageCover:!0,icon:"mdi-chemical-weapon",color:e.ColorEnum.Primary},null,8,["color"])]),_:1})]),_:1})}const xe=c(Fe,[["render",we]]),ye=`<template>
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
`,_e=m({name:"EntityViewVariation2",setup(){return{ColorEnum:h}}});function $e(e,u,l,d,b,f){return r(),p(i,{gap:"10px"},{default:n(()=>[t(K,{gap:"10px",wrap:!1},{default:n(()=>[t(a,{title:"MIZAR CDC With a longer title",subtitle:null,description:null,imageId:null,imageCover:!0,icon:"mdi-chemical-weapon",color:e.ColorEnum.Error,iconBackgroundColors:["#A0FFA0","#A0A0FF"],iconBackgroundVariant:"gradient"},null,8,["color"])]),_:1})]),_:1})}const he=c(_e,[["render",$e]]),ve=`<template>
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
`,Ie=m({name:"EntityViewExtensionMock",setup(){return{ColorEnum:h,breadcrumbs:[{title:"Lorem",to:"/"},{title:"MIZAR CDC",disabled:!0}]}}});function De(e,u,l,d,b,f){return r(),p(a,{title:e.$tr("ui.examples.extension","Extension"),subtitle:e.$tr("ui.examples.subtitle-extttttttttt","subtitle extttttttttt"),description:e.$tr("ui.examples.description-d-une-extension-lorem-ipsum","Description d'une extension Lorem Ipsum en maquettes."),imageId:"1",imageCover:!0,icon:"mdi-chemical-weapon",color:e.ColorEnum.Primary,breadcrumbs:e.breadcrumbs},{toolbar:n(()=>[t(H),t(J)]),image:n(({actualImageSize:o})=>[t(pe,{imageId:"1",cover:!0,height:o,width:o},null,8,["height","width"])]),default:n(()=>[t(i,{gap:"32px"},{default:n(()=>[(r(),C(g,null,s(5,o=>t(i,{key:o,gap:"16px"},{default:n(()=>[t($,{variant:"text-h3"}),t(i,null,{default:n(()=>[(r(),C(g,null,s(4,S=>t($,{variant:"text-body"})),64))]),_:1})]),_:1})),64))]),_:1})]),_:1},8,["title","subtitle","description","color","breadcrumbs"])}const ke=c(Ie,[["render",De]]),Me=`<template>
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
`,ht={title:"Shared/Components/views/EntityView",component:a,tags:["autodocs"],argTypes:{...oe([v,ie,ae,se,me],a)}},V={args:{title:"MIZAR CDC",subtitle:"93000000000000128751"}},F={render:()=>E(fe),parameters:{controls:{disable:!0},docs:{source:{code:Ce}}}},w={render:()=>E(Se),parameters:{controls:{disable:!0},docs:{source:{code:Ve}}}},x={render:()=>E(xe),parameters:{controls:{disable:!0},docs:{source:{code:ye}}}},y={render:()=>E(he),parameters:{controls:{disable:!0},docs:{source:{code:ve}}}},_={render:()=>E(ke),parameters:{controls:{disable:!0},docs:{source:{code:Me}}}},vt=["Playground","Default","Variation0","Variation1","Variation2","ExtensionMock"];var I,D,k;V.parameters={...V.parameters,docs:{...(I=V.parameters)==null?void 0:I.docs,source:{originalSource:`{
  args: {
    title: "MIZAR CDC",
    subtitle: "93000000000000128751"
  }
}`,...(k=(D=V.parameters)==null?void 0:D.docs)==null?void 0:k.source}}};var M,B,A;F.parameters={...F.parameters,docs:{...(M=F.parameters)==null?void 0:M.docs,source:{originalSource:`{
  render: () => h(EntityViewDefault),
  parameters: { controls: { disable: true }, docs: { source: { code: EntityViewDefaultSource } } }
}`,...(A=(B=F.parameters)==null?void 0:B.docs)==null?void 0:A.source}}};var R,L,Z;w.parameters={...w.parameters,docs:{...(R=w.parameters)==null?void 0:R.docs,source:{originalSource:`{
  render: () => h(EntityViewVariation0),
  parameters: { controls: { disable: true }, docs: { source: { code: EntityViewVariation0Source } } }
}`,...(Z=(L=w.parameters)==null?void 0:L.docs)==null?void 0:Z.source}}};var z,P,T;x.parameters={...x.parameters,docs:{...(z=x.parameters)==null?void 0:z.docs,source:{originalSource:`{
  render: () => h(EntityViewVariation1),
  parameters: { controls: { disable: true }, docs: { source: { code: EntityViewVariation1Source } } }
}`,...(T=(P=x.parameters)==null?void 0:P.docs)==null?void 0:T.source}}};var j,q,N;y.parameters={...y.parameters,docs:{...(j=y.parameters)==null?void 0:j.docs,source:{originalSource:`{
  render: () => h(EntityViewVariation2),
  parameters: { controls: { disable: true }, docs: { source: { code: EntityViewVariation2Source } } }
}`,...(N=(q=y.parameters)==null?void 0:q.docs)==null?void 0:N.source}}};var W,O,G;_.parameters={..._.parameters,docs:{...(W=_.parameters)==null?void 0:W.docs,source:{originalSource:`{
  render: () => h(EntityViewExtensionMock),
  parameters: { controls: { disable: true }, docs: { source: { code: EntityViewExtensionMockSource } } }
}`,...(G=(O=_.parameters)==null?void 0:O.docs)==null?void 0:G.source}}};export{F as Default,_ as ExtensionMock,V as Playground,w as Variation0,x as Variation1,y as Variation2,vt as __namedExportsOrder,ht as default};
