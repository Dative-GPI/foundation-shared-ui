import{aa as R,r as p,af as k,am as r,ag as a,ai as t,b as o,aj as c,ah as s,an as d,ao as u,al as b,A as I}from"./iframe-B8YepOro.js";import{F as m}from"./FSSelectField-CVMpxGxo.js";import{_ as g}from"./FSButton-n08zyHoS.js";import{_ as i}from"./FSChip-B7eQfLt6.js";import{F as w}from"./FSCol-BvyOe-yP.js";import{_ as v}from"./FSDivider-N4fsPtc5.js";import{_ as h}from"./FSIcon-DKZEoRu2.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-C_Elt5xH.js";import"./FSCard-CLFG7mfo.js";import"./FSRow-CiLrY2wG.js";import"./css-BnW3eQ5r.js";import"./useBreakpoints-XKpBvjrG.js";import"./FSRouterLink-DGi3i_jk.js";import"./useColors-B6TlYfGH.js";import"./VProgressCircular-DlpKDaJe.js";import"./color-CUj4VDfd.js";import"./intersectionObserver-A8LIiICj.js";import"./size-CamllrmH.js";import"./VDialog-R83M-T6D.js";import"./VOverlay-BBqEdeCf.js";import"./easing-DY7PVvcf.js";import"./anchor-Cbs8B6hd.js";import"./lazy-mnF_dDUX.js";import"./router-DSFsmOgy.js";import"./scopeId-DgEbyaWM.js";import"./transition-ConSulZV.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-BTiTQNJF.js";import"./VDefaultsProvider-DLTru_BU.js";import"./FSSlideGroup-BKLEguuS.js";import"./FSButtonNextIcon-Cz1TexF9.js";import"./useSlots-CRV3_pPB.js";import"./VSlideGroup-BvOfKodl.js";import"./index-D66PGx9_.js";import"./group-CxM5OJRx.js";import"./VIcon-D-RiFyjn.js";import"./VSlideGroupItem-CCTkl_Ut.js";import"./FSToggleSet-D9oHNVz-.js";import"./FSWrapGroup-C9vVX5iy.js";import"./VInput-CI6pL4Fs.js";import"./density--4t82qc_.js";import"./FSBaseField-C6KCvYAE.js";import"./FSSpan-CziVWfZl.js";import"./FSTextField-BUn0FN5x.js";import"./useRules-BufYHsl4.js";import"./attrs-MHE5gvkP.js";import"./VTextField-DF05eOPi.js";import"./VField-0WP9AGOJ.js";import"./VLabel-DfuMeJEv.js";import"./loader-QrjOrM-r.js";import"./VProgressLinear-B90HPMf_.js";import"./rounded-CmagqhO7.js";import"./index-8DiCeQLw.js";import"./FSText-Cn0lP3yO.js";import"./FSCheckbox-BcPMfl2P.js";import"./VCheckboxBtn-y5RZWRNz.js";import"./VSelectionControl-NXY81Iaz.js";import"./index-DMotR1rk.js";import"./FSFadeOut-DL-LxH1P.js";import"./FSLoader-XUGGupGj.js";import"./elevation-BvmG6Eal.js";import"./FSRadio-DJ65oDhX.js";import"./VSelect-CCRgCEhb.js";import"./VList-mskF_hoM.js";import"./border-EFjuCKA6.js";import"./variant-B2xcEujI.js";import"./VImg-BaDURwT1.js";import"./VMenu-CGScAQoy.js";const B=R({name:"SelectRoleVariations",setup(){const l=[{id:"01",icon:"mdi-account",label:"Role 1",chipColor:"warning",chipLabel:"Custom",type:1},{id:"02",icon:"mdi-account-outline",label:"Role 2",chipColor:"warning",chipLabel:"Custom",type:1},{id:"11",icon:"mdi-account-circle",label:"Role 11",chipColor:"primary",chipLabel:"Shared",type:2},{id:"12",icon:"mdi-account-circle-outline",label:"Role 12",chipColor:"primary",chipLabel:"Shared",type:2}],n=p(null),F=p(null),f=p([]),V=p([]);return{items:l,value1:n,value2:F,value3:f,value4:V}}});function O(l,n,F,f,V,U){return r(),a(w,null,{default:t(()=>[o(m,{label:l.$tr("ui.examples.role","Role"),placeholder:l.$tr("ui.examples.one-or-more-roles-selected","One or more roles selected"),toggleSet:!0,items:l.items,modelValue:l.value1,"onUpdate:modelValue":n[0]||(n[0]=e=>l.value1=e)},{"item-prepend":t(({item:e})=>[e.icon?(r(),a(h,{key:0},{default:t(()=>[d(u(e.icon),1)]),_:2},1024)):b("",!0)]),"item-append":t(({item:e})=>[o(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),"toggle-set-item":t(e=>[o(g,{prependIcon:e.item.icon,variant:e.getVariant(e.item),color:e.getColor(e.item),class:c(e.getClass(e.item)),label:e.item.label,onClick:C=>e.toggle(e.item)},s({_:2},[e.item.type?{name:"append",fn:t(()=>[o(i,{color:e.item.chipColor,label:e.item.chipLabel},null,8,["color","label"])]),key:"0"}:void 0]),1032,["prependIcon","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"]),o(v),o(m,{label:l.$tr("ui.examples.role-with-toggleset-disabled","Role with toggleset disabled"),placeholder:l.$tr("ui.examples.one-or-more-roles-selected","One or more roles selected"),items:l.items,modelValue:l.value2,"onUpdate:modelValue":n[1]||(n[1]=e=>l.value2=e)},{"item-prepend":t(({item:e})=>[e.icon?(r(),a(h,{key:0},{default:t(()=>[d(u(e.icon),1)]),_:2},1024)):b("",!0)]),"item-append":t(({item:e})=>[o(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),"toggle-set-item":t(e=>[o(g,{prependIcon:e.item.icon,variant:e.getVariant(e.item),color:e.getColor(e.item),class:c(e.getClass(e.item)),label:e.item.label,onClick:C=>e.toggle(e.item)},s({_:2},[e.item.type?{name:"append",fn:t(()=>[o(i,{color:e.item.chipColor,label:e.item.chipLabel},null,8,["color","label"])]),key:"0"}:void 0]),1032,["prependIcon","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"]),o(v),o(m,{label:l.$tr("ui.examples.role-with-multiple","Role with multiple"),placeholder:l.$tr("ui.examples.one-or-more-roles-selected","One or more roles selected"),toggleSet:!0,multiple:!0,items:l.items,modelValue:l.value3,"onUpdate:modelValue":n[2]||(n[2]=e=>l.value3=e)},{"item-prepend":t(({item:e})=>[e.icon?(r(),a(h,{key:0},{default:t(()=>[d(u(e.icon),1)]),_:2},1024)):b("",!0)]),"item-append":t(({item:e})=>[o(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),"toggle-set-item":t(e=>[o(g,{prependIcon:e.item.icon,variant:e.getVariant(e.item),color:e.getColor(e.item),class:c(e.getClass(e.item)),label:e.item.label,onClick:C=>e.toggle(e.item)},s({_:2},[e.item.type?{name:"append",fn:t(()=>[o(i,{color:e.item.chipColor,label:e.item.chipLabel},null,8,["color","label"])]),key:"0"}:void 0]),1032,["prependIcon","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"]),o(v),o(m,{label:l.$tr("ui.examples.role-with-multiple-and-toggleset-disabled","Role with multiple and toggleSet disabled"),placeholder:l.$tr("ui.examples.one-or-more-roles-selected","One or more roles selected"),multiple:!0,items:l.items,modelValue:l.value4,"onUpdate:modelValue":n[3]||(n[3]=e=>l.value4=e)},{"item-prepend":t(({item:e})=>[e.icon?(r(),a(h,{key:0},{default:t(()=>[d(u(e.icon),1)]),_:2},1024)):b("",!0)]),"item-append":t(({item:e})=>[o(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),"toggle-set-item":t(e=>[o(g,{prependIcon:e.item.icon,variant:e.getVariant(e.item),color:e.getColor(e.item),class:c(e.getClass(e.item)),label:e.item.label,onClick:C=>e.toggle(e.item)},s({_:2},[e.item.type?{name:"append",fn:t(()=>[o(i,{color:e.item.chipColor,label:e.item.chipLabel},null,8,["color","label"])]),key:"0"}:void 0]),1032,["prependIcon","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"])]),_:1})}const _=k(B,[["render",O]]),D=`<template>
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
        #toggle-set-item="props"
      >
        <FSButton
          :prependIcon="props.item.icon"
          :variant="props.getVariant(props.item)"
          :color="props.getColor(props.item)"
          :class="props.getClass(props.item)"
          :label="props.item.label"
          @click="props.toggle(props.item)"
        >
          <template
            v-if="props.item.type"
            #append
          >
            <FSChip
              :color="props.item.chipColor"
              :label="props.item.chipLabel"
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
        #toggle-set-item="props"
      >
        <FSButton
          :prependIcon="props.item.icon"
          :variant="props.getVariant(props.item)"
          :color="props.getColor(props.item)"
          :class="props.getClass(props.item)"
          :label="props.item.label"
          @click="props.toggle(props.item)"
        >
          <template
            v-if="props.item.type"
            #append
          >
            <FSChip
              :color="props.item.chipColor"
              :label="props.item.chipLabel"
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
        #toggle-set-item="props"
      >
        <FSButton
          :prependIcon="props.item.icon"
          :variant="props.getVariant(props.item)"
          :color="props.getColor(props.item)"
          :class="props.getClass(props.item)"
          :label="props.item.label"
          @click="props.toggle(props.item)"
        >
          <template
            v-if="props.item.type"
            #append
          >
            <FSChip
              :color="props.item.chipColor"
              :label="props.item.chipLabel"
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
        #toggle-set-item="props"
      >
        <FSButton
          :prependIcon="props.item.icon"
          :variant="props.getVariant(props.item)"
          :color="props.getColor(props.item)"
          :class="props.getClass(props.item)"
          :label="props.item.label"
          @click="props.toggle(props.item)"
        >
          <template
            v-if="props.item.type"
            #append
          >
            <FSChip
              :color="props.item.chipColor"
              :label="props.item.chipLabel"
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
`,We={title:"Shared/Components/Selects/SelectRole",component:m,tags:["autodocs"],argTypes:{}},S={render:()=>I(_),parameters:{controls:{disable:!0},docs:{source:{code:D}}}},Xe=["Variations"];var y,L,$;S.parameters={...S.parameters,docs:{...(y=S.parameters)==null?void 0:y.docs,source:{originalSource:`{
  render: () => h(SelectRoleVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: SelectRoleVariationsSource } } }
}`,...($=(L=S.parameters)==null?void 0:L.docs)==null?void 0:$.source}}};export{S as Variations,Xe as __namedExportsOrder,We as default};
