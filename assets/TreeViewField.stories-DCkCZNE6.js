import{ah as $,r as n,am as G,at as q,an as D,ap as m,b as i,au as U,av as h,B as I}from"./iframe-t61Uw_wq.js";import{F as t}from"./FSTreeViewField-gRM-eSHQ.js";import{F as g}from"./FSCol-Cd028VgW.js";import{_ as o}from"./FSDivider-Di3KAhkh.js";import{e as y}from"./rules-BdbSMQKd.js";import{_ as B}from"./FSForm-CG8beifa.js";import{_ as k}from"./FSRow-COLt22nu.js";import{_ as M}from"./FSText-nVm17Fai.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-DPrPbqCI.js";import"./FSCard-XBZ6n8AG.js";import"./FSRouterLink-DfAU4slr.js";import"./useColors-CDZmJYrK.js";import"./css-BSHvCbFd.js";import"./useBreakpoints-DEqbQhD1.js";import"./VProgressCircular-BXss7C5q.js";import"./color-DRizlGtg.js";import"./intersectionObserver-Bn79pqEF.js";import"./size-lrvAa6yI.js";import"./VDialog-CdXtXzxm.js";import"./VOverlay-D2rmqGIU.js";import"./easing-DY7PVvcf.js";import"./anchor-CTQBcaU-.js";import"./lazy-D6dWcwXf.js";import"./router-BjiUc8M1.js";import"./scopeId-DqZI3lHs.js";import"./transition-BL3NSQLF.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-Cy5oGBWX.js";import"./VDefaultsProvider-ByhRhdAi.js";import"./FSTextField-Chtw2UzX.js";import"./FSBaseField-DASBNasu.js";import"./FSSpan-USu0kJ9F.js";import"./useSlots-BDyDb83v.js";import"./useTextFonts-DIJATcgw.js";import"./useRules-DlGsDjNf.js";import"./VInput-DKV57nUl.js";import"./VIcon-DVtzRvqD.js";import"./index-DlWtMRhC.js";import"./density-CJGqlnF4.js";import"./FSButton-CuKpbHj0.js";import"./FSIcon-CIeoubGq.js";import"./attrs-MHE5gvkP.js";import"./VTextField-Bw1vqHYz.js";import"./VField-BfbaBJ6V.js";import"./VLabel-i9L2j_qj.js";import"./loader-3Y0HeGI9.js";import"./VProgressLinear-6tes4scm.js";import"./rounded-XVC80URW.js";import"./index-r4WpFvsW.js";import"./FSCheckbox-MPdFe-gI.js";import"./VCheckboxBtn-4I_1B30u.js";import"./VSelectionControl-D1W_uZvc.js";import"./index-KQFaR_ET.js";import"./FSTreeView-De_e1npk.js";import"./FSLoader-CASZ-SRY.js";import"./elevation-COjrnQjq.js";import"./VList-BzD1KLdY.js";import"./border-DdhkMj8F.js";import"./variant-CG48M_xs.js";import"./VImg-Bc5hCEoO.js";import"./VBtn-x_HabsqW.js";import"./group-BwPnzogi.js";import"./position-BDEi7PiC.js";import"./filter-B7O8XgbZ.js";import"./FSFadeOut-BdgjL3bs.js";import"./FSRadio-CVplYC6Z.js";import"./FSMenu-CmDdMMV7.js";import"./VMenu-B65fJ57W.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-v0RIL9d2.js";import"./times-CqUFey1a.js";import"./useDateFormat-gZuJcQ7F.js";import"./startOfDay-C4pDH4rb.js";const N=$({name:"TreeViewFieldVariations",setup(){const e=[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],r=n(null),a=n(["0","1","2"]),s=n("2"),u=n("2");return{items:e,value1:r,value2:a,value3:s,value4:u}}});function E(e,r,a,s,u,C){return q(),D(g,null,{default:m(()=>[i(t,{label:e.$tr("ui.examples.tree-view","Tree view"),items:e.items,modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=l=>e.value1=l)},null,8,["label","items","modelValue"]),i(o),i(t,{label:e.$tr("ui.examples.multiple-tree-view","Multiple tree view"),items:e.items,multiple:!0,modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=l=>e.value2=l)},null,8,["label","items","modelValue"]),i(o),i(t,{label:e.$tr("ui.examples.required-tree-view-with-description","Required tree view, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,items:e.items,modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=l=>e.value3=l)},null,8,["label","description","items","modelValue"]),i(o),i(t,{label:e.$tr("ui.examples.disabled-tree-view-with-description","Disabled tree view, with description"),description:e.$tr("ui.examples.description","description"),disabled:!0,items:e.items,modelValue:e.value4,"onUpdate:modelValue":r[3]||(r[3]=l=>e.value4=l)},null,8,["label","description","items","modelValue"])]),_:1})}const O=G(N,[["render",E]]),j=`<template>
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
`,z=$({name:"TreeViewFieldRules",setup(){const e=n(!1),r=[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],a=n(null),s=n([]),u=n([]);return{TreeViewRules:y,items:r,valid:e,value1:a,value2:s,value3:u}}});function A(e,r,a,s,u,C){return q(),D(B,{modelValue:e.valid,"onUpdate:modelValue":r[3]||(r[3]=l=>e.valid=l),variant:"standard"},{default:m(()=>[i(g,null,{default:m(()=>[i(k,null,{default:m(()=>[i(M,null,{default:m(()=>[U(" Form validity: "+h(e.valid??"false"),1)]),_:1})]),_:1}),i(o),i(t,{label:e.$tr("ui.examples.rules-required","Rules: required"),rules:[e.TreeViewRules.required()],items:e.items,required:!0,modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=l=>e.value1=l)},null,8,["label","rules","items","modelValue"]),i(o),i(t,{label:e.$tr("ui.examples.rules-min-2-options","Rules: min 2 options"),rules:[e.TreeViewRules.min(2)],items:e.items,multiple:!0,required:!0,modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=l=>e.value2=l)},null,8,["label","rules","items","modelValue"]),i(o),i(t,{label:e.$tr("ui.examples.rules-required-min-2-options-max","Rules: required & min 2 options & max 3 options"),rules:[e.TreeViewRules.required(),e.TreeViewRules.min(2),e.TreeViewRules.max(3)],items:e.items,multiple:!0,required:!0,modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=l=>e.value3=l)},null,8,["label","rules","items","modelValue"])]),_:1})]),_:1},8,["modelValue"])}const H=G(z,[["render",A]]),J=`<template>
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
`,pr={title:"Shared/Components/Input fields/TreeViewField",component:t,args:{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Child of group 1",parentId:0}]},tags:["autodocs"],argTypes:{}},p={args:{label:"Tree view"}},d={render:()=>I(O),parameters:{controls:{disable:!0},docs:{source:{code:j}}}},v={render:()=>I(H),parameters:{controls:{disable:!0},docs:{source:{code:J}}}},dr=["Default","Variations","Rules"];var V,b,c;p.parameters={...p.parameters,docs:{...(V=p.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    label: "Tree view"
  }
}`,...(c=(b=p.parameters)==null?void 0:b.docs)==null?void 0:c.source}}};var w,f,F;d.parameters={...d.parameters,docs:{...(w=d.parameters)==null?void 0:w.docs,source:{originalSource:`{
  render: () => h(TreeViewFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TreeViewFieldVariationsSource } } }
}`,...(F=(f=d.parameters)==null?void 0:f.docs)==null?void 0:F.source}}};var T,S,R;v.parameters={...v.parameters,docs:{...(T=v.parameters)==null?void 0:T.docs,source:{originalSource:`{
  render: () => h(TreeViewFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: TreeViewFieldRulesSource } } }
}`,...(R=(S=v.parameters)==null?void 0:S.docs)==null?void 0:R.source}}};export{p as Default,v as Rules,d as Variations,dr as __namedExportsOrder,pr as default};
