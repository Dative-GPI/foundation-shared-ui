import{ai as F,an as w,au as S,ao as f,aq as t,b as n,av as o,aw as u,r as A,at as L,B as he,s as ge}from"./iframe-BZsqeLBb.js";import{b as Se}from"./properties-BMq2UD_t.js";import{r as q,a as fe}from"./visibility-CjtIRHNt.js";import{_ as g}from"./FSVirtualCol-ItffRXKI.js";import{F as C}from"./FSCol-8MuK0pJp.js";import{_ as m}from"./FSCard-CncrDUIk.js";import{_ as b}from"./FSIcon-DWZ01_in.js";import{_ as x}from"./FSRow-vPS4VLa_.js";import{_ as d}from"./FSText-DdvOEDfn.js";import{C as _}from"./useColors-DeJ_VLVt.js";import{_ as Fe,a as Ce}from"./FSButtonRemove-DLKM16vT.js";import{_ as ce}from"./FSEntityView-BTiyXxdl.js";import{_ as O}from"./FSFadeOut-B8tReZZ5.js";import{_ as pe}from"./FSButton-2XzYpCLq.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DpjP9EpE.js";import"./css-BAeeQ7f6.js";import"./useBreakpoints-Bqv-NghI.js";import"./useEagerImages-av7ABuOg.js";import"./FSRouterLink-CMJTjIuI.js";import"./VProgressCircular-D8NyXSEG.js";import"./color-BCnpn5Lp.js";import"./intersectionObserver-jHE1q2RO.js";import"./size-CEsXzqhL.js";import"./VIcon-Ca1xMDHy.js";import"./useSlots-DHV7VP0K.js";import"./useTextFonts-BkQTNUH_.js";import"./FSBaseView-vV77jBBN.js";import"./FSBreadcrumbs-veGeywOa.js";import"./FSSpan-DTzyEGSz.js";import"./router-B8xzW6ez.js";import"./density-C-i1mD14.js";import"./rounded-CFzkBKl-.js";import"./VDefaultsProvider-D4zO_1do.js";import"./FSSlideGroup-CfcnLteQ.js";import"./FSButtonNextIcon-DTh2JNMQ.js";import"./VSlideGroup-3QKz2dsJ.js";import"./index-CcIoK1Hz.js";import"./group-Demk1ZbX.js";import"./VSlideGroupItem-B71HIYuE.js";import"./FSImage-DBzHUe-e.js";import"./FSImageUI-CuY6qEyF.js";import"./FSLoader-BpOhitlN.js";import"./elevation-Bw2bGvmO.js";import"./VImg-BIJCW5vd.js";import"./transition-C0CBrYGi.js";import"./index-CZwCX5d2.js";import"./useImages-CtnURD3T.js";import"./composableFactory-BIR6QH2K.js";import"./base-CmdGny12.js";import"./useAppAuthToken-tkfzcn-n.js";import"./FSIconCard-BCYeGhEa.js";import"./attrs-MHE5gvkP.js";const we=F({name:"VirtualColFill",setup(){const e=Array.from({length:25},(l,a)=>({id:a.toString(),label:`Item ${a}`,large:a%3===0}));return{ColorEnum:_,items:e,itemHeight:l=>l.large?100:50}}});function xe(e,i,l,a,s,c){return S(),f(C,{height:"600",gap:"16px"},{default:t(()=>[n(m,{height:"100",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(d,null,{default:t(()=>[o(u(e.$tr("ui.examples.above-the-list","Above the list")),1)]),_:1})]),_:1},8,["color"]),n(g,{items:e.items,itemHeight:e.itemHeight,gap:10,height:"fill",style:{"min-height":"0px"}},{item:t(({item:r,height:p})=>[n(m,{height:p,width:"100%",padding:"0 12px",variant:"standard"},{default:t(()=>[n(x,{align:"center-left",height:"fill"},{default:t(()=>[n(b,null,{default:t(()=>[...i[0]||(i[0]=[o(" mdi-home ",-1)])]),_:1}),n(d,null,{default:t(()=>[o(u(r.label),1)]),_:2},1024)]),_:2},1024)]),_:2},1032,["height"])]),_:1},8,["items","itemHeight"])]),_:1})}const ve=w(we,[["render",xe]]),be=`<template>
  <FSCol
    height="600"
    gap="16px"
  >
    <FSCard
      height="100"
      width="100%"
      variant="full"
      :color="ColorEnum.Light"
    >
      <FSText>
        {{ $tr("ui.examples.above-the-list", "Above the list") }}
      </FSText>
    </FSCard>
    <!-- Dans un parent en flex, la liste ne rétrécit sous la hauteur de son contenu qu'avec min-height: 0. -->
    <FSVirtualCol
      :items="items"
      :itemHeight="itemHeight"
      :gap="10"
      height="fill"
      style="min-height: 0px"
    >
      <template
        #item="{ item, height }"
      >
        <FSCard
          :height="height"
          width="100%"
          padding="0 12px"
          variant="standard"
        >
          <FSRow
            align="center-left"
            height="fill"
          >
            <FSIcon>
              mdi-home
            </FSIcon>
            <FSText>
              {{ item.label }}
            </FSText>
          </FSRow>
        </FSCard>
      </template>
    </FSVirtualCol>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "VirtualColFill",
  setup() {
    const items = Array.from({ length: 25 }, (_, index) => ({
      id: index.toString(),
      label: \`Item \${index}\`,
      large: index % 3 === 0
    }));
    const itemHeight = (item: { large: boolean }) => item.large ? 100 : 50;

    return {
      ColorEnum,
      items,
      itemHeight
    };
  }
});
<\/script>
`,_e=F({name:"VirtualColInPage",setup(){const e=Array.from({length:500},(l,a)=>({id:a.toString(),label:`Item ${a}`,large:a%3===0}));return{ColorEnum:_,items:e,itemHeight:l=>l.large?100:50}}});function Ie(e,i,l,a,s,c){return S(),f(C,{gap:"16px"},{default:t(()=>[n(m,{height:"600",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(d,null,{default:t(()=>[o(u(e.$tr("ui.examples.above-the-list","Above the list")),1)]),_:1})]),_:1},8,["color"]),n(g,{items:e.items,itemHeight:e.itemHeight,gap:10},{item:t(({item:r,height:p})=>[n(m,{height:p,width:"100%",padding:"0 12px",variant:"standard"},{default:t(()=>[n(x,{align:"center-left",height:"fill"},{default:t(()=>[n(b,null,{default:t(()=>[...i[0]||(i[0]=[o(" mdi-home ",-1)])]),_:1}),n(d,null,{default:t(()=>[o(u(r.label),1)]),_:2},1024)]),_:2},1024)]),_:2},1032,["height"])]),_:1},8,["items","itemHeight"]),n(m,{height:"600",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(d,null,{default:t(()=>[o(u(e.$tr("ui.examples.below-the-list","Below the list")),1)]),_:1})]),_:1},8,["color"])]),_:1})}const ye=w(_e,[["render",Ie]]),Ve=`<template>
  <FSCol
    gap="16px"
  >
    <FSCard
      height="600"
      width="100%"
      variant="full"
      :color="ColorEnum.Light"
    >
      <FSText>
        {{ $tr("ui.examples.above-the-list", "Above the list") }}
      </FSText>
    </FSCard>
    <FSVirtualCol
      :items="items"
      :itemHeight="itemHeight"
      :gap="10"
    >
      <template
        #item="{ item, height }"
      >
        <FSCard
          :height="height"
          width="100%"
          padding="0 12px"
          variant="standard"
        >
          <FSRow
            align="center-left"
            height="fill"
          >
            <FSIcon>
              mdi-home
            </FSIcon>
            <FSText>
              {{ item.label }}
            </FSText>
          </FSRow>
        </FSCard>
      </template>
    </FSVirtualCol>
    <FSCard
      height="600"
      width="100%"
      variant="full"
      :color="ColorEnum.Light"
    >
      <FSText>
        {{ $tr("ui.examples.below-the-list", "Below the list") }}
      </FSText>
    </FSCard>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "VirtualColInPage",
  setup() {
    const items = Array.from({ length: 500 }, (_, index) => ({
      id: index.toString(),
      label: \`Item \${index}\`,
      large: index % 3 === 0
    }));
    const itemHeight = (item: { large: boolean }) => item.large ? 100 : 50;

    return {
      ColorEnum,
      items,
      itemHeight
    };
  }
});
<\/script>
`,$e=F({name:"VirtualColInEntityView",setup(){const e=A(!0),i=A(!0),l=Array.from({length:500},(s,c)=>({id:c.toString(),label:`Item ${c}`,large:c%3===0}));return{ColorEnum:_,items:l,itemHeight:s=>s.large?100:50,showFirstBlock:e,showSecondBlock:i}}});function Be(e,i,l,a,s,c){return S(),f(ce,{title:e.$tr("ui.examples.mizar-cdc","MIZAR CDC"),subtitle:"93000000000000128751"},{toolbar:t(()=>[n(Fe,{onClick:i[0]||(i[0]=r=>e.showFirstBlock=!e.showFirstBlock)}),n(Ce,{onClick:i[1]||(i[1]=r=>e.showSecondBlock=!e.showSecondBlock)})]),default:t(()=>[n(C,{gap:"32px"},{default:t(()=>[e.showFirstBlock?(S(),f(m,{key:0,height:"600",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(d,null,{default:t(()=>[o(u(e.$tr("ui.examples.first-block","First block (Edit hides it)")),1)]),_:1})]),_:1},8,["color"])):L("",!0),e.showSecondBlock?(S(),f(m,{key:1,height:"200",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(d,null,{default:t(()=>[o(u(e.$tr("ui.examples.second-block","Second block (Remove hides it)")),1)]),_:1})]),_:1},8,["color"])):L("",!0),n(g,{items:e.items,itemHeight:e.itemHeight,gap:10},{item:t(({item:r,height:p})=>[n(m,{height:p,width:"100%",padding:"0 12px",variant:"standard"},{default:t(()=>[n(x,{align:"center-left",height:"fill"},{default:t(()=>[n(b,null,{default:t(()=>[...i[2]||(i[2]=[o(" mdi-home ",-1)])]),_:1}),n(d,null,{default:t(()=>[o(u(r.label),1)]),_:2},1024)]),_:2},1024)]),_:2},1032,["height"])]),_:1},8,["items","itemHeight"]),n(m,{height:"600",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(d,null,{default:t(()=>[o(u(e.$tr("ui.examples.below-the-list","Below the list")),1)]),_:1})]),_:1},8,["color"])]),_:1})]),_:1},8,["title"])}const Te=w($e,[["render",Be]]),Ee=`<template>
  <FSEntityView
    :title="$tr('ui.examples.mizar-cdc', 'MIZAR CDC')"
    subtitle="93000000000000128751"
  >
    <template
      #toolbar
    >
      <FSButtonEdit
        @click="showFirstBlock = !showFirstBlock"
      />
      <FSButtonRemove
        @click="showSecondBlock = !showSecondBlock"
      />
    </template>
    <FSCol
      gap="32px"
    >
      <FSCard
        v-if="showFirstBlock"
        height="600"
        width="100%"
        variant="full"
        :color="ColorEnum.Light"
      >
        <FSText>
          {{ $tr("ui.examples.first-block", "First block (Edit hides it)") }}
        </FSText>
      </FSCard>
      <FSCard
        v-if="showSecondBlock"
        height="200"
        width="100%"
        variant="full"
        :color="ColorEnum.Light"
      >
        <FSText>
          {{ $tr("ui.examples.second-block", "Second block (Remove hides it)") }}
        </FSText>
      </FSCard>
      <FSVirtualCol
        :items="items"
        :itemHeight="itemHeight"
        :gap="10"
      >
        <template
          #item="{ item, height }"
        >
          <FSCard
            :height="height"
            width="100%"
            padding="0 12px"
            variant="standard"
          >
            <FSRow
              align="center-left"
              height="fill"
            >
              <FSIcon>
                mdi-home
              </FSIcon>
              <FSText>
                {{ item.label }}
              </FSText>
            </FSRow>
          </FSCard>
        </template>
      </FSVirtualCol>
      <FSCard
        height="600"
        width="100%"
        variant="full"
        :color="ColorEnum.Light"
      >
        <FSText>
          {{ $tr("ui.examples.below-the-list", "Below the list") }}
        </FSText>
      </FSCard>
    </FSCol>
  </FSEntityView>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "VirtualColInEntityView",
  setup() {
    const showFirstBlock = ref(true);
    const showSecondBlock = ref(true);

    const items = Array.from({ length: 500 }, (_, index) => ({
      id: index.toString(),
      label: \`Item \${index}\`,
      large: index % 3 === 0
    }));
    const itemHeight = (item: { large: boolean }) => item.large ? 100 : 50;

    return {
      ColorEnum,
      items,
      itemHeight,
      showFirstBlock,
      showSecondBlock
    };
  }
});
<\/script>
`,He=F({name:"VirtualColInFadeOut",setup(){const e=Array.from({length:25},(l,a)=>({id:a.toString(),label:`Item ${a}`,large:a%3===0}));return{ColorEnum:_,items:e,itemHeight:l=>l.large?100:50}}});function Re(e,i,l,a,s,c){return S(),f(O,{height:"500"},{default:t(()=>[n(g,{items:e.items,itemHeight:e.itemHeight,gap:10},{item:t(({item:r,height:p})=>[n(m,{height:p,width:"100%",padding:"0 12px",variant:"standard"},{default:t(()=>[n(x,{align:"center-left",height:"fill"},{default:t(()=>[n(b,null,{default:t(()=>[...i[0]||(i[0]=[o(" mdi-home ",-1)])]),_:1}),n(d,null,{default:t(()=>[o(u(r.label),1)]),_:2},1024)]),_:2},1024)]),_:2},1032,["height"])]),_:1},8,["items","itemHeight"])]),_:1})}const ke=w(He,[["render",Re]]),Ae=`<template>
  <FSFadeOut
    height="500"
  >
    <FSVirtualCol
      :items="items"
      :itemHeight="itemHeight"
      :gap="10"
    >
      <template
        #item="{ item, height }"
      >
        <FSCard
          :height="height"
          width="100%"
          padding="0 12px"
          variant="standard"
        >
          <FSRow
            align="center-left"
            height="fill"
          >
            <FSIcon>
              mdi-home
            </FSIcon>
            <FSText>
              {{ item.label }}
            </FSText>
          </FSRow>
        </FSCard>
      </template>
    </FSVirtualCol>
  </FSFadeOut>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "VirtualColInFadeOut",
  setup() {
    const items = Array.from({ length: 25 }, (_, index) => ({
      id: index.toString(),
      label: \`Item \${index}\`,
      large: index % 3 === 0
    }));
    const itemHeight = (item: { large: boolean }) => item.large ? 100 : 50;

    return {
      ColorEnum,
      items,
      itemHeight
    };
  }
});
<\/script>
`,Oe=F({name:"VirtualColScrollToIndex",setup(){const e=A(null),i=Array.from({length:2500},(s,c)=>({id:c.toString(),label:`Item ${c}`,large:c%3===0}));return{ColorEnum:_,list:e,items:i,itemHeight:s=>s.large?100:50,showItem:()=>{var s;return(s=e.value)==null?void 0:s.scrollToIndex(1500)}}}});function Le(e,i,l,a,s,c){return S(),f(C,{gap:"16px"},{default:t(()=>[n(pe,{label:e.$tr("ui.examples.show-item","Show item {0}","1500"),onClick:e.showItem},null,8,["label","onClick"]),n(m,{height:"600",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(d,null,{default:t(()=>[o(u(e.$tr("ui.examples.above-the-scroll","Above the scrolling area")),1)]),_:1})]),_:1},8,["color"]),n(O,{height:"400"},{default:t(()=>[n(g,{ref:"list",items:e.items,itemHeight:e.itemHeight,gap:10},{item:t(({item:r,height:p})=>[n(m,{height:p,width:"100%",padding:"0 12px",variant:"standard"},{default:t(()=>[n(x,{align:"center-left",height:"fill"},{default:t(()=>[n(b,null,{default:t(()=>[...i[0]||(i[0]=[o(" mdi-home ",-1)])]),_:1}),n(d,null,{default:t(()=>[o(u(r.label),1)]),_:2},1024)]),_:2},1024)]),_:2},1032,["height"])]),_:1},8,["items","itemHeight"])]),_:1})]),_:1})}const qe=w(Oe,[["render",Le]]),Pe=`<template>
  <FSCol
    gap="16px"
  >
    <FSButton
      :label="$tr('ui.examples.show-item', 'Show item {0}', '1500')"
      @click="showItem"
    />
    <FSCard
      height="600"
      width="100%"
      variant="full"
      :color="ColorEnum.Light"
    >
      <FSText>
        {{ $tr("ui.examples.above-the-scroll", "Above the scrolling area") }}
      </FSText>
    </FSCard>
    <FSFadeOut
      height="400"
    >
      <FSVirtualCol
        ref="list"
        :items="items"
        :itemHeight="itemHeight"
        :gap="10"
      >
        <template
          #item="{ item, height }"
        >
          <FSCard
            :height="height"
            width="100%"
            padding="0 12px"
            variant="standard"
          >
            <FSRow
              align="center-left"
              height="fill"
            >
              <FSIcon>
                mdi-home
              </FSIcon>
              <FSText>
                {{ item.label }}
              </FSText>
            </FSRow>
          </FSCard>
        </template>
      </FSVirtualCol>
    </FSFadeOut>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "VirtualColScrollToIndex",
  setup() {
    const list = ref<{ scrollToIndex: (index: number) => Promise<void> } | null>(null);

    const items = Array.from({ length: 2500 }, (_, index) => ({
      id: index.toString(),
      label: \`Item \${index}\`,
      large: index % 3 === 0
    }));
    const itemHeight = (item: { large: boolean }) => item.large ? 100 : 50;

    const showItem = () => list.value?.scrollToIndex(1500);

    return {
      ColorEnum,
      list,
      items,
      itemHeight,
      showItem
    };
  }
});
<\/script>
`,Ne=F({name:"VirtualColReactiveSize",setup(){return{items:A(Array.from({length:200},(l,a)=>({id:a.toString(),label:`Item ${a}`,large:!1}))),itemHeight:l=>l.large?100:50}}});function ze(e,i,l,a,s,c){return S(),f(g,{items:e.items,itemHeight:e.itemHeight,gap:10,reactiveSize:!0,height:"500"},{item:t(({item:r,height:p})=>[n(m,{height:p,width:"100%",padding:"0 12px",variant:"standard"},{default:t(()=>[n(x,{align:"center-left",height:"fill"},{default:t(()=>[n(d,null,{default:t(()=>[o(u(r.label),1)]),_:2},1024),n(pe,{label:r.large?e.$tr("ui.examples.collapse-item","Collapse {0}",r.label):e.$tr("ui.examples.expand-item","Expand {0}",r.label),onClick:Xe=>r.large=!r.large},null,8,["label","onClick"])]),_:2},1024)]),_:2},1032,["height"])]),_:1},8,["items","itemHeight"])}const De=w(Ne,[["render",ze]]),Me=`<template>
  <!-- Sans reactiveSize, la taille n'est relue que si l'item est remplacé dans la liste. -->
  <FSVirtualCol
    :items="items"
    :itemHeight="itemHeight"
    :gap="10"
    :reactiveSize="true"
    height="500"
  >
    <template
      #item="{ item, height }"
    >
      <FSCard
        :height="height"
        width="100%"
        padding="0 12px"
        variant="standard"
      >
        <FSRow
          align="center-left"
          height="fill"
        >
          <FSText>
            {{ item.label }}
          </FSText>
          <FSButton
            :label="item.large ? $tr('ui.examples.collapse-item', 'Collapse {0}', item.label) : $tr('ui.examples.expand-item', 'Expand {0}', item.label)"
            @click="item.large = !item.large"
          />
        </FSRow>
      </FSCard>
    </template>
  </FSVirtualCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "VirtualColReactiveSize",
  setup() {
    const items = ref(Array.from({ length: 200 }, (_, index) => ({
      id: index.toString(),
      label: \`Item \${index}\`,
      large: false
    })));
    const itemHeight = (item: { large: boolean }) => item.large ? 100 : 50;

    return {
      items,
      itemHeight
    };
  }
});
<\/script>
`,Ze=F({name:"VirtualColNested",setup(){const e=Array.from({length:2500},(l,a)=>({id:a.toString(),label:`Item ${a}`,large:a%3===0}));return{ColorEnum:_,items:e,itemHeight:l=>l.large?100:50}}});function je(e,i,l,a,s,c){return S(),f(ce,{title:e.$tr("ui.examples.mizar-cdc","MIZAR CDC"),subtitle:"93000000000000128751"},{default:t(()=>[n(C,{gap:"32px"},{default:t(()=>[n(m,{height:"600",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(d,null,{default:t(()=>[o(u(e.$tr("ui.examples.above-the-scroll","Above the scrolling area")),1)]),_:1})]),_:1},8,["color"]),n(O,{height:"800"},{default:t(()=>[n(C,{gap:"32px"},{default:t(()=>[n(m,{height:"300",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(d,null,{default:t(()=>[o(u(e.$tr("ui.examples.above-the-list","Above the list")),1)]),_:1})]),_:1},8,["color"]),n(g,{items:e.items,itemHeight:e.itemHeight,gap:10},{item:t(({item:r,height:p})=>[n(m,{height:p,width:"100%",padding:"0 12px",variant:"standard"},{default:t(()=>[n(x,{align:"center-left",height:"fill"},{default:t(()=>[n(b,null,{default:t(()=>[...i[0]||(i[0]=[o(" mdi-home ",-1)])]),_:1}),n(d,null,{default:t(()=>[o(u(r.label),1)]),_:2},1024)]),_:2},1024)]),_:2},1032,["height"])]),_:1},8,["items","itemHeight"]),n(m,{height:"300",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(d,null,{default:t(()=>[o(u(e.$tr("ui.examples.below-the-list","Below the list")),1)]),_:1})]),_:1},8,["color"])]),_:1})]),_:1}),n(m,{height:"600",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(d,null,{default:t(()=>[o(u(e.$tr("ui.examples.below-the-scroll","Below the scrolling area")),1)]),_:1})]),_:1},8,["color"])]),_:1})]),_:1},8,["title"])}const Ue=w(Ze,[["render",je]]),Ge=`<template>
  <FSEntityView
    :title="$tr('ui.examples.mizar-cdc', 'MIZAR CDC')"
    subtitle="93000000000000128751"
  >
    <FSCol
      gap="32px"
    >
      <FSCard
        height="600"
        width="100%"
        variant="full"
        :color="ColorEnum.Light"
      >
        <FSText>
          {{ $tr("ui.examples.above-the-scroll", "Above the scrolling area") }}
        </FSText>
      </FSCard>
      <FSFadeOut
        height="800"
      >
        <FSCol
          gap="32px"
        >
          <FSCard
            height="300"
            width="100%"
            variant="full"
            :color="ColorEnum.Light"
          >
            <FSText>
              {{ $tr("ui.examples.above-the-list", "Above the list") }}
            </FSText>
          </FSCard>
          <FSVirtualCol
            :items="items"
            :itemHeight="itemHeight"
            :gap="10"
          >
            <template
              #item="{ item, height }"
            >
              <FSCard
                :height="height"
                width="100%"
                padding="0 12px"
                variant="standard"
              >
                <FSRow
                  align="center-left"
                  height="fill"
                >
                  <FSIcon>
                    mdi-home
                  </FSIcon>
                  <FSText>
                    {{ item.label }}
                  </FSText>
                </FSRow>
              </FSCard>
            </template>
          </FSVirtualCol>
          <FSCard
            height="300"
            width="100%"
            variant="full"
            :color="ColorEnum.Light"
          >
            <FSText>
              {{ $tr("ui.examples.below-the-list", "Below the list") }}
            </FSText>
          </FSCard>
        </FSCol>
      </FSFadeOut>
      <FSCard
        height="600"
        width="100%"
        variant="full"
        :color="ColorEnum.Light"
      >
        <FSText>
          {{ $tr("ui.examples.below-the-scroll", "Below the scrolling area") }}
        </FSText>
      </FSCard>
    </FSCol>
  </FSEntityView>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "VirtualColNested",
  setup() {
    const items = Array.from({ length: 2500 }, (_, index) => ({
      id: index.toString(),
      label: \`Item \${index}\`,
      large: index % 3 === 0
    }));
    const itemHeight = (item: { large: boolean }) => item.large ? 100 : 50;

    return {
      ColorEnum,
      items,
      itemHeight
    };
  }
});
<\/script>
`,Ke=F({name:"VirtualColInScaledParent",setup(){return{items:Array.from({length:200},(i,l)=>({id:l.toString(),label:`Item ${l+1}`}))}}});function Ye(e,i,l,a,s,c){return S(),f(C,{style:{transform:"scale(0.25)","transform-origin":"top left"}},{default:t(()=>[n(g,{items:e.items,itemHeight:36,gap:8,height:320},{item:t(({item:r,height:p})=>[n(m,{height:p,width:"100%",padding:"0 12px",variant:"standard"},{default:t(()=>[n(d,null,{default:t(()=>[o(u(r.label),1)]),_:2},1024)]),_:2},1032,["height"])]),_:1},8,["items"])]),_:1})}const Je=w(Ke,[["render",Ye]]),Qe=`<template>
  <!-- Un parent réduit par un zoom, comme un menu pendant son animation d'ouverture. -->
  <FSCol
    style="transform: scale(0.25); transform-origin: top left"
  >
    <FSVirtualCol
      :items="items"
      :itemHeight="36"
      :gap="8"
      :height="320"
    >
      <template
        #item="{ item, height }"
      >
        <FSCard
          :height="height"
          width="100%"
          padding="0 12px"
          variant="standard"
        >
          <FSText>
            {{ item.label }}
          </FSText>
        </FSCard>
      </template>
    </FSVirtualCol>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "VirtualColInScaledParent",
  setup() {
    const items = Array.from({ length: 200 }, (_, index) => ({ id: index.toString(), label: \`Item \${index + 1}\` }));

    return {
      items
    };
  }
});
<\/script>
`;ge();const{expect:h,waitFor:I}=__STORYBOOK_MODULE_TEST__,We=Array.from({length:500},(e,i)=>({id:i.toString(),label:`Item ${i}`})),v=e=>()=>F({inheritAttrs:!1,render:()=>he(e)}),Xt={title:"Shared/Components/Virtuals/VirtualCol",component:g,tags:["autodocs"],argTypes:{...Se([C],g)},args:{items:We,itemHeight:60,gap:10,height:500}},y={play:async({canvas:e,canvasElement:i})=>{await h(await e.findByText("Item 0")).toBeVisible(),await h(e.queryByText("Item 499")).toBeNull();const l=i.querySelector(".fs-virtual-col .fs-fade-out");l.scrollTop=l.scrollHeight,await I(()=>h(e.getByText("Item 499")).toBeVisible()),await h(e.queryByText("Item 0")).toBeNull()},render:e=>({props:Object.keys(e),components:{FSVirtualCol:g,FSCard:m,FSIcon:b,FSRow:x,FSText:d},setup(){return{args:e}},template:`
      <FSVirtualCol v-bind="args">
        <template #item="{ item, height }">
          <FSCard :height="height" width="100%" padding="0 12px" variant="standard">
            <FSRow align="center-left" height="fill">
              <FSIcon>mdi-home</FSIcon>
              <FSText>{{ item.label }}</FSText>
            </FSRow>
          </FSCard>
        </template>
      </FSVirtualCol>
    `})},V={render:v(ve),parameters:{controls:{disable:!0},docs:{source:{code:be}}}},$={render:v(ye),parameters:{controls:{disable:!0},docs:{source:{code:Ve}}}},B={render:v(Te),parameters:{controls:{disable:!0},docs:{source:{code:Ee}}},play:async({canvas:e,canvasElement:i,userEvent:l})=>{const a=i.querySelector(".fs-virtual-col"),s=()=>[...a.querySelectorAll(".fs-virtual-col__container > div:not(.fs-virtual-anchor)")];await l.click(e.getByRole("button",{name:"Edit"})),await I(()=>h(q(a,s())).toBe(!0)),await l.click(e.getByRole("button",{name:"Remove"})),await I(()=>h(q(a,s())).toBe(!0))}},T={render:v(ke),parameters:{controls:{disable:!0},docs:{source:{code:Ae}}}},E={render:v(Ue),parameters:{controls:{disable:!0},docs:{source:{code:Ge}}}},H={render:v(qe),parameters:{controls:{disable:!0},docs:{source:{code:Pe}}},play:async({canvas:e,canvasElement:i,userEvent:l})=>{const a=i.querySelector(".fs-fade-out");await h(e.queryByText("Item 1500")).toBeNull(),await l.click(e.getByRole("button",{name:"Show item 1500"})),await I(()=>h(fe(e.getByText("Item 1500"),a)).toBe(!0))}},R={render:v(De),parameters:{controls:{disable:!0},docs:{source:{code:Me}}},play:async({canvas:e,userEvent:i})=>{const l=s=>e.getByText(s).closest(".fs-card");await h(l("Item 1").getBoundingClientRect().height).toBe(50);const a=l("Item 2").getBoundingClientRect().top;await i.click(e.getByRole("button",{name:"Expand Item 1"})),await I(()=>h(l("Item 1").getBoundingClientRect().height).toBe(100)),await h(l("Item 2").getBoundingClientRect().top).toBe(a+50)}},k={render:v(Je),parameters:{controls:{disable:!0},docs:{source:{code:Qe}}},play:async({canvas:e,canvasElement:i})=>{await e.findByText("Item 1"),await new Promise(l=>setTimeout(l,300)),await h(i.querySelectorAll(".fs-virtual-col__item").length).toBeGreaterThanOrEqual(8)}},en=["Default","Fill","InPage","InEntityView","InFadeOut","Nested","ScrollToIndex","ReactiveSize","InScaledParent"];var P,N,z;y.parameters={...y.parameters,docs:{...(P=y.parameters)==null?void 0:P.docs,source:{originalSource:`{
  // Seuls les items de la fenêtre visible sont rendus : au bout de la liste, le premier a disparu, le dernier est là.
  play: async ({ canvas, canvasElement }) => {
    await expect(await canvas.findByText("Item 0")).toBeVisible();
    await expect(canvas.queryByText("Item 499")).toBeNull();

    const scroller = canvasElement.querySelector(".fs-virtual-col .fs-fade-out") as HTMLElement;
    scroller.scrollTop = scroller.scrollHeight;

    await waitFor(() => expect(canvas.getByText("Item 499")).toBeVisible());
    await expect(canvas.queryByText("Item 0")).toBeNull();
  },
  render: (args) => ({
    props: Object.keys(args),
    components: { FSVirtualCol, FSCard, FSIcon, FSRow, FSText },
    setup() {
      return { args };
    },
    template: \`
      <FSVirtualCol v-bind="args">
        <template #item="{ item, height }">
          <FSCard :height="height" width="100%" padding="0 12px" variant="standard">
            <FSRow align="center-left" height="fill">
              <FSIcon>mdi-home</FSIcon>
              <FSText>{{ item.label }}</FSText>
            </FSRow>
          </FSCard>
        </template>
      </FSVirtualCol>
    \`
  })
}`,...(z=(N=y.parameters)==null?void 0:N.docs)==null?void 0:z.source}}};var D,M,Z;V.parameters={...V.parameters,docs:{...(D=V.parameters)==null?void 0:D.docs,source:{originalSource:`{
  render: renderExample(VirtualColFill),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualColFillSource } } }
}`,...(Z=(M=V.parameters)==null?void 0:M.docs)==null?void 0:Z.source}}};var j,U,G;$.parameters={...$.parameters,docs:{...(j=$.parameters)==null?void 0:j.docs,source:{originalSource:`{
  render: renderExample(VirtualColInPage),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualColInPageSource } } }
}`,...(G=(U=$.parameters)==null?void 0:U.docs)==null?void 0:G.source}}};var K,Y,J;B.parameters={...B.parameters,docs:{...(K=B.parameters)==null?void 0:K.docs,source:{originalSource:`{
  render: renderExample(VirtualColInEntityView),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualColInEntityViewSource } } },
  // Masquer les blocs au-dessus fait remonter la liste sans aucun scroll : elle doit rendre ce qui apparaît en bas.
  play: async ({ canvas, canvasElement, userEvent }) => {
    const list = canvasElement.querySelector(".fs-virtual-col") as HTMLElement;
    const items = () => [...list.querySelectorAll(".fs-virtual-col__container > div:not(.fs-virtual-anchor)")];

    await userEvent.click(canvas.getByRole("button", { name: "Edit" }));
    await waitFor(() => expect(rendersDownToVisibleBottom(list, items())).toBe(true));

    await userEvent.click(canvas.getByRole("button", { name: "Remove" }));
    await waitFor(() => expect(rendersDownToVisibleBottom(list, items())).toBe(true));
  }
}`,...(J=(Y=B.parameters)==null?void 0:Y.docs)==null?void 0:J.source}}};var Q,W,X;T.parameters={...T.parameters,docs:{...(Q=T.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  render: renderExample(VirtualColInFadeOut),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualColInFadeOutSource } } }
}`,...(X=(W=T.parameters)==null?void 0:W.docs)==null?void 0:X.source}}};var ee,te,ne;E.parameters={...E.parameters,docs:{...(ee=E.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  render: renderExample(VirtualColNested),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualColNestedSource } } }
}`,...(ne=(te=E.parameters)==null?void 0:te.docs)==null?void 0:ne.source}}};var ie,le,ae;H.parameters={...H.parameters,docs:{...(ie=H.parameters)==null?void 0:ie.docs,source:{originalSource:`{
  render: renderExample(VirtualColScrollToIndex),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualColScrollToIndexSource } } },
  // La liste est dans un FSFadeOut, lui-même dans la page : les deux défilent jusqu'à l'item.
  play: async ({ canvas, canvasElement, userEvent }) => {
    const scrollingArea = canvasElement.querySelector(".fs-fade-out") as HTMLElement;
    await expect(canvas.queryByText("Item 1500")).toBeNull();

    await userEvent.click(canvas.getByRole("button", { name: "Show item 1500" }));

    await waitFor(() => expect(isInVisibleArea(canvas.getByText("Item 1500"), scrollingArea)).toBe(true));
  }
}`,...(ae=(le=H.parameters)==null?void 0:le.docs)==null?void 0:ae.source}}};var oe,re,se;R.parameters={...R.parameters,docs:{...(oe=R.parameters)==null?void 0:oe.docs,source:{originalSource:`{
  render: renderExample(VirtualColReactiveSize),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualColReactiveSizeSource } } },
  // Un champ modifié sur place que lit itemHeight agrandit l'item, et décale ceux qui le suivent.
  play: async ({ canvas, userEvent }) => {
    const cardOf = (label: string) => canvas.getByText(label).closest(".fs-card") as HTMLElement;
    await expect(cardOf("Item 1").getBoundingClientRect().height).toBe(50);
    const nextTop = cardOf("Item 2").getBoundingClientRect().top;

    await userEvent.click(canvas.getByRole("button", { name: "Expand Item 1" }));

    await waitFor(() => expect(cardOf("Item 1").getBoundingClientRect().height).toBe(100));
    await expect(cardOf("Item 2").getBoundingClientRect().top).toBe(nextTop + 50);
  }
}`,...(se=(re=R.parameters)==null?void 0:re.docs)==null?void 0:se.source}}};var me,de,ue;k.parameters={...k.parameters,docs:{...(me=k.parameters)==null?void 0:me.docs,source:{originalSource:`{
  render: renderExample(VirtualColInScaledParent),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualColInScaledParentSource } } },
  play: async ({ canvas, canvasElement }) => {
    await canvas.findByText("Item 1");
    await new Promise(resolve => setTimeout(resolve, 300));
    await expect(canvasElement.querySelectorAll(".fs-virtual-col__item").length).toBeGreaterThanOrEqual(8);
  }
}`,...(ue=(de=k.parameters)==null?void 0:de.docs)==null?void 0:ue.source}}};export{y as Default,V as Fill,B as InEntityView,T as InFadeOut,$ as InPage,k as InScaledParent,E as Nested,R as ReactiveSize,H as ScrollToIndex,en as __namedExportsOrder,Xt as default};
