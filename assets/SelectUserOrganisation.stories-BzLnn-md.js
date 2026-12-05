import{ac as C,r as p,ah as V,ao as l,ai as o,ak as n,b as i,al as s,aj as d,an as g,ap as k,aq as w,A as $}from"./iframe-BWkz3moe.js";import{F as r}from"./FSSelectField-CE2XjqVU.js";import{_ as u}from"./FSButton-BWu-75nM.js";import{F as U}from"./FSCol-DNgwMTem.js";import{_ as h}from"./FSDivider-zmN1rgDI.js";import{_ as B}from"./FSIcon-DylxsUMw.js";import{_ as a}from"./FSImage-DoGK3GMn.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-CzsSacQ0.js";import"./FSCard-x9TF_mlB.js";import"./FSRow-BVT90Aq6.js";import"./css-DthV2IIm.js";import"./useBreakpoints-B_E0ZNeP.js";import"./FSRouterLink-BKlGeId2.js";import"./useColors-BZLP6eyM.js";import"./VProgressCircular-7Xm89zxN.js";import"./color-DNw7zZea.js";import"./intersectionObserver-C_gYZRgl.js";import"./size-MudPYcKk.js";import"./VDialog-CMLC_GJ_.js";import"./VOverlay-DBawod3d.js";import"./easing-DY7PVvcf.js";import"./anchor-BGOO4Sn4.js";import"./lazy-CqqP5H-f.js";import"./router-0W64Gj1q.js";import"./scopeId-CJKzNKrK.js";import"./transition-Du38m7OC.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-S0c_ghjs.js";import"./VDefaultsProvider-DQoZsRbw.js";import"./FSSlideGroup-CYmEhgtF.js";import"./FSButtonNextIcon-BkGGa_q5.js";import"./useSlots-fY0k5LI2.js";import"./VSlideGroup-CdRwRqKp.js";import"./index-CxnwP1z-.js";import"./group-D8bX04xK.js";import"./VIcon-ni9uYMG4.js";import"./VSlideGroupItem-jxIzabHs.js";import"./FSToggleSet-CdJ2fcpd.js";import"./FSWrapGroup-CY9gkC0Z.js";import"./VInput-CQOh_CcD.js";import"./density-D00MT1Gd.js";import"./FSBaseField-N7mV4Iut.js";import"./FSSpan-DNuaPEmR.js";import"./FSTextField-Bu7t3PY8.js";import"./useRules-CQH34zgf.js";import"./attrs-MHE5gvkP.js";import"./VTextField-DuQim-hk.js";import"./VField-QqBXE1kS.js";import"./VLabel-DM1p1dGO.js";import"./loader-9F1vTXhP.js";import"./VProgressLinear-D9aOv36K.js";import"./rounded-E0l9Ck73.js";import"./index-Bd-Te2RF.js";import"./FSText-C8cGhKZA.js";import"./FSCheckbox-K534x01d.js";import"./VCheckboxBtn-CKT2KWPV.js";import"./VSelectionControl-DqnJhW3A.js";import"./index-ChQ5F09q.js";import"./FSFadeOut-wvefsOxF.js";import"./FSLoader-Cj_cPNHi.js";import"./elevation-BXbr4dMt.js";import"./FSRadio-Bd9gLhbM.js";import"./VSelect-DBurz_rO.js";import"./VList-Bqf-FEKk.js";import"./border-5am16LL9.js";import"./variant-_rBHkymP.js";import"./VImg-l5EkgzGt.js";import"./VMenu-BrOJIzrE.js";import"./FSImageUI-D4q3SFyX.js";import"./useImages-Cx518tZx.js";import"./composableFactory-TiGgp6mQ.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BQ7PJ087.js";const O=C({name:"SelectUserOrganisationVariations",setup(){const t=[{id:"1",name:"Larmina El Akmar Betouche",imageId:"1"},{id:"2",name:"Hubert Bonnisseur de la Bath",imageId:"2"},{id:"3",name:"Jack Jefferson",imageId:"3"}],m=p(null),S=p(null),x=p([]),v=p([]);return{items:t,value1:m,value2:S,value3:x,value4:v}}});function y(t,m,S,x,v,J){return l(),o(U,null,{default:n(()=>[i(r,{label:t.$tr("ui.examples.user","User"),placeholder:t.$tr("ui.examples.one-or-more-users-selected","One or more users selected"),itemTitle:"name",toggleSet:!0,items:t.items,modelValue:t.value1,"onUpdate:modelValue":m[0]||(m[0]=e=>t.value1=e)},{"item-prepend":n(({item:e})=>[e.imageId?(l(),o(a,{key:0,height:"26px",width:"26px",imageId:e.imageId},null,8,["imageId"])):g("",!0)]),"toggle-set-item":n(e=>[i(u,{padding:e.item.imageId?["6px 16px","4px 12px"]:null,variant:e.getVariant(e.item),color:e.getColor(e.item),class:s(e.getClass(e.item)),label:e.item.name,onClick:I=>e.toggle(e.item)},d({_:2},[e.item.imageId?{name:"prepend",fn:n(()=>[i(a,{height:"26px",width:"26px",imageId:e.item.imageId},null,8,["imageId"])]),key:"0"}:void 0]),1032,["padding","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"]),i(h),i(r,{label:t.$tr("ui.examples.user-with-toggleset-disabled","User with toggleset disabled"),placeholder:t.$tr("ui.examples.one-or-more-users-selected","One or more users selected"),itemTitle:"name",items:t.items,modelValue:t.value2,"onUpdate:modelValue":m[1]||(m[1]=e=>t.value2=e)},{"item-prepend":n(({item:e})=>[e.imageId?(l(),o(a,{key:0,height:"26px",width:"26px",imageId:e.imageId},null,8,["imageId"])):g("",!0)]),"toggle-set-item":n(e=>[i(u,{padding:e.item.imageId?["6px 16px","4px 12px"]:null,variant:e.getVariant(e.item),color:e.getColor(e.item),class:s(e.getClass(e.item)),label:e.item.name,onClick:I=>e.toggle(e.item)},d({_:2},[e.item.imageId?{name:"prepend",fn:n(()=>[i(a,{height:"26px",width:"26px",imageId:e.item.imageId},null,8,["imageId"])]),key:"0"}:void 0]),1032,["padding","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"]),i(h),i(r,{label:t.$tr("ui.examples.user-with-multiple","User with multiple"),placeholder:t.$tr("ui.examples.one-or-more-users-selected","One or more users selected"),itemTitle:"name",toggleSet:!0,multiple:!0,items:t.items,modelValue:t.value3,"onUpdate:modelValue":m[2]||(m[2]=e=>t.value3=e)},{"item-prepend":n(({item:e})=>[e.icon?(l(),o(B,{key:0},{default:n(()=>[k(w(e.icon),1)]),_:2},1024)):g("",!0)]),"toggle-set-item":n(e=>[i(u,{padding:e.item.imageId?["6px 16px","4px 12px"]:null,variant:e.getVariant(e.item),color:e.getColor(e.item),class:s(e.getClass(e.item)),label:e.item.name,onClick:I=>e.toggle(e.item)},d({_:2},[e.item.imageId?{name:"prepend",fn:n(()=>[i(a,{height:"26px",width:"26px",imageId:e.item.imageId},null,8,["imageId"])]),key:"0"}:void 0]),1032,["padding","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"]),i(h),i(r,{label:t.$tr("ui.examples.user-with-multiple-and-toggleset-disabled","User with multiple and toggleSet disabled"),placeholder:t.$tr("ui.examples.one-or-more-users-selected","One or more users selected"),itemTitle:"name",multiple:!0,items:t.items,modelValue:t.value4,"onUpdate:modelValue":m[3]||(m[3]=e=>t.value4=e)},{"item-prepend":n(({item:e})=>[e.imageId?(l(),o(a,{key:0,height:"26px",width:"26px",imageId:e.imageId},null,8,["imageId"])):g("",!0)]),"toggle-set-item":n(e=>[i(u,{padding:e.item.imageId?["6px 16px","4px 12px"]:null,variant:e.getVariant(e.item),color:e.getColor(e.item),class:s(e.getClass(e.item)),label:e.item.name,onClick:I=>e.toggle(e.item)},d({_:2},[e.item.imageId?{name:"prepend",fn:n(()=>[i(a,{height:"26px",width:"26px",imageId:e.item.imageId},null,8,["imageId"])]),key:"0"}:void 0]),1032,["padding","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"])]),_:1})}const T=V(O,[["render",y]]),D=`<template>
  <FSCol>
    <FSSelectField
      :label="$tr('ui.examples.user', 'User')"
      :placeholder="$tr('ui.examples.one-or-more-users-selected', 'One or more users selected')"
      itemTitle="name"
      :toggleSet="true"
      :items="items"
      v-model="value1"
    >
      <template
        #item-prepend="{ item }"
      >
        <FSImage
          v-if="item.imageId"
          height="26px"
          width="26px"
          :imageId="item.imageId"
        />
      </template>
      <template
        #toggle-set-item="props"
      >
        <FSButton
          :padding="props.item.imageId ? ['6px 16px', '4px 12px'] : null"
          :variant="props.getVariant(props.item)"
          :color="props.getColor(props.item)"
          :class="props.getClass(props.item)"
          :label="props.item.name"
          @click="props.toggle(props.item)"
        >
          <template
            v-if="props.item.imageId"
            #prepend
          >
            <FSImage
              height="26px"
              width="26px"
              :imageId="props.item.imageId"
            />
          </template>
        </FSButton>
      </template>
    </FSSelectField>
    <FSDivider />
    <FSSelectField
      :label="$tr('ui.examples.user-with-toggleset-disabled', 'User with toggleset disabled')"
      :placeholder="$tr('ui.examples.one-or-more-users-selected', 'One or more users selected')"
      itemTitle="name"
      :items="items"
      v-model="value2"
    >
      <template
        #item-prepend="{ item }"
      >
        <FSImage
          v-if="item.imageId"
          height="26px"
          width="26px"
          :imageId="item.imageId"
        />
      </template>
      <template
        #toggle-set-item="props"
      >
        <FSButton
          :padding="props.item.imageId ? ['6px 16px', '4px 12px'] : null"
          :variant="props.getVariant(props.item)"
          :color="props.getColor(props.item)"
          :class="props.getClass(props.item)"
          :label="props.item.name"
          @click="props.toggle(props.item)"
        >
          <template
            v-if="props.item.imageId"
            #prepend
          >
            <FSImage
              height="26px"
              width="26px"
              :imageId="props.item.imageId"
            />
          </template>
        </FSButton>
      </template>
    </FSSelectField>
    <FSDivider />
    <FSSelectField
      :label="$tr('ui.examples.user-with-multiple', 'User with multiple')"
      :placeholder="$tr('ui.examples.one-or-more-users-selected', 'One or more users selected')"
      itemTitle="name"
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
        #toggle-set-item="props"
      >
        <FSButton
          :padding="props.item.imageId ? ['6px 16px', '4px 12px'] : null"
          :variant="props.getVariant(props.item)"
          :color="props.getColor(props.item)"
          :class="props.getClass(props.item)"
          :label="props.item.name"
          @click="props.toggle(props.item)"
        >
          <template
            v-if="props.item.imageId"
            #prepend
          >
            <FSImage
              height="26px"
              width="26px"
              :imageId="props.item.imageId"
            />
          </template>
        </FSButton>
      </template>
    </FSSelectField>
    <FSDivider />
    <FSSelectField
      :label="$tr('ui.examples.user-with-multiple-and-toggleset-disabled', 'User with multiple and toggleSet disabled')"
      :placeholder="$tr('ui.examples.one-or-more-users-selected', 'One or more users selected')"
      itemTitle="name"
      :multiple="true"
      :items="items"
      v-model="value4"
    >
      <template
        #item-prepend="{ item }"
      >
        <FSImage
          v-if="item.imageId"
          height="26px"
          width="26px"
          :imageId="item.imageId"
        />
      </template>
      <template
        #toggle-set-item="props"
      >
        <FSButton
          :padding="props.item.imageId ? ['6px 16px', '4px 12px'] : null"
          :variant="props.getVariant(props.item)"
          :color="props.getColor(props.item)"
          :class="props.getClass(props.item)"
          :label="props.item.name"
          @click="props.toggle(props.item)"
        >
          <template
            v-if="props.item.imageId"
            #prepend
          >
            <FSImage
              height="26px"
              width="26px"
              :imageId="props.item.imageId"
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
  name: "SelectUserOrganisationVariations",
  setup() {
    const items = [{
      id: "1",
      name: "Larmina El Akmar Betouche",
      imageId: "1"
    }, {
      id: "2",
      name: "Hubert Bonnisseur de la Bath",
      imageId: "2"
    }, {
      id: "3",
      name: "Jack Jefferson",
      imageId: "3"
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
`,tt={title:"Shared/Components/Selects/SelectUserOrganisation",component:r,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},c={render:()=>$(T),parameters:{controls:{disable:!0},docs:{source:{code:D}}}},it=["Variations"];var F,f,b;c.parameters={...c.parameters,docs:{...(F=c.parameters)==null?void 0:F.docs,source:{originalSource:`{
  render: () => h(SelectUserOrganisationVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: SelectUserOrganisationVariationsSource } } }
}`,...(b=(f=c.parameters)==null?void 0:f.docs)==null?void 0:b.source}}};export{c as Variations,it as __namedExportsOrder,tt as default};
