import{ag as m,ah as c,ai as u,aj as U,aw as s,m as X,ao as r,ak as n,at as Y,au as ee,av as te,am as C,F as g,b as t,ap as ne,aq as re,B as E}from"./iframe-BjKqRKjf.js";import{b as oe}from"./properties-Bh9z9y1n.js";import{_ as v,F as ie,a as ae,b as se,c as me}from"./FSBaseView-jSNkhZPR.js";import{_ as ce}from"./FSText-59EQn7HA.js";import{C as h}from"./useColors-8Q79w0Aq.js";import{F as i}from"./FSCol-CCdNWctZ.js";import{F as $}from"./FSLoader-DTUki_Gf.js";import{F as H,a as J}from"./FSButtonRemove-DIsX39cQ.js";import{_ as K}from"./FSRow-db5Savue.js";import{_ as ue}from"./FSImage-B9T_qZBL.js";import"./preload-helper-Dp1pzeXC.js";import"./FSBreadcrumbs-C246k76q.js";import"./FSSpan-CptWd6s3.js";import"./useBreakpoints-DAjHR5jx.js";import"./useSlots-_VsQYTYt.js";import"./FSIcon-DiTzNv1a.js";import"./css-CxSVYPaV.js";import"./VIcon-BFBF-o8D.js";import"./color-DQV-D7Li.js";import"./size-Dz1OuoDj.js";import"./router-r_MgOrPY.js";import"./density-DFlYXXFG.js";import"./rounded-ClhruRe4.js";import"./VDefaultsProvider-p-48zu_S.js";import"./FSSlideGroup-CYz0MAee.js";import"./FSButtonNextIcon-CT3FvmZ0.js";import"./FSButton-C7hepGYw.js";import"./FSRouterLink-DR1lI0mp.js";import"./FSCard-QsgI82m7.js";import"./VProgressCircular-BM9FaBBs.js";import"./intersectionObserver-CnXGshdi.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-gFlpt_9Z.js";import"./index-DLxzKD-b.js";import"./group-B6tWHnpc.js";import"./VSlideGroupItem-CzNvuByq.js";import"./FSFadeOut-rsE1CZRl.js";import"./FSIconCard-C5BEcIte.js";import"./elevation-hXkfG4lr.js";import"./FSImageUI-DGWvu9yq.js";import"./VImg-C0lXfi3g.js";import"./transition-DYJ_HvHG.js";import"./index-Dx9YzAaq.js";import"./useImages-1z37qfA6.js";import"./composableFactory-Ej_dOVWv.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CswtcN0c.js";const pe=m({name:"FSEntityView",components:{FSBaseView:v}});function le(e,p,l,d,b,f){return r(),u(v,X({variant:"entity"},e.$attrs),U({_:2},[s(e.$slots,(o,S)=>({name:S,fn:n(Q=>[Y(e.$slots,S,ee(te(Q)))])}))]),1040)}const a=c(pe,[["render",le]]),de=m({name:"EntityViewDefault",setup(){return{breadcrumbs:[{title:"Lorem",to:"/"},{title:"MIZAR CDC",disabled:!0}]}}});function be(e,p,l,d,b,f){return r(),u(a,{title:e.$tr("ui.examples.mizar-cdc","MIZAR CDC"),subtitle:"93000000000000128751",breadcrumbs:e.breadcrumbs},{default:n(()=>[(r(),C(g,null,s(80,o=>t(ce,{key:o},{default:n(()=>[ne(re(e.$tr("ui.examples.i-am-a-simple-text","I am a simple text")),1)]),_:1})),64))]),_:1},8,["title","breadcrumbs"])}const fe=c(de,[["render",be]]),Ce=`<template>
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
`,ge=m({name:"EntityViewVariation0",setup(){return{ColorEnum:h,breadcrumbs:[{title:"Lorem",to:"/"},{title:"MIZAR CDC",disabled:!0}]}}});function Ee(e,p,l,d,b,f){return r(),u(a,{title:e.$tr("ui.examples.mizar-cdc","MIZAR CDC"),subtitle:"93000000000000128751",description:e.$tr("ui.examples.description-d-un-four-mizar-sous","Description d'un four Mizar sous Lorem Ipsum en maquettes."),imageCover:!0,icon:"mdi-chemical-weapon",iconBackgroundColors:["#FF0000","#0000FF"],iconBackgroundVariant:"gradient",iconBorder:!1,iconColor:e.ColorEnum.Dark,breadcrumbs:e.breadcrumbs},{toolbar:n(()=>[t(H),t(J)]),default:n(()=>[t(i,{gap:"32px"},{default:n(()=>[(r(),C(g,null,s(5,o=>t(i,{key:o,gap:"16px"},{default:n(()=>[t($,{variant:"text-h3"}),t(i,null,{default:n(()=>[(r(),C(g,null,s(4,S=>t($,{variant:"text-body"})),64))]),_:1})]),_:1})),64))]),_:1})]),_:1},8,["title","description","iconColor","breadcrumbs"])}const Se=c(ge,[["render",Ee]]),Ve=`<template>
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
`,Fe=m({name:"EntityViewVariation1",setup(){return{ColorEnum:h}}});function we(e,p,l,d,b,f){return r(),u(i,{gap:"10px"},{default:n(()=>[t(K,{gap:"10px",wrap:!1},{default:n(()=>[t(a,{title:"MIZAR CDC",subtitle:"93000000000000128751",description:null,imageId:null,imageCover:!0,icon:"mdi-chemical-weapon",color:e.ColorEnum.Primary},null,8,["color"])]),_:1})]),_:1})}const xe=c(Fe,[["render",we]]),ye=`<template>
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
`,_e=m({name:"EntityViewVariation2",setup(){return{ColorEnum:h}}});function $e(e,p,l,d,b,f){return r(),u(i,{gap:"10px"},{default:n(()=>[t(K,{gap:"10px",wrap:!1},{default:n(()=>[t(a,{title:"MIZAR CDC With a longer title",subtitle:null,description:null,imageId:null,imageCover:!0,icon:"mdi-chemical-weapon",color:e.ColorEnum.Error,iconBackgroundColors:["#A0FFA0","#A0A0FF"],iconBackgroundVariant:"gradient"},null,8,["color"])]),_:1})]),_:1})}const he=c(_e,[["render",$e]]),ve=`<template>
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
`,Ie=m({name:"EntityViewExtensionMock",setup(){return{ColorEnum:h,breadcrumbs:[{title:"Lorem",to:"/"},{title:"MIZAR CDC",disabled:!0}]}}});function De(e,p,l,d,b,f){return r(),u(a,{title:e.$tr("ui.examples.extension","Extension"),subtitle:e.$tr("ui.examples.subtitle-extttttttttt","subtitle extttttttttt"),description:e.$tr("ui.examples.description-d-une-extension-lorem-ipsum","Description d'une extension Lorem Ipsum en maquettes."),imageId:"1",imageCover:!0,icon:"mdi-chemical-weapon",color:e.ColorEnum.Primary,breadcrumbs:e.breadcrumbs},{toolbar:n(()=>[t(H),t(J)]),image:n(({actualImageSize:o})=>[t(ue,{imageId:"1",cover:!0,height:o,width:o},null,8,["height","width"])]),default:n(()=>[t(i,{gap:"32px"},{default:n(()=>[(r(),C(g,null,s(5,o=>t(i,{key:o,gap:"16px"},{default:n(()=>[t($,{variant:"text-h3"}),t(i,null,{default:n(()=>[(r(),C(g,null,s(4,S=>t($,{variant:"text-body"})),64))]),_:1})]),_:1})),64))]),_:1})]),_:1},8,["title","subtitle","description","color","breadcrumbs"])}const ke=c(Ie,[["render",De]]),Me=`<template>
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
`,$t={title:"Shared/Components/views/EntityView",component:a,tags:["autodocs"],argTypes:{...oe([v,ie,ae,se,me],a)}},V={args:{title:"MIZAR CDC",subtitle:"93000000000000128751"}},F={render:()=>E(fe),parameters:{controls:{disable:!0},docs:{source:{code:Ce}}}},w={render:()=>E(Se),parameters:{controls:{disable:!0},docs:{source:{code:Ve}}}},x={render:()=>E(xe),parameters:{controls:{disable:!0},docs:{source:{code:ye}}}},y={render:()=>E(he),parameters:{controls:{disable:!0},docs:{source:{code:ve}}}},_={render:()=>E(ke),parameters:{controls:{disable:!0},docs:{source:{code:Me}}}},ht=["Playground","Default","Variation0","Variation1","Variation2","ExtensionMock"];var I,D,k;V.parameters={...V.parameters,docs:{...(I=V.parameters)==null?void 0:I.docs,source:{originalSource:`{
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
}`,...(G=(O=_.parameters)==null?void 0:O.docs)==null?void 0:G.source}}};export{F as Default,_ as ExtensionMock,V as Playground,w as Variation0,x as Variation1,y as Variation2,ht as __namedExportsOrder,$t as default};
