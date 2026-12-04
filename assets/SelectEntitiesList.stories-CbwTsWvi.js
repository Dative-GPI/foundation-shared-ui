import{r as H}from"./iframe-B-aTjdgU.js";import{a as I,b as J}from"./properties-Qw-O9fbT.js";import{F as t,a as g,b as K}from"./FSDialogSelectEntities-Dg8fqkpu.js";import{F as c}from"./FSButton-CnMC0QuD.js";import{E as n}from"./applications-WAjZkOx7.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogSubmit-D9-8ppWR.js";import"./FSFadeOut-DnPgUn2-.js";import"./useBreakpoints-BUlwDCMl.js";import"./useColors-CjhsT2PJ.js";import"./css-B_AZAk4r.js";import"./FSDialog-Bw5cr8YC.js";import"./FSCard-BZg6SCzt.js";import"./FSRow-CA_gLnG8.js";import"./FSRouterLink-qMGg9vPi.js";import"./VProgressCircular-BVXw5LOz.js";import"./color-CmU1hPGL.js";import"./intersectionObserver-DeAXVn_K.js";import"./size-DBAVtyfh.js";import"./FSText-C9yQxUsL.js";import"./useSlots-BVnWFlln.js";import"./FSCol-CbFaK-Y1.js";import"./VDialog-Dd0kOxsW.js";import"./VOverlay-m43Qd8Ie.js";import"./easing-DY7PVvcf.js";import"./anchor-CUFzslut.js";import"./lazy-Ba4sW-ox.js";import"./router-4VCx4_Ap.js";import"./scopeId-yDI1GnDA.js";import"./transition-6b1RHmDX.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CgoHC2GQ.js";import"./VDefaultsProvider-D5yqZOZX.js";import"./FSSlideGroup-B6XnrSPm.js";import"./FSButtonNextIcon-DwBXZQ2f.js";import"./VSlideGroup-D1WRucuF.js";import"./index-DFnmWODV.js";import"./group-DXpaBL_F.js";import"./VIcon-pB5lRje4.js";import"./VSlideGroupItem-dV8Bq6GF.js";import"./FSSpan-C0hD_rtU.js";import"./FSIcon-kYxhQpBa.js";import"./attrs-MHE5gvkP.js";const Ce={title:"Core/Components/Lists/SelectEntitiesList",component:t,tags:["autodocs"],argTypes:{...J([K],t),...I(t)}},s={render:e=>({components:{FSSelectEntitiesList:t,FSButton:c},setup(){return{args:e}},template:`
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
    `}),args:{entityType:n.Subgrouping,selecteds:[],modelValue:!1}},xe=["DeviceOrganisations","Groups","Dashboards","DashboardsSingleSelect","Dialog","DialogDashboards","Groupings","Subgroupings","DialogSubgroupings"];var S,y,b;s.parameters={...s.parameters,docs:{...(S=s.parameters)==null?void 0:S.docs,source:{originalSource:`{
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
}`,...(b=(y=s.parameters)==null?void 0:y.docs)==null?void 0:b.source}}};var F,v,E;r.parameters={...r.parameters,docs:{...(F=r.parameters)==null?void 0:F.docs,source:{originalSource:`{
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
}`,...(k=(R=l.parameters)==null?void 0:R.docs)==null?void 0:k.source}}};var N,U,C;p.parameters={...p.parameters,docs:{...(N=p.parameters)==null?void 0:N.docs,source:{originalSource:`{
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
}`,...(C=(U=p.parameters)==null?void 0:U.docs)==null?void 0:C.source}}};var x,_,A;m.parameters={...m.parameters,docs:{...(x=m.parameters)==null?void 0:x.docs,source:{originalSource:`{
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
}`,...(A=(_=m.parameters)==null?void 0:_.docs)==null?void 0:A.source}}};var j,q,z;d.parameters={...d.parameters,docs:{...(j=d.parameters)==null?void 0:j.docs,source:{originalSource:`{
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
}`,...(z=(q=d.parameters)==null?void 0:q.docs)==null?void 0:z.source}}};export{o as Dashboards,a as DashboardsSingleSelect,s as DeviceOrganisations,i as Dialog,l as DialogDashboards,d as DialogSubgroupings,p as Groupings,r as Groups,m as Subgroupings,xe as __namedExportsOrder,Ce as default};
