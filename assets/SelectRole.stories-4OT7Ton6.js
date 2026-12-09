import{ag as k,r as p,ah as R,ao as r,ai as a,ak as t,b as o,al as c,aj as s,ap as d,aq as u,an as b,B as I}from"./iframe-BuabV4aR.js";import{F as m}from"./FSSelectField-Dn_pO1OS.js";import{_ as g}from"./FSButton-D5PQo3XK.js";import{_ as i}from"./FSChip-BMj5a5DP.js";import{F as w}from"./FSCol-6ZnQ5Nna.js";import{_ as v}from"./FSDivider-DWQAndu2.js";import{_ as h}from"./FSIcon-L7xyclwD.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-PAMMYnD4.js";import"./FSCard-3HVhtEPx.js";import"./FSRow-YYPS-wX9.js";import"./css-Ct5Cx4CD.js";import"./useBreakpoints-CHtCcuGl.js";import"./FSRouterLink-DpY-GFvn.js";import"./useColors-Bp5teqI9.js";import"./VProgressCircular-CEAjdkQu.js";import"./color-B3ryLaME.js";import"./intersectionObserver-BGzEi87u.js";import"./size-CgWW4P6j.js";import"./VDialog-CNap3xvB.js";import"./VOverlay-SLH7PaqT.js";import"./easing-DY7PVvcf.js";import"./anchor-0sdB4fbN.js";import"./lazy-hh_SHvjk.js";import"./router-DpLTZfLb.js";import"./scopeId-BkKOIfh5.js";import"./transition-zQ425ypI.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-D3cSt0On.js";import"./VDefaultsProvider-DuDdkhb4.js";import"./FSSlideGroup-SnMnfEel.js";import"./FSButtonNextIcon-YKzAWwHP.js";import"./useSlots-CXGi5-BT.js";import"./VSlideGroup-CuFLQqvZ.js";import"./index-C-StIGJx.js";import"./group-BZuwE2X-.js";import"./VIcon-CYeE684j.js";import"./VSlideGroupItem-FCjQIsfv.js";import"./FSToggleSet-C-n3wDOM.js";import"./FSWrapGroup-DSPKyUYq.js";import"./VInput-ClyGyYdF.js";import"./density-CJI9eDgw.js";import"./FSBaseField-DyliRPQz.js";import"./FSSpan-P1VVDxmF.js";import"./useRules-FU8jjCOW.js";import"./FSTextField-BJ2yJvo3.js";import"./attrs-MHE5gvkP.js";import"./VTextField-C0T9Y9yl.js";import"./VField-Cv8QMa1C.js";import"./VLabel-DfLRbPfk.js";import"./loader-eTP3Sk_s.js";import"./VProgressLinear-dWLqZRoJ.js";import"./rounded-CqJzQq8w.js";import"./index-LqNL-8N0.js";import"./FSCheckbox-DYrBPLe7.js";import"./VCheckboxBtn-Djif_M78.js";import"./VSelectionControl-B7jD6uXJ.js";import"./index-CIX_40UB.js";import"./FSFadeOut-iCdwo-OR.js";import"./FSLoader-BORkIKyP.js";import"./elevation-liCdYPpd.js";import"./FSRadio-DPQqtpKB.js";import"./VSelect-BLGN-ryE.js";import"./VList-B6xhISWx.js";import"./border-PFnq0NGN.js";import"./variant-lvU1d9u-.js";import"./VImg-DWFuitYq.js";import"./VMenu-CuY68KrB.js";import"./FSText-DyAHu9ZO.js";const B=k({name:"SelectRoleVariations",setup(){const l=[{id:"01",icon:"mdi-account",label:"Role 1",chipColor:"warning",chipLabel:"Custom",type:1},{id:"02",icon:"mdi-account-outline",label:"Role 2",chipColor:"warning",chipLabel:"Custom",type:1},{id:"11",icon:"mdi-account-circle",label:"Role 11",chipColor:"primary",chipLabel:"Shared",type:2},{id:"12",icon:"mdi-account-circle-outline",label:"Role 12",chipColor:"primary",chipLabel:"Shared",type:2}],n=p(null),F=p(null),f=p([]),V=p([]);return{items:l,value1:n,value2:F,value3:f,value4:V}}});function O(l,n,F,f,V,U){return r(),a(w,null,{default:t(()=>[o(m,{label:l.$tr("ui.examples.role","Role"),placeholder:l.$tr("ui.examples.one-or-more-roles-selected","One or more roles selected"),toggleSet:!0,items:l.items,modelValue:l.value1,"onUpdate:modelValue":n[0]||(n[0]=e=>l.value1=e)},{"item-prepend":t(({item:e})=>[e.icon?(r(),a(h,{key:0},{default:t(()=>[d(u(e.icon),1)]),_:2},1024)):b("",!0)]),"item-append":t(({item:e})=>[o(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),"toggle-set-item":t(e=>[o(g,{prependIcon:e.item.icon,variant:e.getVariant(e.item),color:e.getColor(e.item),class:c(e.getClass(e.item)),label:e.item.label,onClick:C=>e.toggle(e.item)},s({_:2},[e.item.type?{name:"append",fn:t(()=>[o(i,{color:e.item.chipColor,label:e.item.chipLabel},null,8,["color","label"])]),key:"0"}:void 0]),1032,["prependIcon","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"]),o(v),o(m,{label:l.$tr("ui.examples.role-with-toggleset-disabled","Role with toggleset disabled"),placeholder:l.$tr("ui.examples.one-or-more-roles-selected","One or more roles selected"),items:l.items,modelValue:l.value2,"onUpdate:modelValue":n[1]||(n[1]=e=>l.value2=e)},{"item-prepend":t(({item:e})=>[e.icon?(r(),a(h,{key:0},{default:t(()=>[d(u(e.icon),1)]),_:2},1024)):b("",!0)]),"item-append":t(({item:e})=>[o(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),"toggle-set-item":t(e=>[o(g,{prependIcon:e.item.icon,variant:e.getVariant(e.item),color:e.getColor(e.item),class:c(e.getClass(e.item)),label:e.item.label,onClick:C=>e.toggle(e.item)},s({_:2},[e.item.type?{name:"append",fn:t(()=>[o(i,{color:e.item.chipColor,label:e.item.chipLabel},null,8,["color","label"])]),key:"0"}:void 0]),1032,["prependIcon","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"]),o(v),o(m,{label:l.$tr("ui.examples.role-with-multiple","Role with multiple"),placeholder:l.$tr("ui.examples.one-or-more-roles-selected","One or more roles selected"),toggleSet:!0,multiple:!0,items:l.items,modelValue:l.value3,"onUpdate:modelValue":n[2]||(n[2]=e=>l.value3=e)},{"item-prepend":t(({item:e})=>[e.icon?(r(),a(h,{key:0},{default:t(()=>[d(u(e.icon),1)]),_:2},1024)):b("",!0)]),"item-append":t(({item:e})=>[o(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),"toggle-set-item":t(e=>[o(g,{prependIcon:e.item.icon,variant:e.getVariant(e.item),color:e.getColor(e.item),class:c(e.getClass(e.item)),label:e.item.label,onClick:C=>e.toggle(e.item)},s({_:2},[e.item.type?{name:"append",fn:t(()=>[o(i,{color:e.item.chipColor,label:e.item.chipLabel},null,8,["color","label"])]),key:"0"}:void 0]),1032,["prependIcon","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"]),o(v),o(m,{label:l.$tr("ui.examples.role-with-multiple-and-toggleset-disabled","Role with multiple and toggleSet disabled"),placeholder:l.$tr("ui.examples.one-or-more-roles-selected","One or more roles selected"),multiple:!0,items:l.items,modelValue:l.value4,"onUpdate:modelValue":n[3]||(n[3]=e=>l.value4=e)},{"item-prepend":t(({item:e})=>[e.icon?(r(),a(h,{key:0},{default:t(()=>[d(u(e.icon),1)]),_:2},1024)):b("",!0)]),"item-append":t(({item:e})=>[o(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),"toggle-set-item":t(e=>[o(g,{prependIcon:e.item.icon,variant:e.getVariant(e.item),color:e.getColor(e.item),class:c(e.getClass(e.item)),label:e.item.label,onClick:C=>e.toggle(e.item)},s({_:2},[e.item.type?{name:"append",fn:t(()=>[o(i,{color:e.item.chipColor,label:e.item.chipLabel},null,8,["color","label"])]),key:"0"}:void 0]),1032,["prependIcon","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"])]),_:1})}const _=R(B,[["render",O]]),D=`<template>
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
