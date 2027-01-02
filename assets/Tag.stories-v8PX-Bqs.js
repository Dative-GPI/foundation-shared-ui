import{ai as g,an as F,au as h,ao as C,aq as o,b as r,av as n,aw as l,B as E}from"./iframe-BZsqeLBb.js";import{F as e}from"./FSTag-C7JIxiWM.js";import{C as T}from"./useColors-DeJ_VLVt.js";import{F as $}from"./FSCol-8MuK0pJp.js";import{_ as w}from"./FSDivider-B2NNN02R.js";import{_ as x}from"./FSIcon-DWZ01_in.js";import{_ as i}from"./FSRow-vPS4VLa_.js";import{_ as t}from"./FSSpan-DTzyEGSz.js";import{_ as p}from"./FSText-DdvOEDfn.js";import"./preload-helper-Dp1pzeXC.js";import"./VBtn-USpZVull.js";import"./border-BlNtXuF2.js";import"./density-C-i1mD14.js";import"./elevation-Bw2bGvmO.js";import"./rounded-CFzkBKl-.js";import"./variant-C0drAuqY.js";import"./color-BCnpn5Lp.js";import"./group-Demk1ZbX.js";import"./loader-CKAm4r3_.js";import"./VProgressLinear-CxtYgJI1.js";import"./intersectionObserver-jHE1q2RO.js";import"./location-BN9TxDKT.js";import"./anchor-Pf-q7_ka.js";import"./position-ot15ofnr.js";import"./router-B8xzW6ez.js";import"./size-CEsXzqhL.js";import"./index-vtpbm-lE.js";import"./VIcon-Ca1xMDHy.js";import"./VDefaultsProvider-D4zO_1do.js";import"./VProgressCircular-D8NyXSEG.js";import"./css-BAeeQ7f6.js";import"./useBreakpoints-Bqv-NghI.js";import"./useSlots-DHV7VP0K.js";import"./useTextFonts-BkQTNUH_.js";const R=g({name:"TagVariations",setup(){return{ColorEnum:T}}});function y(a,u,D,W,V,L){return h(),C($,{gap:"10px"},{default:o(()=>[r(p,null,{default:o(()=>[n(l(a.$tr("ui.examples.with-slots-default-button","With slots (default & button)")),1)]),_:1}),r(i,{gap:"10px"},{default:o(()=>[r(e,{color:a.ColorEnum.Primary},{default:o(()=>[r(t,null,{default:o(()=>[n(l(a.$tr("ui.examples.primary-full-removable","Primary, full, removable")),1)]),_:1})]),_:1},8,["color"]),r(e,{color:a.ColorEnum.Success,variant:"standard",showRemove:!1},{default:o(()=>[r(t,null,{default:o(()=>[n(l(a.$tr("ui.examples.success-standard-unremovable","Success, standard, unremovable")),1)]),_:1})]),_:1},8,["color"]),r(e,{color:a.ColorEnum.Warning},{button:o(()=>[r(x,null,{default:o(()=>[...u[0]||(u[0]=[n(" mdi-emoticon-cool-outline ",-1)])]),_:1})]),default:o(()=>[r(t,null,{default:o(()=>[n(l(a.$tr("ui.examples.warning-full-removable","Warning, full, removable")),1)]),_:1})]),_:1},8,["color"]),r(e,{color:a.ColorEnum.Error,variant:"standard",showRemove:!1},{default:o(()=>[r(t,null,{default:o(()=>[n(l(a.$tr("ui.examples.error-standard-unremovable","Error, standard, unremovable")),1)]),_:1})]),_:1},8,["color"]),r(e,{color:a.ColorEnum.Light,showRemove:!1},{default:o(()=>[r(t,null,{default:o(()=>[n(l(a.$tr("ui.examples.light-full-unremovable","Light, full, unremovable")),1)]),_:1})]),_:1},8,["color"]),r(e,{color:a.ColorEnum.Dark,variant:"standard"},{default:o(()=>[r(t,null,{default:o(()=>[n(l(a.$tr("ui.examples.dark-standard-removable","Dark, standard, removable")),1)]),_:1})]),_:1},8,["color"])]),_:1}),r(w),r(p,null,{default:o(()=>[n(l(a.$tr("ui.examples.with-props","With props")),1)]),_:1}),r(i,{gap:"10px",wrap:!1},{default:o(()=>[r(e,{color:a.ColorEnum.Primary,variant:"standard",showRemove:!1,label:a.$tr("ui.examples.primary-standard-unremovable","Primary, standard, unremovable")},null,8,["color","label"]),r(e,{color:a.ColorEnum.Success,label:a.$tr("ui.examples.success-full-removable","Success, full, removable")},null,8,["color","label"]),r(e,{color:a.ColorEnum.Warning,variant:"standard",showRemove:!1,label:a.$tr("ui.examples.warning-standard-unremovable","Warning, standard, unremovable")},null,8,["color","label"]),r(e,{color:a.ColorEnum.Error,label:a.$tr("ui.examples.error-full-removable","Error, full, removable")},null,8,["color","label"]),r(e,{color:a.ColorEnum.Light,variant:"standard",label:a.$tr("ui.examples.light-standard-removable","Light, standard, removable")},null,8,["color","label"]),r(e,{color:a.ColorEnum.Dark,showRemove:!1,label:a.$tr("ui.examples.dark-standard-unremovable","Dark, standard, unremovable")},null,8,["color","label"])]),_:1})]),_:1})}const _=F(R,[["render",y]]),k=`<template>
  <FSCol
    gap="10px"
  >
    <FSText>
      {{ $tr("ui.examples.with-slots-default-button", "With slots (default & button)") }}
    </FSText>
    <FSRow
      gap="10px"
    >
      <FSTag
        :color="ColorEnum.Primary"
      >
        <FSSpan>
          {{ $tr("ui.examples.primary-full-removable", "Primary, full, removable") }}
        </FSSpan>
      </FSTag>
      <FSTag
        :color="ColorEnum.Success"
        variant="standard"
        :showRemove="false"
      >
        <FSSpan>
          {{ $tr("ui.examples.success-standard-unremovable", "Success, standard, unremovable") }}
        </FSSpan>
      </FSTag>
      <FSTag
        :color="ColorEnum.Warning"
      >
        <FSSpan>
          {{ $tr("ui.examples.warning-full-removable", "Warning, full, removable") }}
        </FSSpan>
        <template
          #button
        >
          <FSIcon>
            mdi-emoticon-cool-outline
          </FSIcon>
        </template>
      </FSTag>
      <FSTag
        :color="ColorEnum.Error"
        variant="standard"
        :showRemove="false"
      >
        <FSSpan>
          {{ $tr("ui.examples.error-standard-unremovable", "Error, standard, unremovable") }}
        </FSSpan>
      </FSTag>
      <FSTag
        :color="ColorEnum.Light"
        :showRemove="false"
      >
        <FSSpan>
          {{ $tr("ui.examples.light-full-unremovable", "Light, full, unremovable") }}
        </FSSpan>
      </FSTag>
      <FSTag
        :color="ColorEnum.Dark"
        variant="standard"
      >
        <FSSpan>
          {{ $tr("ui.examples.dark-standard-removable", "Dark, standard, removable") }}
        </FSSpan>
      </FSTag>
    </FSRow>
    <FSDivider />
    <FSText>
      {{ $tr("ui.examples.with-props", "With props") }}
    </FSText>
    <FSRow
      gap="10px"
      :wrap="false"
    >
      <FSTag
        :color="ColorEnum.Primary"
        variant="standard"
        :showRemove="false"
        :label="$tr('ui.examples.primary-standard-unremovable', 'Primary, standard, unremovable')"
      />
      <FSTag
        :color="ColorEnum.Success"
        :label="$tr('ui.examples.success-full-removable', 'Success, full, removable')"
      />
      <FSTag
        :color="ColorEnum.Warning"
        variant="standard"
        :showRemove="false"
        :label="$tr('ui.examples.warning-standard-unremovable', 'Warning, standard, unremovable')"
      />
      <FSTag
        :color="ColorEnum.Error"
        :label="$tr('ui.examples.error-full-removable', 'Error, full, removable')"
      />
      <FSTag
        :color="ColorEnum.Light"
        variant="standard"
        :label="$tr('ui.examples.light-standard-removable', 'Light, standard, removable')"
      />
      <FSTag
        :color="ColorEnum.Dark"
        :showRemove="false"
        :label="$tr('ui.examples.dark-standard-unremovable', 'Dark, standard, unremovable')"
      />
    </FSRow>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "TagVariations",
  setup() {
    return {
      ColorEnum
    };
  }
});
<\/script>
`,ba={title:"Shared/Components/Tag",component:e,tags:["autodocs"],argTypes:{}},s={args:{label:"Tag",color:"primary"}},m={render:()=>E(_),parameters:{controls:{disable:!0},docs:{source:{code:k}}}},va=["Default","Variations"];var d,c,f;s.parameters={...s.parameters,docs:{...(d=s.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    label: "Tag",
    color: "primary"
  }
}`,...(f=(c=s.parameters)==null?void 0:c.docs)==null?void 0:f.source}}};var b,v,S;m.parameters={...m.parameters,docs:{...(b=m.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: () => h(TagVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TagVariationsSource } } }
}`,...(S=(v=m.parameters)==null?void 0:v.docs)==null?void 0:S.source}}};export{s as Default,m as Variations,va as __namedExportsOrder,ba as default};
