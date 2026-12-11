import{ac as p,ah as u,ao as r,ai as l,ak as n,am as s,F as m,aw as c,b as t,ap as K,aq as Q,B as d}from"./iframe-DYrOfB0-.js";import{b as U}from"./properties-BMq2UD_t.js";import{_ as X,F as Y,a as ee,b as te,c as ne}from"./FSBaseView-usok2j8c.js";import{_ as a}from"./FSEntityView-BHTsaWdU.js";import{_ as re}from"./FSText-MVCHgY9z.js";import{C as $}from"./useColors-Da6DB1f5.js";import{F as i}from"./FSCol-DmvFj65y.js";import{F as _}from"./FSLoader-FzBjhKub.js";import{_ as O,a as G}from"./FSButtonRemove-CBE-5nS6.js";import{_ as H}from"./FSRow-CngEgrH8.js";import{_ as oe}from"./FSImage-CBM9rNlb.js";import"./preload-helper-Dp1pzeXC.js";import"./FSBreadcrumbs-BnUhLhuF.js";import"./vuetify-CTP8_15k.js";import"./FSSpan-De6pWvYa.js";import"./useBreakpoints-By5wChpW.js";import"./useSlots-rzjKwVv1.js";import"./FSIcon-DBU9YXSn.js";import"./css-DgSz3KQb.js";import"./VIcon-By5JXaO3.js";import"./color-CDLOe4ns.js";import"./size-CwVR4NAN.js";import"./router-J_LcR9uA.js";import"./density-B5-Jnt1p.js";import"./rounded-CH54MlZ8.js";import"./VDefaultsProvider-B55PBrFR.js";import"./FSSlideGroup-DmwH1h3C.js";import"./FSButtonNextIcon-Dc0ssEQN.js";import"./FSButton-DTKiSQgP.js";import"./FSRouterLink-UhHVjO7M.js";import"./FSCard-2vAhYZlM.js";import"./VProgressCircular-B-ztZj6o.js";import"./intersectionObserver-DA1T39dV.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-CKm7I6_N.js";import"./index-BZmU3gUN.js";import"./group-Cjp5G90B.js";import"./VSlideGroupItem-7n3N_k3E.js";import"./FSFadeOut-B8XsoSHY.js";import"./FSIconCard-BXTmxD7Y.js";import"./elevation-DyyD9Et5.js";import"./FSImageUI-C492ylpT.js";import"./VImg-DWjBSeFs.js";import"./transition-BBC3DTGV.js";import"./index-BAgk6rcu.js";import"./useImages-BLeIQ7EE.js";import"./composableFactory-lBWZPFt2.js";import"./base-CmdGny12.js";import"./useAppAuthToken-swEnbZfa.js";const ie=p({name:"EntityViewDefault",setup(){return{breadcrumbs:[{title:"Lorem",to:"/"},{title:"MIZAR CDC",disabled:!0}]}}});function ae(e,b,C,f,g,E){return r(),l(a,{title:e.$tr("ui.examples.mizar-cdc","MIZAR CDC"),subtitle:"93000000000000128751",breadcrumbs:e.breadcrumbs},{default:n(()=>[(r(),s(m,null,c(80,o=>t(re,{key:o},{default:n(()=>[K(Q(e.$tr("ui.examples.i-am-a-simple-text","I am a simple text")),1)]),_:1})),64))]),_:1},8,["title","breadcrumbs"])}const se=u(ie,[["render",ae]]),me=`<template>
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
`,ce=p({name:"EntityViewVariation0",setup(){return{ColorEnum:$,breadcrumbs:[{title:"Lorem",to:"/"},{title:"MIZAR CDC",disabled:!0}]}}});function pe(e,b,C,f,g,E){return r(),l(a,{title:e.$tr("ui.examples.mizar-cdc","MIZAR CDC"),subtitle:"93000000000000128751",description:e.$tr("ui.examples.description-d-un-four-mizar-sous","Description d'un four Mizar sous Lorem Ipsum en maquettes."),imageCover:!0,icon:"mdi-chemical-weapon",iconBackgroundColors:["#FF0000","#0000FF"],iconBackgroundVariant:"gradient",iconBorder:!1,iconColor:e.ColorEnum.Dark,breadcrumbs:e.breadcrumbs},{toolbar:n(()=>[t(O),t(G)]),default:n(()=>[t(i,{gap:"32px"},{default:n(()=>[(r(),s(m,null,c(5,o=>t(i,{key:o,gap:"16px"},{default:n(()=>[t(_,{variant:"text-h3"}),t(i,null,{default:n(()=>[(r(),s(m,null,c(4,J=>t(_,{variant:"text-body"})),64))]),_:1})]),_:1})),64))]),_:1})]),_:1},8,["title","description","iconColor","breadcrumbs"])}const ue=u(ce,[["render",pe]]),le=`<template>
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
`,de=p({name:"EntityViewVariation1",setup(){return{ColorEnum:$}}});function be(e,b,C,f,g,E){return r(),l(i,{gap:"10px"},{default:n(()=>[t(H,{gap:"10px",wrap:!1},{default:n(()=>[t(a,{title:"MIZAR CDC",subtitle:"93000000000000128751",description:null,imageId:null,imageCover:!0,icon:"mdi-chemical-weapon",color:e.ColorEnum.Primary},null,8,["color"])]),_:1})]),_:1})}const Ce=u(de,[["render",be]]),fe=`<template>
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
`,ge=p({name:"EntityViewVariation2",setup(){return{ColorEnum:$}}});function Ee(e,b,C,f,g,E){return r(),l(i,{gap:"10px"},{default:n(()=>[t(H,{gap:"10px",wrap:!1},{default:n(()=>[t(a,{title:"MIZAR CDC With a longer title",subtitle:null,description:null,imageId:null,imageCover:!0,icon:"mdi-chemical-weapon",color:e.ColorEnum.Error,iconBackgroundColors:["#A0FFA0","#A0A0FF"],iconBackgroundVariant:"gradient"},null,8,["color"])]),_:1})]),_:1})}const Ve=u(ge,[["render",Ee]]),Fe=`<template>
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
`,Se=p({name:"EntityViewExtensionMock",setup(){return{ColorEnum:$,breadcrumbs:[{title:"Lorem",to:"/"},{title:"MIZAR CDC",disabled:!0}]}}});function we(e,b,C,f,g,E){return r(),l(a,{title:e.$tr("ui.examples.extension","Extension"),subtitle:e.$tr("ui.examples.subtitle-extttttttttt","subtitle extttttttttt"),description:e.$tr("ui.examples.description-d-une-extension-lorem-ipsum","Description d'une extension Lorem Ipsum en maquettes."),imageId:"1",imageCover:!0,icon:"mdi-chemical-weapon",color:e.ColorEnum.Primary,breadcrumbs:e.breadcrumbs},{toolbar:n(()=>[t(O),t(G)]),image:n(({actualImageSize:o})=>[t(oe,{imageId:"1",cover:!0,height:o,width:o},null,8,["height","width"])]),default:n(()=>[t(i,{gap:"32px"},{default:n(()=>[(r(),s(m,null,c(5,o=>t(i,{key:o,gap:"16px"},{default:n(()=>[t(_,{variant:"text-h3"}),t(i,null,{default:n(()=>[(r(),s(m,null,c(4,J=>t(_,{variant:"text-body"})),64))]),_:1})]),_:1})),64))]),_:1})]),_:1},8,["title","subtitle","description","color","breadcrumbs"])}const xe=u(Se,[["render",we]]),ye=`<template>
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
`,Ft={title:"Shared/Components/views/EntityView",component:a,tags:["autodocs"],argTypes:{...U([X,Y,ee,te,ne],a)}},V={args:{title:"MIZAR CDC",subtitle:"93000000000000128751"}},F={render:()=>d(se),parameters:{controls:{disable:!0},docs:{source:{code:me}}}},S={render:()=>d(ue),parameters:{controls:{disable:!0},docs:{source:{code:le}}}},w={render:()=>d(Ce),parameters:{controls:{disable:!0},docs:{source:{code:fe}}}},x={render:()=>d(Ve),parameters:{controls:{disable:!0},docs:{source:{code:Fe}}}},y={render:()=>d(xe),parameters:{controls:{disable:!0},docs:{source:{code:ye}}}},St=["Playground","Default","Variation0","Variation1","Variation2","ExtensionMock"];var h,v,I;V.parameters={...V.parameters,docs:{...(h=V.parameters)==null?void 0:h.docs,source:{originalSource:`{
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
}`,...(z=(Z=w.parameters)==null?void 0:Z.docs)==null?void 0:z.source}}};var P,T,q;x.parameters={...x.parameters,docs:{...(P=x.parameters)==null?void 0:P.docs,source:{originalSource:`{
  render: () => h(EntityViewVariation2),
  parameters: { controls: { disable: true }, docs: { source: { code: EntityViewVariation2Source } } }
}`,...(q=(T=x.parameters)==null?void 0:T.docs)==null?void 0:q.source}}};var j,N,W;y.parameters={...y.parameters,docs:{...(j=y.parameters)==null?void 0:j.docs,source:{originalSource:`{
  render: () => h(EntityViewExtensionMock),
  parameters: { controls: { disable: true }, docs: { source: { code: EntityViewExtensionMockSource } } }
}`,...(W=(N=y.parameters)==null?void 0:N.docs)==null?void 0:W.source}}};export{F as Default,y as ExtensionMock,V as Playground,S as Variation0,w as Variation1,x as Variation2,St as __namedExportsOrder,Ft as default};
