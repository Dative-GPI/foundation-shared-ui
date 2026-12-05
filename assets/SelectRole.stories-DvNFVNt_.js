import{ac as k,r as p,ah as R,ao as r,ai as a,ak as t,b as o,al as c,aj as s,ap as d,aq as u,an as b,A as I}from"./iframe-ExwPJFd7.js";import{F as m}from"./FSSelectField-DZvqv2JA.js";import{_ as g}from"./FSButton-CrfX37jn.js";import{_ as i}from"./FSChip-CV9gpu6U.js";import{F as w}from"./FSCol-OvhJ4lbn.js";import{_ as v}from"./FSDivider-DjtfVboC.js";import{_ as h}from"./FSIcon-DO5Y-l8O.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-CnwfhcFI.js";import"./FSCard-Bl0ku44n.js";import"./FSRow-BDUIMMGj.js";import"./css-B2WhetwD.js";import"./useBreakpoints-Doc62VyH.js";import"./FSRouterLink-BeiiLHHl.js";import"./useColors-Chewymdx.js";import"./VProgressCircular-B7p8wHzs.js";import"./color-BTrFAm3n.js";import"./intersectionObserver-CkC2d8G6.js";import"./size-Cb5ANOj1.js";import"./VDialog-DIhpYXl_.js";import"./VOverlay--zt9pzRu.js";import"./easing-DY7PVvcf.js";import"./anchor-BoHI9Jfw.js";import"./lazy-D17r2uDX.js";import"./router-DJoTXiF7.js";import"./scopeId-w18mlMsq.js";import"./transition-1lzuOnyA.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DrmTGRWT.js";import"./VDefaultsProvider-FPpERqd3.js";import"./FSSlideGroup-Be1ARMtc.js";import"./FSButtonNextIcon-DwYXRehP.js";import"./useSlots-fL82tTrx.js";import"./VSlideGroup-BY65HxHy.js";import"./index-2AM6l_Cl.js";import"./group-CFhWssG4.js";import"./VIcon-CxQ2aFm1.js";import"./VSlideGroupItem-Dv08ob8y.js";import"./FSToggleSet-BQ4rKeVN.js";import"./FSWrapGroup-CD7tLTIw.js";import"./VInput-BlUYXqLm.js";import"./density-U1A_NptW.js";import"./FSBaseField-CVvc-bdr.js";import"./FSSpan-DbrC5Ip0.js";import"./FSTextField-YHYXlvvx.js";import"./useRules-C2TFlXxS.js";import"./attrs-MHE5gvkP.js";import"./VTextField-C0CUnwWL.js";import"./VField-DYM9v5Ru.js";import"./VLabel-WTQkzZ0o.js";import"./loader-CO1PgCbT.js";import"./VProgressLinear-23O4EKdj.js";import"./rounded-DnMIT-T1.js";import"./index-BbazAI_w.js";import"./FSText-XDVhCmI3.js";import"./FSCheckbox-49XB8l2y.js";import"./VCheckboxBtn-0ZFH43IT.js";import"./VSelectionControl-Gln509u9.js";import"./index-BV6ewYxl.js";import"./FSFadeOut-9gCNiGmc.js";import"./FSLoader-2kEgpA0f.js";import"./elevation-Cr9IrqMl.js";import"./FSRadio-DN_vwAWj.js";import"./VSelect-CDCnz6jz.js";import"./VList-aC76crJG.js";import"./border-D3tAwtOc.js";import"./variant-DqoLRABs.js";import"./VImg-BIfO0Exd.js";import"./VMenu-DpG4wFM-.js";const B=k({name:"SelectRoleVariations",setup(){const l=[{id:"01",icon:"mdi-account",label:"Role 1",chipColor:"warning",chipLabel:"Custom",type:1},{id:"02",icon:"mdi-account-outline",label:"Role 2",chipColor:"warning",chipLabel:"Custom",type:1},{id:"11",icon:"mdi-account-circle",label:"Role 11",chipColor:"primary",chipLabel:"Shared",type:2},{id:"12",icon:"mdi-account-circle-outline",label:"Role 12",chipColor:"primary",chipLabel:"Shared",type:2}],n=p(null),F=p(null),f=p([]),V=p([]);return{items:l,value1:n,value2:F,value3:f,value4:V}}});function O(l,n,F,f,V,U){return r(),a(w,null,{default:t(()=>[o(m,{label:l.$tr("ui.examples.role","Role"),placeholder:l.$tr("ui.examples.one-or-more-roles-selected","One or more roles selected"),toggleSet:!0,items:l.items,modelValue:l.value1,"onUpdate:modelValue":n[0]||(n[0]=e=>l.value1=e)},{"item-prepend":t(({item:e})=>[e.icon?(r(),a(h,{key:0},{default:t(()=>[d(u(e.icon),1)]),_:2},1024)):b("",!0)]),"item-append":t(({item:e})=>[o(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),"toggle-set-item":t(e=>[o(g,{prependIcon:e.item.icon,variant:e.getVariant(e.item),color:e.getColor(e.item),class:c(e.getClass(e.item)),label:e.item.label,onClick:C=>e.toggle(e.item)},s({_:2},[e.item.type?{name:"append",fn:t(()=>[o(i,{color:e.item.chipColor,label:e.item.chipLabel},null,8,["color","label"])]),key:"0"}:void 0]),1032,["prependIcon","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"]),o(v),o(m,{label:l.$tr("ui.examples.role-with-toggleset-disabled","Role with toggleset disabled"),placeholder:l.$tr("ui.examples.one-or-more-roles-selected","One or more roles selected"),items:l.items,modelValue:l.value2,"onUpdate:modelValue":n[1]||(n[1]=e=>l.value2=e)},{"item-prepend":t(({item:e})=>[e.icon?(r(),a(h,{key:0},{default:t(()=>[d(u(e.icon),1)]),_:2},1024)):b("",!0)]),"item-append":t(({item:e})=>[o(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),"toggle-set-item":t(e=>[o(g,{prependIcon:e.item.icon,variant:e.getVariant(e.item),color:e.getColor(e.item),class:c(e.getClass(e.item)),label:e.item.label,onClick:C=>e.toggle(e.item)},s({_:2},[e.item.type?{name:"append",fn:t(()=>[o(i,{color:e.item.chipColor,label:e.item.chipLabel},null,8,["color","label"])]),key:"0"}:void 0]),1032,["prependIcon","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"]),o(v),o(m,{label:l.$tr("ui.examples.role-with-multiple","Role with multiple"),placeholder:l.$tr("ui.examples.one-or-more-roles-selected","One or more roles selected"),toggleSet:!0,multiple:!0,items:l.items,modelValue:l.value3,"onUpdate:modelValue":n[2]||(n[2]=e=>l.value3=e)},{"item-prepend":t(({item:e})=>[e.icon?(r(),a(h,{key:0},{default:t(()=>[d(u(e.icon),1)]),_:2},1024)):b("",!0)]),"item-append":t(({item:e})=>[o(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),"toggle-set-item":t(e=>[o(g,{prependIcon:e.item.icon,variant:e.getVariant(e.item),color:e.getColor(e.item),class:c(e.getClass(e.item)),label:e.item.label,onClick:C=>e.toggle(e.item)},s({_:2},[e.item.type?{name:"append",fn:t(()=>[o(i,{color:e.item.chipColor,label:e.item.chipLabel},null,8,["color","label"])]),key:"0"}:void 0]),1032,["prependIcon","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"]),o(v),o(m,{label:l.$tr("ui.examples.role-with-multiple-and-toggleset-disabled","Role with multiple and toggleSet disabled"),placeholder:l.$tr("ui.examples.one-or-more-roles-selected","One or more roles selected"),multiple:!0,items:l.items,modelValue:l.value4,"onUpdate:modelValue":n[3]||(n[3]=e=>l.value4=e)},{"item-prepend":t(({item:e})=>[e.icon?(r(),a(h,{key:0},{default:t(()=>[d(u(e.icon),1)]),_:2},1024)):b("",!0)]),"item-append":t(({item:e})=>[o(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),"toggle-set-item":t(e=>[o(g,{prependIcon:e.item.icon,variant:e.getVariant(e.item),color:e.getColor(e.item),class:c(e.getClass(e.item)),label:e.item.label,onClick:C=>e.toggle(e.item)},s({_:2},[e.item.type?{name:"append",fn:t(()=>[o(i,{color:e.item.chipColor,label:e.item.chipLabel},null,8,["color","label"])]),key:"0"}:void 0]),1032,["prependIcon","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"])]),_:1})}const _=R(B,[["render",O]]),D=`<template>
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
`,We={title:"Shared/Components/Selects/SelectRole",component:m,args:{items:[]},tags:["autodocs"],argTypes:{}},S={render:()=>I(_),parameters:{controls:{disable:!0},docs:{source:{code:D}}}},Xe=["Variations"];var y,L,$;S.parameters={...S.parameters,docs:{...(y=S.parameters)==null?void 0:y.docs,source:{originalSource:`{
  render: () => h(SelectRoleVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: SelectRoleVariationsSource } } }
}`,...($=(L=S.parameters)==null?void 0:L.docs)==null?void 0:$.source}}};export{S as Variations,Xe as __namedExportsOrder,We as default};
