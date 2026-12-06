import{ag as C,r as p,ah as V,ao as l,ai as o,ak as n,b as i,al as s,aj as d,an as g,ap as k,aq as w,B as $}from"./iframe-Bao-OUmR.js";import{F as r}from"./FSSelectField-ByJAks0D.js";import{_ as u}from"./FSButton-3JpaznIr.js";import{F as U}from"./FSCol-SbtrZ6o0.js";import{_ as h}from"./FSDivider-D4W_Xgef.js";import{_ as B}from"./FSIcon-DqizC1PF.js";import{_ as a}from"./FSImage-C8sEyzg1.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-BIBlUUJt.js";import"./FSCard-EzdnbMrk.js";import"./FSRow-CuOoJEzT.js";import"./css-DKar_vS8.js";import"./useBreakpoints-DDDHtjoh.js";import"./FSRouterLink-Dv5nvmjp.js";import"./useColors-Cp5QIfjM.js";import"./VProgressCircular-Chfbgu5C.js";import"./color-DI0vkQ8V.js";import"./intersectionObserver-DGaMNDBi.js";import"./size-C7C4LaU-.js";import"./VDialog-jBjntKK6.js";import"./VOverlay-EP7_lMHl.js";import"./easing-DY7PVvcf.js";import"./anchor-BrmyqoI7.js";import"./lazy-Dk1T64JE.js";import"./router-CvR4Pr1D.js";import"./scopeId-Cretrb9o.js";import"./transition-Fuy7__FD.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-jYHnbbcQ.js";import"./VDefaultsProvider-DmdTxOs3.js";import"./FSSlideGroup-DcWNaZkM.js";import"./FSButtonNextIcon-CUpRrQIt.js";import"./useSlots-CUugBx_z.js";import"./VSlideGroup-2i2Y0TrG.js";import"./index-DQ9etba8.js";import"./group-DkLTWEKd.js";import"./VIcon-Cn-eaUuZ.js";import"./VSlideGroupItem-DshMSwMe.js";import"./FSToggleSet-ChqoEKo4.js";import"./FSWrapGroup-hHTYSIZN.js";import"./VInput-Cw97jCaM.js";import"./density-CN0LT2zM.js";import"./FSBaseField-BbSOz2li.js";import"./FSSpan-CTB0u2bP.js";import"./useRules-Bb6RMKS4.js";import"./FSTextField-BZNWBAs9.js";import"./attrs-MHE5gvkP.js";import"./VTextField-C4ZyHKKV.js";import"./VField-DzAPgObk.js";import"./VLabel-zSl7MVbt.js";import"./loader-DR1JE9xS.js";import"./VProgressLinear-DbgvSCGy.js";import"./rounded-Cd5QwxpS.js";import"./index-BZl4WbYa.js";import"./FSCheckbox-YC3wt3U4.js";import"./VCheckboxBtn-CyhrJNa4.js";import"./VSelectionControl-In0ShSlr.js";import"./index-Cpy24sHI.js";import"./FSFadeOut-D7EOxyM8.js";import"./FSLoader-OcbnccS_.js";import"./elevation-Dkr9eXxt.js";import"./FSRadio-aqFTgMzL.js";import"./VSelect-BTAfT0ys.js";import"./VList-C3i2hOlZ.js";import"./border-DA_O84aK.js";import"./variant-B5ExPrKg.js";import"./VImg-CQioRkJR.js";import"./VMenu-DVhGAwnD.js";import"./FSText-CukNoJWl.js";import"./FSImageUI-CCv2n8Zi.js";import"./useImages-BR5LQWTB.js";import"./composableFactory-BWXr1naz.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DIFmPXc9.js";const O=C({name:"SelectUserOrganisationVariations",setup(){const t=[{id:"1",name:"Larmina El Akmar Betouche",imageId:"1"},{id:"2",name:"Hubert Bonnisseur de la Bath",imageId:"2"},{id:"3",name:"Jack Jefferson",imageId:"3"}],m=p(null),S=p(null),x=p([]),v=p([]);return{items:t,value1:m,value2:S,value3:x,value4:v}}});function y(t,m,S,x,v,J){return l(),o(U,null,{default:n(()=>[i(r,{label:t.$tr("ui.examples.user","User"),placeholder:t.$tr("ui.examples.one-or-more-users-selected","One or more users selected"),itemTitle:"name",toggleSet:!0,items:t.items,modelValue:t.value1,"onUpdate:modelValue":m[0]||(m[0]=e=>t.value1=e)},{"item-prepend":n(({item:e})=>[e.imageId?(l(),o(a,{key:0,height:"26px",width:"26px",imageId:e.imageId},null,8,["imageId"])):g("",!0)]),"toggle-set-item":n(e=>[i(u,{padding:e.item.imageId?["6px 16px","4px 12px"]:null,variant:e.getVariant(e.item),color:e.getColor(e.item),class:s(e.getClass(e.item)),label:e.item.name,onClick:I=>e.toggle(e.item)},d({_:2},[e.item.imageId?{name:"prepend",fn:n(()=>[i(a,{height:"26px",width:"26px",imageId:e.item.imageId},null,8,["imageId"])]),key:"0"}:void 0]),1032,["padding","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"]),i(h),i(r,{label:t.$tr("ui.examples.user-with-toggleset-disabled","User with toggleset disabled"),placeholder:t.$tr("ui.examples.one-or-more-users-selected","One or more users selected"),itemTitle:"name",items:t.items,modelValue:t.value2,"onUpdate:modelValue":m[1]||(m[1]=e=>t.value2=e)},{"item-prepend":n(({item:e})=>[e.imageId?(l(),o(a,{key:0,height:"26px",width:"26px",imageId:e.imageId},null,8,["imageId"])):g("",!0)]),"toggle-set-item":n(e=>[i(u,{padding:e.item.imageId?["6px 16px","4px 12px"]:null,variant:e.getVariant(e.item),color:e.getColor(e.item),class:s(e.getClass(e.item)),label:e.item.name,onClick:I=>e.toggle(e.item)},d({_:2},[e.item.imageId?{name:"prepend",fn:n(()=>[i(a,{height:"26px",width:"26px",imageId:e.item.imageId},null,8,["imageId"])]),key:"0"}:void 0]),1032,["padding","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"]),i(h),i(r,{label:t.$tr("ui.examples.user-with-multiple","User with multiple"),placeholder:t.$tr("ui.examples.one-or-more-users-selected","One or more users selected"),itemTitle:"name",toggleSet:!0,multiple:!0,items:t.items,modelValue:t.value3,"onUpdate:modelValue":m[2]||(m[2]=e=>t.value3=e)},{"item-prepend":n(({item:e})=>[e.icon?(l(),o(B,{key:0},{default:n(()=>[k(w(e.icon),1)]),_:2},1024)):g("",!0)]),"toggle-set-item":n(e=>[i(u,{padding:e.item.imageId?["6px 16px","4px 12px"]:null,variant:e.getVariant(e.item),color:e.getColor(e.item),class:s(e.getClass(e.item)),label:e.item.name,onClick:I=>e.toggle(e.item)},d({_:2},[e.item.imageId?{name:"prepend",fn:n(()=>[i(a,{height:"26px",width:"26px",imageId:e.item.imageId},null,8,["imageId"])]),key:"0"}:void 0]),1032,["padding","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"]),i(h),i(r,{label:t.$tr("ui.examples.user-with-multiple-and-toggleset-disabled","User with multiple and toggleSet disabled"),placeholder:t.$tr("ui.examples.one-or-more-users-selected","One or more users selected"),itemTitle:"name",multiple:!0,items:t.items,modelValue:t.value4,"onUpdate:modelValue":m[3]||(m[3]=e=>t.value4=e)},{"item-prepend":n(({item:e})=>[e.imageId?(l(),o(a,{key:0,height:"26px",width:"26px",imageId:e.imageId},null,8,["imageId"])):g("",!0)]),"toggle-set-item":n(e=>[i(u,{padding:e.item.imageId?["6px 16px","4px 12px"]:null,variant:e.getVariant(e.item),color:e.getColor(e.item),class:s(e.getClass(e.item)),label:e.item.name,onClick:I=>e.toggle(e.item)},d({_:2},[e.item.imageId?{name:"prepend",fn:n(()=>[i(a,{height:"26px",width:"26px",imageId:e.item.imageId},null,8,["imageId"])]),key:"0"}:void 0]),1032,["padding","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"])]),_:1})}const T=V(O,[["render",y]]),D=`<template>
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
`,tt={title:"Shared/Components/Selects/SelectUserOrganisation",component:r,args:{items:[]},tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},c={render:()=>$(T),parameters:{controls:{disable:!0},docs:{source:{code:D}}}},it=["Variations"];var F,f,b;c.parameters={...c.parameters,docs:{...(F=c.parameters)==null?void 0:F.docs,source:{originalSource:`{
  render: () => h(SelectUserOrganisationVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: SelectUserOrganisationVariationsSource } } }
}`,...(b=(f=c.parameters)==null?void 0:f.docs)==null?void 0:b.source}}};export{c as Variations,it as __namedExportsOrder,tt as default};
