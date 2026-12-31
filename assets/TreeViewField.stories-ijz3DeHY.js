import{ah as $,r as n,am as G,at as q,an as D,ap as m,b as i,au as U,av as h,B as I}from"./iframe-Bla3ysyI.js";import{F as t}from"./FSTreeViewField-CaWSUAU2.js";import{F as g}from"./FSCol-DWOHqMvw.js";import{_ as o}from"./FSDivider-gLepnCiM.js";import{e as y}from"./rules-DE9lCbYA.js";import{_ as B}from"./FSForm-Dsapw03D.js";import{_ as k}from"./FSRow-BpQ6HypM.js";import{_ as M}from"./FSText-BSwaf2eJ.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-Cbr__OGp.js";import"./FSCard-DXDTY8wP.js";import"./FSRouterLink-BV1bG_Nk.js";import"./useColors-CvWdWTD-.js";import"./css-9ijL1Z7D.js";import"./useBreakpoints-C-_RovfE.js";import"./VProgressCircular-BO2luBtg.js";import"./color-C8tM1JjY.js";import"./intersectionObserver-jrYND8Ec.js";import"./size-SHR7cyV3.js";import"./VDialog-CRwFBna5.js";import"./VOverlay-BVLGwn0y.js";import"./easing-DY7PVvcf.js";import"./anchor-HyqRjU46.js";import"./lazy-DLaO-BZs.js";import"./router-BMmDtuRO.js";import"./scopeId-BmINJOpA.js";import"./transition-B_sWmcWN.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-BZ_eh2pD.js";import"./VDefaultsProvider-DThSxL_X.js";import"./FSTextField-CeUTI5zm.js";import"./FSBaseField-BSCN0f2M.js";import"./FSSpan-CIFcnJ1k.js";import"./useSlots-Dc3WPIvm.js";import"./useTextFonts-DFqoQwgg.js";import"./useRules-B2xozqXz.js";import"./VInput-ykbSfnxz.js";import"./VIcon-QyYTs4DH.js";import"./index-C7u_LPZA.js";import"./density-Bkl6-puU.js";import"./FSButton-CcbGG3Av.js";import"./FSIcon-BDu9pm0c.js";import"./attrs-MHE5gvkP.js";import"./VTextField-s58IlufD.js";import"./VField-DFFziswe.js";import"./VLabel-BX9n1WbK.js";import"./loader-DUj1pZwm.js";import"./VProgressLinear-Bn717WnV.js";import"./rounded-BXn8TchD.js";import"./index-Dm-oDpf6.js";import"./FSCheckbox-DYwLJhHe.js";import"./VCheckboxBtn-Fu39OrFZ.js";import"./VSelectionControl-CSYycDU3.js";import"./index-BXs9pQTN.js";import"./FSTreeView-BY7uSu5h.js";import"./FSLoader-t2nLANo3.js";import"./elevation-DpnZQtOp.js";import"./VList-BfRKI9Mh.js";import"./border-DiVpHxB4.js";import"./variant-BMW8ohfq.js";import"./VImg-DDoV2nby.js";import"./VBtn-COAJujYS.js";import"./group-hH3s0td-.js";import"./position-w9NNAjFt.js";import"./filter-BkWlqLKv.js";import"./FSFadeOut-DWMDF0ln.js";import"./FSRadio-IMR9TUCU.js";import"./FSMenu-BF5xV87u.js";import"./VMenu-CORnpgvo.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-d2cpy5P0.js";import"./times-CqUFey1a.js";import"./useDateFormat-BB9jwz8y.js";import"./startOfDay-C4pDH4rb.js";const N=$({name:"TreeViewFieldVariations",setup(){const e=[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],r=n(null),a=n(["0","1","2"]),s=n("2"),u=n("2");return{items:e,value1:r,value2:a,value3:s,value4:u}}});function E(e,r,a,s,u,C){return q(),D(g,null,{default:m(()=>[i(t,{label:e.$tr("ui.examples.tree-view","Tree view"),items:e.items,modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=l=>e.value1=l)},null,8,["label","items","modelValue"]),i(o),i(t,{label:e.$tr("ui.examples.multiple-tree-view","Multiple tree view"),items:e.items,multiple:!0,modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=l=>e.value2=l)},null,8,["label","items","modelValue"]),i(o),i(t,{label:e.$tr("ui.examples.required-tree-view-with-description","Required tree view, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,items:e.items,modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=l=>e.value3=l)},null,8,["label","description","items","modelValue"]),i(o),i(t,{label:e.$tr("ui.examples.disabled-tree-view-with-description","Disabled tree view, with description"),description:e.$tr("ui.examples.description","description"),disabled:!0,items:e.items,modelValue:e.value4,"onUpdate:modelValue":r[3]||(r[3]=l=>e.value4=l)},null,8,["label","description","items","modelValue"])]),_:1})}const O=G(N,[["render",E]]),j=`<template>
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
