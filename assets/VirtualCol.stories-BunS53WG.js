import{ag as F,al as x,as as S,am as f,ao as t,b as n,at as a,au as u,r as k,ar as O,B as de,s as ue}from"./iframe-CHdT1Dsh.js";import{b as ce}from"./properties-BMq2UD_t.js";import{r as L,i as pe}from"./visibility-DMl8L1vU.js";import{_ as g}from"./FSVirtualCol-COTSLMrt.js";import{F as w}from"./FSCol-TykoByYv.js";import{_ as m}from"./FSCard-DR1Ecsgv.js";import{_ as b}from"./FSIcon-CVpC2YIh.js";import{_ as C}from"./FSRow-C4Mzg3R8.js";import{_ as d}from"./FSText-jkujOz3O.js";import{C as I}from"./useColors-DcO9tLdB.js";import{_ as he,a as ge}from"./FSButtonRemove-DDdOV-GD.js";import{_ as se}from"./FSEntityView-C3XprNXV.js";import{_ as A}from"./FSFadeOut-CmTR45D5.js";import{_ as me}from"./FSButton-DE2717xg.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BM0sLJm7.js";import"./css-D4F6Be9X.js";import"./useBreakpoints-DPNULOQ8.js";import"./FSRouterLink-5wM8jwoh.js";import"./VProgressCircular-Dg1_B1gU.js";import"./color-DRFkTEW5.js";import"./intersectionObserver-BeJ1z5HJ.js";import"./size-BDsGud4c.js";import"./VIcon-B6j4Vz2Z.js";import"./useSlots-C9B7MCtF.js";import"./useTextFonts-CWMYelCo.js";import"./FSBaseView-DG_9vVw7.js";import"./FSBreadcrumbs-CIywXjKD.js";import"./vuetify-CTP8_15k.js";import"./FSSpan-DOgtGiXg.js";import"./router-BJ_66DnL.js";import"./density-nJawhpsL.js";import"./rounded-CgkkBhiK.js";import"./VDefaultsProvider-Ddjv852W.js";import"./FSSlideGroup-DdW0G3s5.js";import"./FSButtonNextIcon-C1m9zoxz.js";import"./VSlideGroup-DnKj0cO9.js";import"./index-CBbud8R4.js";import"./group-BLl2H1a5.js";import"./VSlideGroupItem-ClF-3XfQ.js";import"./FSImage-kKxsDbsz.js";import"./FSImageUI-BHkqOv6Q.js";import"./FSLoader-DV8SqFEO.js";import"./elevation-CjaLGctB.js";import"./VImg-yNZvnhdu.js";import"./transition-DigiY9AW.js";import"./index-BK0plS3N.js";import"./useImages-Bope4cdv.js";import"./composableFactory-CYU2rHlA.js";import"./base-CmdGny12.js";import"./useAppAuthToken-C2N_n-UB.js";import"./FSIconCard-Bczqj_ge.js";import"./attrs-MHE5gvkP.js";const Se=F({name:"VirtualColFill",setup(){const e=Array.from({length:25},(l,o)=>({id:o.toString(),label:`Item ${o}`,large:o%3===0}));return{ColorEnum:I,items:e,itemHeight:l=>l.large?100:50}}});function fe(e,i,l,o,r,c){return S(),f(w,{height:"600",gap:"16px"},{default:t(()=>[n(m,{height:"100",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(d,null,{default:t(()=>[a(u(e.$tr("ui.examples.above-the-list","Above the list")),1)]),_:1})]),_:1},8,["color"]),n(g,{items:e.items,itemHeight:e.itemHeight,gap:10,height:"fill",style:{"min-height":"0px"}},{item:t(({item:s,height:p})=>[n(m,{height:p,width:"100%",padding:"0 12px",variant:"standard"},{default:t(()=>[n(C,{align:"center-left",height:"fill"},{default:t(()=>[n(b,null,{default:t(()=>[...i[0]||(i[0]=[a(" mdi-home ",-1)])]),_:1}),n(d,null,{default:t(()=>[a(u(s.label),1)]),_:2},1024)]),_:2},1024)]),_:2},1032,["height"])]),_:1},8,["items","itemHeight"])]),_:1})}const Fe=x(Se,[["render",fe]]),Ce=`<template>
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
`,we=F({name:"VirtualColInPage",setup(){const e=Array.from({length:500},(l,o)=>({id:o.toString(),label:`Item ${o}`,large:o%3===0}));return{ColorEnum:I,items:e,itemHeight:l=>l.large?100:50}}});function xe(e,i,l,o,r,c){return S(),f(w,{gap:"16px"},{default:t(()=>[n(m,{height:"600",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(d,null,{default:t(()=>[a(u(e.$tr("ui.examples.above-the-list","Above the list")),1)]),_:1})]),_:1},8,["color"]),n(g,{items:e.items,itemHeight:e.itemHeight,gap:10},{item:t(({item:s,height:p})=>[n(m,{height:p,width:"100%",padding:"0 12px",variant:"standard"},{default:t(()=>[n(C,{align:"center-left",height:"fill"},{default:t(()=>[n(b,null,{default:t(()=>[...i[0]||(i[0]=[a(" mdi-home ",-1)])]),_:1}),n(d,null,{default:t(()=>[a(u(s.label),1)]),_:2},1024)]),_:2},1024)]),_:2},1032,["height"])]),_:1},8,["items","itemHeight"]),n(m,{height:"600",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(d,null,{default:t(()=>[a(u(e.$tr("ui.examples.below-the-list","Below the list")),1)]),_:1})]),_:1},8,["color"])]),_:1})}const be=x(we,[["render",xe]]),ve=`<template>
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
`,Ie=F({name:"VirtualColInEntityView",setup(){const e=k(!0),i=k(!0),l=Array.from({length:500},(r,c)=>({id:c.toString(),label:`Item ${c}`,large:c%3===0}));return{ColorEnum:I,items:l,itemHeight:r=>r.large?100:50,showFirstBlock:e,showSecondBlock:i}}});function _e(e,i,l,o,r,c){return S(),f(se,{title:e.$tr("ui.examples.mizar-cdc","MIZAR CDC"),subtitle:"93000000000000128751"},{toolbar:t(()=>[n(he,{onClick:i[0]||(i[0]=s=>e.showFirstBlock=!e.showFirstBlock)}),n(ge,{onClick:i[1]||(i[1]=s=>e.showSecondBlock=!e.showSecondBlock)})]),default:t(()=>[n(w,{gap:"32px"},{default:t(()=>[e.showFirstBlock?(S(),f(m,{key:0,height:"600",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(d,null,{default:t(()=>[a(u(e.$tr("ui.examples.first-block","First block (Edit hides it)")),1)]),_:1})]),_:1},8,["color"])):O("",!0),e.showSecondBlock?(S(),f(m,{key:1,height:"200",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(d,null,{default:t(()=>[a(u(e.$tr("ui.examples.second-block","Second block (Remove hides it)")),1)]),_:1})]),_:1},8,["color"])):O("",!0),n(g,{items:e.items,itemHeight:e.itemHeight,gap:10},{item:t(({item:s,height:p})=>[n(m,{height:p,width:"100%",padding:"0 12px",variant:"standard"},{default:t(()=>[n(C,{align:"center-left",height:"fill"},{default:t(()=>[n(b,null,{default:t(()=>[...i[2]||(i[2]=[a(" mdi-home ",-1)])]),_:1}),n(d,null,{default:t(()=>[a(u(s.label),1)]),_:2},1024)]),_:2},1024)]),_:2},1032,["height"])]),_:1},8,["items","itemHeight"]),n(m,{height:"600",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(d,null,{default:t(()=>[a(u(e.$tr("ui.examples.below-the-list","Below the list")),1)]),_:1})]),_:1},8,["color"])]),_:1})]),_:1},8,["title"])}const Be=x(Ie,[["render",_e]]),Ve=`<template>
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
`,$e=F({name:"VirtualColInFadeOut",setup(){const e=Array.from({length:25},(l,o)=>({id:o.toString(),label:`Item ${o}`,large:o%3===0}));return{ColorEnum:I,items:e,itemHeight:l=>l.large?100:50}}});function ye(e,i,l,o,r,c){return S(),f(A,{height:"500"},{default:t(()=>[n(g,{items:e.items,itemHeight:e.itemHeight,gap:10},{item:t(({item:s,height:p})=>[n(m,{height:p,width:"100%",padding:"0 12px",variant:"standard"},{default:t(()=>[n(C,{align:"center-left",height:"fill"},{default:t(()=>[n(b,null,{default:t(()=>[...i[0]||(i[0]=[a(" mdi-home ",-1)])]),_:1}),n(d,null,{default:t(()=>[a(u(s.label),1)]),_:2},1024)]),_:2},1024)]),_:2},1032,["height"])]),_:1},8,["items","itemHeight"])]),_:1})}const Te=x($e,[["render",ye]]),Ee=`<template>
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
`,He=F({name:"VirtualColScrollToIndex",setup(){const e=k(null),i=Array.from({length:2500},(r,c)=>({id:c.toString(),label:`Item ${c}`,large:c%3===0}));return{ColorEnum:I,list:e,items:i,itemHeight:r=>r.large?100:50,showItem:()=>{var r;return(r=e.value)==null?void 0:r.scrollToIndex(1500)}}}});function Re(e,i,l,o,r,c){return S(),f(w,{gap:"16px"},{default:t(()=>[n(me,{label:e.$tr("ui.examples.show-item","Show item {0}","1500"),onClick:e.showItem},null,8,["label","onClick"]),n(m,{height:"600",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(d,null,{default:t(()=>[a(u(e.$tr("ui.examples.above-the-scroll","Above the scrolling area")),1)]),_:1})]),_:1},8,["color"]),n(A,{height:"400"},{default:t(()=>[n(g,{ref:"list",items:e.items,itemHeight:e.itemHeight,gap:10},{item:t(({item:s,height:p})=>[n(m,{height:p,width:"100%",padding:"0 12px",variant:"standard"},{default:t(()=>[n(C,{align:"center-left",height:"fill"},{default:t(()=>[n(b,null,{default:t(()=>[...i[0]||(i[0]=[a(" mdi-home ",-1)])]),_:1}),n(d,null,{default:t(()=>[a(u(s.label),1)]),_:2},1024)]),_:2},1024)]),_:2},1032,["height"])]),_:1},8,["items","itemHeight"])]),_:1})]),_:1})}const ke=x(He,[["render",Re]]),Ae=`<template>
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
`,Oe=F({name:"VirtualColReactiveSize",setup(){return{items:k(Array.from({length:200},(l,o)=>({id:o.toString(),label:`Item ${o}`,large:!1}))),itemHeight:l=>l.large?100:50}}});function Le(e,i,l,o,r,c){return S(),f(g,{items:e.items,itemHeight:e.itemHeight,gap:10,reactiveSize:!0,height:"500"},{item:t(({item:s,height:p})=>[n(m,{height:p,width:"100%",padding:"0 12px",variant:"standard"},{default:t(()=>[n(C,{align:"center-left",height:"fill"},{default:t(()=>[n(d,null,{default:t(()=>[a(u(s.label),1)]),_:2},1024),n(me,{label:s.large?e.$tr("ui.examples.collapse-item","Collapse {0}",s.label):e.$tr("ui.examples.expand-item","Expand {0}",s.label),onClick:je=>s.large=!s.large},null,8,["label","onClick"])]),_:2},1024)]),_:2},1032,["height"])]),_:1},8,["items","itemHeight"])}const qe=x(Oe,[["render",Le]]),Ne=`<template>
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
`,ze=F({name:"VirtualColNested",setup(){const e=Array.from({length:2500},(l,o)=>({id:o.toString(),label:`Item ${o}`,large:o%3===0}));return{ColorEnum:I,items:e,itemHeight:l=>l.large?100:50}}});function De(e,i,l,o,r,c){return S(),f(se,{title:e.$tr("ui.examples.mizar-cdc","MIZAR CDC"),subtitle:"93000000000000128751"},{default:t(()=>[n(w,{gap:"32px"},{default:t(()=>[n(m,{height:"600",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(d,null,{default:t(()=>[a(u(e.$tr("ui.examples.above-the-scroll","Above the scrolling area")),1)]),_:1})]),_:1},8,["color"]),n(A,{height:"800"},{default:t(()=>[n(w,{gap:"32px"},{default:t(()=>[n(m,{height:"300",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(d,null,{default:t(()=>[a(u(e.$tr("ui.examples.above-the-list","Above the list")),1)]),_:1})]),_:1},8,["color"]),n(g,{items:e.items,itemHeight:e.itemHeight,gap:10},{item:t(({item:s,height:p})=>[n(m,{height:p,width:"100%",padding:"0 12px",variant:"standard"},{default:t(()=>[n(C,{align:"center-left",height:"fill"},{default:t(()=>[n(b,null,{default:t(()=>[...i[0]||(i[0]=[a(" mdi-home ",-1)])]),_:1}),n(d,null,{default:t(()=>[a(u(s.label),1)]),_:2},1024)]),_:2},1024)]),_:2},1032,["height"])]),_:1},8,["items","itemHeight"]),n(m,{height:"300",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(d,null,{default:t(()=>[a(u(e.$tr("ui.examples.below-the-list","Below the list")),1)]),_:1})]),_:1},8,["color"])]),_:1})]),_:1}),n(m,{height:"600",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(d,null,{default:t(()=>[a(u(e.$tr("ui.examples.below-the-scroll","Below the scrolling area")),1)]),_:1})]),_:1},8,["color"])]),_:1})]),_:1},8,["title"])}const Me=x(ze,[["render",De]]),Pe=`<template>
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
`;ue();const{expect:h,waitFor:_}=__STORYBOOK_MODULE_TEST__,Ze=Array.from({length:500},(e,i)=>({id:i.toString(),label:`Item ${i}`})),v=e=>()=>F({inheritAttrs:!1,render:()=>de(e)}),jt={title:"Shared/Components/Virtuals/VirtualCol",component:g,tags:["autodocs"],argTypes:{...ce([w],g)},args:{items:Ze,itemHeight:60,gap:10,height:500}},B={play:async({canvas:e,canvasElement:i})=>{await h(await e.findByText("Item 0")).toBeVisible(),await h(e.queryByText("Item 499")).toBeNull();const l=i.querySelector(".fs-virtual-col .fs-fade-out");l.scrollTop=l.scrollHeight,await _(()=>h(e.getByText("Item 499")).toBeVisible()),await h(e.queryByText("Item 0")).toBeNull()},render:e=>({props:Object.keys(e),components:{FSVirtualCol:g,FSCard:m,FSIcon:b,FSRow:C,FSText:d},setup(){return{args:e}},template:`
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
    `})},V={render:v(Fe),parameters:{controls:{disable:!0},docs:{source:{code:Ce}}}},$={render:v(be),parameters:{controls:{disable:!0},docs:{source:{code:ve}}}},y={render:v(Be),parameters:{controls:{disable:!0},docs:{source:{code:Ve}}},play:async({canvas:e,canvasElement:i,userEvent:l})=>{const o=i.querySelector(".fs-virtual-col"),r=()=>[...o.querySelectorAll(".fs-virtual-col__container > div:not(.fs-virtual-anchor)")];await l.click(e.getByRole("button",{name:"Edit"})),await _(()=>h(L(o,r())).toBe(!0)),await l.click(e.getByRole("button",{name:"Remove"})),await _(()=>h(L(o,r())).toBe(!0))}},T={render:v(Te),parameters:{controls:{disable:!0},docs:{source:{code:Ee}}}},E={render:v(Me),parameters:{controls:{disable:!0},docs:{source:{code:Pe}}}},H={render:v(ke),parameters:{controls:{disable:!0},docs:{source:{code:Ae}}},play:async({canvas:e,canvasElement:i,userEvent:l})=>{const o=i.querySelector(".fs-fade-out");await h(e.queryByText("Item 1500")).toBeNull(),await l.click(e.getByRole("button",{name:"Show item 1500"})),await _(()=>h(pe(e.getByText("Item 1500"),o)).toBe(!0))}},R={render:v(qe),parameters:{controls:{disable:!0},docs:{source:{code:Ne}}},play:async({canvas:e,userEvent:i})=>{const l=r=>e.getByText(r).closest(".fs-card");await h(l("Item 1").getBoundingClientRect().height).toBe(50);const o=l("Item 2").getBoundingClientRect().top;await i.click(e.getByRole("button",{name:"Expand Item 1"})),await _(()=>h(l("Item 1").getBoundingClientRect().height).toBe(100)),await h(l("Item 2").getBoundingClientRect().top).toBe(o+50)}},Ut=["Default","Fill","InPage","InEntityView","InFadeOut","Nested","ScrollToIndex","ReactiveSize"];var q,N,z;B.parameters={...B.parameters,docs:{...(q=B.parameters)==null?void 0:q.docs,source:{originalSource:`{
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
}`,...(z=(N=B.parameters)==null?void 0:N.docs)==null?void 0:z.source}}};var D,M,P;V.parameters={...V.parameters,docs:{...(D=V.parameters)==null?void 0:D.docs,source:{originalSource:`{
  render: renderExample(VirtualColFill),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualColFillSource } } }
}`,...(P=(M=V.parameters)==null?void 0:M.docs)==null?void 0:P.source}}};var Z,j,U;$.parameters={...$.parameters,docs:{...(Z=$.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  render: renderExample(VirtualColInPage),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualColInPageSource } } }
}`,...(U=(j=$.parameters)==null?void 0:j.docs)==null?void 0:U.source}}};var K,Y,G;y.parameters={...y.parameters,docs:{...(K=y.parameters)==null?void 0:K.docs,source:{originalSource:`{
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
}`,...(G=(Y=y.parameters)==null?void 0:Y.docs)==null?void 0:G.source}}};var J,Q,W;T.parameters={...T.parameters,docs:{...(J=T.parameters)==null?void 0:J.docs,source:{originalSource:`{
  render: renderExample(VirtualColInFadeOut),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualColInFadeOutSource } } }
}`,...(W=(Q=T.parameters)==null?void 0:Q.docs)==null?void 0:W.source}}};var X,ee,te;E.parameters={...E.parameters,docs:{...(X=E.parameters)==null?void 0:X.docs,source:{originalSource:`{
  render: renderExample(VirtualColNested),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualColNestedSource } } }
}`,...(te=(ee=E.parameters)==null?void 0:ee.docs)==null?void 0:te.source}}};var ne,ie,le;H.parameters={...H.parameters,docs:{...(ne=H.parameters)==null?void 0:ne.docs,source:{originalSource:`{
  render: renderExample(VirtualColScrollToIndex),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualColScrollToIndexSource } } },
  // La liste est dans un FSFadeOut, lui-même dans la page : les deux défilent jusqu'à l'item.
  play: async ({ canvas, canvasElement, userEvent }) => {
    const scrollingArea = canvasElement.querySelector(".fs-fade-out") as HTMLElement;
    await expect(canvas.queryByText("Item 1500")).toBeNull();

    await userEvent.click(canvas.getByRole("button", { name: "Show item 1500" }));

    await waitFor(() => expect(isInVisibleArea(canvas.getByText("Item 1500"), scrollingArea)).toBe(true));
  }
}`,...(le=(ie=H.parameters)==null?void 0:ie.docs)==null?void 0:le.source}}};var oe,ae,re;R.parameters={...R.parameters,docs:{...(oe=R.parameters)==null?void 0:oe.docs,source:{originalSource:`{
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
}`,...(re=(ae=R.parameters)==null?void 0:ae.docs)==null?void 0:re.source}}};export{B as Default,V as Fill,y as InEntityView,T as InFadeOut,$ as InPage,E as Nested,R as ReactiveSize,H as ScrollToIndex,Ut as __namedExportsOrder,jt as default};
