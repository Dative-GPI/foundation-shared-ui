import{af as B,r as u,ak as O,ar as c,al as s,an as o,b as n,ao as b,am as g,as as h,at as S,aq as C,B as _}from"./iframe-B2tmmtrZ.js";import{F as d}from"./FSSelectField-BRFjzhKp.js";import{_ as v}from"./FSButton-D42lPUoY.js";import{_ as i}from"./FSChip-HnLA-NAP.js";import{F as D}from"./FSCol-BZAyVGY5.js";import{_ as y}from"./FSDivider-N1Ycm3Ts.js";import{_ as F}from"./FSIcon-NesiT0Qb.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-gPUH6344.js";import"./FSCard-DYwToATe.js";import"./FSRow-D6vQm9fv.js";import"./css-CxUcJr3i.js";import"./useBreakpoints-BgKkZEs2.js";import"./FSRouterLink-DeouOJ8A.js";import"./useColors-CjOonG2V.js";import"./VProgressCircular-B96aqRDH.js";import"./color-e2DXD-Yc.js";import"./intersectionObserver-BrlPWFk0.js";import"./size-IRir-LdZ.js";import"./VDialog-gSNJpmi2.js";import"./VOverlay-DYOTNFiG.js";import"./easing-DY7PVvcf.js";import"./anchor-Bog-mXrk.js";import"./lazy-D97vqFh2.js";import"./router-C8Wtp_U4.js";import"./scopeId-DYV3gx-_.js";import"./transition-DaW3Ir8g.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CKqoqeWT.js";import"./VDefaultsProvider-BhzperQm.js";import"./FSSlideGroup-BTJPcOjB.js";import"./FSButtonNextIcon-CDmmtWzf.js";import"./useSlots-DjUAJY28.js";import"./VSlideGroup-CNkDJRUT.js";import"./index-D3lThSxs.js";import"./group-B7j21ldN.js";import"./VIcon-CL07pHB2.js";import"./VSlideGroupItem-C9jrYm6-.js";import"./FSToggleSet-1LyIk_HQ.js";import"./FSWrapGroup-C2X7-Gdq.js";import"./VInput-BF5cV1lj.js";import"./density-B3qsT9f1.js";import"./FSBaseField-53jy7ulj.js";import"./FSSpan-TFmrMckI.js";import"./useRules-0auqTLxy.js";import"./FSTextField-BBgF_lrl.js";import"./attrs-MHE5gvkP.js";import"./VTextField-B3aleaPU.js";import"./VField-DbBXeuEM.js";import"./VLabel-Bp3pqAvw.js";import"./loader-SqxN3W3c.js";import"./VProgressLinear-D3TGtgUr.js";import"./rounded-B7yX6N47.js";import"./index-C2k4QwqR.js";import"./FSCheckbox-x2EOW7iB.js";import"./VCheckboxBtn-BjqlMOF8.js";import"./VSelectionControl-DGtVOC7r.js";import"./index-D_wKekIb.js";import"./FSFadeOut-Di6Qmclo.js";import"./FSLoader-BXQ5aJwA.js";import"./elevation-DWJKMoZ7.js";import"./FSRadio-BxDu2qIZ.js";import"./VSelect-BXOOyg_h.js";import"./VList-DYNuLI4W.js";import"./border-PimBN43Z.js";import"./variant-CO6FEdyG.js";import"./VImg-Dvfij_oL.js";import"./VMenu-CpaOwXbK.js";import"./FSText-CKBDuNBO.js";const U=B({name:"SelectRoleVariations",setup(){const l=[{id:"01",icon:"mdi-account",label:"Role 1",chipColor:"warning",chipLabel:"Custom",type:1},{id:"02",icon:"mdi-account-outline",label:"Role 2",chipColor:"warning",chipLabel:"Custom",type:1},{id:"11",icon:"mdi-account-circle",label:"Role 11",chipColor:"primary",chipLabel:"Shared",type:2},{id:"12",icon:"mdi-account-circle-outline",label:"Role 12",chipColor:"primary",chipLabel:"Shared",type:2}],t=u(null),L=u(null),$=u([]),k=u([]);return{items:l,value1:t,value2:L,value3:$,value4:k}}});function x(l,t,L,$,k,q){return c(),s(D,null,{default:o(()=>[n(d,{label:l.$tr("ui.examples.role","Role"),placeholder:l.$tr("ui.examples.one-or-more-roles-selected","One or more roles selected"),toggleSet:!0,items:l.items,modelValue:l.value1,"onUpdate:modelValue":t[0]||(t[0]=e=>l.value1=e)},{"item-prepend":o(({item:e})=>[e.icon?(c(),s(F,{key:0},{default:o(()=>[h(S(e.icon),1)]),_:2},1024)):C("",!0)]),"item-append":o(({item:e})=>[n(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),"toggle-set-item":o(({item:e,getVariant:a,getColor:r,getClass:p,toggle:m})=>[n(v,{prependIcon:e.icon,variant:a(e),color:r(e),class:b(p(e)),label:e.label,onClick:V=>m(e)},g({_:2},[e.type?{name:"append",fn:o(()=>[n(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),key:"0"}:void 0]),1032,["prependIcon","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"]),n(y),n(d,{label:l.$tr("ui.examples.role-with-toggleset-disabled","Role with toggleset disabled"),placeholder:l.$tr("ui.examples.one-or-more-roles-selected","One or more roles selected"),items:l.items,modelValue:l.value2,"onUpdate:modelValue":t[1]||(t[1]=e=>l.value2=e)},{"item-prepend":o(({item:e})=>[e.icon?(c(),s(F,{key:0},{default:o(()=>[h(S(e.icon),1)]),_:2},1024)):C("",!0)]),"item-append":o(({item:e})=>[n(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),"toggle-set-item":o(({item:e,getVariant:a,getColor:r,getClass:p,toggle:m})=>[n(v,{prependIcon:e.icon,variant:a(e),color:r(e),class:b(p(e)),label:e.label,onClick:V=>m(e)},g({_:2},[e.type?{name:"append",fn:o(()=>[n(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),key:"0"}:void 0]),1032,["prependIcon","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"]),n(y),n(d,{label:l.$tr("ui.examples.role-with-multiple","Role with multiple"),placeholder:l.$tr("ui.examples.one-or-more-roles-selected","One or more roles selected"),toggleSet:!0,multiple:!0,items:l.items,modelValue:l.value3,"onUpdate:modelValue":t[2]||(t[2]=e=>l.value3=e)},{"item-prepend":o(({item:e})=>[e.icon?(c(),s(F,{key:0},{default:o(()=>[h(S(e.icon),1)]),_:2},1024)):C("",!0)]),"item-append":o(({item:e})=>[n(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),"toggle-set-item":o(({item:e,getVariant:a,getColor:r,getClass:p,toggle:m})=>[n(v,{prependIcon:e.icon,variant:a(e),color:r(e),class:b(p(e)),label:e.label,onClick:V=>m(e)},g({_:2},[e.type?{name:"append",fn:o(()=>[n(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),key:"0"}:void 0]),1032,["prependIcon","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"]),n(y),n(d,{label:l.$tr("ui.examples.role-with-multiple-and-toggleset-disabled","Role with multiple and toggleSet disabled"),placeholder:l.$tr("ui.examples.one-or-more-roles-selected","One or more roles selected"),multiple:!0,items:l.items,modelValue:l.value4,"onUpdate:modelValue":t[3]||(t[3]=e=>l.value4=e)},{"item-prepend":o(({item:e})=>[e.icon?(c(),s(F,{key:0},{default:o(()=>[h(S(e.icon),1)]),_:2},1024)):C("",!0)]),"item-append":o(({item:e})=>[n(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),"toggle-set-item":o(({item:e,getVariant:a,getColor:r,getClass:p,toggle:m})=>[n(v,{prependIcon:e.icon,variant:a(e),color:r(e),class:b(p(e)),label:e.label,onClick:V=>m(e)},g({_:2},[e.type?{name:"append",fn:o(()=>[n(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),key:"0"}:void 0]),1032,["prependIcon","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"])]),_:1})}const N=O(U,[["render",x]]),T=`<template>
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
`,el={title:"Shared/Components/Selects/SelectRole",component:d,args:{items:[]},tags:["autodocs"],argTypes:{}},f={render:()=>_(N),parameters:{controls:{disable:!0},docs:{source:{code:T}}}},ll=["Variations"];var R,I,w;f.parameters={...f.parameters,docs:{...(R=f.parameters)==null?void 0:R.docs,source:{originalSource:`{
  render: () => h(SelectRoleVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: SelectRoleVariationsSource } } }
}`,...(w=(I=f.parameters)==null?void 0:I.docs)==null?void 0:w.source}}};export{f as Variations,ll as __namedExportsOrder,el as default};
