import{ag as B,r as u,al as O,as as c,am as s,ao as o,b as n,ap as b,an as g,at as h,au as S,ar as C,B as _}from"./iframe-B4pK-IKK.js";import{F as d}from"./FSSelectField-W2QKME_e.js";import{_ as v}from"./FSButton-CP8xiyWj.js";import{_ as i}from"./FSChip-CHzkzFLa.js";import{F as D}from"./FSCol-BoTXoxNu.js";import{_ as y}from"./FSDivider-YTMX9GiC.js";import{_ as F}from"./FSIcon-fd8zgc1y.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-DtrwfbN6.js";import"./FSCard-Drjh_a42.js";import"./FSRow-DNH4slfy.js";import"./css-DJb9Hz50.js";import"./useBreakpoints-CU-rq_Bp.js";import"./FSRouterLink-MniU8QuP.js";import"./useColors-mqfpXsmO.js";import"./VProgressCircular-Zho1nol-.js";import"./color-CYSonI7u.js";import"./intersectionObserver-DzKo3Atn.js";import"./size-BlSHxfGZ.js";import"./VDialog-B3Kot8Bm.js";import"./VOverlay-CF3ahyCI.js";import"./easing-DY7PVvcf.js";import"./anchor-B_aSHcVB.js";import"./lazy-BUdmyeZg.js";import"./router-BZensKhh.js";import"./scopeId-zPPhnEhB.js";import"./transition-ioqhlhLR.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CaZO3Sjo.js";import"./VDefaultsProvider-D_tJYghF.js";import"./FSSlideGroup-ChLbMr1t.js";import"./FSButtonNextIcon-CFBbKqoA.js";import"./useSlots-_vXim9Ks.js";import"./VSlideGroup-U0HgitXK.js";import"./index-nc_5LqLx.js";import"./group-CmkgsT9t.js";import"./VIcon-B_ynWHT8.js";import"./VSlideGroupItem-DLI7SCac.js";import"./FSToggleSet-DUkpoVJK.js";import"./FSWrapGroup-DXjpPo5S.js";import"./VInput-ACMQU6yY.js";import"./density-BAC7rnVs.js";import"./FSBaseField-Cjj2sVJl.js";import"./FSSpan-D__xtPXl.js";import"./useTextFonts-yUQu_fel.js";import"./useRules-7d5QhEFm.js";import"./FSTextField-giR4Iv0n.js";import"./attrs-MHE5gvkP.js";import"./VTextField-CqCcaAVf.js";import"./VField-Bhtp1Hqd.js";import"./VLabel-DmK8_2Sf.js";import"./loader-AzfzDzS0.js";import"./VProgressLinear-belKh7j7.js";import"./rounded-yrQoEyeS.js";import"./index-Dgu8HksN.js";import"./FSCheckbox-CmqEcEG-.js";import"./VCheckboxBtn-ShPWscRP.js";import"./VSelectionControl-CaqPOOoy.js";import"./index-DSoKD-cV.js";import"./FSFadeOut-_MH2rMvq.js";import"./FSLoader-BLGLkYtk.js";import"./elevation-CNhtlUtL.js";import"./FSRadio-BFMFyEWo.js";import"./VSelect-oM4U-foj.js";import"./VList-CQFztBze.js";import"./border-CHPbctqB.js";import"./variant-_Qgg_40W.js";import"./VImg-DtLkQOZW.js";import"./VMenu-DPx82jNy.js";import"./FSText-BKQzWpfn.js";const U=B({name:"SelectRoleVariations",setup(){const l=[{id:"01",icon:"mdi-account",label:"Role 1",chipColor:"warning",chipLabel:"Custom",type:1},{id:"02",icon:"mdi-account-outline",label:"Role 2",chipColor:"warning",chipLabel:"Custom",type:1},{id:"11",icon:"mdi-account-circle",label:"Role 11",chipColor:"primary",chipLabel:"Shared",type:2},{id:"12",icon:"mdi-account-circle-outline",label:"Role 12",chipColor:"primary",chipLabel:"Shared",type:2}],t=u(null),L=u(null),$=u([]),R=u([]);return{items:l,value1:t,value2:L,value3:$,value4:R}}});function x(l,t,L,$,R,z){return c(),s(D,null,{default:o(()=>[n(d,{label:l.$tr("ui.examples.role","Role"),placeholder:l.$tr("ui.examples.one-or-more-roles-selected","One or more roles selected"),toggleSet:!0,items:l.items,modelValue:l.value1,"onUpdate:modelValue":t[0]||(t[0]=e=>l.value1=e)},{"item-prepend":o(({item:e})=>[e.icon?(c(),s(F,{key:0},{default:o(()=>[h(S(e.icon),1)]),_:2},1024)):C("",!0)]),"item-append":o(({item:e})=>[n(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),"toggle-set-item":o(({item:e,getVariant:a,getColor:r,getClass:p,toggle:m})=>[n(v,{prependIcon:e.icon,variant:a(e),color:r(e),class:b(p(e)),label:e.label,onClick:V=>m(e)},g({_:2},[e.type?{name:"append",fn:o(()=>[n(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),key:"0"}:void 0]),1032,["prependIcon","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"]),n(y),n(d,{label:l.$tr("ui.examples.role-with-toggleset-disabled","Role with toggleset disabled"),placeholder:l.$tr("ui.examples.one-or-more-roles-selected","One or more roles selected"),items:l.items,modelValue:l.value2,"onUpdate:modelValue":t[1]||(t[1]=e=>l.value2=e)},{"item-prepend":o(({item:e})=>[e.icon?(c(),s(F,{key:0},{default:o(()=>[h(S(e.icon),1)]),_:2},1024)):C("",!0)]),"item-append":o(({item:e})=>[n(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),"toggle-set-item":o(({item:e,getVariant:a,getColor:r,getClass:p,toggle:m})=>[n(v,{prependIcon:e.icon,variant:a(e),color:r(e),class:b(p(e)),label:e.label,onClick:V=>m(e)},g({_:2},[e.type?{name:"append",fn:o(()=>[n(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),key:"0"}:void 0]),1032,["prependIcon","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"]),n(y),n(d,{label:l.$tr("ui.examples.role-with-multiple","Role with multiple"),placeholder:l.$tr("ui.examples.one-or-more-roles-selected","One or more roles selected"),toggleSet:!0,multiple:!0,items:l.items,modelValue:l.value3,"onUpdate:modelValue":t[2]||(t[2]=e=>l.value3=e)},{"item-prepend":o(({item:e})=>[e.icon?(c(),s(F,{key:0},{default:o(()=>[h(S(e.icon),1)]),_:2},1024)):C("",!0)]),"item-append":o(({item:e})=>[n(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),"toggle-set-item":o(({item:e,getVariant:a,getColor:r,getClass:p,toggle:m})=>[n(v,{prependIcon:e.icon,variant:a(e),color:r(e),class:b(p(e)),label:e.label,onClick:V=>m(e)},g({_:2},[e.type?{name:"append",fn:o(()=>[n(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),key:"0"}:void 0]),1032,["prependIcon","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"]),n(y),n(d,{label:l.$tr("ui.examples.role-with-multiple-and-toggleset-disabled","Role with multiple and toggleSet disabled"),placeholder:l.$tr("ui.examples.one-or-more-roles-selected","One or more roles selected"),multiple:!0,items:l.items,modelValue:l.value4,"onUpdate:modelValue":t[3]||(t[3]=e=>l.value4=e)},{"item-prepend":o(({item:e})=>[e.icon?(c(),s(F,{key:0},{default:o(()=>[h(S(e.icon),1)]),_:2},1024)):C("",!0)]),"item-append":o(({item:e})=>[n(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),"toggle-set-item":o(({item:e,getVariant:a,getColor:r,getClass:p,toggle:m})=>[n(v,{prependIcon:e.icon,variant:a(e),color:r(e),class:b(p(e)),label:e.label,onClick:V=>m(e)},g({_:2},[e.type?{name:"append",fn:o(()=>[n(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),key:"0"}:void 0]),1032,["prependIcon","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"])]),_:1})}const N=O(U,[["render",x]]),T=`<template>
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
