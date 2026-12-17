import{ag as w,al as b,as as S,am as f,ao as t,b as n,at as a,au as m,r as A,ar as L,B as ue,s as pe}from"./iframe-CHdT1Dsh.js";import{b as ce}from"./properties-BMq2UD_t.js";import{r as O,i as he}from"./visibility-DMl8L1vU.js";import{_ as h}from"./FSVirtualWrap-DTAkzHu1.js";import{F}from"./FSCol-TykoByYv.js";import{_ as o}from"./FSCard-DR1Ecsgv.js";import{_ as x}from"./FSIcon-CVpC2YIh.js";import{_ as C}from"./FSRow-C4Mzg3R8.js";import{_ as l}from"./FSText-jkujOz3O.js";import{C as V}from"./useColors-DcO9tLdB.js";import{_ as ge,a as Se}from"./FSButtonRemove-DDdOV-GD.js";import{_ as se}from"./FSEntityView-C3XprNXV.js";import{_ as me}from"./FSFadeOut-CmTR45D5.js";import{_ as fe}from"./FSButton-DE2717xg.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BM0sLJm7.js";import"./css-D4F6Be9X.js";import"./useBreakpoints-DPNULOQ8.js";import"./FSRouterLink-5wM8jwoh.js";import"./VProgressCircular-Dg1_B1gU.js";import"./color-DRFkTEW5.js";import"./intersectionObserver-BeJ1z5HJ.js";import"./size-BDsGud4c.js";import"./VIcon-B6j4Vz2Z.js";import"./useSlots-C9B7MCtF.js";import"./useTextFonts-CWMYelCo.js";import"./FSBaseView-DG_9vVw7.js";import"./FSBreadcrumbs-CIywXjKD.js";import"./vuetify-CTP8_15k.js";import"./FSSpan-DOgtGiXg.js";import"./router-BJ_66DnL.js";import"./density-nJawhpsL.js";import"./rounded-CgkkBhiK.js";import"./VDefaultsProvider-Ddjv852W.js";import"./FSSlideGroup-DdW0G3s5.js";import"./FSButtonNextIcon-C1m9zoxz.js";import"./VSlideGroup-DnKj0cO9.js";import"./index-CBbud8R4.js";import"./group-BLl2H1a5.js";import"./VSlideGroupItem-ClF-3XfQ.js";import"./FSImage-kKxsDbsz.js";import"./FSImageUI-BHkqOv6Q.js";import"./FSLoader-DV8SqFEO.js";import"./elevation-CjaLGctB.js";import"./VImg-yNZvnhdu.js";import"./transition-DigiY9AW.js";import"./index-BK0plS3N.js";import"./useImages-Bope4cdv.js";import"./composableFactory-CYU2rHlA.js";import"./base-CmdGny12.js";import"./useAppAuthToken-C2N_n-UB.js";import"./FSIconCard-Bczqj_ge.js";import"./attrs-MHE5gvkP.js";const Fe=w({name:"VirtualWrapFill",setup(){const e=Array.from({length:500},(r,i)=>({id:i.toString(),label:`Item ${i}`}));return{ColorEnum:V,items:e}}});function we(e,r,i,s,d,_){return S(),f(F,{height:"600",gap:"16px"},{default:t(()=>[n(o,{height:"100",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(l,null,{default:t(()=>[a(m(e.$tr("ui.examples.above-the-list","Above the list")),1)]),_:1})]),_:1},8,["color"]),n(h,{items:e.items,itemWidth:150,itemHeight:90,gap:10,height:"fill",style:{"min-height":"0px"}},{item:t(({item:u,width:p,height:c})=>[n(o,{width:p,height:c,padding:"0 12px",variant:"standard"},{default:t(()=>[n(C,{align:"center-left",height:"fill"},{default:t(()=>[n(x,null,{default:t(()=>[...r[0]||(r[0]=[a(" mdi-home ",-1)])]),_:1}),n(l,null,{default:t(()=>[a(m(u.label),1)]),_:2},1024)]),_:2},1024)]),_:2},1032,["width","height"])]),_:1},8,["items"])]),_:1})}const xe=b(Fe,[["render",we]]),Ce=`<template>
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
    <FSVirtualWrap
      :items="items"
      :itemWidth="150"
      :itemHeight="90"
      :gap="10"
      height="fill"
      style="min-height: 0px"
    >
      <template
        #item="{ item, width, height }"
      >
        <FSCard
          :width="width"
          :height="height"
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
    </FSVirtualWrap>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "VirtualWrapFill",
  setup() {
    const items = Array.from({ length: 500 }, (_, index) => ({
      id: index.toString(),
      label: \`Item \${index}\`
    }));

    return {
      ColorEnum,
      items
    };
  }
});
<\/script>
`,be=w({name:"VirtualWrapInPage",setup(){const e=Array.from({length:500},(r,i)=>({id:i.toString(),label:`Item ${i}`}));return{ColorEnum:V,items:e}}});function ve(e,r,i,s,d,_){return S(),f(F,{gap:"16px"},{default:t(()=>[n(o,{height:"600",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(l,null,{default:t(()=>[a(m(e.$tr("ui.examples.above-the-list","Above the list")),1)]),_:1})]),_:1},8,["color"]),n(h,{items:e.items,itemWidth:150,itemHeight:90,gap:10},{item:t(({item:u,width:p,height:c})=>[n(o,{width:p,height:c,padding:"0 12px",variant:"standard"},{default:t(()=>[n(C,{align:"center-left",height:"fill"},{default:t(()=>[n(x,null,{default:t(()=>[...r[0]||(r[0]=[a(" mdi-home ",-1)])]),_:1}),n(l,null,{default:t(()=>[a(m(u.label),1)]),_:2},1024)]),_:2},1024)]),_:2},1032,["width","height"])]),_:1},8,["items"]),n(o,{height:"600",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(l,null,{default:t(()=>[a(m(e.$tr("ui.examples.below-the-list","Below the list")),1)]),_:1})]),_:1},8,["color"])]),_:1})}const _e=b(be,[["render",ve]]),Ie=`<template>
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
    <FSVirtualWrap
      :items="items"
      :itemWidth="150"
      :itemHeight="90"
      :gap="10"
    >
      <template
        #item="{ item, width, height }"
      >
        <FSCard
          :width="width"
          :height="height"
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
    </FSVirtualWrap>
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
  name: "VirtualWrapInPage",
  setup() {
    const items = Array.from({ length: 500 }, (_, index) => ({
      id: index.toString(),
      label: \`Item \${index}\`
    }));

    return {
      ColorEnum,
      items
    };
  }
});
<\/script>
`,Ve=w({name:"VirtualWrapInEntityView",setup(){const e=A(!0),r=A(!0),i=Array.from({length:500},(s,d)=>({id:d.toString(),label:`Item ${d}`}));return{ColorEnum:V,items:i,showFirstBlock:e,showSecondBlock:r}}});function ye(e,r,i,s,d,_){return S(),f(se,{title:e.$tr("ui.examples.mizar-cdc","MIZAR CDC"),subtitle:"93000000000000128751"},{toolbar:t(()=>[n(ge,{onClick:r[0]||(r[0]=u=>e.showFirstBlock=!e.showFirstBlock)}),n(Se,{onClick:r[1]||(r[1]=u=>e.showSecondBlock=!e.showSecondBlock)})]),default:t(()=>[n(F,{gap:"32px"},{default:t(()=>[e.showFirstBlock?(S(),f(o,{key:0,height:"600",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(l,null,{default:t(()=>[a(m(e.$tr("ui.examples.first-block","First block (Edit hides it)")),1)]),_:1})]),_:1},8,["color"])):L("",!0),e.showSecondBlock?(S(),f(o,{key:1,height:"200",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(l,null,{default:t(()=>[a(m(e.$tr("ui.examples.second-block","Second block (Remove hides it)")),1)]),_:1})]),_:1},8,["color"])):L("",!0),n(h,{items:e.items,itemWidth:150,itemHeight:90,gap:10},{item:t(({item:u,width:p,height:c})=>[n(o,{width:p,height:c,padding:"0 12px",variant:"standard"},{default:t(()=>[n(C,{align:"center-left",height:"fill"},{default:t(()=>[n(x,null,{default:t(()=>[...r[2]||(r[2]=[a(" mdi-home ",-1)])]),_:1}),n(l,null,{default:t(()=>[a(m(u.label),1)]),_:2},1024)]),_:2},1024)]),_:2},1032,["width","height"])]),_:1},8,["items"]),n(o,{height:"600",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(l,null,{default:t(()=>[a(m(e.$tr("ui.examples.below-the-list","Below the list")),1)]),_:1})]),_:1},8,["color"])]),_:1})]),_:1},8,["title"])}const Te=b(Ve,[["render",ye]]),$e=`<template>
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
      <FSVirtualWrap
        :items="items"
        :itemWidth="150"
        :itemHeight="90"
        :gap="10"
      >
        <template
          #item="{ item, width, height }"
        >
          <FSCard
            :width="width"
            :height="height"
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
      </FSVirtualWrap>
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
  name: "VirtualWrapInEntityView",
  setup() {
    const showFirstBlock = ref(true);
    const showSecondBlock = ref(true);

    const items = Array.from({ length: 500 }, (_, index) => ({
      id: index.toString(),
      label: \`Item \${index}\`
    }));

    return {
      ColorEnum,
      items,
      showFirstBlock,
      showSecondBlock
    };
  }
});
<\/script>
`,Be=w({name:"VirtualWrapInFadeOut",setup(){const e=Array.from({length:500},(r,i)=>({id:i.toString(),label:`Item ${i}`}));return{ColorEnum:V,items:e}}});function Ee(e,r,i,s,d,_){return S(),f(me,{height:"500"},{default:t(()=>[n(h,{items:e.items,itemWidth:150,itemHeight:90,gap:10},{item:t(({item:u,width:p,height:c})=>[n(o,{width:p,height:c,padding:"0 12px",variant:"standard"},{default:t(()=>[n(C,{align:"center-left",height:"fill"},{default:t(()=>[n(x,null,{default:t(()=>[...r[0]||(r[0]=[a(" mdi-home ",-1)])]),_:1}),n(l,null,{default:t(()=>[a(m(u.label),1)]),_:2},1024)]),_:2},1024)]),_:2},1032,["width","height"])]),_:1},8,["items"])]),_:1})}const We=b(Be,[["render",Ee]]),ke=`<template>
  <FSFadeOut
    height="500"
  >
    <FSVirtualWrap
      :items="items"
      :itemWidth="150"
      :itemHeight="90"
      :gap="10"
    >
      <template
        #item="{ item, width, height }"
      >
        <FSCard
          :width="width"
          :height="height"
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
    </FSVirtualWrap>
  </FSFadeOut>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "VirtualWrapInFadeOut",
  setup() {
    const items = Array.from({ length: 500 }, (_, index) => ({
      id: index.toString(),
      label: \`Item \${index}\`
    }));

    return {
      ColorEnum,
      items
    };
  }
});
<\/script>
`,Re=w({name:"VirtualWrapScrollToIndex",setup(){const e=A(null),r=Array.from({length:500},(s,d)=>({id:d.toString(),label:`Item ${d}`}));return{list:e,items:r,showItem:()=>{var s;return(s=e.value)==null?void 0:s.scrollToIndex(400)}}}});function Ae(e,r,i,s,d,_){return S(),f(F,{gap:"16px"},{default:t(()=>[n(fe,{label:e.$tr("ui.examples.show-item","Show item {0}","400"),onClick:e.showItem},null,8,["label","onClick"]),n(h,{ref:"list",items:e.items,itemWidth:150,itemHeight:90,gap:10,height:"400"},{item:t(({item:u,width:p,height:c})=>[n(o,{width:p,height:c,padding:"0 12px",variant:"standard"},{default:t(()=>[n(C,{align:"center-left",height:"fill"},{default:t(()=>[n(x,null,{default:t(()=>[...r[0]||(r[0]=[a(" mdi-home ",-1)])]),_:1}),n(l,null,{default:t(()=>[a(m(u.label),1)]),_:2},1024)]),_:2},1024)]),_:2},1032,["width","height"])]),_:1},8,["items"])]),_:1})}const Le=b(Re,[["render",Ae]]),Oe=`<template>
  <FSCol
    gap="16px"
  >
    <FSButton
      :label="$tr('ui.examples.show-item', 'Show item {0}', '400')"
      @click="showItem"
    />
    <FSVirtualWrap
      ref="list"
      :items="items"
      :itemWidth="150"
      :itemHeight="90"
      :gap="10"
      height="400"
    >
      <template
        #item="{ item, width, height }"
      >
        <FSCard
          :width="width"
          :height="height"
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
    </FSVirtualWrap>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "VirtualWrapScrollToIndex",
  setup() {
    const list = ref<{ scrollToIndex: (index: number) => Promise<void> } | null>(null);

    const items = Array.from({ length: 500 }, (_, index) => ({
      id: index.toString(),
      label: \`Item \${index}\`
    }));

    const showItem = () => list.value?.scrollToIndex(400);

    return {
      list,
      items,
      showItem
    };
  }
});
<\/script>
`,qe=w({name:"VirtualWrapNested",setup(){const e=Array.from({length:500},(r,i)=>({id:i.toString(),label:`Item ${i}`}));return{ColorEnum:V,items:e}}});function He(e,r,i,s,d,_){return S(),f(se,{title:e.$tr("ui.examples.mizar-cdc","MIZAR CDC"),subtitle:"93000000000000128751"},{default:t(()=>[n(F,{gap:"32px"},{default:t(()=>[n(o,{height:"600",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(l,null,{default:t(()=>[a(m(e.$tr("ui.examples.above-the-scroll","Above the scrolling area")),1)]),_:1})]),_:1},8,["color"]),n(me,{height:"800"},{default:t(()=>[n(F,{gap:"32px"},{default:t(()=>[n(o,{height:"300",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(l,null,{default:t(()=>[a(m(e.$tr("ui.examples.above-the-list","Above the list")),1)]),_:1})]),_:1},8,["color"]),n(h,{items:e.items,itemWidth:150,itemHeight:90,gap:10},{item:t(({item:u,width:p,height:c})=>[n(o,{width:p,height:c,padding:"0 12px",variant:"standard"},{default:t(()=>[n(C,{align:"center-left",height:"fill"},{default:t(()=>[n(x,null,{default:t(()=>[...r[0]||(r[0]=[a(" mdi-home ",-1)])]),_:1}),n(l,null,{default:t(()=>[a(m(u.label),1)]),_:2},1024)]),_:2},1024)]),_:2},1032,["width","height"])]),_:1},8,["items"]),n(o,{height:"300",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(l,null,{default:t(()=>[a(m(e.$tr("ui.examples.below-the-list","Below the list")),1)]),_:1})]),_:1},8,["color"])]),_:1})]),_:1}),n(o,{height:"600",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(l,null,{default:t(()=>[a(m(e.$tr("ui.examples.below-the-scroll","Below the scrolling area")),1)]),_:1})]),_:1},8,["color"])]),_:1})]),_:1},8,["title"])}const Ne=b(qe,[["render",He]]),De=`<template>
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
          <FSVirtualWrap
            :items="items"
            :itemWidth="150"
            :itemHeight="90"
            :gap="10"
          >
            <template
              #item="{ item, width, height }"
            >
              <FSCard
                :width="width"
                :height="height"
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
          </FSVirtualWrap>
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
  name: "VirtualWrapNested",
  setup() {
    const items = Array.from({ length: 500 }, (_, index) => ({
      id: index.toString(),
      label: \`Item \${index}\`
    }));

    return {
      ColorEnum,
      items
    };
  }
});
<\/script>
`;pe();const{expect:g,waitFor:R}=__STORYBOOK_MODULE_TEST__,de=Array.from({length:500},(e,r)=>({id:r.toString(),label:`Item ${r}`})),v=e=>()=>w({inheritAttrs:!1,render:()=>ue(e)}),Dt={title:"Shared/Components/Virtuals/VirtualWrap",component:h,tags:["autodocs"],argTypes:{...ce([F],h)},args:{items:de,gap:10,itemWidth:150,itemHeight:90,height:400}},I={play:async({canvas:e,canvasElement:r})=>{await g(await e.findByText("Item 0")).toBeVisible(),await g(e.queryByText("Item 499")).toBeNull();const i=r.querySelector(".fs-virtual-wrap .fs-fade-out");i.scrollTop=i.scrollHeight,await R(()=>g(e.getByText("Item 499")).toBeVisible()),await g(e.queryByText("Item 0")).toBeNull()},render:e=>({props:Object.keys(e),components:{FSVirtualWrap:h,FSCard:o,FSIcon:x,FSRow:C,FSText:l},setup(){return{args:e}},template:`
      <FSVirtualWrap v-bind="args">
        <template #item="{ item, width, height }">
          <FSCard :width="width" :height="height" padding="0 12px" variant="standard">
            <FSRow align="center-left" height="fill">
              <FSIcon>mdi-home</FSIcon>
              <FSText>{{ item.label }}</FSText>
            </FSRow>
          </FSCard>
        </template>
      </FSVirtualWrap>
    `})},y={args:{items:de.slice(0,2)},render:I.render},T={render:v(xe),parameters:{controls:{disable:!0},docs:{source:{code:Ce}}}},$={render:v(_e),parameters:{controls:{disable:!0},docs:{source:{code:Ie}}}},B={render:v(Te),parameters:{controls:{disable:!0},docs:{source:{code:$e}}},play:async({canvas:e,canvasElement:r,userEvent:i})=>{const s=r.querySelector(".fs-virtual-wrap"),d=()=>[...s.querySelectorAll(".fs-virtual-wrap__container > div:not(.fs-virtual-anchor)")];await i.click(e.getByRole("button",{name:"Edit"})),await R(()=>g(O(s,d())).toBe(!0)),await i.click(e.getByRole("button",{name:"Remove"})),await R(()=>g(O(s,d())).toBe(!0))}},E={render:v(We),parameters:{controls:{disable:!0},docs:{source:{code:ke}}}},W={render:v(Ne),parameters:{controls:{disable:!0},docs:{source:{code:De}}}},k={render:v(Le),parameters:{controls:{disable:!0},docs:{source:{code:Oe}}},play:async({canvas:e,canvasElement:r,userEvent:i})=>{const s=r.querySelector(".fs-virtual-wrap .fs-fade-out");await g(e.queryByText("Item 400")).toBeNull(),await i.click(e.getByRole("button",{name:"Show item 400"})),await R(()=>g(he(e.getByText("Item 400"),s)).toBe(!0))}},Mt=["Default","FewItems","Fill","InPage","InEntityView","InFadeOut","Nested","ScrollToIndex"];var q,H,N;I.parameters={...I.parameters,docs:{...(q=I.parameters)==null?void 0:q.docs,source:{originalSource:`{
  // Seuls les items de la fenêtre visible sont rendus : au bout de la liste, le premier a disparu, le dernier est là.
  play: async ({ canvas, canvasElement }) => {
    await expect(await canvas.findByText("Item 0")).toBeVisible();
    await expect(canvas.queryByText("Item 499")).toBeNull();

    const scroller = canvasElement.querySelector(".fs-virtual-wrap .fs-fade-out") as HTMLElement;
    scroller.scrollTop = scroller.scrollHeight;

    await waitFor(() => expect(canvas.getByText("Item 499")).toBeVisible());
    await expect(canvas.queryByText("Item 0")).toBeNull();
  },
  render: (args) => ({
    props: Object.keys(args),
    components: { FSVirtualWrap, FSCard, FSIcon, FSRow, FSText },
    setup() {
      return { args };
    },
    template: \`
      <FSVirtualWrap v-bind="args">
        <template #item="{ item, width, height }">
          <FSCard :width="width" :height="height" padding="0 12px" variant="standard">
            <FSRow align="center-left" height="fill">
              <FSIcon>mdi-home</FSIcon>
              <FSText>{{ item.label }}</FSText>
            </FSRow>
          </FSCard>
        </template>
      </FSVirtualWrap>
    \`
  })
}`,...(N=(H=I.parameters)==null?void 0:H.docs)==null?void 0:N.source}}};var D,M,P;y.parameters={...y.parameters,docs:{...(D=y.parameters)==null?void 0:D.docs,source:{originalSource:`{
  args: {
    items: items.slice(0, 2)
  },
  render: Default.render
}`,...(P=(M=y.parameters)==null?void 0:M.docs)==null?void 0:P.source}}};var z,Z,j;T.parameters={...T.parameters,docs:{...(z=T.parameters)==null?void 0:z.docs,source:{originalSource:`{
  render: renderExample(VirtualWrapFill),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualWrapFillSource } } }
}`,...(j=(Z=T.parameters)==null?void 0:Z.docs)==null?void 0:j.source}}};var K,U,Y;$.parameters={...$.parameters,docs:{...(K=$.parameters)==null?void 0:K.docs,source:{originalSource:`{
  render: renderExample(VirtualWrapInPage),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualWrapInPageSource } } }
}`,...(Y=(U=$.parameters)==null?void 0:U.docs)==null?void 0:Y.source}}};var G,J,Q;B.parameters={...B.parameters,docs:{...(G=B.parameters)==null?void 0:G.docs,source:{originalSource:`{
  render: renderExample(VirtualWrapInEntityView),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualWrapInEntityViewSource } } },
  // Masquer les blocs au-dessus fait remonter la liste sans aucun scroll : elle doit rendre ce qui apparaît en bas.
  play: async ({ canvas, canvasElement, userEvent }) => {
    const list = canvasElement.querySelector(".fs-virtual-wrap") as HTMLElement;
    const items = () => [...list.querySelectorAll(".fs-virtual-wrap__container > div:not(.fs-virtual-anchor)")];

    await userEvent.click(canvas.getByRole("button", { name: "Edit" }));
    await waitFor(() => expect(rendersDownToVisibleBottom(list, items())).toBe(true));

    await userEvent.click(canvas.getByRole("button", { name: "Remove" }));
    await waitFor(() => expect(rendersDownToVisibleBottom(list, items())).toBe(true));
  }
}`,...(Q=(J=B.parameters)==null?void 0:J.docs)==null?void 0:Q.source}}};var X,ee,te;E.parameters={...E.parameters,docs:{...(X=E.parameters)==null?void 0:X.docs,source:{originalSource:`{
  render: renderExample(VirtualWrapInFadeOut),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualWrapInFadeOutSource } } }
}`,...(te=(ee=E.parameters)==null?void 0:ee.docs)==null?void 0:te.source}}};var ne,re,ie;W.parameters={...W.parameters,docs:{...(ne=W.parameters)==null?void 0:ne.docs,source:{originalSource:`{
  render: renderExample(VirtualWrapNested),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualWrapNestedSource } } }
}`,...(ie=(re=W.parameters)==null?void 0:re.docs)==null?void 0:ie.source}}};var ae,oe,le;k.parameters={...k.parameters,docs:{...(ae=k.parameters)==null?void 0:ae.docs,source:{originalSource:`{
  render: renderExample(VirtualWrapScrollToIndex),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualWrapScrollToIndexSource } } },
  // La liste défile jusqu'à la rangée de l'item.
  play: async ({ canvas, canvasElement, userEvent }) => {
    const scrollingArea = canvasElement.querySelector(".fs-virtual-wrap .fs-fade-out") as HTMLElement;
    await expect(canvas.queryByText("Item 400")).toBeNull();

    await userEvent.click(canvas.getByRole("button", { name: "Show item 400" }));

    await waitFor(() => expect(isInVisibleArea(canvas.getByText("Item 400"), scrollingArea)).toBe(true));
  }
}`,...(le=(oe=k.parameters)==null?void 0:oe.docs)==null?void 0:le.source}}};export{I as Default,y as FewItems,T as Fill,B as InEntityView,E as InFadeOut,$ as InPage,W as Nested,k as ScrollToIndex,Mt as __namedExportsOrder,Dt as default};
