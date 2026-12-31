import{ah as B,r as u,am as O,at as c,an as s,ap as o,b as n,aq as b,ao as g,au as h,av as S,as as C,B as _}from"./iframe-Bg2LHfbk.js";import{F as d}from"./FSSelectField-ntV3IPNK.js";import{_ as v}from"./FSButton-IOjgFtgv.js";import{_ as i}from"./FSChip-Bsqu5MF8.js";import{F as D}from"./FSCol-B-fQlsqm.js";import{_ as y}from"./FSDivider-CepBM9S_.js";import{_ as F}from"./FSIcon-DgVXcX6T.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-BfHY41PK.js";import"./FSCard-BnBuM8J3.js";import"./FSRow-BXcZH9Yg.js";import"./css-FmQSOGkq.js";import"./useBreakpoints-BxP3qh29.js";import"./FSRouterLink-K3jD-Apa.js";import"./useColors-D9zcCcLj.js";import"./VProgressCircular-CX-ksFPS.js";import"./color-DBZ401Qc.js";import"./intersectionObserver-CfzksODW.js";import"./size-BcjBLUuf.js";import"./VDialog-s5PH2yIz.js";import"./VOverlay-DA8SJlpx.js";import"./easing-DY7PVvcf.js";import"./anchor-DE1dbtGr.js";import"./lazy-BkR7gRkd.js";import"./router-D1oVUHuh.js";import"./scopeId-DrXc3xPE.js";import"./transition-C5t6RN5C.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CyPpdojl.js";import"./VDefaultsProvider-CdMpZFiy.js";import"./FSSlideGroup-mYGFmBNc.js";import"./FSButtonNextIcon-DHWZaopS.js";import"./useSlots-BY5ciB7c.js";import"./VSlideGroup-BVFpSSpR.js";import"./index-BL6Fe43C.js";import"./group-CsIgG3wi.js";import"./VIcon-Cyg6lLFJ.js";import"./VSlideGroupItem-Cyd3XMu6.js";import"./FSToggleSet-DB14Vr_5.js";import"./FSWrapGroup-Dwja3nYn.js";import"./VInput-Aamkoi3v.js";import"./density-DbeSM5FU.js";import"./FSBaseField-Dmhu1o2Y.js";import"./FSSpan-CHn65PXH.js";import"./useTextFonts-s_LcCzLB.js";import"./useRules-CuMqfMco.js";import"./FSTextField-BzW_7zut.js";import"./attrs-MHE5gvkP.js";import"./VTextField-DG1HdYMr.js";import"./VField-BRM9DguZ.js";import"./VLabel-Bf3QwykE.js";import"./loader-DlUsJnP1.js";import"./VProgressLinear-C0UuMv6j.js";import"./rounded-uxzZ7CDI.js";import"./index-CeMmhNdC.js";import"./FSCheckbox-CuBZTVlv.js";import"./VCheckboxBtn-Dr6xaTJw.js";import"./VSelectionControl-D-0TZaGQ.js";import"./index-CDQf8tef.js";import"./FSFadeOut-D4dDLL3V.js";import"./FSLoader-BsUUol5X.js";import"./elevation-xB319f6L.js";import"./FSRadio-CFaiaPrZ.js";import"./VSelect-g9gcISAN.js";import"./VList-DwVBH2Es.js";import"./border-CHyTgpqB.js";import"./variant-D_dPUd-D.js";import"./VImg-B8O2Rfkt.js";import"./VMenu-BDO7gyAa.js";import"./FSText-BrIEZV9y.js";const U=B({name:"SelectRoleVariations",setup(){const l=[{id:"01",icon:"mdi-account",label:"Role 1",chipColor:"warning",chipLabel:"Custom",type:1},{id:"02",icon:"mdi-account-outline",label:"Role 2",chipColor:"warning",chipLabel:"Custom",type:1},{id:"11",icon:"mdi-account-circle",label:"Role 11",chipColor:"primary",chipLabel:"Shared",type:2},{id:"12",icon:"mdi-account-circle-outline",label:"Role 12",chipColor:"primary",chipLabel:"Shared",type:2}],t=u(null),L=u(null),$=u([]),R=u([]);return{items:l,value1:t,value2:L,value3:$,value4:R}}});function x(l,t,L,$,R,q){return c(),s(D,null,{default:o(()=>[n(d,{label:l.$tr("ui.examples.role","Role"),placeholder:l.$tr("ui.examples.one-or-more-roles-selected","One or more roles selected"),toggleSet:!0,items:l.items,modelValue:l.value1,"onUpdate:modelValue":t[0]||(t[0]=e=>l.value1=e)},{"item-prepend":o(({item:e})=>[e.icon?(c(),s(F,{key:0},{default:o(()=>[h(S(e.icon),1)]),_:2},1024)):C("",!0)]),"item-append":o(({item:e})=>[n(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),"toggle-set-item":o(({item:e,getVariant:a,getColor:r,getClass:p,toggle:m})=>[n(v,{prependIcon:e.icon,variant:a(e),color:r(e),class:b(p(e)),label:e.label,onClick:V=>m(e)},g({_:2},[e.type?{name:"append",fn:o(()=>[n(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),key:"0"}:void 0]),1032,["prependIcon","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"]),n(y),n(d,{label:l.$tr("ui.examples.role-with-toggleset-disabled","Role with toggleset disabled"),placeholder:l.$tr("ui.examples.one-or-more-roles-selected","One or more roles selected"),items:l.items,modelValue:l.value2,"onUpdate:modelValue":t[1]||(t[1]=e=>l.value2=e)},{"item-prepend":o(({item:e})=>[e.icon?(c(),s(F,{key:0},{default:o(()=>[h(S(e.icon),1)]),_:2},1024)):C("",!0)]),"item-append":o(({item:e})=>[n(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),"toggle-set-item":o(({item:e,getVariant:a,getColor:r,getClass:p,toggle:m})=>[n(v,{prependIcon:e.icon,variant:a(e),color:r(e),class:b(p(e)),label:e.label,onClick:V=>m(e)},g({_:2},[e.type?{name:"append",fn:o(()=>[n(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),key:"0"}:void 0]),1032,["prependIcon","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"]),n(y),n(d,{label:l.$tr("ui.examples.role-with-multiple","Role with multiple"),placeholder:l.$tr("ui.examples.one-or-more-roles-selected","One or more roles selected"),toggleSet:!0,multiple:!0,items:l.items,modelValue:l.value3,"onUpdate:modelValue":t[2]||(t[2]=e=>l.value3=e)},{"item-prepend":o(({item:e})=>[e.icon?(c(),s(F,{key:0},{default:o(()=>[h(S(e.icon),1)]),_:2},1024)):C("",!0)]),"item-append":o(({item:e})=>[n(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),"toggle-set-item":o(({item:e,getVariant:a,getColor:r,getClass:p,toggle:m})=>[n(v,{prependIcon:e.icon,variant:a(e),color:r(e),class:b(p(e)),label:e.label,onClick:V=>m(e)},g({_:2},[e.type?{name:"append",fn:o(()=>[n(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),key:"0"}:void 0]),1032,["prependIcon","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"]),n(y),n(d,{label:l.$tr("ui.examples.role-with-multiple-and-toggleset-disabled","Role with multiple and toggleSet disabled"),placeholder:l.$tr("ui.examples.one-or-more-roles-selected","One or more roles selected"),multiple:!0,items:l.items,modelValue:l.value4,"onUpdate:modelValue":t[3]||(t[3]=e=>l.value4=e)},{"item-prepend":o(({item:e})=>[e.icon?(c(),s(F,{key:0},{default:o(()=>[h(S(e.icon),1)]),_:2},1024)):C("",!0)]),"item-append":o(({item:e})=>[n(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),"toggle-set-item":o(({item:e,getVariant:a,getColor:r,getClass:p,toggle:m})=>[n(v,{prependIcon:e.icon,variant:a(e),color:r(e),class:b(p(e)),label:e.label,onClick:V=>m(e)},g({_:2},[e.type?{name:"append",fn:o(()=>[n(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),key:"0"}:void 0]),1032,["prependIcon","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"])]),_:1})}const N=O(U,[["render",x]]),T=`<template>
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
