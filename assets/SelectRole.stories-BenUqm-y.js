import{ag as k,r as p,ah as R,ao as r,ai as a,ak as t,b as o,al as c,aj as s,ap as d,aq as u,an as b,B as I}from"./iframe-Dq1Ehh4q.js";import{F as m}from"./FSSelectField-DmA2Z7jU.js";import{_ as g}from"./FSButton-D-jQhIIy.js";import{_ as i}from"./FSChip-DoBuqXjo.js";import{F as w}from"./FSCol-DCvxQM3q.js";import{_ as v}from"./FSDivider-CJ76Yo4I.js";import{_ as h}from"./FSIcon-BmVDCr68.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-CSBj9yLI.js";import"./FSCard-Clo5ybFh.js";import"./FSRow-DCXGlgzb.js";import"./css-B9V64UKu.js";import"./useBreakpoints-DSuMSXmM.js";import"./FSRouterLink-D8AawwqJ.js";import"./useColors-DxKxWZRM.js";import"./VProgressCircular-inKIda1-.js";import"./color-C6JC4OL3.js";import"./intersectionObserver-BG2eFXjj.js";import"./size-Drv_KcCh.js";import"./VDialog-C1C1bFjM.js";import"./VOverlay-DRGfGomS.js";import"./easing-DY7PVvcf.js";import"./anchor-Blcq0h28.js";import"./lazy-CWGSIwL6.js";import"./router-C2bVSAjt.js";import"./scopeId-eRyiOSUB.js";import"./transition-CRPs7TJ0.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-__XE_iwA.js";import"./VDefaultsProvider-3hTfohez.js";import"./FSSlideGroup-DeDkKPC5.js";import"./FSButtonNextIcon-Db_BwwZw.js";import"./useSlots-BgZlUOGR.js";import"./VSlideGroup-Bwy46KNo.js";import"./index-Bnthc0We.js";import"./group-D1avFdnx.js";import"./VIcon-aOXE7672.js";import"./VSlideGroupItem-Ce1r3ksy.js";import"./FSToggleSet-DI8mY3z8.js";import"./FSWrapGroup-CNoApGBX.js";import"./VInput-Df3DLbaP.js";import"./density-RscNfGJd.js";import"./FSBaseField-SQ7FYpq6.js";import"./FSSpan-Cl21WZfD.js";import"./useRules-TualVcx4.js";import"./FSTextField-BY01MaMW.js";import"./attrs-MHE5gvkP.js";import"./VTextField-BIybgdjo.js";import"./VField-B9oxpiEF.js";import"./VLabel-Fj21kCeb.js";import"./loader-BD12PpZ3.js";import"./VProgressLinear-ApTqAWDa.js";import"./rounded-BXJJwnBn.js";import"./index-DR_ZhA5S.js";import"./FSCheckbox-Cc0AQpPQ.js";import"./VCheckboxBtn-B9BQsQ8L.js";import"./VSelectionControl-CxLpy4f5.js";import"./index-ClEsxbkz.js";import"./FSFadeOut-BYrK3E-v.js";import"./FSLoader-C8EXawyW.js";import"./elevation-DRsS3IpH.js";import"./FSRadio-2HCPmXVZ.js";import"./VSelect-CR9gJ2Wc.js";import"./VList-rGPN1D6f.js";import"./border-DAHdZIq2.js";import"./variant-BMOsf8k7.js";import"./VImg-B1d_uma7.js";import"./VMenu-BqdMWdC_.js";import"./FSText-LAMX95Ai.js";const B=k({name:"SelectRoleVariations",setup(){const l=[{id:"01",icon:"mdi-account",label:"Role 1",chipColor:"warning",chipLabel:"Custom",type:1},{id:"02",icon:"mdi-account-outline",label:"Role 2",chipColor:"warning",chipLabel:"Custom",type:1},{id:"11",icon:"mdi-account-circle",label:"Role 11",chipColor:"primary",chipLabel:"Shared",type:2},{id:"12",icon:"mdi-account-circle-outline",label:"Role 12",chipColor:"primary",chipLabel:"Shared",type:2}],n=p(null),F=p(null),f=p([]),V=p([]);return{items:l,value1:n,value2:F,value3:f,value4:V}}});function O(l,n,F,f,V,U){return r(),a(w,null,{default:t(()=>[o(m,{label:l.$tr("ui.examples.role","Role"),placeholder:l.$tr("ui.examples.one-or-more-roles-selected","One or more roles selected"),toggleSet:!0,items:l.items,modelValue:l.value1,"onUpdate:modelValue":n[0]||(n[0]=e=>l.value1=e)},{"item-prepend":t(({item:e})=>[e.icon?(r(),a(h,{key:0},{default:t(()=>[d(u(e.icon),1)]),_:2},1024)):b("",!0)]),"item-append":t(({item:e})=>[o(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),"toggle-set-item":t(e=>[o(g,{prependIcon:e.item.icon,variant:e.getVariant(e.item),color:e.getColor(e.item),class:c(e.getClass(e.item)),label:e.item.label,onClick:C=>e.toggle(e.item)},s({_:2},[e.item.type?{name:"append",fn:t(()=>[o(i,{color:e.item.chipColor,label:e.item.chipLabel},null,8,["color","label"])]),key:"0"}:void 0]),1032,["prependIcon","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"]),o(v),o(m,{label:l.$tr("ui.examples.role-with-toggleset-disabled","Role with toggleset disabled"),placeholder:l.$tr("ui.examples.one-or-more-roles-selected","One or more roles selected"),items:l.items,modelValue:l.value2,"onUpdate:modelValue":n[1]||(n[1]=e=>l.value2=e)},{"item-prepend":t(({item:e})=>[e.icon?(r(),a(h,{key:0},{default:t(()=>[d(u(e.icon),1)]),_:2},1024)):b("",!0)]),"item-append":t(({item:e})=>[o(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),"toggle-set-item":t(e=>[o(g,{prependIcon:e.item.icon,variant:e.getVariant(e.item),color:e.getColor(e.item),class:c(e.getClass(e.item)),label:e.item.label,onClick:C=>e.toggle(e.item)},s({_:2},[e.item.type?{name:"append",fn:t(()=>[o(i,{color:e.item.chipColor,label:e.item.chipLabel},null,8,["color","label"])]),key:"0"}:void 0]),1032,["prependIcon","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"]),o(v),o(m,{label:l.$tr("ui.examples.role-with-multiple","Role with multiple"),placeholder:l.$tr("ui.examples.one-or-more-roles-selected","One or more roles selected"),toggleSet:!0,multiple:!0,items:l.items,modelValue:l.value3,"onUpdate:modelValue":n[2]||(n[2]=e=>l.value3=e)},{"item-prepend":t(({item:e})=>[e.icon?(r(),a(h,{key:0},{default:t(()=>[d(u(e.icon),1)]),_:2},1024)):b("",!0)]),"item-append":t(({item:e})=>[o(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),"toggle-set-item":t(e=>[o(g,{prependIcon:e.item.icon,variant:e.getVariant(e.item),color:e.getColor(e.item),class:c(e.getClass(e.item)),label:e.item.label,onClick:C=>e.toggle(e.item)},s({_:2},[e.item.type?{name:"append",fn:t(()=>[o(i,{color:e.item.chipColor,label:e.item.chipLabel},null,8,["color","label"])]),key:"0"}:void 0]),1032,["prependIcon","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"]),o(v),o(m,{label:l.$tr("ui.examples.role-with-multiple-and-toggleset-disabled","Role with multiple and toggleSet disabled"),placeholder:l.$tr("ui.examples.one-or-more-roles-selected","One or more roles selected"),multiple:!0,items:l.items,modelValue:l.value4,"onUpdate:modelValue":n[3]||(n[3]=e=>l.value4=e)},{"item-prepend":t(({item:e})=>[e.icon?(r(),a(h,{key:0},{default:t(()=>[d(u(e.icon),1)]),_:2},1024)):b("",!0)]),"item-append":t(({item:e})=>[o(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),"toggle-set-item":t(e=>[o(g,{prependIcon:e.item.icon,variant:e.getVariant(e.item),color:e.getColor(e.item),class:c(e.getClass(e.item)),label:e.item.label,onClick:C=>e.toggle(e.item)},s({_:2},[e.item.type?{name:"append",fn:t(()=>[o(i,{color:e.item.chipColor,label:e.item.chipLabel},null,8,["color","label"])]),key:"0"}:void 0]),1032,["prependIcon","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"])]),_:1})}const _=R(B,[["render",O]]),D=`<template>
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
