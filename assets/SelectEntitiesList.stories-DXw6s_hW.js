import{r as H}from"./iframe-De564Lvy.js";import{a as I,b as J}from"./properties-Qw-O9fbT.js";import{F as t,a as g,b as K}from"./FSDialogSelectEntities-B1EkrJh_.js";import{_ as c}from"./FSButton-g4jUB-bX.js";import{E as n}from"./applications-WAjZkOx7.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogSubmit-Dmuz0-C8.js";import"./FSFadeOut-BYwklNOo.js";import"./useBreakpoints-B_yvx5Ag.js";import"./useColors-BWhAc6hj.js";import"./css-B2gyzWSq.js";import"./FSDialog-T2BjSFTg.js";import"./FSCard-Czht5O4F.js";import"./FSRow-Bc1yQcyV.js";import"./FSRouterLink-DPG4bpex.js";import"./VProgressCircular-BLQwFda8.js";import"./color-Dew67lZ5.js";import"./intersectionObserver-CGOawXOz.js";import"./size-DwV3e8PF.js";import"./FSText-CNxgkCgG.js";import"./useSlots-BcFBxyLv.js";import"./FSCol-DWYCFRJ_.js";import"./VDialog-DiK9qHcN.js";import"./VOverlay-CX2SSTzI.js";import"./easing-DY7PVvcf.js";import"./anchor-CCs4m8hj.js";import"./lazy-BzoR2zsH.js";import"./router-h-H0GcNS.js";import"./scopeId-DinhqSzg.js";import"./transition-CF66bC4x.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CxNM7quQ.js";import"./VDefaultsProvider-CykbZMRH.js";import"./FSSlideGroup-vr5ut--Z.js";import"./FSButtonNextIcon-BDtBU_0g.js";import"./VSlideGroup-C7jIwNI5.js";import"./index-VQR60qMC.js";import"./group-ChN9oS04.js";import"./VIcon-CSI-R79Y.js";import"./VSlideGroupItem-BS6uoQCK.js";import"./FSSpan-NdrW4Ufv.js";import"./FSIcon-jJ3SMmGH.js";import"./attrs-MHE5gvkP.js";const Ue={title:"Core/Components/Lists/SelectEntitiesList",component:t,tags:["autodocs"],argTypes:{...J([K],t),...I(t)}},s={render:e=>({components:{FSSelectEntitiesList:t,FSButton:c},setup(){return{args:e}},template:`
      <FSSelectEntitiesList
        v-model="args.modelValue"
        v-bind="args"
      >
        <template #base-list-toolbar>
          <FSButton label="Non affecté" />
        </template>
      </FSSelectEntitiesList>
    `}),args:{modelValue:["1"],entityType:n.Device,showRemove:!0}},r={render:e=>({components:{FSSelectEntitiesList:t},setup(){return{args:e}},template:`
      <FSSelectEntitiesList
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:[],entityType:n.Group}},o={render:e=>({components:{FSSelectEntitiesList:t},setup(){return{args:e}},template:`
      <FSSelectEntitiesList
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:[],entityType:n.Dashboard}},a={render:e=>({components:{FSSelectEntitiesList:t},setup(){return{args:e}},template:`
      <FSSelectEntitiesList
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:[],entityType:n.Dashboard,singleSelect:!0,showRemove:!0}},i={render:e=>({components:{FSDialogSelectEntities:g,FSButton:c},setup(){const u=H(!1);return{args:e,dialogOpen:u}},template:`
      <FSButton
        label="Open Dialog"
        @click="dialogOpen = true"
      />
      <FSDialogSelectEntities
        v-model="dialogOpen"
        v-model:selecteds="args.selecteds"
        v-bind="args"
      >
        <template #base-list-toolbar>
          <FSButton label="Non affecté" />
        </template>
      </FSDialogSelectEntities>
    `}),args:{entityType:n.Group,selecteds:[]}},l={render:e=>({components:{FSDialogSelectEntities:g,FSButton:c},setup(){const u=H(!1);return{args:e,dialogOpen:u}},template:`
      <FSButton
        label="Open Dialog"
        @click="dialogOpen = true"
      />
      <FSDialogSelectEntities
        v-model="dialogOpen"
        v-model:selecteds="args.selecteds"
        v-bind="args"
      />
    `}),args:{entityType:n.Dashboard,selecteds:[]}},p={render:e=>({components:{FSSelectEntitiesList:t},setup(){return{args:e}},template:`
      <FSSelectEntitiesList
        :entityType="args.entityType"
        :showRemove="true"
        v-model="args.modelValue"
      />
    `}),args:{entityType:n.Grouping,modelValue:[]}},m={render:e=>({components:{FSSelectEntitiesList:t},setup(){return{args:e}},template:`
      <FSSelectEntitiesList
        :entityType="args.entityType"
        :showRemove="true"
        v-model="args.modelValue"
      />
    `}),args:{entityType:n.Subgrouping,modelValue:[]}},d={render:e=>({components:{FSDialogSelectEntities:g,FSButton:c},setup(){return{args:e}},template:`
      <FSDialogSelectEntities
        :entityType="args.entityType"
        v-model:selecteds="args.selecteds"
        v-model:modelValue="args.modelValue"
        @update:selecteds="args['onUpdate:selecteds']"
        @update:modelValue="args['onUpdate:modelValue']"
      />
      <FSButton
        @click="args.modelValue = true"
        label="Open Dialog"
      />
    `}),args:{entityType:n.Subgrouping,selecteds:[],modelValue:!1}},Ce=["DeviceOrganisations","Groups","Dashboards","DashboardsSingleSelect","Dialog","DialogDashboards","Groupings","Subgroupings","DialogSubgroupings"];var S,y,F;s.parameters={...s.parameters,docs:{...(S=s.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSSelectEntitiesList, FSButton },
    setup() {
      return { args };
    },
    template: \`
      <FSSelectEntitiesList
        v-model="args.modelValue"
        v-bind="args"
      >
        <template #base-list-toolbar>
          <FSButton label="Non affecté" />
        </template>
      </FSSelectEntitiesList>
    \`,
  }),
  args: {
    modelValue: ["1"],
    entityType: EntityType.Device,
    showRemove: true,
  },
}`,...(F=(y=s.parameters)==null?void 0:y.docs)==null?void 0:F.source}}};var b,v,E;r.parameters={...r.parameters,docs:{...(b=r.parameters)==null?void 0:b.docs,source:{originalSource:`{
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
}`,...(E=(v=r.parameters)==null?void 0:v.docs)==null?void 0:E.source}}};var T,D,V;o.parameters={...o.parameters,docs:{...(T=o.parameters)==null?void 0:T.docs,source:{originalSource:`{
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
}`,...(V=(D=o.parameters)==null?void 0:D.docs)==null?void 0:V.source}}};var L,f,O;a.parameters={...a.parameters,docs:{...(L=a.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
}`,...(O=(f=a.parameters)==null?void 0:f.docs)==null?void 0:O.source}}};var h,B,G;i.parameters={...i.parameters,docs:{...(h=i.parameters)==null?void 0:h.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSDialogSelectEntities, FSButton },
    setup() {
      const dialogOpen = ref(false);
      return { args, dialogOpen };
    },
    template: \`
      <FSButton
        label="Open Dialog"
        @click="dialogOpen = true"
      />
      <FSDialogSelectEntities
        v-model="dialogOpen"
        v-model:selecteds="args.selecteds"
        v-bind="args"
      >
        <template #base-list-toolbar>
          <FSButton label="Non affecté" />
        </template>
      </FSDialogSelectEntities>
    \`,
  }),
  args: {
    entityType: EntityType.Group,
    selecteds: [],
  },
}`,...(G=(B=i.parameters)==null?void 0:B.docs)==null?void 0:G.source}}};var w,R,k;l.parameters={...l.parameters,docs:{...(w=l.parameters)==null?void 0:w.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSDialogSelectEntities, FSButton },
    setup() {
      const dialogOpen = ref(false);
      return { args, dialogOpen };
    },
    template: \`
      <FSButton
        label="Open Dialog"
        @click="dialogOpen = true"
      />
      <FSDialogSelectEntities
        v-model="dialogOpen"
        v-model:selecteds="args.selecteds"
        v-bind="args"
      />
    \`,
  }),
  args: {
    entityType: EntityType.Dashboard,
    selecteds: [],
  },
}`,...(k=(R=l.parameters)==null?void 0:R.docs)==null?void 0:k.source}}};var _,N,U;p.parameters={...p.parameters,docs:{...(_=p.parameters)==null?void 0:_.docs,source:{originalSource:`{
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
}`,...(U=(N=p.parameters)==null?void 0:N.docs)==null?void 0:U.source}}};var C,x,A;m.parameters={...m.parameters,docs:{...(C=m.parameters)==null?void 0:C.docs,source:{originalSource:`{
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
}`,...(A=(x=m.parameters)==null?void 0:x.docs)==null?void 0:A.source}}};var j,q,z;d.parameters={...d.parameters,docs:{...(j=d.parameters)==null?void 0:j.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSDialogSelectEntities, FSButton },
    setup() {
      return { args };
    },
    template: \`
      <FSDialogSelectEntities
        :entityType="args.entityType"
        v-model:selecteds="args.selecteds"
        v-model:modelValue="args.modelValue"
        @update:selecteds="args['onUpdate:selecteds']"
        @update:modelValue="args['onUpdate:modelValue']"
      />
      <FSButton
        @click="args.modelValue = true"
        label="Open Dialog"
      />
    \`,
  }),
  args: {
    entityType: EntityType.Subgrouping,
    selecteds: [],
    modelValue: false
  },
}`,...(z=(q=d.parameters)==null?void 0:q.docs)==null?void 0:z.source}}};export{o as Dashboards,a as DashboardsSingleSelect,s as DeviceOrganisations,i as Dialog,l as DialogDashboards,d as DialogSubgroupings,p as Groupings,r as Groups,m as Subgroupings,Ce as __namedExportsOrder,Ue as default};
