import{aa as $,r as m,af as V,am as o,ag as i,ai as l,b as a,an as s,ao as p,al as u,A as L}from"./iframe-DRYd8-rE.js";import{F as r}from"./FSSelectField-Bt95Gh1P.js";import{F as w}from"./FSCol-DyMOPWAa.js";import{_ as c}from"./FSDivider-Dru8lwOF.js";import{_ as d}from"./FSIcon-CKa2dZht.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-MEi41mfd.js";import"./FSCard-schC8JFg.js";import"./FSRow-C30c82we.js";import"./css-DLqjJy08.js";import"./useBreakpoints-BMjyCyED.js";import"./FSRouterLink-uYsjdOmH.js";import"./useColors-DLwV41R9.js";import"./VProgressCircular-CzDIcpQs.js";import"./color-CwN6KGm-.js";import"./intersectionObserver-tlzbhX34.js";import"./size-CUGKKYUk.js";import"./VDialog-VtSNGK8W.js";import"./VOverlay-BO--9FM4.js";import"./easing-DY7PVvcf.js";import"./anchor-DcLjiaPz.js";import"./lazy-KHo24J4Z.js";import"./router-B2aUiXPD.js";import"./scopeId-DCjQ1-6a.js";import"./transition-BDc_bc7I.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C8yDg7OQ.js";import"./VDefaultsProvider-DcXUL0P7.js";import"./FSSlideGroup-B-HH0sn2.js";import"./FSButtonNextIcon-BPi617PT.js";import"./FSButton-DI7BRigq.js";import"./FSText-2XczAiWf.js";import"./useSlots-C-JOfHb7.js";import"./FSSpan-Dih4vwh9.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-udGy0Er5.js";import"./index-ClOxyLka.js";import"./group-ChuQJhr4.js";import"./VIcon-FY4CLpxi.js";import"./VSlideGroupItem-B8YlDCtU.js";import"./FSToggleSet-DjAGuuxY.js";import"./FSWrapGroup-BlfIOkTh.js";import"./VInput-BfctrBtS.js";import"./density--IXOrkWl.js";import"./FSBaseField-4PjvRxbN.js";import"./FSTextField-X-ox9_qP.js";import"./useRules-DrjSgQ7q.js";import"./VTextField-CgLU4UZq.js";import"./VField-BP07NVnM.js";import"./VLabel-DHBCZRLN.js";import"./loader-cFGsCbZ9.js";import"./VProgressLinear-BGK88qyr.js";import"./rounded-D4gONot-.js";import"./index-DVw7Hg4U.js";import"./FSCheckbox-6VPDEYJ1.js";import"./VCheckboxBtn-C7jA5Svl.js";import"./VSelectionControl-BcwJhtUB.js";import"./index-DqUDtr7i.js";import"./FSFadeOut-BZKVEkd3.js";import"./FSLoader-X4jPupJm.js";import"./elevation-qSDz8bRc.js";import"./FSRadio-CF0W97tV.js";import"./VSelect-Qf_gdd1z.js";import"./VList-3jtpHTpd.js";import"./border-C3aagDxB.js";import"./variant-ytOc7xQC.js";import"./VImg-CEcwWO9q.js";import"./VMenu-DX0_TvOK.js";const C=$({name:"SelectLanguageVariations",setup(){const e=[{id:"1",label:"French (France)",icon:"$france"},{id:"2",label:"English (United States)",icon:"$unitedStates"},{id:"3",label:"Spanish (Spain)",icon:"$spain"}],n=m(null),S=m(null),F=m([]),v=m([]);return{items:e,value1:n,value2:S,value3:F,value4:v}}});function I(e,n,S,F,v,y){return o(),i(w,null,{default:l(()=>[a(r,{label:e.$tr("ui.examples.language","Language"),placeholder:e.$tr("ui.examples.one-or-more-languages-selected","One or more languages selected"),toggleSet:!0,items:e.items,modelValue:e.value1,"onUpdate:modelValue":n[0]||(n[0]=t=>e.value1=t)},{"item-prepend":l(({item:t})=>[t.icon?(o(),i(d,{key:0},{default:l(()=>[s(p(t.icon),1)]),_:2},1024)):u("",!0)]),_:1},8,["label","placeholder","items","modelValue"]),a(c),a(r,{label:e.$tr("ui.examples.language-with-toggleset-disabled","Language with toggleset disabled"),placeholder:e.$tr("ui.examples.one-or-more-languages-selected","One or more languages selected"),items:e.items,modelValue:e.value2,"onUpdate:modelValue":n[1]||(n[1]=t=>e.value2=t)},{"item-prepend":l(({item:t})=>[t.icon?(o(),i(d,{key:0},{default:l(()=>[s(p(t.icon),1)]),_:2},1024)):u("",!0)]),_:1},8,["label","placeholder","items","modelValue"]),a(c),a(r,{label:e.$tr("ui.examples.language-with-multiple","Language with multiple"),placeholder:e.$tr("ui.examples.one-or-more-languages-selected","One or more languages selected"),toggleSet:!0,multiple:!0,items:e.items,modelValue:e.value3,"onUpdate:modelValue":n[2]||(n[2]=t=>e.value3=t)},{"item-prepend":l(({item:t})=>[t.icon?(o(),i(d,{key:0},{default:l(()=>[s(p(t.icon),1)]),_:2},1024)):u("",!0)]),_:1},8,["label","placeholder","items","modelValue"]),a(c),a(r,{label:e.$tr("ui.examples.language-with-multiple-and-toggleset-disabled","Language with multiple and toggleSet disabled"),placeholder:e.$tr("ui.examples.one-or-more-languages-selected","One or more languages selected"),multiple:!0,items:e.items,modelValue:e.value4,"onUpdate:modelValue":n[3]||(n[3]=t=>e.value4=t)},{"item-prepend":l(({item:t})=>[t.icon?(o(),i(d,{key:0},{default:l(()=>[s(p(t.icon),1)]),_:2},1024)):u("",!0)]),_:1},8,["label","placeholder","items","modelValue"])]),_:1})}const O=V(C,[["render",I]]),k=`<template>
  <FSCol>
    <FSSelectField
      :label="$tr('ui.examples.language', 'Language')"
      :placeholder="$tr('ui.examples.one-or-more-languages-selected', 'One or more languages selected')"
      :toggleSet="true"
      :items="items"
      v-model="value1"
    >
      <template
        #item-prepend="{ item }"
      >
        <FSIcon
          v-if="item.icon"
        >
          {{ item.icon }}
        </FSIcon>
      </template>
    </FSSelectField>
    <FSDivider />
    <FSSelectField
      :label="$tr('ui.examples.language-with-toggleset-disabled', 'Language with toggleset disabled')"
      :placeholder="$tr('ui.examples.one-or-more-languages-selected', 'One or more languages selected')"
      :items="items"
      v-model="value2"
    >
      <template
        #item-prepend="{ item }"
      >
        <FSIcon
          v-if="item.icon"
        >
          {{ item.icon }}
        </FSIcon>
      </template>
    </FSSelectField>
    <FSDivider />
    <FSSelectField
      :label="$tr('ui.examples.language-with-multiple', 'Language with multiple')"
      :placeholder="$tr('ui.examples.one-or-more-languages-selected', 'One or more languages selected')"
      :toggleSet="true"
      :multiple="true"
      :items="items"
      v-model="value3"
    >
      <template
        #item-prepend="{ item }"
      >
        <FSIcon
          v-if="item.icon"
        >
          {{ item.icon }}
        </FSIcon>
      </template>
    </FSSelectField>
    <FSDivider />
    <FSSelectField
      :label="$tr('ui.examples.language-with-multiple-and-toggleset-disabled', 'Language with multiple and toggleSet disabled')"
      :placeholder="$tr('ui.examples.one-or-more-languages-selected', 'One or more languages selected')"
      :multiple="true"
      :items="items"
      v-model="value4"
    >
      <template
        #item-prepend="{ item }"
      >
        <FSIcon
          v-if="item.icon"
        >
          {{ item.icon }}
        </FSIcon>
      </template>
    </FSSelectField>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "SelectLanguageVariations",
  setup() {
    const items = [{
      id: "1",
      label: "French (France)",
      icon: "$france"
    }, {
      id: "2",
      label: "English (United States)",
      icon: "$unitedStates"
    }, {
      id: "3",
      label: "Spanish (Spain)",
      icon: "$spain"
    }];
    const value1 = ref<string | null>(null);
    const value2 = ref<string | null>(null);
    const value3 = ref<string[]>([]);
    const value4 = ref<string[]>([]);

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
`,Ke={title:"Shared/Components/Selects/SelectLanguage",component:r,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},g={render:()=>L(O),parameters:{controls:{disable:!0},docs:{source:{code:k}}}},Me=["Variations"];var f,b,h;g.parameters={...g.parameters,docs:{...(f=g.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: () => h(SelectLanguageVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: SelectLanguageVariationsSource } } }
}`,...(h=(b=g.parameters)==null?void 0:b.docs)==null?void 0:h.source}}};export{g as Variations,Me as __namedExportsOrder,Ke as default};
