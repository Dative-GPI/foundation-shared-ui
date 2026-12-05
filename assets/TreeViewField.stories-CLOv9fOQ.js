import{aa as G,r as n,af as $,am as q,ag as I,ai as m,b as r,an as U,ao as h,A as g}from"./iframe-KZFTAGMf.js";import{F as o}from"./FSTreeViewField-DqzS14b3.js";import{F as C}from"./FSCol-CzZjqlUv.js";import{_ as t}from"./FSDivider-Dh5slcN7.js";import{e as y}from"./rules-BFd1xjbu.js";import{_ as k}from"./FSForm-iKxP-Vdc.js";import{_ as B}from"./FSRow-DVcnl2k7.js";import{_ as M}from"./FSText-Ca9jLGbY.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-C6u2qmbn.js";import"./FSCard-LqSVA9TF.js";import"./FSRouterLink--h6V-zAw.js";import"./useColors-C8eBSsqS.js";import"./css-CVvFac3y.js";import"./useBreakpoints-7nK3XIqQ.js";import"./VProgressCircular-29htHq2y.js";import"./color-DmKNYxq8.js";import"./intersectionObserver-syuOUpaR.js";import"./size-B6BMzTEx.js";import"./VDialog-C1LRsFjC.js";import"./VOverlay-Dkr046e6.js";import"./easing-DY7PVvcf.js";import"./anchor-D_5xqt-F.js";import"./lazy-BM0yE3kK.js";import"./router-CKNo5HS_.js";import"./scopeId-DdUs0EoG.js";import"./transition-C2AracA3.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DFxnxWDO.js";import"./VDefaultsProvider-BXfKN_KU.js";import"./FSTextField-CU3c0uHo.js";import"./FSBaseField-De38zAqj.js";import"./FSSpan-CIM7kD4T.js";import"./useSlots-qGqrcwWi.js";import"./FSButton-CMhSTukt.js";import"./FSIcon-BLA9u7Nx.js";import"./VIcon-Bwb25Jjs.js";import"./attrs-MHE5gvkP.js";import"./useRules-Bp52OV5s.js";import"./VTextField-CI-TxZ6q.js";import"./VField-D4AzXiEy.js";import"./index-CVbvLUfJ.js";import"./VLabel-CIXHvRK9.js";import"./VInput-CTdXMZc1.js";import"./density-DV2rsm8C.js";import"./loader-BCF-m7Dd.js";import"./VProgressLinear-Caa_JSHX.js";import"./rounded-Cr2z7dM5.js";import"./index-D7lp_nxB.js";import"./FSCheckbox-DDyIluf4.js";import"./VCheckboxBtn-BGSriAHp.js";import"./VSelectionControl-DYsalvHI.js";import"./index-BPAdyE_c.js";import"./FSTreeView-S3ovILaT.js";import"./FSLoader-DhPVywrd.js";import"./elevation-CnLPtxZh.js";import"./VList-DkWYCSoE.js";import"./border-C461qkgJ.js";import"./variant-DTSXvY1x.js";import"./VImg-4Iou7Fyq.js";import"./VBtn-CMeOZm7O.js";import"./group-BkbS6jLU.js";import"./position-PoBjAqkV.js";import"./filter-RQCjAY0M.js";import"./FSFadeOut-BD6t33PG.js";import"./FSRadio-BKNXvH9G.js";import"./FSMenu-BOQmIxyq.js";import"./VMenu-DuByQwcd.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-y2KYP3z8.js";import"./times-CqUFey1a.js";import"./useDateFormat-DpVUezpR.js";import"./startOfDay-C4pDH4rb.js";const N=G({name:"TreeViewFieldVariations",setup(){const e=[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],i=n(null),a=n(["0","1","2"]),s=n("2"),u=n("2");return{items:e,value1:i,value2:a,value3:s,value4:u}}});function A(e,i,a,s,u,D){return q(),I(C,null,{default:m(()=>[r(o,{label:e.$tr("ui.examples.tree-view","Tree view"),items:e.items,modelValue:e.value1,"onUpdate:modelValue":i[0]||(i[0]=l=>e.value1=l)},null,8,["label","items","modelValue"]),r(t),r(o,{label:e.$tr("ui.examples.multiple-tree-view","Multiple tree view"),items:e.items,multiple:!0,modelValue:e.value2,"onUpdate:modelValue":i[1]||(i[1]=l=>e.value2=l)},null,8,["label","items","modelValue"]),r(t),r(o,{label:e.$tr("ui.examples.required-tree-view-with-description","Required tree view, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,items:e.items,modelValue:e.value3,"onUpdate:modelValue":i[2]||(i[2]=l=>e.value3=l)},null,8,["label","description","items","modelValue"]),r(t),r(o,{label:e.$tr("ui.examples.disabled-tree-view-with-description","Disabled tree view, with description"),description:e.$tr("ui.examples.description","description"),disabled:!0,items:e.items,modelValue:e.value4,"onUpdate:modelValue":i[3]||(i[3]=l=>e.value4=l)},null,8,["label","description","items","modelValue"])]),_:1})}const E=$(N,[["render",A]]),O=`<template>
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
`,j=G({name:"TreeViewFieldRules",setup(){const e=n(!1),i=[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],a=n(null),s=n([]),u=n([]);return{TreeViewRules:y,items:i,valid:e,value1:a,value2:s,value3:u}}});function z(e,i,a,s,u,D){return q(),I(k,{modelValue:e.valid,"onUpdate:modelValue":i[3]||(i[3]=l=>e.valid=l),variant:"standard"},{default:m(()=>[r(C,null,{default:m(()=>[r(B,null,{default:m(()=>[r(M,null,{default:m(()=>[U(" Form validity: "+h(e.valid??"false"),1)]),_:1})]),_:1}),r(t),r(o,{label:e.$tr("ui.examples.rules-required","Rules: required"),rules:[e.TreeViewRules.required()],items:e.items,required:!0,modelValue:e.value1,"onUpdate:modelValue":i[0]||(i[0]=l=>e.value1=l)},null,8,["label","rules","items","modelValue"]),r(t),r(o,{label:e.$tr("ui.examples.rules-min-2-options","Rules: min 2 options"),rules:[e.TreeViewRules.min(2)],items:e.items,multiple:!0,required:!0,modelValue:e.value2,"onUpdate:modelValue":i[1]||(i[1]=l=>e.value2=l)},null,8,["label","rules","items","modelValue"]),r(t),r(o,{label:e.$tr("ui.examples.rules-required-min-2-options-max","Rules: required & min 2 options & max 3 options"),rules:[e.TreeViewRules.required(),e.TreeViewRules.min(2),e.TreeViewRules.max(3)],items:e.items,multiple:!0,required:!0,modelValue:e.value3,"onUpdate:modelValue":i[2]||(i[2]=l=>e.value3=l)},null,8,["label","rules","items","modelValue"])]),_:1})]),_:1},8,["modelValue"])}const H=$(j,[["render",z]]),J=`<template>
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
`,mi={title:"Shared/Components/Input fields/TreeViewField",component:o,tags:["autodocs"],argTypes:{}},d={args:{label:"Tree view",items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Child of group 1",parentId:0}]}},p={render:()=>g(E),parameters:{controls:{disable:!0},docs:{source:{code:O}}}},v={render:()=>g(H),parameters:{controls:{disable:!0},docs:{source:{code:J}}}},di=["Default","Variations","Rules"];var b,c,V;d.parameters={...d.parameters,docs:{...(b=d.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    label: "Tree view",
    items: [
      { id: 0, label: "Group 1", icon: "mdi-account" },
      { id: 1, label: "Group 2" },
      { id: 2, label: "Child of group 1", parentId: 0 }
    ]
  }
}`,...(V=(c=d.parameters)==null?void 0:c.docs)==null?void 0:V.source}}};var w,f,F;p.parameters={...p.parameters,docs:{...(w=p.parameters)==null?void 0:w.docs,source:{originalSource:`{
  render: () => h(TreeViewFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TreeViewFieldVariationsSource } } }
}`,...(F=(f=p.parameters)==null?void 0:f.docs)==null?void 0:F.source}}};var T,S,R;v.parameters={...v.parameters,docs:{...(T=v.parameters)==null?void 0:T.docs,source:{originalSource:`{
  render: () => h(TreeViewFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: TreeViewFieldRulesSource } } }
}`,...(R=(S=v.parameters)==null?void 0:S.docs)==null?void 0:R.source}}};export{d as Default,v as Rules,p as Variations,di as __namedExportsOrder,mi as default};
