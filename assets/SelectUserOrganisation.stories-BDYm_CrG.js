import{aa as C,r as p,af as V,am as l,ag as o,ai as n,b as i,aj as s,ah as d,al as g,an as k,ao as w,A as $}from"./iframe-DRYd8-rE.js";import{F as r}from"./FSSelectField-Bt95Gh1P.js";import{_ as u}from"./FSButton-DI7BRigq.js";import{F as U}from"./FSCol-DyMOPWAa.js";import{_ as h}from"./FSDivider-Dru8lwOF.js";import{_ as B}from"./FSIcon-CKa2dZht.js";import{_ as a}from"./FSImage-ah8YN91y.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-MEi41mfd.js";import"./FSCard-schC8JFg.js";import"./FSRow-C30c82we.js";import"./css-DLqjJy08.js";import"./useBreakpoints-BMjyCyED.js";import"./FSRouterLink-uYsjdOmH.js";import"./useColors-DLwV41R9.js";import"./VProgressCircular-CzDIcpQs.js";import"./color-CwN6KGm-.js";import"./intersectionObserver-tlzbhX34.js";import"./size-CUGKKYUk.js";import"./VDialog-VtSNGK8W.js";import"./VOverlay-BO--9FM4.js";import"./easing-DY7PVvcf.js";import"./anchor-DcLjiaPz.js";import"./lazy-KHo24J4Z.js";import"./router-B2aUiXPD.js";import"./scopeId-DCjQ1-6a.js";import"./transition-BDc_bc7I.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C8yDg7OQ.js";import"./VDefaultsProvider-DcXUL0P7.js";import"./FSSlideGroup-B-HH0sn2.js";import"./FSButtonNextIcon-BPi617PT.js";import"./useSlots-C-JOfHb7.js";import"./VSlideGroup-udGy0Er5.js";import"./index-ClOxyLka.js";import"./group-ChuQJhr4.js";import"./VIcon-FY4CLpxi.js";import"./VSlideGroupItem-B8YlDCtU.js";import"./FSToggleSet-DjAGuuxY.js";import"./FSWrapGroup-BlfIOkTh.js";import"./VInput-BfctrBtS.js";import"./density--IXOrkWl.js";import"./FSBaseField-4PjvRxbN.js";import"./FSSpan-Dih4vwh9.js";import"./FSTextField-X-ox9_qP.js";import"./useRules-DrjSgQ7q.js";import"./attrs-MHE5gvkP.js";import"./VTextField-CgLU4UZq.js";import"./VField-BP07NVnM.js";import"./VLabel-DHBCZRLN.js";import"./loader-cFGsCbZ9.js";import"./VProgressLinear-BGK88qyr.js";import"./rounded-D4gONot-.js";import"./index-DVw7Hg4U.js";import"./FSText-2XczAiWf.js";import"./FSCheckbox-6VPDEYJ1.js";import"./VCheckboxBtn-C7jA5Svl.js";import"./VSelectionControl-BcwJhtUB.js";import"./index-DqUDtr7i.js";import"./FSFadeOut-BZKVEkd3.js";import"./FSLoader-X4jPupJm.js";import"./elevation-qSDz8bRc.js";import"./FSRadio-CF0W97tV.js";import"./VSelect-Qf_gdd1z.js";import"./VList-3jtpHTpd.js";import"./border-C3aagDxB.js";import"./variant-ytOc7xQC.js";import"./VImg-CEcwWO9q.js";import"./VMenu-DX0_TvOK.js";import"./FSImageUI-LAbG3T9w.js";import"./useImages-C9JJjZF8.js";import"./composableFactory-CVGfH07_.js";import"./base-CmdGny12.js";import"./useAppAuthToken-362INcrS.js";const O=C({name:"SelectUserOrganisationVariations",setup(){const t=[{id:"1",name:"Larmina El Akmar Betouche",imageId:"1"},{id:"2",name:"Hubert Bonnisseur de la Bath",imageId:"2"},{id:"3",name:"Jack Jefferson",imageId:"3"}],m=p(null),S=p(null),x=p([]),v=p([]);return{items:t,value1:m,value2:S,value3:x,value4:v}}});function y(t,m,S,x,v,J){return l(),o(U,null,{default:n(()=>[i(r,{label:t.$tr("ui.examples.user","User"),placeholder:t.$tr("ui.examples.one-or-more-users-selected","One or more users selected"),itemTitle:"name",toggleSet:!0,items:t.items,modelValue:t.value1,"onUpdate:modelValue":m[0]||(m[0]=e=>t.value1=e)},{"item-prepend":n(({item:e})=>[e.imageId?(l(),o(a,{key:0,height:"26px",width:"26px",imageId:e.imageId},null,8,["imageId"])):g("",!0)]),"toggle-set-item":n(e=>[i(u,{padding:e.item.imageId?["6px 16px","4px 12px"]:null,variant:e.getVariant(e.item),color:e.getColor(e.item),class:s(e.getClass(e.item)),label:e.item.name,onClick:I=>e.toggle(e.item)},d({_:2},[e.item.imageId?{name:"prepend",fn:n(()=>[i(a,{height:"26px",width:"26px",imageId:e.item.imageId},null,8,["imageId"])]),key:"0"}:void 0]),1032,["padding","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"]),i(h),i(r,{label:t.$tr("ui.examples.user-with-toggleset-disabled","User with toggleset disabled"),placeholder:t.$tr("ui.examples.one-or-more-users-selected","One or more users selected"),itemTitle:"name",items:t.items,modelValue:t.value2,"onUpdate:modelValue":m[1]||(m[1]=e=>t.value2=e)},{"item-prepend":n(({item:e})=>[e.imageId?(l(),o(a,{key:0,height:"26px",width:"26px",imageId:e.imageId},null,8,["imageId"])):g("",!0)]),"toggle-set-item":n(e=>[i(u,{padding:e.item.imageId?["6px 16px","4px 12px"]:null,variant:e.getVariant(e.item),color:e.getColor(e.item),class:s(e.getClass(e.item)),label:e.item.name,onClick:I=>e.toggle(e.item)},d({_:2},[e.item.imageId?{name:"prepend",fn:n(()=>[i(a,{height:"26px",width:"26px",imageId:e.item.imageId},null,8,["imageId"])]),key:"0"}:void 0]),1032,["padding","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"]),i(h),i(r,{label:t.$tr("ui.examples.user-with-multiple","User with multiple"),placeholder:t.$tr("ui.examples.one-or-more-users-selected","One or more users selected"),itemTitle:"name",toggleSet:!0,multiple:!0,items:t.items,modelValue:t.value3,"onUpdate:modelValue":m[2]||(m[2]=e=>t.value3=e)},{"item-prepend":n(({item:e})=>[e.icon?(l(),o(B,{key:0},{default:n(()=>[k(w(e.icon),1)]),_:2},1024)):g("",!0)]),"toggle-set-item":n(e=>[i(u,{padding:e.item.imageId?["6px 16px","4px 12px"]:null,variant:e.getVariant(e.item),color:e.getColor(e.item),class:s(e.getClass(e.item)),label:e.item.name,onClick:I=>e.toggle(e.item)},d({_:2},[e.item.imageId?{name:"prepend",fn:n(()=>[i(a,{height:"26px",width:"26px",imageId:e.item.imageId},null,8,["imageId"])]),key:"0"}:void 0]),1032,["padding","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"]),i(h),i(r,{label:t.$tr("ui.examples.user-with-multiple-and-toggleset-disabled","User with multiple and toggleSet disabled"),placeholder:t.$tr("ui.examples.one-or-more-users-selected","One or more users selected"),itemTitle:"name",multiple:!0,items:t.items,modelValue:t.value4,"onUpdate:modelValue":m[3]||(m[3]=e=>t.value4=e)},{"item-prepend":n(({item:e})=>[e.imageId?(l(),o(a,{key:0,height:"26px",width:"26px",imageId:e.imageId},null,8,["imageId"])):g("",!0)]),"toggle-set-item":n(e=>[i(u,{padding:e.item.imageId?["6px 16px","4px 12px"]:null,variant:e.getVariant(e.item),color:e.getColor(e.item),class:s(e.getClass(e.item)),label:e.item.name,onClick:I=>e.toggle(e.item)},d({_:2},[e.item.imageId?{name:"prepend",fn:n(()=>[i(a,{height:"26px",width:"26px",imageId:e.item.imageId},null,8,["imageId"])]),key:"0"}:void 0]),1032,["padding","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"])]),_:1})}const T=V(O,[["render",y]]),D=`<template>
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
