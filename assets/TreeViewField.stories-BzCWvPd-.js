import{ac as G,r as n,ah as $,ao as q,ai as I,ak as m,b as r,ap as U,aq as h,A as C}from"./iframe-BWkz3moe.js";import{F as o}from"./FSTreeViewField-BUP-ouWE.js";import{F as D}from"./FSCol-DNgwMTem.js";import{_ as t}from"./FSDivider-zmN1rgDI.js";import{e as y}from"./rules-ChfIfp38.js";import{_ as k}from"./FSForm-CDdtGDyN.js";import{_ as B}from"./FSRow-BVT90Aq6.js";import{_ as M}from"./FSText-C8cGhKZA.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-CzsSacQ0.js";import"./FSCard-x9TF_mlB.js";import"./FSRouterLink-BKlGeId2.js";import"./useColors-BZLP6eyM.js";import"./css-DthV2IIm.js";import"./useBreakpoints-B_E0ZNeP.js";import"./VProgressCircular-7Xm89zxN.js";import"./color-DNw7zZea.js";import"./intersectionObserver-C_gYZRgl.js";import"./size-MudPYcKk.js";import"./VDialog-CMLC_GJ_.js";import"./VOverlay-DBawod3d.js";import"./easing-DY7PVvcf.js";import"./anchor-BGOO4Sn4.js";import"./lazy-CqqP5H-f.js";import"./router-0W64Gj1q.js";import"./scopeId-CJKzNKrK.js";import"./transition-Du38m7OC.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-S0c_ghjs.js";import"./VDefaultsProvider-DQoZsRbw.js";import"./FSTextField-Bu7t3PY8.js";import"./FSBaseField-N7mV4Iut.js";import"./FSSpan-DNuaPEmR.js";import"./useSlots-fY0k5LI2.js";import"./FSButton-BWu-75nM.js";import"./FSIcon-DylxsUMw.js";import"./VIcon-ni9uYMG4.js";import"./attrs-MHE5gvkP.js";import"./useRules-CQH34zgf.js";import"./VTextField-DuQim-hk.js";import"./VField-QqBXE1kS.js";import"./index-CxnwP1z-.js";import"./VLabel-DM1p1dGO.js";import"./VInput-CQOh_CcD.js";import"./density-D00MT1Gd.js";import"./loader-9F1vTXhP.js";import"./VProgressLinear-D9aOv36K.js";import"./rounded-E0l9Ck73.js";import"./index-Bd-Te2RF.js";import"./FSCheckbox-K534x01d.js";import"./VCheckboxBtn-CKT2KWPV.js";import"./VSelectionControl-DqnJhW3A.js";import"./index-ChQ5F09q.js";import"./FSTreeView-BiyAx3Ed.js";import"./FSLoader-Cj_cPNHi.js";import"./elevation-BXbr4dMt.js";import"./VList-Bqf-FEKk.js";import"./border-5am16LL9.js";import"./variant-_rBHkymP.js";import"./VImg-l5EkgzGt.js";import"./VBtn-BrCbN3FO.js";import"./group-D8bX04xK.js";import"./position-CbZ1pH02.js";import"./filter-DHS_4-1c.js";import"./FSFadeOut-wvefsOxF.js";import"./FSRadio-Bd9gLhbM.js";import"./FSMenu-CjFA7NeI.js";import"./VMenu-BrOJIzrE.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-CJGUn6gZ.js";import"./times-CqUFey1a.js";import"./useDateFormat-8_gO0fd2.js";import"./startOfDay-C4pDH4rb.js";const N=G({name:"TreeViewFieldVariations",setup(){const e=[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],i=n(null),a=n(["0","1","2"]),s=n("2"),u=n("2");return{items:e,value1:i,value2:a,value3:s,value4:u}}});function A(e,i,a,s,u,g){return q(),I(D,null,{default:m(()=>[r(o,{label:e.$tr("ui.examples.tree-view","Tree view"),items:e.items,modelValue:e.value1,"onUpdate:modelValue":i[0]||(i[0]=l=>e.value1=l)},null,8,["label","items","modelValue"]),r(t),r(o,{label:e.$tr("ui.examples.multiple-tree-view","Multiple tree view"),items:e.items,multiple:!0,modelValue:e.value2,"onUpdate:modelValue":i[1]||(i[1]=l=>e.value2=l)},null,8,["label","items","modelValue"]),r(t),r(o,{label:e.$tr("ui.examples.required-tree-view-with-description","Required tree view, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,items:e.items,modelValue:e.value3,"onUpdate:modelValue":i[2]||(i[2]=l=>e.value3=l)},null,8,["label","description","items","modelValue"]),r(t),r(o,{label:e.$tr("ui.examples.disabled-tree-view-with-description","Disabled tree view, with description"),description:e.$tr("ui.examples.description","description"),disabled:!0,items:e.items,modelValue:e.value4,"onUpdate:modelValue":i[3]||(i[3]=l=>e.value4=l)},null,8,["label","description","items","modelValue"])]),_:1})}const E=$(N,[["render",A]]),O=`<template>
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
`,j=G({name:"TreeViewFieldRules",setup(){const e=n(!1),i=[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],a=n(null),s=n([]),u=n([]);return{TreeViewRules:y,items:i,valid:e,value1:a,value2:s,value3:u}}});function z(e,i,a,s,u,g){return q(),I(k,{modelValue:e.valid,"onUpdate:modelValue":i[3]||(i[3]=l=>e.valid=l),variant:"standard"},{default:m(()=>[r(D,null,{default:m(()=>[r(B,null,{default:m(()=>[r(M,null,{default:m(()=>[U(" Form validity: "+h(e.valid??"false"),1)]),_:1})]),_:1}),r(t),r(o,{label:e.$tr("ui.examples.rules-required","Rules: required"),rules:[e.TreeViewRules.required()],items:e.items,required:!0,modelValue:e.value1,"onUpdate:modelValue":i[0]||(i[0]=l=>e.value1=l)},null,8,["label","rules","items","modelValue"]),r(t),r(o,{label:e.$tr("ui.examples.rules-min-2-options","Rules: min 2 options"),rules:[e.TreeViewRules.min(2)],items:e.items,multiple:!0,required:!0,modelValue:e.value2,"onUpdate:modelValue":i[1]||(i[1]=l=>e.value2=l)},null,8,["label","rules","items","modelValue"]),r(t),r(o,{label:e.$tr("ui.examples.rules-required-min-2-options-max","Rules: required & min 2 options & max 3 options"),rules:[e.TreeViewRules.required(),e.TreeViewRules.min(2),e.TreeViewRules.max(3)],items:e.items,multiple:!0,required:!0,modelValue:e.value3,"onUpdate:modelValue":i[2]||(i[2]=l=>e.value3=l)},null,8,["label","rules","items","modelValue"])]),_:1})]),_:1},8,["modelValue"])}const H=$(j,[["render",z]]),J=`<template>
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
`,mi={title:"Shared/Components/Input fields/TreeViewField",component:o,tags:["autodocs"],argTypes:{}},p={args:{label:"Tree view",items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Child of group 1",parentId:0}]}},d={render:()=>C(E),parameters:{controls:{disable:!0},docs:{source:{code:O}}}},v={render:()=>C(H),parameters:{controls:{disable:!0},docs:{source:{code:J}}}},pi=["Default","Variations","Rules"];var c,b,V;p.parameters={...p.parameters,docs:{...(c=p.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    label: "Tree view",
    items: [
      { id: 0, label: "Group 1", icon: "mdi-account" },
      { id: 1, label: "Group 2" },
      { id: 2, label: "Child of group 1", parentId: 0 }
    ]
  }
}`,...(V=(b=p.parameters)==null?void 0:b.docs)==null?void 0:V.source}}};var w,f,F;d.parameters={...d.parameters,docs:{...(w=d.parameters)==null?void 0:w.docs,source:{originalSource:`{
  render: () => h(TreeViewFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TreeViewFieldVariationsSource } } }
}`,...(F=(f=d.parameters)==null?void 0:f.docs)==null?void 0:F.source}}};var T,S,R;v.parameters={...v.parameters,docs:{...(T=v.parameters)==null?void 0:T.docs,source:{originalSource:`{
  render: () => h(TreeViewFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: TreeViewFieldRulesSource } } }
}`,...(R=(S=v.parameters)==null?void 0:S.docs)==null?void 0:R.source}}};export{p as Default,v as Rules,d as Variations,pi as __namedExportsOrder,mi as default};
