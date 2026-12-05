import{aa as G,r as n,af as $,am as q,ag as I,ai as m,b as r,an as U,ao as h,A as g}from"./iframe-DRYd8-rE.js";import{F as o}from"./FSTreeViewField-o5lFcBHP.js";import{F as C}from"./FSCol-DyMOPWAa.js";import{_ as t}from"./FSDivider-Dru8lwOF.js";import{e as y}from"./rules-CZCtsIPE.js";import{_ as k}from"./FSForm-D8xZ9aHv.js";import{_ as B}from"./FSRow-C30c82we.js";import{_ as M}from"./FSText-2XczAiWf.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-MEi41mfd.js";import"./FSCard-schC8JFg.js";import"./FSRouterLink-uYsjdOmH.js";import"./useColors-DLwV41R9.js";import"./css-DLqjJy08.js";import"./useBreakpoints-BMjyCyED.js";import"./VProgressCircular-CzDIcpQs.js";import"./color-CwN6KGm-.js";import"./intersectionObserver-tlzbhX34.js";import"./size-CUGKKYUk.js";import"./VDialog-VtSNGK8W.js";import"./VOverlay-BO--9FM4.js";import"./easing-DY7PVvcf.js";import"./anchor-DcLjiaPz.js";import"./lazy-KHo24J4Z.js";import"./router-B2aUiXPD.js";import"./scopeId-DCjQ1-6a.js";import"./transition-BDc_bc7I.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C8yDg7OQ.js";import"./VDefaultsProvider-DcXUL0P7.js";import"./FSTextField-X-ox9_qP.js";import"./FSBaseField-4PjvRxbN.js";import"./FSSpan-Dih4vwh9.js";import"./useSlots-C-JOfHb7.js";import"./FSButton-DI7BRigq.js";import"./FSIcon-CKa2dZht.js";import"./VIcon-FY4CLpxi.js";import"./attrs-MHE5gvkP.js";import"./useRules-DrjSgQ7q.js";import"./VTextField-CgLU4UZq.js";import"./VField-BP07NVnM.js";import"./index-ClOxyLka.js";import"./VLabel-DHBCZRLN.js";import"./VInput-BfctrBtS.js";import"./density--IXOrkWl.js";import"./loader-cFGsCbZ9.js";import"./VProgressLinear-BGK88qyr.js";import"./rounded-D4gONot-.js";import"./index-DVw7Hg4U.js";import"./FSCheckbox-6VPDEYJ1.js";import"./VCheckboxBtn-C7jA5Svl.js";import"./VSelectionControl-BcwJhtUB.js";import"./index-DqUDtr7i.js";import"./FSTreeView-B90HvjMk.js";import"./FSLoader-X4jPupJm.js";import"./elevation-qSDz8bRc.js";import"./VList-3jtpHTpd.js";import"./border-C3aagDxB.js";import"./variant-ytOc7xQC.js";import"./VImg-CEcwWO9q.js";import"./VBtn-DTJXET0X.js";import"./group-ChuQJhr4.js";import"./position-Dzay84tJ.js";import"./filter-Do-AjGua.js";import"./FSFadeOut-BZKVEkd3.js";import"./FSRadio-CF0W97tV.js";import"./FSMenu-D-7Awe-l.js";import"./VMenu-DX0_TvOK.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-BEtQLySx.js";import"./times-CqUFey1a.js";import"./useDateFormat-UgmVtRyB.js";import"./startOfDay-C4pDH4rb.js";const N=G({name:"TreeViewFieldVariations",setup(){const e=[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],i=n(null),a=n(["0","1","2"]),s=n("2"),u=n("2");return{items:e,value1:i,value2:a,value3:s,value4:u}}});function A(e,i,a,s,u,D){return q(),I(C,null,{default:m(()=>[r(o,{label:e.$tr("ui.examples.tree-view","Tree view"),items:e.items,modelValue:e.value1,"onUpdate:modelValue":i[0]||(i[0]=l=>e.value1=l)},null,8,["label","items","modelValue"]),r(t),r(o,{label:e.$tr("ui.examples.multiple-tree-view","Multiple tree view"),items:e.items,multiple:!0,modelValue:e.value2,"onUpdate:modelValue":i[1]||(i[1]=l=>e.value2=l)},null,8,["label","items","modelValue"]),r(t),r(o,{label:e.$tr("ui.examples.required-tree-view-with-description","Required tree view, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,items:e.items,modelValue:e.value3,"onUpdate:modelValue":i[2]||(i[2]=l=>e.value3=l)},null,8,["label","description","items","modelValue"]),r(t),r(o,{label:e.$tr("ui.examples.disabled-tree-view-with-description","Disabled tree view, with description"),description:e.$tr("ui.examples.description","description"),disabled:!0,items:e.items,modelValue:e.value4,"onUpdate:modelValue":i[3]||(i[3]=l=>e.value4=l)},null,8,["label","description","items","modelValue"])]),_:1})}const E=$(N,[["render",A]]),O=`<template>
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
