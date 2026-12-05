import{aa as b,r as a,af as T,am as D,ag as v,ai as o,b as s,an as C,ao as w,A as F}from"./iframe-KZFTAGMf.js";import{a as de,b as ue}from"./properties-Qw-O9fbT.js";import{F as i,_ as O,b as me}from"./FSDialogSelectEntities-DpN_xvsI.js";import{E as r}from"./applications-WAjZkOx7.js";import{_ as l}from"./FSButton-CMhSTukt.js";import{F as R}from"./FSCol-CzZjqlUv.js";import{_ as U}from"./FSRow-DVcnl2k7.js";import{_ as G}from"./FSText-Ca9jLGbY.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogSubmit-BR-bXuIe.js";import"./FSFadeOut-BD6t33PG.js";import"./useBreakpoints-7nK3XIqQ.js";import"./useColors-C8eBSsqS.js";import"./css-CVvFac3y.js";import"./FSDialog-1WwFoNBh.js";import"./FSCard-LqSVA9TF.js";import"./FSRouterLink--h6V-zAw.js";import"./VProgressCircular-29htHq2y.js";import"./color-DmKNYxq8.js";import"./intersectionObserver-syuOUpaR.js";import"./size-B6BMzTEx.js";import"./VDialog-C1LRsFjC.js";import"./VOverlay-Dkr046e6.js";import"./easing-DY7PVvcf.js";import"./anchor-D_5xqt-F.js";import"./lazy-BM0yE3kK.js";import"./router-CKNo5HS_.js";import"./scopeId-DdUs0EoG.js";import"./transition-C2AracA3.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DFxnxWDO.js";import"./VDefaultsProvider-BXfKN_KU.js";import"./FSSlideGroup-DAIxHd9P.js";import"./FSButtonNextIcon-CjL6B8DF.js";import"./useSlots-qGqrcwWi.js";import"./VSlideGroup-CrRcS0dW.js";import"./index-CVbvLUfJ.js";import"./group-BkbS6jLU.js";import"./VIcon-Bwb25Jjs.js";import"./VSlideGroupItem-BCjw-BMt.js";import"./FSSpan-CIM7kD4T.js";import"./FSIcon-BLA9u7Nx.js";import"./attrs-MHE5gvkP.js";const ce=b({name:"SelectEntitiesListDeviceOrganisations",setup(){const e=a(["1"]);return{EntityType:r,modelValue:e}}});function ge(e,t,L,V,$,h){return D(),v(i,{modelValue:e.modelValue,"onUpdate:modelValue":t[0]||(t[0]=n=>e.modelValue=n),entityType:e.EntityType.Device,showRemove:!0},{"base-list-toolbar":o(()=>[s(l,{label:e.$tr("ui.examples.unassigned","Unassigned")},null,8,["label"])]),_:1},8,["modelValue","entityType"])}const Se=T(ce,[["render",ge]]),ye=`<template>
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
`,fe=b({name:"SelectEntitiesListDialog",setup(){const e=a(!1),t=a([]);return{dialog:e,EntityType:r,selecteds:t}}});function Ee(e,t,L,V,$,h){return D(),v(R,null,{default:o(()=>[s(U,{align:"center-left"},{default:o(()=>[s(l,{label:e.$tr("ui.examples.open-dialog","Open dialog"),onClick:t[0]||(t[0]=n=>e.dialog=!0)},null,8,["label"]),s(G,null,{default:o(()=>[C(w(e.$tr("ui.examples.selected-count","{0} selected",e.selecteds.length)),1)]),_:1})]),_:1}),s(O,{entityType:e.EntityType.Group,selecteds:e.selecteds,"onUpdate:selecteds":t[1]||(t[1]=n=>e.selecteds=n),modelValue:e.dialog,"onUpdate:modelValue":t[2]||(t[2]=n=>e.dialog=n)},{"base-list-toolbar":o(()=>[s(l,{label:e.$tr("ui.examples.unassigned","Unassigned")},null,8,["label"])]),_:1},8,["entityType","selecteds","modelValue"])]),_:1})}const be=T(fe,[["render",Ee]]),Te=`<template>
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
`,De=b({name:"SelectEntitiesListDialogDashboards",setup(){const e=a(!1),t=a([]);return{dialog:e,EntityType:r,selecteds:t}}});function ve(e,t,L,V,$,h){return D(),v(R,null,{default:o(()=>[s(U,{align:"center-left"},{default:o(()=>[s(l,{label:e.$tr("ui.examples.open-dialog","Open dialog"),onClick:t[0]||(t[0]=n=>e.dialog=!0)},null,8,["label"]),s(G,null,{default:o(()=>[C(w(e.$tr("ui.examples.selected-count","{0} selected",e.selecteds.length)),1)]),_:1})]),_:1}),s(O,{entityType:e.EntityType.Dashboard,selecteds:e.selecteds,"onUpdate:selecteds":t[1]||(t[1]=n=>e.selecteds=n),modelValue:e.dialog,"onUpdate:modelValue":t[2]||(t[2]=n=>e.dialog=n)},null,8,["entityType","selecteds","modelValue"])]),_:1})}const Fe=T(De,[["render",ve]]),Le=`<template>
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
`,Ve=b({name:"SelectEntitiesListDialogSubgroupings",setup(){const e=a(!1),t=a([]);return{dialog:e,EntityType:r,selecteds:t}}});function $e(e,t,L,V,$,h){return D(),v(R,null,{default:o(()=>[s(U,{align:"center-left"},{default:o(()=>[s(l,{label:e.$tr("ui.examples.open-dialog","Open dialog"),onClick:t[0]||(t[0]=n=>e.dialog=!0)},null,8,["label"]),s(G,null,{default:o(()=>[C(w(e.$tr("ui.examples.selected-count","{0} selected",e.selecteds.length)),1)]),_:1})]),_:1}),s(O,{entityType:e.EntityType.Subgrouping,selecteds:e.selecteds,"onUpdate:selecteds":t[1]||(t[1]=n=>e.selecteds=n),modelValue:e.dialog,"onUpdate:modelValue":t[2]||(t[2]=n=>e.dialog=n)},null,8,["entityType","selecteds","modelValue"])]),_:1})}const he=T(Ve,[["render",$e]]),Ce=`<template>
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
`,Et={title:"Core/Components/Lists/SelectEntitiesList",component:i,tags:["autodocs"],argTypes:{...ue([me],i),...de(i)}},p={args:{entityType:r.Device,modelValue:[]}},d={render:()=>F(Se),parameters:{controls:{disable:!0},docs:{source:{code:ye}}}},u={render:e=>({components:{FSSelectEntitiesList:i},setup(){return{args:e}},template:`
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
    `}),args:{entityType:r.Subgrouping,modelValue:[]}},E={render:()=>F(he),parameters:{controls:{disable:!0},docs:{source:{code:Ce}}}},bt=["Default","DeviceOrganisations","Groups","Dashboards","DashboardsSingleSelect","Dialog","DialogDashboards","Groupings","Subgroupings","DialogSubgroupings"];var B,k,x;p.parameters={...p.parameters,docs:{...(B=p.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: {
    entityType: EntityType.Device,
    modelValue: []
  }
}`,...(x=(k=p.parameters)==null?void 0:k.docs)==null?void 0:x.source}}};var A,N,j;d.parameters={...d.parameters,docs:{...(A=d.parameters)==null?void 0:A.docs,source:{originalSource:`{
  render: () => h(SelectEntitiesListDeviceOrganisations),
  parameters: { controls: { disable: true }, docs: { source: { code: SelectEntitiesListDeviceOrganisationsSource } } }
}`,...(j=(N=d.parameters)==null?void 0:N.docs)==null?void 0:j.source}}};var q,z,H;u.parameters={...u.parameters,docs:{...(q=u.parameters)==null?void 0:q.docs,source:{originalSource:`{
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
}`,...(pe=(le=E.parameters)==null?void 0:le.docs)==null?void 0:pe.source}}};export{m as Dashboards,c as DashboardsSingleSelect,p as Default,d as DeviceOrganisations,g as Dialog,S as DialogDashboards,E as DialogSubgroupings,y as Groupings,u as Groups,f as Subgroupings,bt as __namedExportsOrder,Et as default};
