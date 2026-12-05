import{ag as $,r as n,ah as G,ao as q,ai as g,ak as m,b as i,ap as U,aq as h,A as D}from"./iframe-ChWg1bO0.js";import{F as o}from"./FSTreeViewField-hlXApTHM.js";import{F as I}from"./FSCol-COe1NFk4.js";import{_ as t}from"./FSDivider-Bmvk-BB1.js";import{e as y}from"./rules-3TlnW5Z2.js";import{_ as k}from"./FSForm-DmO5aen-.js";import{_ as B}from"./FSRow-BXp5ti0G.js";import{_ as M}from"./FSText-jFLrOBk9.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-u85pzc75.js";import"./FSCard-B5u5-E6q.js";import"./FSRouterLink-CF3ryPgf.js";import"./useColors-is7B3m9j.js";import"./css-COcwi08l.js";import"./useBreakpoints-CwUsbGmo.js";import"./VProgressCircular-Cr5R5rQ4.js";import"./color-D4e_dZpm.js";import"./intersectionObserver-D-TFQjrw.js";import"./size-CngttphG.js";import"./VDialog-BIon7CHk.js";import"./VOverlay-BWkKAeCC.js";import"./easing-DY7PVvcf.js";import"./anchor-CQZdfAWC.js";import"./lazy-BBSqAJOU.js";import"./router-3JlcL8q3.js";import"./scopeId-Dxhno8kZ.js";import"./transition-DD5wxsg9.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-BGdvd8qK.js";import"./VDefaultsProvider-C3GIxot4.js";import"./FSTextField-BGq8d6Ay.js";import"./FSBaseField-DFU7FU2i.js";import"./FSSpan-77fyAZvC.js";import"./useSlots-DBH3ABeW.js";import"./FSButton-BMjJkItZ.js";import"./FSIcon-Bp3sTx73.js";import"./VIcon-DaRJxL6b.js";import"./attrs-MHE5gvkP.js";import"./useRules-BMprzCjs.js";import"./VTextField-9HYFlmrp.js";import"./VField-CYL-nDWF.js";import"./index-rGAyaoUO.js";import"./VLabel-8FdqaVPU.js";import"./VInput-qaCOmFrR.js";import"./density-OKRASUA3.js";import"./loader-CNKicBFC.js";import"./VProgressLinear-CRlmVHwK.js";import"./rounded-BtWJHexY.js";import"./index-DPanDaW9.js";import"./FSCheckbox-CIwd1V_q.js";import"./VCheckboxBtn-BvWYl0In.js";import"./VSelectionControl-CYtfIvGR.js";import"./index-DhraZP1z.js";import"./FSTreeView-956K6-fw.js";import"./FSLoader-g1qUD_xw.js";import"./elevation-DiSDk9It.js";import"./VList-D9kmvnW6.js";import"./border-aqeOBM0u.js";import"./variant-CLeNVKZN.js";import"./VImg-C0XMNFpw.js";import"./VBtn-D3vmwqrO.js";import"./group-DT13Ga8j.js";import"./position-BUB_-Yez.js";import"./filter-B5kx70Yo.js";import"./FSFadeOut-DQpD8SKh.js";import"./FSRadio-cYyte10Q.js";import"./FSMenu-CLYeDHJp.js";import"./VMenu-Bxg0CHHZ.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-DkL-iQgg.js";import"./times-CqUFey1a.js";import"./useDateFormat-iX-7WsXn.js";import"./startOfDay-C4pDH4rb.js";const N=$({name:"TreeViewFieldVariations",setup(){const e=[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],r=n(null),a=n(["0","1","2"]),s=n("2"),u=n("2");return{items:e,value1:r,value2:a,value3:s,value4:u}}});function A(e,r,a,s,u,C){return q(),g(I,null,{default:m(()=>[i(o,{label:e.$tr("ui.examples.tree-view","Tree view"),items:e.items,modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=l=>e.value1=l)},null,8,["label","items","modelValue"]),i(t),i(o,{label:e.$tr("ui.examples.multiple-tree-view","Multiple tree view"),items:e.items,multiple:!0,modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=l=>e.value2=l)},null,8,["label","items","modelValue"]),i(t),i(o,{label:e.$tr("ui.examples.required-tree-view-with-description","Required tree view, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,items:e.items,modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=l=>e.value3=l)},null,8,["label","description","items","modelValue"]),i(t),i(o,{label:e.$tr("ui.examples.disabled-tree-view-with-description","Disabled tree view, with description"),description:e.$tr("ui.examples.description","description"),disabled:!0,items:e.items,modelValue:e.value4,"onUpdate:modelValue":r[3]||(r[3]=l=>e.value4=l)},null,8,["label","description","items","modelValue"])]),_:1})}const E=G(N,[["render",A]]),O=`<template>
  <FSCol>
    <FSTreeViewField
      :label="$tr('ui.examples.tree-view', 'Tree view')"
      :items="items"
      v-model="value1"
    />
    <FSDivider />
    <FSTreeViewField
      :label="$tr('ui.examples.multiple-tree-view', 'Multiple tree view')"
      :items="items"
      :multiple="true"
      v-model="value2"
    />
    <FSDivider />
    <FSTreeViewField
      :label="$tr('ui.examples.required-tree-view-with-description', 'Required tree view, with description')"
      :description="$tr('ui.examples.description-for-this-field', 'Description for this field')"
      :required="true"
      :items="items"
      v-model="value3"
    />
    <FSDivider />
    <FSTreeViewField
      :label="$tr('ui.examples.disabled-tree-view-with-description', 'Disabled tree view, with description')"
      :description="$tr('ui.examples.description', 'description')"
      :disabled="true"
      :items="items"
      v-model="value4"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "TreeViewFieldVariations",
  setup() {
    const items = [{
      id: 0,
      label: "Group 1",
      icon: "mdi-account"
    }, {
      id: 1,
      label: "Group 2"
    }, {
      id: 2,
      label: "Group 3"
    }, {
      id: 3,
      label: "Group 4",
      parentId: 0
    }, {
      id: 4,
      label: "Group 5",
      parentId: 0
    }, {
      id: 5,
      label: "Group 6",
      parentId: 3
    }];
    const value1 = ref<number | null>(null);
    const value2 = ref(["0", "1", "2"]);
    const value3 = ref("2");
    const value4 = ref("2");

    return {
      items,
      value1,
      value2,
      value3,
      value4
    };
  }
});
<\/script>
`,j=$({name:"TreeViewFieldRules",setup(){const e=n(!1),r=[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],a=n(null),s=n([]),u=n([]);return{TreeViewRules:y,items:r,valid:e,value1:a,value2:s,value3:u}}});function z(e,r,a,s,u,C){return q(),g(k,{modelValue:e.valid,"onUpdate:modelValue":r[3]||(r[3]=l=>e.valid=l),variant:"standard"},{default:m(()=>[i(I,null,{default:m(()=>[i(B,null,{default:m(()=>[i(M,null,{default:m(()=>[U(" Form validity: "+h(e.valid??"false"),1)]),_:1})]),_:1}),i(t),i(o,{label:e.$tr("ui.examples.rules-required","Rules: required"),rules:[e.TreeViewRules.required()],items:e.items,required:!0,modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=l=>e.value1=l)},null,8,["label","rules","items","modelValue"]),i(t),i(o,{label:e.$tr("ui.examples.rules-min-2-options","Rules: min 2 options"),rules:[e.TreeViewRules.min(2)],items:e.items,multiple:!0,required:!0,modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=l=>e.value2=l)},null,8,["label","rules","items","modelValue"]),i(t),i(o,{label:e.$tr("ui.examples.rules-required-min-2-options-max","Rules: required & min 2 options & max 3 options"),rules:[e.TreeViewRules.required(),e.TreeViewRules.min(2),e.TreeViewRules.max(3)],items:e.items,multiple:!0,required:!0,modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=l=>e.value3=l)},null,8,["label","rules","items","modelValue"])]),_:1})]),_:1},8,["modelValue"])}const H=G(j,[["render",z]]),J=`<template>
  <FSForm
    v-model="valid"
    variant="standard"
  >
    <FSCol>
      <FSRow>
        <FSText>
          Form validity: {{ valid ?? "false" }}
        </FSText>
      </FSRow>
      <FSDivider />
      <FSTreeViewField
        :label="$tr('ui.examples.rules-required', 'Rules: required')"
        :rules="[TreeViewRules.required()]"
        :items="items"
        :required="true"
        v-model="value1"
      />
      <FSDivider />
      <FSTreeViewField
        :label="$tr('ui.examples.rules-min-2-options', 'Rules: min 2 options')"
        :rules="[TreeViewRules.min(2)]"
        :items="items"
        :multiple="true"
        :required="true"
        v-model="value2"
      />
      <FSDivider />
      <FSTreeViewField
        :label="$tr('ui.examples.rules-required-min-2-options-max', 'Rules: required & min 2 options & max 3 options')"
        :rules="[TreeViewRules.required(), TreeViewRules.min(2), TreeViewRules.max(3)]"
        :items="items"
        :multiple="true"
        :required="true"
        v-model="value3"
      />
    </FSCol>
  </FSForm>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { TreeViewRules } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "TreeViewFieldRules",
  setup() {
    const valid = ref(false);
    const items = [{
      id: 0,
      label: "Group 1",
      icon: "mdi-account"
    }, {
      id: 1,
      label: "Group 2"
    }, {
      id: 2,
      label: "Group 3"
    }, {
      id: 3,
      label: "Group 4",
      parentId: 0
    }, {
      id: 4,
      label: "Group 5",
      parentId: 0
    }, {
      id: 5,
      label: "Group 6",
      parentId: 3
    }];
    const value1 = ref<number | null>(null);
    const value2 = ref<number[]>([]);
    const value3 = ref<number[]>([]);

    return {
      TreeViewRules,
      items,
      valid,
      value1,
      value2,
      value3
    };
  }
});
<\/script>
`,mr={title:"Shared/Components/Input fields/TreeViewField",component:o,args:{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Child of group 1",parentId:0}]},tags:["autodocs"],argTypes:{}},p={args:{label:"Tree view"}},d={render:()=>D(E),parameters:{controls:{disable:!0},docs:{source:{code:O}}}},v={render:()=>D(H),parameters:{controls:{disable:!0},docs:{source:{code:J}}}},pr=["Default","Variations","Rules"];var V,b,c;p.parameters={...p.parameters,docs:{...(V=p.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    label: "Tree view"
  }
}`,...(c=(b=p.parameters)==null?void 0:b.docs)==null?void 0:c.source}}};var w,f,F;d.parameters={...d.parameters,docs:{...(w=d.parameters)==null?void 0:w.docs,source:{originalSource:`{
  render: () => h(TreeViewFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TreeViewFieldVariationsSource } } }
}`,...(F=(f=d.parameters)==null?void 0:f.docs)==null?void 0:F.source}}};var T,S,R;v.parameters={...v.parameters,docs:{...(T=v.parameters)==null?void 0:T.docs,source:{originalSource:`{
  render: () => h(TreeViewFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: TreeViewFieldRulesSource } } }
}`,...(R=(S=v.parameters)==null?void 0:S.docs)==null?void 0:R.source}}};export{p as Default,v as Rules,d as Variations,pr as __namedExportsOrder,mr as default};
