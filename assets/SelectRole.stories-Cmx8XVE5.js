import{ah as B,r as u,am as O,at as c,an as s,ap as o,b as n,aq as b,ao as g,au as h,av as S,as as C,B as _}from"./iframe-DMYeYGUI.js";import{F as d}from"./FSSelectField-BVcvOcSk.js";import{_ as v}from"./FSButton-ByS4w4re.js";import{_ as i}from"./FSChip-ppL4h7T0.js";import{F as D}from"./FSCol-BAoOJJGY.js";import{_ as y}from"./FSDivider-BhDXGxi3.js";import{_ as F}from"./FSIcon-BOJAtHr8.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-CEwevAbt.js";import"./FSCard-BT4pBvj7.js";import"./FSRow-C_o03QhH.js";import"./css-BLbJ5VdS.js";import"./useBreakpoints-BF_J-0dC.js";import"./FSRouterLink-BAtKjC-j.js";import"./useColors-DPZe6YlA.js";import"./VProgressCircular-tUgnyFMv.js";import"./color-pvObJoDH.js";import"./intersectionObserver-CPraYNp9.js";import"./size-CWiToH8d.js";import"./VDialog-DGvQS_6q.js";import"./VOverlay-BU23YekE.js";import"./easing-DY7PVvcf.js";import"./anchor-BY-X7c2p.js";import"./lazy-BMi9WkTF.js";import"./router-DbTamx6a.js";import"./scopeId-DKvIwVra.js";import"./transition-DgG61vSp.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-BwFOtVkb.js";import"./VDefaultsProvider-Cyb3hRku.js";import"./FSSlideGroup-DQMZPUqQ.js";import"./FSButtonNextIcon-DK23asq4.js";import"./useSlots-B3T6hWKP.js";import"./VSlideGroup-trmmPi5N.js";import"./index-CpWU_abl.js";import"./group-wHAUaqiu.js";import"./VIcon-BdErpwYE.js";import"./VSlideGroupItem-GjbaJINH.js";import"./FSToggleSet-C0Aunw5S.js";import"./FSWrapGroup-DaM_tMpK.js";import"./VInput-DZksS4DW.js";import"./density-bXHmPrqM.js";import"./FSBaseField-B_yJFUU3.js";import"./FSSpan-x0yq0j6-.js";import"./useTextFonts-Ct4rkgZa.js";import"./useRules-C1gKk26w.js";import"./FSTextField-BtIgteeK.js";import"./attrs-MHE5gvkP.js";import"./VTextField-CDFGwWVn.js";import"./VField-JoPUEgRG.js";import"./VLabel-A79vZljK.js";import"./loader-S--ZLSFc.js";import"./VProgressLinear-DNccTdjZ.js";import"./rounded-BH-_3Qwa.js";import"./index-ChzSqQ1s.js";import"./FSCheckbox-YALrUOol.js";import"./VCheckboxBtn-yqYqXgdS.js";import"./VSelectionControl-JffH0eCp.js";import"./index-BSYlTBKE.js";import"./FSFadeOut-jxmk5c1m.js";import"./FSLoader-CQtu96Rq.js";import"./elevation-yPmQR0yC.js";import"./FSRadio--Zbjwd4D.js";import"./VSelect-D1_2wJq0.js";import"./VList-FIqIgGLx.js";import"./border-BD0_9vYZ.js";import"./variant-B6DrS7vZ.js";import"./VImg-DJXOUpAT.js";import"./VMenu-DfmMXha7.js";import"./FSText-DtkbyUf5.js";const U=B({name:"SelectRoleVariations",setup(){const l=[{id:"01",icon:"mdi-account",label:"Role 1",chipColor:"warning",chipLabel:"Custom",type:1},{id:"02",icon:"mdi-account-outline",label:"Role 2",chipColor:"warning",chipLabel:"Custom",type:1},{id:"11",icon:"mdi-account-circle",label:"Role 11",chipColor:"primary",chipLabel:"Shared",type:2},{id:"12",icon:"mdi-account-circle-outline",label:"Role 12",chipColor:"primary",chipLabel:"Shared",type:2}],t=u(null),L=u(null),$=u([]),R=u([]);return{items:l,value1:t,value2:L,value3:$,value4:R}}});function x(l,t,L,$,R,q){return c(),s(D,null,{default:o(()=>[n(d,{label:l.$tr("ui.examples.role","Role"),placeholder:l.$tr("ui.examples.one-or-more-roles-selected","One or more roles selected"),toggleSet:!0,items:l.items,modelValue:l.value1,"onUpdate:modelValue":t[0]||(t[0]=e=>l.value1=e)},{"item-prepend":o(({item:e})=>[e.icon?(c(),s(F,{key:0},{default:o(()=>[h(S(e.icon),1)]),_:2},1024)):C("",!0)]),"item-append":o(({item:e})=>[n(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),"toggle-set-item":o(({item:e,getVariant:a,getColor:r,getClass:p,toggle:m})=>[n(v,{prependIcon:e.icon,variant:a(e),color:r(e),class:b(p(e)),label:e.label,onClick:V=>m(e)},g({_:2},[e.type?{name:"append",fn:o(()=>[n(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),key:"0"}:void 0]),1032,["prependIcon","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"]),n(y),n(d,{label:l.$tr("ui.examples.role-with-toggleset-disabled","Role with toggleset disabled"),placeholder:l.$tr("ui.examples.one-or-more-roles-selected","One or more roles selected"),items:l.items,modelValue:l.value2,"onUpdate:modelValue":t[1]||(t[1]=e=>l.value2=e)},{"item-prepend":o(({item:e})=>[e.icon?(c(),s(F,{key:0},{default:o(()=>[h(S(e.icon),1)]),_:2},1024)):C("",!0)]),"item-append":o(({item:e})=>[n(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),"toggle-set-item":o(({item:e,getVariant:a,getColor:r,getClass:p,toggle:m})=>[n(v,{prependIcon:e.icon,variant:a(e),color:r(e),class:b(p(e)),label:e.label,onClick:V=>m(e)},g({_:2},[e.type?{name:"append",fn:o(()=>[n(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),key:"0"}:void 0]),1032,["prependIcon","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"]),n(y),n(d,{label:l.$tr("ui.examples.role-with-multiple","Role with multiple"),placeholder:l.$tr("ui.examples.one-or-more-roles-selected","One or more roles selected"),toggleSet:!0,multiple:!0,items:l.items,modelValue:l.value3,"onUpdate:modelValue":t[2]||(t[2]=e=>l.value3=e)},{"item-prepend":o(({item:e})=>[e.icon?(c(),s(F,{key:0},{default:o(()=>[h(S(e.icon),1)]),_:2},1024)):C("",!0)]),"item-append":o(({item:e})=>[n(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),"toggle-set-item":o(({item:e,getVariant:a,getColor:r,getClass:p,toggle:m})=>[n(v,{prependIcon:e.icon,variant:a(e),color:r(e),class:b(p(e)),label:e.label,onClick:V=>m(e)},g({_:2},[e.type?{name:"append",fn:o(()=>[n(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),key:"0"}:void 0]),1032,["prependIcon","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"]),n(y),n(d,{label:l.$tr("ui.examples.role-with-multiple-and-toggleset-disabled","Role with multiple and toggleSet disabled"),placeholder:l.$tr("ui.examples.one-or-more-roles-selected","One or more roles selected"),multiple:!0,items:l.items,modelValue:l.value4,"onUpdate:modelValue":t[3]||(t[3]=e=>l.value4=e)},{"item-prepend":o(({item:e})=>[e.icon?(c(),s(F,{key:0},{default:o(()=>[h(S(e.icon),1)]),_:2},1024)):C("",!0)]),"item-append":o(({item:e})=>[n(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),"toggle-set-item":o(({item:e,getVariant:a,getColor:r,getClass:p,toggle:m})=>[n(v,{prependIcon:e.icon,variant:a(e),color:r(e),class:b(p(e)),label:e.label,onClick:V=>m(e)},g({_:2},[e.type?{name:"append",fn:o(()=>[n(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),key:"0"}:void 0]),1032,["prependIcon","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"])]),_:1})}const N=O(U,[["render",x]]),T=`<template>
  <FSCol>
    <FSSelectField
      :label="$tr('ui.examples.role', 'Role')"
      :placeholder="$tr('ui.examples.one-or-more-roles-selected', 'One or more roles selected')"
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
      <template
        #item-append="{ item }"
      >
        <FSChip
          :color="item.chipColor"
          :label="item.chipLabel"
        />
      </template>
      <template
        #toggle-set-item="{ item, getVariant, getColor, getClass, toggle }"
      >
        <FSButton
          :prependIcon="item.icon"
          :variant="getVariant(item)"
          :color="getColor(item)"
          :class="getClass(item)"
          :label="item.label"
          @click="toggle(item)"
        >
          <template
            v-if="item.type"
            #append
          >
            <FSChip
              :color="item.chipColor"
              :label="item.chipLabel"
            />
          </template>
        </FSButton>
      </template>
    </FSSelectField>
    <FSDivider />
    <FSSelectField
      :label="$tr('ui.examples.role-with-toggleset-disabled', 'Role with toggleset disabled')"
      :placeholder="$tr('ui.examples.one-or-more-roles-selected', 'One or more roles selected')"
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
      <template
        #item-append="{ item }"
      >
        <FSChip
          :color="item.chipColor"
          :label="item.chipLabel"
        />
      </template>
      <template
        #toggle-set-item="{ item, getVariant, getColor, getClass, toggle }"
      >
        <FSButton
          :prependIcon="item.icon"
          :variant="getVariant(item)"
          :color="getColor(item)"
          :class="getClass(item)"
          :label="item.label"
          @click="toggle(item)"
        >
          <template
            v-if="item.type"
            #append
          >
            <FSChip
              :color="item.chipColor"
              :label="item.chipLabel"
            />
          </template>
        </FSButton>
      </template>
    </FSSelectField>
    <FSDivider />
    <FSSelectField
      :label="$tr('ui.examples.role-with-multiple', 'Role with multiple')"
      :placeholder="$tr('ui.examples.one-or-more-roles-selected', 'One or more roles selected')"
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
      <template
        #item-append="{ item }"
      >
        <FSChip
          :color="item.chipColor"
          :label="item.chipLabel"
        />
      </template>
      <template
        #toggle-set-item="{ item, getVariant, getColor, getClass, toggle }"
      >
        <FSButton
          :prependIcon="item.icon"
          :variant="getVariant(item)"
          :color="getColor(item)"
          :class="getClass(item)"
          :label="item.label"
          @click="toggle(item)"
        >
          <template
            v-if="item.type"
            #append
          >
            <FSChip
              :color="item.chipColor"
              :label="item.chipLabel"
            />
          </template>
        </FSButton>
      </template>
    </FSSelectField>
    <FSDivider />
    <FSSelectField
      :label="$tr('ui.examples.role-with-multiple-and-toggleset-disabled', 'Role with multiple and toggleSet disabled')"
      :placeholder="$tr('ui.examples.one-or-more-roles-selected', 'One or more roles selected')"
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
      <template
        #item-append="{ item }"
      >
        <FSChip
          :color="item.chipColor"
          :label="item.chipLabel"
        />
      </template>
      <template
        #toggle-set-item="{ item, getVariant, getColor, getClass, toggle }"
      >
        <FSButton
          :prependIcon="item.icon"
          :variant="getVariant(item)"
          :color="getColor(item)"
          :class="getClass(item)"
          :label="item.label"
          @click="toggle(item)"
        >
          <template
            v-if="item.type"
            #append
          >
            <FSChip
              :color="item.chipColor"
              :label="item.chipLabel"
            />
          </template>
        </FSButton>
      </template>
    </FSSelectField>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "SelectRoleVariations",
  setup() {
    const items = [{
      id: "01",
      icon: "mdi-account",
      label: "Role 1",
      chipColor: "warning",
      chipLabel: "Custom",
      type: 1
    }, {
      id: "02",
      icon: "mdi-account-outline",
      label: "Role 2",
      chipColor: "warning",
      chipLabel: "Custom",
      type: 1
    }, {
      id: "11",
      icon: "mdi-account-circle",
      label: "Role 11",
      chipColor: "primary",
      chipLabel: "Shared",
      type: 2
    }, {
      id: "12",
      icon: "mdi-account-circle-outline",
      label: "Role 12",
      chipColor: "primary",
      chipLabel: "Shared",
      type: 2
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
`,ll={title:"Shared/Components/Selects/SelectRole",component:d,args:{items:[]},tags:["autodocs"],argTypes:{}},f={render:()=>_(N),parameters:{controls:{disable:!0},docs:{source:{code:T}}}},ol=["Variations"];var k,I,w;f.parameters={...f.parameters,docs:{...(k=f.parameters)==null?void 0:k.docs,source:{originalSource:`{
  render: () => h(SelectRoleVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: SelectRoleVariationsSource } } }
}`,...(w=(I=f.parameters)==null?void 0:I.docs)==null?void 0:w.source}}};export{f as Variations,ol as __namedExportsOrder,ll as default};
