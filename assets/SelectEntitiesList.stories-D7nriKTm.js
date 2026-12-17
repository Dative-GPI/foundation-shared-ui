import{ag as b,r as a,al as T,as as D,am as v,ao as o,b as s,at as C,au as w,B as F}from"./iframe-CHdT1Dsh.js";import{a as de,b as ue}from"./properties-BMq2UD_t.js";import{F as i,_ as O,b as me}from"./FSDialogSelectEntities-Dc7UjL9z.js";import{E as r}from"./applications-WAjZkOx7.js";import{_ as l}from"./FSButton-DE2717xg.js";import{F as R}from"./FSCol-TykoByYv.js";import{_ as U}from"./FSRow-C4Mzg3R8.js";import{_ as B}from"./FSText-jkujOz3O.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogSubmit-yk6ySGMw.js";import"./FSFadeOut-CmTR45D5.js";import"./useBreakpoints-DPNULOQ8.js";import"./useColors-DcO9tLdB.js";import"./css-D4F6Be9X.js";import"./FSDialog-DeIfO3QE.js";import"./FSCard-DR1Ecsgv.js";import"./FSRouterLink-5wM8jwoh.js";import"./VProgressCircular-Dg1_B1gU.js";import"./color-DRFkTEW5.js";import"./intersectionObserver-BeJ1z5HJ.js";import"./size-BDsGud4c.js";import"./VDialog-Dcwh8kk_.js";import"./VOverlay-vdqufRfq.js";import"./easing-DY7PVvcf.js";import"./anchor-B4n-pRPM.js";import"./lazy-DjLRdmY-.js";import"./router-BJ_66DnL.js";import"./scopeId-Bzd1ySwb.js";import"./transition-DigiY9AW.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CIn-DG6_.js";import"./VDefaultsProvider-Ddjv852W.js";import"./FSSlideGroup-DdW0G3s5.js";import"./FSButtonNextIcon-C1m9zoxz.js";import"./useSlots-C9B7MCtF.js";import"./VSlideGroup-DnKj0cO9.js";import"./index-CBbud8R4.js";import"./group-BLl2H1a5.js";import"./VIcon-B6j4Vz2Z.js";import"./VSlideGroupItem-ClF-3XfQ.js";import"./FSSpan-DOgtGiXg.js";import"./useTextFonts-CWMYelCo.js";import"./FSIcon-CVpC2YIh.js";import"./attrs-MHE5gvkP.js";const ce=b({name:"SelectEntitiesListDeviceOrganisations",setup(){const e=a(["1"]);return{EntityType:r,modelValue:e}}});function ge(e,t,L,V,$,h){return D(),v(i,{modelValue:e.modelValue,"onUpdate:modelValue":t[0]||(t[0]=n=>e.modelValue=n),entityType:e.EntityType.Device,showRemove:!0},{"base-list-toolbar":o(()=>[s(l,{label:e.$tr("ui.examples.unassigned","Unassigned")},null,8,["label"])]),_:1},8,["modelValue","entityType"])}const Se=T(ce,[["render",ge]]),ye=`<template>
  <FSSelectEntitiesList
    v-model="modelValue"
    :entityType="EntityType.Device"
    :showRemove="true"
  >
    <template
      #base-list-toolbar
    >
      <FSButton
        :label="$tr('ui.examples.unassigned', 'Unassigned')"
      />
    </template>
  </FSSelectEntitiesList>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { EntityType } from "@dative-gpi/foundation-shared-domain/enums";

export default defineComponent({
  name: "SelectEntitiesListDeviceOrganisations",
  setup() {
    const modelValue = ref<string[]>(["1"]);

    return {
      EntityType,
      modelValue
    };
  }
});
<\/script>
`,fe=b({name:"SelectEntitiesListDialog",setup(){const e=a(!1),t=a([]);return{dialog:e,EntityType:r,selecteds:t}}});function Ee(e,t,L,V,$,h){return D(),v(R,null,{default:o(()=>[s(U,{align:"center-left"},{default:o(()=>[s(l,{label:e.$tr("ui.examples.open-dialog","Open dialog"),onClick:t[0]||(t[0]=n=>e.dialog=!0)},null,8,["label"]),s(B,null,{default:o(()=>[C(w(e.$tr("ui.examples.selected-count","{0} selected",e.selecteds.length)),1)]),_:1})]),_:1}),s(O,{entityType:e.EntityType.Group,selecteds:e.selecteds,"onUpdate:selecteds":t[1]||(t[1]=n=>e.selecteds=n),modelValue:e.dialog,"onUpdate:modelValue":t[2]||(t[2]=n=>e.dialog=n)},{"base-list-toolbar":o(()=>[s(l,{label:e.$tr("ui.examples.unassigned","Unassigned")},null,8,["label"])]),_:1},8,["entityType","selecteds","modelValue"])]),_:1})}const be=T(fe,[["render",Ee]]),Te=`<template>
  <FSCol>
    <FSRow
      align="center-left"
    >
      <FSButton
        :label="$tr('ui.examples.open-dialog', 'Open dialog')"
        @click="dialog = true"
      />
      <FSText>
        {{ $tr("ui.examples.selected-count", "{0} selected", selecteds.length) }}
      </FSText>
    </FSRow>
    <FSDialogSelectEntities
      :entityType="EntityType.Group"
      v-model:selecteds="selecteds"
      v-model="dialog"
    >
      <template
        #base-list-toolbar
      >
        <FSButton
          :label="$tr('ui.examples.unassigned', 'Unassigned')"
        />
      </template>
    </FSDialogSelectEntities>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { EntityType } from "@dative-gpi/foundation-shared-domain/enums";

export default defineComponent({
  name: "SelectEntitiesListDialog",
  setup() {
    const dialog = ref(false);
    const selecteds = ref<string[]>([]);

    return {
      dialog,
      EntityType,
      selecteds
    };
  }
});
<\/script>
`,De=b({name:"SelectEntitiesListDialogDashboards",setup(){const e=a(!1),t=a([]);return{dialog:e,EntityType:r,selecteds:t}}});function ve(e,t,L,V,$,h){return D(),v(R,null,{default:o(()=>[s(U,{align:"center-left"},{default:o(()=>[s(l,{label:e.$tr("ui.examples.open-dialog","Open dialog"),onClick:t[0]||(t[0]=n=>e.dialog=!0)},null,8,["label"]),s(B,null,{default:o(()=>[C(w(e.$tr("ui.examples.selected-count","{0} selected",e.selecteds.length)),1)]),_:1})]),_:1}),s(O,{entityType:e.EntityType.Dashboard,selecteds:e.selecteds,"onUpdate:selecteds":t[1]||(t[1]=n=>e.selecteds=n),modelValue:e.dialog,"onUpdate:modelValue":t[2]||(t[2]=n=>e.dialog=n)},null,8,["entityType","selecteds","modelValue"])]),_:1})}const Fe=T(De,[["render",ve]]),Le=`<template>
  <FSCol>
    <FSRow
      align="center-left"
    >
      <FSButton
        :label="$tr('ui.examples.open-dialog', 'Open dialog')"
        @click="dialog = true"
      />
      <FSText>
        {{ $tr("ui.examples.selected-count", "{0} selected", selecteds.length) }}
      </FSText>
    </FSRow>
    <FSDialogSelectEntities
      :entityType="EntityType.Dashboard"
      v-model:selecteds="selecteds"
      v-model="dialog"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { EntityType } from "@dative-gpi/foundation-shared-domain/enums";

export default defineComponent({
  name: "SelectEntitiesListDialogDashboards",
  setup() {
    const dialog = ref(false);
    const selecteds = ref<string[]>([]);

    return {
      dialog,
      EntityType,
      selecteds
    };
  }
});
<\/script>
`,Ve=b({name:"SelectEntitiesListDialogSubgroupings",setup(){const e=a(!1),t=a([]);return{dialog:e,EntityType:r,selecteds:t}}});function $e(e,t,L,V,$,h){return D(),v(R,null,{default:o(()=>[s(U,{align:"center-left"},{default:o(()=>[s(l,{label:e.$tr("ui.examples.open-dialog","Open dialog"),onClick:t[0]||(t[0]=n=>e.dialog=!0)},null,8,["label"]),s(B,null,{default:o(()=>[C(w(e.$tr("ui.examples.selected-count","{0} selected",e.selecteds.length)),1)]),_:1})]),_:1}),s(O,{entityType:e.EntityType.Subgrouping,selecteds:e.selecteds,"onUpdate:selecteds":t[1]||(t[1]=n=>e.selecteds=n),modelValue:e.dialog,"onUpdate:modelValue":t[2]||(t[2]=n=>e.dialog=n)},null,8,["entityType","selecteds","modelValue"])]),_:1})}const he=T(Ve,[["render",$e]]),Ce=`<template>
  <FSCol>
    <FSRow
      align="center-left"
    >
      <FSButton
        :label="$tr('ui.examples.open-dialog', 'Open dialog')"
        @click="dialog = true"
      />
      <FSText>
        {{ $tr("ui.examples.selected-count", "{0} selected", selecteds.length) }}
      </FSText>
    </FSRow>
    <FSDialogSelectEntities
      :entityType="EntityType.Subgrouping"
      v-model:selecteds="selecteds"
      v-model="dialog"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { EntityType } from "@dative-gpi/foundation-shared-domain/enums";

export default defineComponent({
  name: "SelectEntitiesListDialogSubgroupings",
  setup() {
    const dialog = ref(false);
    const selecteds = ref<string[]>([]);

    return {
      dialog,
      EntityType,
      selecteds
    };
  }
});
<\/script>
`,bt={title:"Core/Components/Lists/SelectEntitiesList",component:i,tags:["autodocs"],argTypes:{...ue([me],i),...de(i)}},p={args:{entityType:r.Device,modelValue:[]}},d={render:()=>F(Se),parameters:{controls:{disable:!0},docs:{source:{code:ye}}}},u={render:e=>({components:{FSSelectEntitiesList:i},setup(){return{args:e}},template:`
      <FSSelectEntitiesList
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:[],entityType:r.Group}},m={render:e=>({components:{FSSelectEntitiesList:i},setup(){return{args:e}},template:`
      <FSSelectEntitiesList
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:[],entityType:r.Dashboard}},c={render:e=>({components:{FSSelectEntitiesList:i},setup(){return{args:e}},template:`
      <FSSelectEntitiesList
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:[],entityType:r.Dashboard,singleSelect:!0,showRemove:!0}},g={render:()=>F(be),parameters:{controls:{disable:!0},docs:{source:{code:Te}}}},S={render:()=>F(Fe),parameters:{controls:{disable:!0},docs:{source:{code:Le}}}},y={render:e=>({components:{FSSelectEntitiesList:i},setup(){return{args:e}},template:`
      <FSSelectEntitiesList
        :entityType="args.entityType"
        :showRemove="true"
        v-model="args.modelValue"
      />
    `}),args:{entityType:r.Grouping,modelValue:[]}},f={render:e=>({components:{FSSelectEntitiesList:i},setup(){return{args:e}},template:`
      <FSSelectEntitiesList
        :entityType="args.entityType"
        :showRemove="true"
        v-model="args.modelValue"
      />
    `}),args:{entityType:r.Subgrouping,modelValue:[]}},E={render:()=>F(he),parameters:{controls:{disable:!0},docs:{source:{code:Ce}}}},Tt=["Default","DeviceOrganisations","Groups","Dashboards","DashboardsSingleSelect","Dialog","DialogDashboards","Groupings","Subgroupings","DialogSubgroupings"];var G,k,x;p.parameters={...p.parameters,docs:{...(G=p.parameters)==null?void 0:G.docs,source:{originalSource:`{
  args: {
    entityType: EntityType.Device,
    modelValue: []
  }
}`,...(x=(k=p.parameters)==null?void 0:k.docs)==null?void 0:x.source}}};var N,A,j;d.parameters={...d.parameters,docs:{...(N=d.parameters)==null?void 0:N.docs,source:{originalSource:`{
  render: () => h(SelectEntitiesListDeviceOrganisations),
  parameters: { controls: { disable: true }, docs: { source: { code: SelectEntitiesListDeviceOrganisationsSource } } }
}`,...(j=(A=d.parameters)==null?void 0:A.docs)==null?void 0:j.source}}};var q,z,H;u.parameters={...u.parameters,docs:{...(q=u.parameters)==null?void 0:q.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSSelectEntitiesList },
    setup() {
      return { args };
    },
    template: \`
      <FSSelectEntitiesList
        v-model="args.modelValue"
        v-bind="args"
      />
    \`,
  }),
  args: {
    modelValue: [],
    entityType: EntityType.Group,
  },
}`,...(H=(z=u.parameters)==null?void 0:z.docs)==null?void 0:H.source}}};var I,J,K;m.parameters={...m.parameters,docs:{...(I=m.parameters)==null?void 0:I.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSSelectEntitiesList },
    setup() {
      return { args };
    },
    template: \`
      <FSSelectEntitiesList
        v-model="args.modelValue"
        v-bind="args"
      />
    \`,
  }),
  args: {
    modelValue: [],
    entityType: EntityType.Dashboard,
  },
}`,...(K=(J=m.parameters)==null?void 0:J.docs)==null?void 0:K.source}}};var M,P,Q;c.parameters={...c.parameters,docs:{...(M=c.parameters)==null?void 0:M.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSSelectEntitiesList },
    setup() {
      return { args };
    },
    template: \`
      <FSSelectEntitiesList
        v-model="args.modelValue"
        v-bind="args"
      />
    \`,
  }),
  args: {
    modelValue: [],
    entityType: EntityType.Dashboard,
    singleSelect: true,
    showRemove: true,
  },
}`,...(Q=(P=c.parameters)==null?void 0:P.docs)==null?void 0:Q.source}}};var W,X,Y;g.parameters={...g.parameters,docs:{...(W=g.parameters)==null?void 0:W.docs,source:{originalSource:`{
  render: () => h(SelectEntitiesListDialog),
  parameters: { controls: { disable: true }, docs: { source: { code: SelectEntitiesListDialogSource } } }
}`,...(Y=(X=g.parameters)==null?void 0:X.docs)==null?void 0:Y.source}}};var Z,_,ee;S.parameters={...S.parameters,docs:{...(Z=S.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  render: () => h(SelectEntitiesListDialogDashboards),
  parameters: { controls: { disable: true }, docs: { source: { code: SelectEntitiesListDialogDashboardsSource } } }
}`,...(ee=(_=S.parameters)==null?void 0:_.docs)==null?void 0:ee.source}}};var te,ne,se;y.parameters={...y.parameters,docs:{...(te=y.parameters)==null?void 0:te.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSSelectEntitiesList },
    setup() {
      return { args };
    },
    template: \`
      <FSSelectEntitiesList
        :entityType="args.entityType"
        :showRemove="true"
        v-model="args.modelValue"
      />
    \`,
  }),
  args: {
    entityType: EntityType.Grouping,
    modelValue: []
  },
}`,...(se=(ne=y.parameters)==null?void 0:ne.docs)==null?void 0:se.source}}};var oe,re,ie;f.parameters={...f.parameters,docs:{...(oe=f.parameters)==null?void 0:oe.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSSelectEntitiesList },
    setup() {
      return { args };
    },
    template: \`
      <FSSelectEntitiesList
        :entityType="args.entityType"
        :showRemove="true"
        v-model="args.modelValue"
      />
    \`,
  }),
  args: {
    entityType: EntityType.Subgrouping,
    modelValue: []
  },
}`,...(ie=(re=f.parameters)==null?void 0:re.docs)==null?void 0:ie.source}}};var ae,le,pe;E.parameters={...E.parameters,docs:{...(ae=E.parameters)==null?void 0:ae.docs,source:{originalSource:`{
  render: () => h(SelectEntitiesListDialogSubgroupings),
  parameters: { controls: { disable: true }, docs: { source: { code: SelectEntitiesListDialogSubgroupingsSource } } }
}`,...(pe=(le=E.parameters)==null?void 0:le.docs)==null?void 0:pe.source}}};export{m as Dashboards,c as DashboardsSingleSelect,p as Default,d as DeviceOrganisations,g as Dialog,S as DialogDashboards,E as DialogSubgroupings,y as Groupings,u as Groups,f as Subgroupings,Tt as __namedExportsOrder,bt as default};
