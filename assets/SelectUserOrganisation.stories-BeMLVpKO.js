import{aa as C,r as p,af as V,am as l,ag as o,ai as n,b as i,aj as s,ah as d,al as g,an as k,ao as w,A as $}from"./iframe-B8YepOro.js";import{F as r}from"./FSSelectField-CVMpxGxo.js";import{_ as u}from"./FSButton-n08zyHoS.js";import{F as U}from"./FSCol-BvyOe-yP.js";import{_ as h}from"./FSDivider-N4fsPtc5.js";import{_ as B}from"./FSIcon-DKZEoRu2.js";import{_ as a}from"./FSImage-D4GxVPZV.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-C_Elt5xH.js";import"./FSCard-CLFG7mfo.js";import"./FSRow-CiLrY2wG.js";import"./css-BnW3eQ5r.js";import"./useBreakpoints-XKpBvjrG.js";import"./FSRouterLink-DGi3i_jk.js";import"./useColors-B6TlYfGH.js";import"./VProgressCircular-DlpKDaJe.js";import"./color-CUj4VDfd.js";import"./intersectionObserver-A8LIiICj.js";import"./size-CamllrmH.js";import"./VDialog-R83M-T6D.js";import"./VOverlay-BBqEdeCf.js";import"./easing-DY7PVvcf.js";import"./anchor-Cbs8B6hd.js";import"./lazy-mnF_dDUX.js";import"./router-DSFsmOgy.js";import"./scopeId-DgEbyaWM.js";import"./transition-ConSulZV.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-BTiTQNJF.js";import"./VDefaultsProvider-DLTru_BU.js";import"./FSSlideGroup-BKLEguuS.js";import"./FSButtonNextIcon-Cz1TexF9.js";import"./useSlots-CRV3_pPB.js";import"./VSlideGroup-BvOfKodl.js";import"./index-D66PGx9_.js";import"./group-CxM5OJRx.js";import"./VIcon-D-RiFyjn.js";import"./VSlideGroupItem-CCTkl_Ut.js";import"./FSToggleSet-D9oHNVz-.js";import"./FSWrapGroup-C9vVX5iy.js";import"./VInput-CI6pL4Fs.js";import"./density--4t82qc_.js";import"./FSBaseField-C6KCvYAE.js";import"./FSSpan-CziVWfZl.js";import"./FSTextField-BUn0FN5x.js";import"./useRules-BufYHsl4.js";import"./attrs-MHE5gvkP.js";import"./VTextField-DF05eOPi.js";import"./VField-0WP9AGOJ.js";import"./VLabel-DfuMeJEv.js";import"./loader-QrjOrM-r.js";import"./VProgressLinear-B90HPMf_.js";import"./rounded-CmagqhO7.js";import"./index-8DiCeQLw.js";import"./FSText-Cn0lP3yO.js";import"./FSCheckbox-BcPMfl2P.js";import"./VCheckboxBtn-y5RZWRNz.js";import"./VSelectionControl-NXY81Iaz.js";import"./index-DMotR1rk.js";import"./FSFadeOut-DL-LxH1P.js";import"./FSLoader-XUGGupGj.js";import"./elevation-BvmG6Eal.js";import"./FSRadio-DJ65oDhX.js";import"./VSelect-CCRgCEhb.js";import"./VList-mskF_hoM.js";import"./border-EFjuCKA6.js";import"./variant-B2xcEujI.js";import"./VImg-BaDURwT1.js";import"./VMenu-CGScAQoy.js";import"./FSImageUI-DyWYtM1m.js";import"./useImages-D6l6JiJW.js";import"./composableFactory-CXBO47zd.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BxE0vmaX.js";const O=C({name:"SelectUserOrganisationVariations",setup(){const t=[{id:"1",name:"Larmina El Akmar Betouche",imageId:"1"},{id:"2",name:"Hubert Bonnisseur de la Bath",imageId:"2"},{id:"3",name:"Jack Jefferson",imageId:"3"}],m=p(null),S=p(null),x=p([]),v=p([]);return{items:t,value1:m,value2:S,value3:x,value4:v}}});function y(t,m,S,x,v,J){return l(),o(U,null,{default:n(()=>[i(r,{label:t.$tr("ui.examples.user","User"),placeholder:t.$tr("ui.examples.one-or-more-users-selected","One or more users selected"),itemTitle:"name",toggleSet:!0,items:t.items,modelValue:t.value1,"onUpdate:modelValue":m[0]||(m[0]=e=>t.value1=e)},{"item-prepend":n(({item:e})=>[e.imageId?(l(),o(a,{key:0,height:"26px",width:"26px",imageId:e.imageId},null,8,["imageId"])):g("",!0)]),"toggle-set-item":n(e=>[i(u,{padding:e.item.imageId?["6px 16px","4px 12px"]:null,variant:e.getVariant(e.item),color:e.getColor(e.item),class:s(e.getClass(e.item)),label:e.item.name,onClick:I=>e.toggle(e.item)},d({_:2},[e.item.imageId?{name:"prepend",fn:n(()=>[i(a,{height:"26px",width:"26px",imageId:e.item.imageId},null,8,["imageId"])]),key:"0"}:void 0]),1032,["padding","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"]),i(h),i(r,{label:t.$tr("ui.examples.user-with-toggleset-disabled","User with toggleset disabled"),placeholder:t.$tr("ui.examples.one-or-more-users-selected","One or more users selected"),itemTitle:"name",items:t.items,modelValue:t.value2,"onUpdate:modelValue":m[1]||(m[1]=e=>t.value2=e)},{"item-prepend":n(({item:e})=>[e.imageId?(l(),o(a,{key:0,height:"26px",width:"26px",imageId:e.imageId},null,8,["imageId"])):g("",!0)]),"toggle-set-item":n(e=>[i(u,{padding:e.item.imageId?["6px 16px","4px 12px"]:null,variant:e.getVariant(e.item),color:e.getColor(e.item),class:s(e.getClass(e.item)),label:e.item.name,onClick:I=>e.toggle(e.item)},d({_:2},[e.item.imageId?{name:"prepend",fn:n(()=>[i(a,{height:"26px",width:"26px",imageId:e.item.imageId},null,8,["imageId"])]),key:"0"}:void 0]),1032,["padding","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"]),i(h),i(r,{label:t.$tr("ui.examples.user-with-multiple","User with multiple"),placeholder:t.$tr("ui.examples.one-or-more-users-selected","One or more users selected"),itemTitle:"name",toggleSet:!0,multiple:!0,items:t.items,modelValue:t.value3,"onUpdate:modelValue":m[2]||(m[2]=e=>t.value3=e)},{"item-prepend":n(({item:e})=>[e.icon?(l(),o(B,{key:0},{default:n(()=>[k(w(e.icon),1)]),_:2},1024)):g("",!0)]),"toggle-set-item":n(e=>[i(u,{padding:e.item.imageId?["6px 16px","4px 12px"]:null,variant:e.getVariant(e.item),color:e.getColor(e.item),class:s(e.getClass(e.item)),label:e.item.name,onClick:I=>e.toggle(e.item)},d({_:2},[e.item.imageId?{name:"prepend",fn:n(()=>[i(a,{height:"26px",width:"26px",imageId:e.item.imageId},null,8,["imageId"])]),key:"0"}:void 0]),1032,["padding","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"]),i(h),i(r,{label:t.$tr("ui.examples.user-with-multiple-and-toggleset-disabled","User with multiple and toggleSet disabled"),placeholder:t.$tr("ui.examples.one-or-more-users-selected","One or more users selected"),itemTitle:"name",multiple:!0,items:t.items,modelValue:t.value4,"onUpdate:modelValue":m[3]||(m[3]=e=>t.value4=e)},{"item-prepend":n(({item:e})=>[e.imageId?(l(),o(a,{key:0,height:"26px",width:"26px",imageId:e.imageId},null,8,["imageId"])):g("",!0)]),"toggle-set-item":n(e=>[i(u,{padding:e.item.imageId?["6px 16px","4px 12px"]:null,variant:e.getVariant(e.item),color:e.getColor(e.item),class:s(e.getClass(e.item)),label:e.item.name,onClick:I=>e.toggle(e.item)},d({_:2},[e.item.imageId?{name:"prepend",fn:n(()=>[i(a,{height:"26px",width:"26px",imageId:e.item.imageId},null,8,["imageId"])]),key:"0"}:void 0]),1032,["padding","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"])]),_:1})}const T=V(O,[["render",y]]),D=`<template>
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
