import{aa as G,r as n,af as $,am as q,ag as I,ai as m,b as r,an as U,ao as h,A as g}from"./iframe-BZxavCRf.js";import{F as o}from"./FSTreeViewField-E3lV_IC4.js";import{F as C}from"./FSCol-CUsSAbns.js";import{_ as t}from"./FSDivider-DLVJX_67.js";import{e as y}from"./rules-Blg9OPl_.js";import{_ as k}from"./FSForm-BzmfdjkY.js";import{_ as B}from"./FSRow-CY84yEQi.js";import{_ as M}from"./FSText-BAeVnxsh.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-C2XmKTzX.js";import"./FSCard--bR-FrhF.js";import"./FSRouterLink-CI7iuyml.js";import"./useColors-BLLxtA7t.js";import"./css-E5CjE1ac.js";import"./useBreakpoints-Tne4Lq1B.js";import"./VProgressCircular-DTs9W1xD.js";import"./color-C9_cIWFp.js";import"./intersectionObserver-CbNC3_ba.js";import"./size-NRX1d6RP.js";import"./VDialog-DocYzSXN.js";import"./VOverlay-CSi2ILXg.js";import"./easing-DY7PVvcf.js";import"./anchor-DdgIBpXv.js";import"./lazy-ZE2MeIL8.js";import"./router-CHQ2X4T-.js";import"./scopeId-Dc0iMhT3.js";import"./transition-xNGgt7aB.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DwrF_5fr.js";import"./VDefaultsProvider-p0CLmfWl.js";import"./FSTextField-B51kAfcL.js";import"./FSBaseField-B5nHxDqw.js";import"./FSSpan-BCBhT3KO.js";import"./useSlots-DsjYBm-Z.js";import"./FSButton-DNCgQfvQ.js";import"./FSIcon-BcAJg67h.js";import"./VIcon-BI2tm2Vi.js";import"./attrs-MHE5gvkP.js";import"./useRules-CFsXxy-b.js";import"./VTextField-ft1gneHh.js";import"./VField-Wz_zi0mc.js";import"./index-CiE2Z3PH.js";import"./VLabel-QUihaUxW.js";import"./VInput-JVfkYZK0.js";import"./density-D5kwS2sX.js";import"./loader-BU0nveR8.js";import"./VProgressLinear-CIv1xKnS.js";import"./rounded-DOIC99Ya.js";import"./index-BBa1aQ21.js";import"./FSCheckbox-D2V0bl9_.js";import"./VCheckboxBtn-BqF07Qjm.js";import"./VSelectionControl-BflILHjd.js";import"./index-BcEGx48X.js";import"./FSTreeView-D4xQwds1.js";import"./FSLoader-CMqd1ENa.js";import"./elevation-M7cRaBQE.js";import"./VList-D6YVGQ1J.js";import"./border-Cp85zVvy.js";import"./variant-CmLOZOkn.js";import"./VImg-CaiQLn-k.js";import"./VBtn-oByymuGr.js";import"./group-CKOpnvAN.js";import"./position-Cl-R8QNS.js";import"./filter-DlO_tevz.js";import"./FSFadeOut-CbXTwfjp.js";import"./FSRadio-TcRgkeZY.js";import"./FSMenu-BWwXYh2L.js";import"./VMenu-CDh8AnSm.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-lfDLY22d.js";import"./times-CqUFey1a.js";import"./useDateFormat-DM76L96c.js";import"./startOfDay-C4pDH4rb.js";const N=G({name:"TreeViewFieldVariations",setup(){const e=[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],i=n(null),a=n(["0","1","2"]),s=n("2"),u=n("2");return{items:e,value1:i,value2:a,value3:s,value4:u}}});function A(e,i,a,s,u,D){return q(),I(C,null,{default:m(()=>[r(o,{label:e.$tr("ui.examples.tree-view","Tree view"),items:e.items,modelValue:e.value1,"onUpdate:modelValue":i[0]||(i[0]=l=>e.value1=l)},null,8,["label","items","modelValue"]),r(t),r(o,{label:e.$tr("ui.examples.multiple-tree-view","Multiple tree view"),items:e.items,multiple:!0,modelValue:e.value2,"onUpdate:modelValue":i[1]||(i[1]=l=>e.value2=l)},null,8,["label","items","modelValue"]),r(t),r(o,{label:e.$tr("ui.examples.required-tree-view-with-description","Required tree view, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,items:e.items,modelValue:e.value3,"onUpdate:modelValue":i[2]||(i[2]=l=>e.value3=l)},null,8,["label","description","items","modelValue"]),r(t),r(o,{label:e.$tr("ui.examples.disabled-tree-view-with-description","Disabled tree view, with description"),description:e.$tr("ui.examples.description","description"),disabled:!0,items:e.items,modelValue:e.value4,"onUpdate:modelValue":i[3]||(i[3]=l=>e.value4=l)},null,8,["label","description","items","modelValue"])]),_:1})}const E=$(N,[["render",A]]),O=`<template>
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
