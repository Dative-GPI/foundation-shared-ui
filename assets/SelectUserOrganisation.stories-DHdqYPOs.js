import{af as C,r as p,ak as V,ar as l,al as o,an as n,b as i,ao as s,am as d,aq as g,as as k,at as w,B as $}from"./iframe-N_eZX91G.js";import{F as r}from"./FSSelectField-Brkr7Yey.js";import{_ as u}from"./FSButton-Bwbj26pX.js";import{F as U}from"./FSCol-Bs5xjseE.js";import{_ as h}from"./FSDivider-ByHA7SN3.js";import{_ as B}from"./FSIcon-CWXYB0Ys.js";import{_ as a}from"./FSImage-C4bveyB1.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-DbR0BLEy.js";import"./FSCard-Ci3-P-3B.js";import"./FSRow-Cr7N7pe6.js";import"./css-B6jVcL5O.js";import"./useBreakpoints-YVsobryZ.js";import"./FSRouterLink-DAiQaDKM.js";import"./useColors-DCqw6_4O.js";import"./VProgressCircular-CFEaSesD.js";import"./color-CcxwSv-O.js";import"./intersectionObserver-BiGmHNAq.js";import"./size-t5A3ubR6.js";import"./VDialog-D-eXikkp.js";import"./VOverlay-7lnC6GMd.js";import"./easing-DY7PVvcf.js";import"./anchor-D411j8ez.js";import"./lazy-EebY3Qgy.js";import"./router-CNMQSaeg.js";import"./scopeId-DwtMSXKN.js";import"./transition-CSCRBuTx.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-QRyaR1iR.js";import"./VDefaultsProvider-C_bkVv5R.js";import"./FSSlideGroup-CFQZMCd2.js";import"./FSButtonNextIcon-Cd2xWu1C.js";import"./useSlots-BQMmUBEX.js";import"./VSlideGroup-DKKjo6Gh.js";import"./index-D7R-gjYM.js";import"./group-DGuShm_D.js";import"./VIcon-D9X-vKoW.js";import"./VSlideGroupItem-B6mUn909.js";import"./FSToggleSet-gAQs2rm3.js";import"./FSWrapGroup-CnXU9up9.js";import"./VInput-D5Ac0r-T.js";import"./density-CGzq8DKi.js";import"./FSBaseField-DuRXDtZI.js";import"./FSSpan-CxZdmX1U.js";import"./useRules-D7ZJnK71.js";import"./FSTextField-e7WXZuTj.js";import"./attrs-MHE5gvkP.js";import"./VTextField-BVxLkhu_.js";import"./VField-DBuFvs83.js";import"./VLabel-6P2145jJ.js";import"./loader-CtezURM-.js";import"./VProgressLinear-DlbcXLFo.js";import"./rounded-sbOa14q5.js";import"./index-B9wc0nUu.js";import"./FSCheckbox-CiqnKaCk.js";import"./VCheckboxBtn-DJwN5vLT.js";import"./VSelectionControl-CIDpuITK.js";import"./index-BxcPz0vl.js";import"./FSFadeOut-AVZkGDTU.js";import"./FSLoader-Bi3O1pRM.js";import"./elevation-Bc4__Yqa.js";import"./FSRadio-DnEPaRAg.js";import"./VSelect-C2oiGim3.js";import"./VList-sLt6pqW9.js";import"./border-UxPqMvk7.js";import"./variant-9VfTcORH.js";import"./VImg-CaTLa4no.js";import"./VMenu-DH1VE8XG.js";import"./FSText-BdWKA7sD.js";import"./FSImageUI-DwTwK_h7.js";import"./useImages-Cn108Sk9.js";import"./composableFactory-BWuivuWL.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CTkzEeDX.js";const O=C({name:"SelectUserOrganisationVariations",setup(){const t=[{id:"1",name:"Larmina El Akmar Betouche",imageId:"1"},{id:"2",name:"Hubert Bonnisseur de la Bath",imageId:"2"},{id:"3",name:"Jack Jefferson",imageId:"3"}],m=p(null),S=p(null),x=p([]),v=p([]);return{items:t,value1:m,value2:S,value3:x,value4:v}}});function y(t,m,S,x,v,J){return l(),o(U,null,{default:n(()=>[i(r,{label:t.$tr("ui.examples.user","User"),placeholder:t.$tr("ui.examples.one-or-more-users-selected","One or more users selected"),itemTitle:"name",toggleSet:!0,items:t.items,modelValue:t.value1,"onUpdate:modelValue":m[0]||(m[0]=e=>t.value1=e)},{"item-prepend":n(({item:e})=>[e.imageId?(l(),o(a,{key:0,height:"26px",width:"26px",imageId:e.imageId},null,8,["imageId"])):g("",!0)]),"toggle-set-item":n(e=>[i(u,{padding:e.item.imageId?["6px 16px","4px 12px"]:null,variant:e.getVariant(e.item),color:e.getColor(e.item),class:s(e.getClass(e.item)),label:e.item.name,onClick:I=>e.toggle(e.item)},d({_:2},[e.item.imageId?{name:"prepend",fn:n(()=>[i(a,{height:"26px",width:"26px",imageId:e.item.imageId},null,8,["imageId"])]),key:"0"}:void 0]),1032,["padding","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"]),i(h),i(r,{label:t.$tr("ui.examples.user-with-toggleset-disabled","User with toggleset disabled"),placeholder:t.$tr("ui.examples.one-or-more-users-selected","One or more users selected"),itemTitle:"name",items:t.items,modelValue:t.value2,"onUpdate:modelValue":m[1]||(m[1]=e=>t.value2=e)},{"item-prepend":n(({item:e})=>[e.imageId?(l(),o(a,{key:0,height:"26px",width:"26px",imageId:e.imageId},null,8,["imageId"])):g("",!0)]),"toggle-set-item":n(e=>[i(u,{padding:e.item.imageId?["6px 16px","4px 12px"]:null,variant:e.getVariant(e.item),color:e.getColor(e.item),class:s(e.getClass(e.item)),label:e.item.name,onClick:I=>e.toggle(e.item)},d({_:2},[e.item.imageId?{name:"prepend",fn:n(()=>[i(a,{height:"26px",width:"26px",imageId:e.item.imageId},null,8,["imageId"])]),key:"0"}:void 0]),1032,["padding","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"]),i(h),i(r,{label:t.$tr("ui.examples.user-with-multiple","User with multiple"),placeholder:t.$tr("ui.examples.one-or-more-users-selected","One or more users selected"),itemTitle:"name",toggleSet:!0,multiple:!0,items:t.items,modelValue:t.value3,"onUpdate:modelValue":m[2]||(m[2]=e=>t.value3=e)},{"item-prepend":n(({item:e})=>[e.icon?(l(),o(B,{key:0},{default:n(()=>[k(w(e.icon),1)]),_:2},1024)):g("",!0)]),"toggle-set-item":n(e=>[i(u,{padding:e.item.imageId?["6px 16px","4px 12px"]:null,variant:e.getVariant(e.item),color:e.getColor(e.item),class:s(e.getClass(e.item)),label:e.item.name,onClick:I=>e.toggle(e.item)},d({_:2},[e.item.imageId?{name:"prepend",fn:n(()=>[i(a,{height:"26px",width:"26px",imageId:e.item.imageId},null,8,["imageId"])]),key:"0"}:void 0]),1032,["padding","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"]),i(h),i(r,{label:t.$tr("ui.examples.user-with-multiple-and-toggleset-disabled","User with multiple and toggleSet disabled"),placeholder:t.$tr("ui.examples.one-or-more-users-selected","One or more users selected"),itemTitle:"name",multiple:!0,items:t.items,modelValue:t.value4,"onUpdate:modelValue":m[3]||(m[3]=e=>t.value4=e)},{"item-prepend":n(({item:e})=>[e.imageId?(l(),o(a,{key:0,height:"26px",width:"26px",imageId:e.imageId},null,8,["imageId"])):g("",!0)]),"toggle-set-item":n(e=>[i(u,{padding:e.item.imageId?["6px 16px","4px 12px"]:null,variant:e.getVariant(e.item),color:e.getColor(e.item),class:s(e.getClass(e.item)),label:e.item.name,onClick:I=>e.toggle(e.item)},d({_:2},[e.item.imageId?{name:"prepend",fn:n(()=>[i(a,{height:"26px",width:"26px",imageId:e.item.imageId},null,8,["imageId"])]),key:"0"}:void 0]),1032,["padding","variant","color","class","label","onClick"])]),_:1},8,["label","placeholder","items","modelValue"])]),_:1})}const T=V(O,[["render",y]]),D=`<template>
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
