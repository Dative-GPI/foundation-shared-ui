import{ah as B,r as u,am as O,at as c,an as s,ap as o,b as n,aq as b,ao as g,au as h,av as S,as as C,B as _}from"./iframe-t61Uw_wq.js";import{F as d}from"./FSSelectField-mxlFfx5S.js";import{_ as v}from"./FSButton-CuKpbHj0.js";import{_ as i}from"./FSChip-G8ZJsiq2.js";import{F as D}from"./FSCol-Cd028VgW.js";import{_ as y}from"./FSDivider-Di3KAhkh.js";import{_ as F}from"./FSIcon-CIeoubGq.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-DPrPbqCI.js";import"./FSCard-XBZ6n8AG.js";import"./FSRow-COLt22nu.js";import"./css-BSHvCbFd.js";import"./useBreakpoints-DEqbQhD1.js";import"./FSRouterLink-DfAU4slr.js";import"./useColors-CDZmJYrK.js";import"./VProgressCircular-BXss7C5q.js";import"./color-DRizlGtg.js";import"./intersectionObserver-Bn79pqEF.js";import"./size-lrvAa6yI.js";import"./VDialog-CdXtXzxm.js";import"./VOverlay-D2rmqGIU.js";import"./easing-DY7PVvcf.js";import"./anchor-CTQBcaU-.js";import"./lazy-D6dWcwXf.js";import"./router-BjiUc8M1.js";import"./scopeId-DqZI3lHs.js";import"./transition-BL3NSQLF.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-Cy5oGBWX.js";import"./VDefaultsProvider-ByhRhdAi.js";import"./FSSlideGroup-CkLQ8SWJ.js";import"./FSButtonNextIcon-D6KIHzEd.js";import"./useSlots-BDyDb83v.js";import"./VSlideGroup-rQ0DyBH6.js";import"./index-DlWtMRhC.js";import"./group-BwPnzogi.js";import"./VIcon-DVtzRvqD.js";import"./VSlideGroupItem-OlFGuZuL.js";import"./FSToggleSet-CnzMR7h4.js";import"./FSWrapGroup-6_kgpUWQ.js";import"./VInput-DKV57nUl.js";import"./density-CJGqlnF4.js";import"./FSBaseField-DASBNasu.js";import"./FSSpan-USu0kJ9F.js";import"./useTextFonts-DIJATcgw.js";import"./useRules-DlGsDjNf.js";import"./FSTextField-Chtw2UzX.js";import"./attrs-MHE5gvkP.js";import"./VTextField-Bw1vqHYz.js";import"./VField-BfbaBJ6V.js";import"./VLabel-i9L2j_qj.js";import"./loader-3Y0HeGI9.js";import"./VProgressLinear-6tes4scm.js";import"./rounded-XVC80URW.js";import"./index-r4WpFvsW.js";import"./FSCheckbox-MPdFe-gI.js";import"./VCheckboxBtn-4I_1B30u.js";import"./VSelectionControl-D1W_uZvc.js";import"./index-KQFaR_ET.js";import"./FSFadeOut-BdgjL3bs.js";import"./FSLoader-CASZ-SRY.js";import"./elevation-COjrnQjq.js";import"./FSRadio-CVplYC6Z.js";import"./VSelect-Bgff_SNk.js";import"./VList-BzD1KLdY.js";import"./border-DdhkMj8F.js";import"./variant-CG48M_xs.js";import"./VImg-Bc5hCEoO.js";import"./VMenu-B65fJ57W.js";import"./FSText-nVm17Fai.js";const U=B({name:"SelectRoleVariations",setup(){const l=[{id:"01",icon:"mdi-account",label:"Role 1",chipColor:"warning",chipLabel:"Custom",type:1},{id:"02",icon:"mdi-account-outline",label:"Role 2",chipColor:"warning",chipLabel:"Custom",type:1},{id:"11",icon:"mdi-account-circle",label:"Role 11",chipColor:"primary",chipLabel:"Shared",type:2},{id:"12",icon:"mdi-account-circle-outline",label:"Role 12",chipColor:"primary",chipLabel:"Shared",type:2}],t=u(null),L=u(null),$=u([]),R=u([]);return{items:l,value1:t,value2:L,value3:$,value4:R}}});function x(l,t,L,$,R,q){return c(),s(D,null,{default:o(()=>[n(d,{label:l.$tr("ui.examples.role","Role"),placeholder:l.$tr("ui.examples.one-or-more-roles-selected","One or more roles selected"),toggleSet:!0,items:l.items,modelValue:l.value1,"onUpdate:modelValue":t[0]||(t[0]=e=>l.value1=e)},{"item-prepend":o(({item:e})=>[e.icon?(c(),s(F,{key:0},{default:o(()=>[h(S(e.icon),1)]),_:2},1024)):C("",!0)]),"item-append":o(({item:e})=>[n(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),"toggle-set-item":o(({item:e,getVariant:a,getColor:r,getClass:p,toggle:m})=>[n(v,{prependIcon:e.icon,variant:a(e),color:r(e),class:b(p(e)),label:e.label,onClick:V=>m(e)},g({_:2},[e.type?{name:"append",fn:o(()=>[n(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),key:"0"}:void 0]),1032,["prependIcon","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"]),n(y),n(d,{label:l.$tr("ui.examples.role-with-toggleset-disabled","Role with toggleset disabled"),placeholder:l.$tr("ui.examples.one-or-more-roles-selected","One or more roles selected"),items:l.items,modelValue:l.value2,"onUpdate:modelValue":t[1]||(t[1]=e=>l.value2=e)},{"item-prepend":o(({item:e})=>[e.icon?(c(),s(F,{key:0},{default:o(()=>[h(S(e.icon),1)]),_:2},1024)):C("",!0)]),"item-append":o(({item:e})=>[n(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),"toggle-set-item":o(({item:e,getVariant:a,getColor:r,getClass:p,toggle:m})=>[n(v,{prependIcon:e.icon,variant:a(e),color:r(e),class:b(p(e)),label:e.label,onClick:V=>m(e)},g({_:2},[e.type?{name:"append",fn:o(()=>[n(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),key:"0"}:void 0]),1032,["prependIcon","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"]),n(y),n(d,{label:l.$tr("ui.examples.role-with-multiple","Role with multiple"),placeholder:l.$tr("ui.examples.one-or-more-roles-selected","One or more roles selected"),toggleSet:!0,multiple:!0,items:l.items,modelValue:l.value3,"onUpdate:modelValue":t[2]||(t[2]=e=>l.value3=e)},{"item-prepend":o(({item:e})=>[e.icon?(c(),s(F,{key:0},{default:o(()=>[h(S(e.icon),1)]),_:2},1024)):C("",!0)]),"item-append":o(({item:e})=>[n(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),"toggle-set-item":o(({item:e,getVariant:a,getColor:r,getClass:p,toggle:m})=>[n(v,{prependIcon:e.icon,variant:a(e),color:r(e),class:b(p(e)),label:e.label,onClick:V=>m(e)},g({_:2},[e.type?{name:"append",fn:o(()=>[n(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),key:"0"}:void 0]),1032,["prependIcon","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"]),n(y),n(d,{label:l.$tr("ui.examples.role-with-multiple-and-toggleset-disabled","Role with multiple and toggleSet disabled"),placeholder:l.$tr("ui.examples.one-or-more-roles-selected","One or more roles selected"),multiple:!0,items:l.items,modelValue:l.value4,"onUpdate:modelValue":t[3]||(t[3]=e=>l.value4=e)},{"item-prepend":o(({item:e})=>[e.icon?(c(),s(F,{key:0},{default:o(()=>[h(S(e.icon),1)]),_:2},1024)):C("",!0)]),"item-append":o(({item:e})=>[n(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),"toggle-set-item":o(({item:e,getVariant:a,getColor:r,getClass:p,toggle:m})=>[n(v,{prependIcon:e.icon,variant:a(e),color:r(e),class:b(p(e)),label:e.label,onClick:V=>m(e)},g({_:2},[e.type?{name:"append",fn:o(()=>[n(i,{color:e.chipColor,label:e.chipLabel},null,8,["color","label"])]),key:"0"}:void 0]),1032,["prependIcon","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"])]),_:1})}const N=O(U,[["render",x]]),T=`<template>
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
