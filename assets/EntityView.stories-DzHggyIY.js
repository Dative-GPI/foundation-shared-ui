import{ap as c,aw as u,aD as r,ax as l,az as n,aB as s,F as m,aL as p,b as t,aE as K,aF as Q,B as d}from"./iframe-DE0PSNpF.js";import{b as U}from"./properties-BMq2UD_t.js";import{F as X,a as Y,b as ee,c as te,d as ne}from"./FSBaseView-B21sk7Av.js";import{_ as a}from"./FSEntityView-D0zz5b2r.js";import{_ as re}from"./FSText-BHJjQfdE.js";import{C as $}from"./useColors-Fl1lmcuN.js";import{F as i}from"./FSCol-SFln5q6S.js";import{F as _}from"./FSLoader-oD3FVGdl.js";import{_ as G,a as H}from"./FSButtonRemove-p0xOKOyZ.js";import{_ as J}from"./FSRow-4-fufKzE.js";import{_ as oe}from"./FSImage-BDLr84Hw.js";import"./preload-helper-Dp1pzeXC.js";import"./FSBreadcrumbs-JXX0vDwf.js";import"./FSSpan-Dc3tA2yx.js";import"./useSlots-8z78zF_U.js";import"./useTextFonts-UiDDq2-4.js";import"./useBreakpoints-C6_F8sBy.js";import"./FSIcon-D691SAmY.js";import"./css-Vx_gdQ6_.js";import"./VIcon-BtfoQ3Lm.js";import"./color-CSCN9iko.js";import"./size-_Zvqg3hZ.js";import"./router-DYlWxc7o.js";import"./density-D8tUBPLx.js";import"./rounded-DdyJDo-i.js";import"./VDefaultsProvider-CU2E4UAU.js";import"./FSSlideGroup-BJBIZ8Qy.js";import"./FSButtonNextIcon-RW3dzcGt.js";import"./FSButton-C8y4Fd45.js";import"./FSRouterLink-peYKLZ9L.js";import"./FSCard-DTGX-Qok.js";import"./VProgressCircular-CfHOzanm.js";import"./intersectionObserver-DXovxQU9.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-steRAFu2.js";import"./index-MUeCrDeF.js";import"./group-MUhr319V.js";import"./VSlideGroupItem-CNNGemtt.js";import"./FSFadeOut-DWZAwtgT.js";import"./FSIconCard-DgfnLEnJ.js";import"./elevation-DGIbz1Az.js";import"./FSImageUI-Cg1VHJX8.js";import"./useEagerImages-CInM4t1o.js";import"./VImg-D_d_1EC7.js";import"./transition-CCN_XYGc.js";import"./index-BgljU0R7.js";import"./useImages-qBmENObf.js";import"./composableFactory-C5I9e1F_.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CG3T0r92.js";const ie=c({name:"EntityViewDefault",setup(){return{breadcrumbs:[{title:"Lorem",to:"/"},{title:"MIZAR CDC",disabled:!0}]}}});function ae(e,b,C,f,g,E){return r(),l(a,{title:e.$tr("ui.examples.mizar-cdc","MIZAR CDC"),subtitle:"93000000000000128751",breadcrumbs:e.breadcrumbs},{default:n(()=>[(r(),s(m,null,p(80,o=>t(re,{key:o},{default:n(()=>[K(Q(e.$tr("ui.examples.i-am-a-simple-text","I am a simple text")),1)]),_:1})),64))]),_:1},8,["title","breadcrumbs"])}const se=u(ie,[["render",ae]]),me=`<template>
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
`,pe=c({name:"EntityViewVariation0",setup(){return{ColorEnum:$,breadcrumbs:[{title:"Lorem",to:"/"},{title:"MIZAR CDC",disabled:!0}]}}});function ce(e,b,C,f,g,E){return r(),l(a,{title:e.$tr("ui.examples.mizar-cdc","MIZAR CDC"),subtitle:"93000000000000128751",description:e.$tr("ui.examples.description-d-un-four-mizar-sous","Description d'un four Mizar sous Lorem Ipsum en maquettes."),imageCover:!0,icon:"mdi-chemical-weapon",iconBackgroundColors:["#FF0000","#0000FF"],iconBackgroundVariant:"gradient",iconBorder:!1,iconColor:e.ColorEnum.Dark,breadcrumbs:e.breadcrumbs},{toolbar:n(()=>[t(G),t(H)]),default:n(()=>[t(i,{gap:"32px"},{default:n(()=>[(r(),s(m,null,p(5,o=>t(i,{key:o,gap:"16px"},{default:n(()=>[t(_,{variant:"text-h3"}),t(i,null,{default:n(()=>[(r(),s(m,null,p(4,h=>t(_,{key:h,variant:"text-body"})),64))]),_:1})]),_:1})),64))]),_:1})]),_:1},8,["title","description","iconColor","breadcrumbs"])}const ue=u(pe,[["render",ce]]),le=`<template>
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
`,de=c({name:"EntityViewVariation1",setup(){return{ColorEnum:$}}});function be(e,b,C,f,g,E){return r(),l(i,{gap:"10px"},{default:n(()=>[t(J,{gap:"10px",wrap:!1},{default:n(()=>[t(a,{title:"MIZAR CDC",subtitle:"93000000000000128751",description:null,imageId:null,imageCover:!0,icon:"mdi-chemical-weapon",color:e.ColorEnum.Primary},null,8,["color"])]),_:1})]),_:1})}const Ce=u(de,[["render",be]]),fe=`<template>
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
`,ge=c({name:"EntityViewVariation2",setup(){return{ColorEnum:$}}});function Ee(e,b,C,f,g,E){return r(),l(i,{gap:"10px"},{default:n(()=>[t(J,{gap:"10px",wrap:!1},{default:n(()=>[t(a,{title:"MIZAR CDC With a longer title",subtitle:null,description:null,imageId:null,imageCover:!0,icon:"mdi-chemical-weapon",color:e.ColorEnum.Error,iconBackgroundColors:["#A0FFA0","#A0A0FF"],iconBackgroundVariant:"gradient"},null,8,["color"])]),_:1})]),_:1})}const Ve=u(ge,[["render",Ee]]),Fe=`<template>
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
`,Se=c({name:"EntityViewExtensionMock",setup(){return{ColorEnum:$,breadcrumbs:[{title:"Lorem",to:"/"},{title:"MIZAR CDC",disabled:!0}]}}});function we(e,b,C,f,g,E){return r(),l(a,{title:e.$tr("ui.examples.extension","Extension"),subtitle:e.$tr("ui.examples.subtitle-extttttttttt","subtitle extttttttttt"),description:e.$tr("ui.examples.description-d-une-extension-lorem-ipsum","Description d'une extension Lorem Ipsum en maquettes."),imageId:"1",imageCover:!0,icon:"mdi-chemical-weapon",color:e.ColorEnum.Primary,breadcrumbs:e.breadcrumbs},{toolbar:n(()=>[t(G),t(H)]),image:n(({actualImageSize:o})=>[t(oe,{imageId:"1",cover:!0,height:o,width:o},null,8,["height","width"])]),default:n(()=>[t(i,{gap:"32px"},{default:n(()=>[(r(),s(m,null,p(5,o=>t(i,{key:o,gap:"16px"},{default:n(()=>[t(_,{variant:"text-h3"}),t(i,null,{default:n(()=>[(r(),s(m,null,p(4,h=>t(_,{key:h,variant:"text-body"})),64))]),_:1})]),_:1})),64))]),_:1})]),_:1},8,["title","subtitle","description","color","breadcrumbs"])}const xe=u(Se,[["render",we]]),ye=`<template>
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
`,St={title:"Shared/Components/views/EntityView",component:a,tags:["autodocs"],argTypes:{...U([X,Y,ee,te,ne],a)}},V={args:{title:"MIZAR CDC",subtitle:"93000000000000128751"}},F={render:()=>d(se),parameters:{controls:{disable:!0},docs:{source:{code:me}}}},S={render:()=>d(ue),parameters:{controls:{disable:!0},docs:{source:{code:le}}}},w={render:()=>d(Ce),parameters:{controls:{disable:!0},docs:{source:{code:fe}}}},x={render:()=>d(Ve),parameters:{controls:{disable:!0},docs:{source:{code:Fe}}}},y={render:()=>d(xe),parameters:{controls:{disable:!0},docs:{source:{code:ye}}}},wt=["Playground","Default","Variation0","Variation1","Variation2","ExtensionMock"];var v,D,I;V.parameters={...V.parameters,docs:{...(v=V.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    title: "MIZAR CDC",
    subtitle: "93000000000000128751"
  }
}`,...(I=(D=V.parameters)==null?void 0:D.docs)==null?void 0:I.source}}};var k,M,B;F.parameters={...F.parameters,docs:{...(k=F.parameters)==null?void 0:k.docs,source:{originalSource:`{
  render: () => h(EntityViewDefault),
  parameters: { controls: { disable: true }, docs: { source: { code: EntityViewDefaultSource } } }
}`,...(B=(M=F.parameters)==null?void 0:M.docs)==null?void 0:B.source}}};var A,R,L;S.parameters={...S.parameters,docs:{...(A=S.parameters)==null?void 0:A.docs,source:{originalSource:`{
  render: () => h(EntityViewVariation0),
  parameters: { controls: { disable: true }, docs: { source: { code: EntityViewVariation0Source } } }
}`,...(L=(R=S.parameters)==null?void 0:R.docs)==null?void 0:L.source}}};var Z,z,P;w.parameters={...w.parameters,docs:{...(Z=w.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  render: () => h(EntityViewVariation1),
  parameters: { controls: { disable: true }, docs: { source: { code: EntityViewVariation1Source } } }
}`,...(P=(z=w.parameters)==null?void 0:z.docs)==null?void 0:P.source}}};var T,j,q;x.parameters={...x.parameters,docs:{...(T=x.parameters)==null?void 0:T.docs,source:{originalSource:`{
  render: () => h(EntityViewVariation2),
  parameters: { controls: { disable: true }, docs: { source: { code: EntityViewVariation2Source } } }
}`,...(q=(j=x.parameters)==null?void 0:j.docs)==null?void 0:q.source}}};var N,W,O;y.parameters={...y.parameters,docs:{...(N=y.parameters)==null?void 0:N.docs,source:{originalSource:`{
  render: () => h(EntityViewExtensionMock),
  parameters: { controls: { disable: true }, docs: { source: { code: EntityViewExtensionMockSource } } }
}`,...(O=(W=y.parameters)==null?void 0:W.docs)==null?void 0:O.source}}};export{F as Default,y as ExtensionMock,V as Playground,S as Variation0,w as Variation1,x as Variation2,wt as __namedExportsOrder,St as default};
