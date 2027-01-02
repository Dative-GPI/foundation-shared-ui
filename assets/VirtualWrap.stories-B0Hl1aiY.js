import{ai as w,an as v,au as S,ao as f,aq as t,b as n,av as i,aw as d,r as H,at as O,B as Se,s as fe}from"./iframe-BNPwdpDM.js";import{b as Fe}from"./properties-BMq2UD_t.js";import{r as q,a as we}from"./visibility-lTyl-t9M.js";import{_ as g}from"./FSVirtualWrap-C61O6UIM.js";import{F}from"./FSCol-XFdQJ_Q2.js";import{_ as l}from"./FSCard-DPHiPHiA.js";import{_ as x}from"./FSIcon-jVq2Stqv.js";import{_ as C}from"./FSRow-C7DTK866.js";import{_ as o}from"./FSText-DeWK1YgR.js";import{C as T}from"./useColors-E_Q6oA-h.js";import{_ as xe,a as Ce}from"./FSButtonRemove-CyGTNReR.js";import{_ as he}from"./FSEntityView-BXP_m1Gb.js";import{_ as ge}from"./FSFadeOut-h6KMK7YX.js";import{_ as ve}from"./FSButton-If7Tyrs8.js";import"./preload-helper-Dp1pzeXC.js";import"./index-Bx28fFn-.js";import"./css-Cp3D1Kes.js";import"./useBreakpoints-eb6EQl02.js";import"./useEagerImages-B3jaR1SU.js";import"./FSRouterLink-CAS2BZex.js";import"./VProgressCircular-I90Uds2h.js";import"./color-B_cOBvLL.js";import"./intersectionObserver-DbuePb3W.js";import"./size-CCpC8Yt6.js";import"./VIcon-0fn6ndsg.js";import"./useSlots-CDldhK88.js";import"./useTextFonts-DqeYydHx.js";import"./FSBaseView-CdQK9QRp.js";import"./FSBreadcrumbs-BSvhiCRr.js";import"./FSSpan-BkweY3rZ.js";import"./router-CT941tmh.js";import"./density-DodmD8N_.js";import"./rounded-BrsMGifT.js";import"./VDefaultsProvider-BqwWm-1I.js";import"./FSSlideGroup-BjmCFoRA.js";import"./FSButtonNextIcon-DvxUUNiT.js";import"./VSlideGroup-Bx_-m0Uy.js";import"./index-u4cVXQkS.js";import"./group-BzeQckm9.js";import"./VSlideGroupItem-Bv3I-MVg.js";import"./FSImage-DW05nNj5.js";import"./FSImageUI-C08dBthv.js";import"./FSLoader-96bOnEed.js";import"./elevation-BRAlpqDz.js";import"./VImg-Bfop3LBs.js";import"./transition-cS2hT4Jz.js";import"./index-Bj9wjnnV.js";import"./useImages-BNLy8nZA.js";import"./composableFactory-C01m8vwd.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DuBWOfJp.js";import"./FSIconCard-BamSlWHW.js";import"./attrs-MHE5gvkP.js";const be=w({name:"VirtualWrapFill",setup(){const e=Array.from({length:500},(a,r)=>({id:r.toString(),label:`Item ${r}`}));return{ColorEnum:T,items:e}}});function _e(e,a,r,s,p,_){return S(),f(F,{height:"600",gap:"16px"},{default:t(()=>[n(l,{height:"100",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(o,null,{default:t(()=>[i(d(e.$tr("ui.examples.above-the-list","Above the list")),1)]),_:1})]),_:1},8,["color"]),n(g,{items:e.items,itemWidth:150,itemHeight:90,gap:10,height:"fill",style:{"min-height":"0px"}},{item:t(({item:u,width:c,height:h})=>[n(l,{width:c,height:h,padding:"0 12px",variant:"standard"},{default:t(()=>[n(C,{align:"center-left",height:"fill"},{default:t(()=>[n(x,null,{default:t(()=>[...a[0]||(a[0]=[i(" mdi-home ",-1)])]),_:1}),n(o,null,{default:t(()=>[i(d(u.label),1)]),_:2},1024)]),_:2},1024)]),_:2},1032,["width","height"])]),_:1},8,["items"])]),_:1})}const Ie=v(be,[["render",_e]]),Te=`<template>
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
`,ye=w({name:"VirtualWrapInPage",setup(){const e=Array.from({length:500},(a,r)=>({id:r.toString(),label:`Item ${r}`}));return{ColorEnum:T,items:e}}});function Be(e,a,r,s,p,_){return S(),f(F,{gap:"16px"},{default:t(()=>[n(l,{height:"600",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(o,null,{default:t(()=>[i(d(e.$tr("ui.examples.above-the-list","Above the list")),1)]),_:1})]),_:1},8,["color"]),n(g,{items:e.items,itemWidth:150,itemHeight:90,gap:10},{item:t(({item:u,width:c,height:h})=>[n(l,{width:c,height:h,padding:"0 12px",variant:"standard"},{default:t(()=>[n(C,{align:"center-left",height:"fill"},{default:t(()=>[n(x,null,{default:t(()=>[...a[0]||(a[0]=[i(" mdi-home ",-1)])]),_:1}),n(o,null,{default:t(()=>[i(d(u.label),1)]),_:2},1024)]),_:2},1024)]),_:2},1032,["width","height"])]),_:1},8,["items"]),n(l,{height:"600",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(o,null,{default:t(()=>[i(d(e.$tr("ui.examples.below-the-list","Below the list")),1)]),_:1})]),_:1},8,["color"])]),_:1})}const Ve=v(ye,[["render",Be]]),We=`<template>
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
`,Ee=w({name:"VirtualWrapInEntityView",setup(){const e=H(!0),a=H(!0),r=Array.from({length:500},(s,p)=>({id:p.toString(),label:`Item ${p}`}));return{ColorEnum:T,items:r,showFirstBlock:e,showSecondBlock:a}}});function $e(e,a,r,s,p,_){return S(),f(he,{title:e.$tr("ui.examples.mizar-cdc","MIZAR CDC"),subtitle:"93000000000000128751"},{toolbar:t(()=>[n(xe,{onClick:a[0]||(a[0]=u=>e.showFirstBlock=!e.showFirstBlock)}),n(Ce,{onClick:a[1]||(a[1]=u=>e.showSecondBlock=!e.showSecondBlock)})]),default:t(()=>[n(F,{gap:"32px"},{default:t(()=>[e.showFirstBlock?(S(),f(l,{key:0,height:"600",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(o,null,{default:t(()=>[i(d(e.$tr("ui.examples.first-block","First block (Edit hides it)")),1)]),_:1})]),_:1},8,["color"])):O("",!0),e.showSecondBlock?(S(),f(l,{key:1,height:"200",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(o,null,{default:t(()=>[i(d(e.$tr("ui.examples.second-block","Second block (Remove hides it)")),1)]),_:1})]),_:1},8,["color"])):O("",!0),n(g,{items:e.items,itemWidth:150,itemHeight:90,gap:10},{item:t(({item:u,width:c,height:h})=>[n(l,{width:c,height:h,padding:"0 12px",variant:"standard"},{default:t(()=>[n(C,{align:"center-left",height:"fill"},{default:t(()=>[n(x,null,{default:t(()=>[...a[2]||(a[2]=[i(" mdi-home ",-1)])]),_:1}),n(o,null,{default:t(()=>[i(d(u.label),1)]),_:2},1024)]),_:2},1024)]),_:2},1032,["width","height"])]),_:1},8,["items"]),n(l,{height:"600",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(o,null,{default:t(()=>[i(d(e.$tr("ui.examples.below-the-list","Below the list")),1)]),_:1})]),_:1},8,["color"])]),_:1})]),_:1},8,["title"])}const ke=v(Ee,[["render",$e]]),Ae=`<template>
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
`,Re=w({name:"VirtualWrapInFadeOut",setup(){const e=Array.from({length:500},(a,r)=>({id:r.toString(),label:`Item ${r}`}));return{ColorEnum:T,items:e}}});function Le(e,a,r,s,p,_){return S(),f(ge,{height:"500"},{default:t(()=>[n(g,{items:e.items,itemWidth:150,itemHeight:90,gap:10},{item:t(({item:u,width:c,height:h})=>[n(l,{width:c,height:h,padding:"0 12px",variant:"standard"},{default:t(()=>[n(C,{align:"center-left",height:"fill"},{default:t(()=>[n(x,null,{default:t(()=>[...a[0]||(a[0]=[i(" mdi-home ",-1)])]),_:1}),n(o,null,{default:t(()=>[i(d(u.label),1)]),_:2},1024)]),_:2},1024)]),_:2},1032,["width","height"])]),_:1},8,["items"])]),_:1})}const He=v(Re,[["render",Le]]),Oe=`<template>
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
`,qe=w({name:"VirtualWrapScrollToIndex",setup(){const e=H(null),a=Array.from({length:500},(s,p)=>({id:p.toString(),label:`Item ${p}`}));return{list:e,items:a,showItem:()=>{var s;return(s=e.value)==null?void 0:s.scrollToIndex(400)}}}});function Ne(e,a,r,s,p,_){return S(),f(F,{gap:"16px"},{default:t(()=>[n(ve,{label:e.$tr("ui.examples.show-item","Show item {0}","400"),onClick:e.showItem},null,8,["label","onClick"]),n(g,{ref:"list",items:e.items,itemWidth:150,itemHeight:90,gap:10,height:"400"},{item:t(({item:u,width:c,height:h})=>[n(l,{width:c,height:h,padding:"0 12px",variant:"standard"},{default:t(()=>[n(C,{align:"center-left",height:"fill"},{default:t(()=>[n(x,null,{default:t(()=>[...a[0]||(a[0]=[i(" mdi-home ",-1)])]),_:1}),n(o,null,{default:t(()=>[i(d(u.label),1)]),_:2},1024)]),_:2},1024)]),_:2},1032,["width","height"])]),_:1},8,["items"])]),_:1})}const De=v(qe,[["render",Ne]]),Me=`<template>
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
`,Pe=w({name:"VirtualWrapNested",setup(){const e=Array.from({length:500},(a,r)=>({id:r.toString(),label:`Item ${r}`}));return{ColorEnum:T,items:e}}});function je(e,a,r,s,p,_){return S(),f(he,{title:e.$tr("ui.examples.mizar-cdc","MIZAR CDC"),subtitle:"93000000000000128751"},{default:t(()=>[n(F,{gap:"32px"},{default:t(()=>[n(l,{height:"600",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(o,null,{default:t(()=>[i(d(e.$tr("ui.examples.above-the-scroll","Above the scrolling area")),1)]),_:1})]),_:1},8,["color"]),n(ge,{height:"800"},{default:t(()=>[n(F,{gap:"32px"},{default:t(()=>[n(l,{height:"300",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(o,null,{default:t(()=>[i(d(e.$tr("ui.examples.above-the-list","Above the list")),1)]),_:1})]),_:1},8,["color"]),n(g,{items:e.items,itemWidth:150,itemHeight:90,gap:10},{item:t(({item:u,width:c,height:h})=>[n(l,{width:c,height:h,padding:"0 12px",variant:"standard"},{default:t(()=>[n(C,{align:"center-left",height:"fill"},{default:t(()=>[n(x,null,{default:t(()=>[...a[0]||(a[0]=[i(" mdi-home ",-1)])]),_:1}),n(o,null,{default:t(()=>[i(d(u.label),1)]),_:2},1024)]),_:2},1024)]),_:2},1032,["width","height"])]),_:1},8,["items"]),n(l,{height:"300",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(o,null,{default:t(()=>[i(d(e.$tr("ui.examples.below-the-list","Below the list")),1)]),_:1})]),_:1},8,["color"])]),_:1})]),_:1}),n(l,{height:"600",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(o,null,{default:t(()=>[i(d(e.$tr("ui.examples.below-the-scroll","Below the scrolling area")),1)]),_:1})]),_:1},8,["color"])]),_:1})]),_:1},8,["title"])}const Ue=v(Pe,[["render",je]]),ze=`<template>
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
`;fe();const{expect:m,fn:N,waitFor:R}=__STORYBOOK_MODULE_TEST__,L=Array.from({length:500},(e,a)=>({id:a.toString(),label:`Item ${a}`})),b=e=>()=>w({inheritAttrs:!1,render:()=>Se(e)}),zt={title:"Shared/Components/Virtuals/VirtualWrap",component:g,tags:["autodocs"],argTypes:{...Fe([F],g)},args:{items:L,gap:10,itemWidth:150,itemHeight:90,height:400}},I={play:async({canvas:e,canvasElement:a})=>{await m(await e.findByText("Item 0")).toBeVisible(),await m(e.queryByText("Item 499")).toBeNull();const r=a.querySelector(".fs-virtual-wrap .fs-fade-out");r.scrollTop=r.scrollHeight,await R(()=>m(e.getByText("Item 499")).toBeVisible()),await m(e.queryByText("Item 0")).toBeNull()},render:e=>({props:Object.keys(e),components:{FSVirtualWrap:g,FSCard:l,FSIcon:x,FSRow:C,FSText:o},setup(){return{args:e}},template:`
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
    `})},y={args:{items:L.map((e,a)=>a>1&&a<6?null:e),"onUpdate:range":N(),"onClick:item":N()},play:async({canvas:e,args:a,userEvent:r})=>{await m(await e.findByText("Item 6")).toBeVisible(),await m(e.getAllByText("Waiting")).toHaveLength(4),await m(a["onUpdate:range"]).toHaveBeenLastCalledWith(m.objectContaining({first:0})),await r.click(e.getAllByText("Waiting")[0]),await m(a["onClick:item"]).not.toHaveBeenCalled(),await r.click(e.getByText("Item 6")),await m(a["onClick:item"]).toHaveBeenCalledTimes(1),await m(a["onClick:item"]).toHaveBeenCalledWith(L[6],m.any(MouseEvent))},render:e=>({props:Object.keys(e),components:{FSVirtualWrap:g,FSText:o},setup(){return{args:e}},template:`
      <FSVirtualWrap v-bind="args">
        <template #item="{ item }">
          <FSText>{{ item.label }}</FSText>
        </template>
        <template #placeholder>
          <FSText>Waiting</FSText>
        </template>
      </FSVirtualWrap>
    `})},B={args:{items:L.slice(0,2)},render:I.render},V={render:b(Ie),parameters:{controls:{disable:!0},docs:{source:{code:Te}}}},W={render:b(Ve),parameters:{controls:{disable:!0},docs:{source:{code:We}}}},E={render:b(ke),parameters:{controls:{disable:!0},docs:{source:{code:Ae}}},play:async({canvas:e,canvasElement:a,userEvent:r})=>{const s=a.querySelector(".fs-virtual-wrap"),p=()=>[...s.querySelectorAll(".fs-virtual-wrap__container > div:not(.fs-virtual-anchor)")];await r.click(e.getByRole("button",{name:"Edit"})),await R(()=>m(q(s,p())).toBe(!0)),await r.click(e.getByRole("button",{name:"Remove"})),await R(()=>m(q(s,p())).toBe(!0))}},$={render:b(He),parameters:{controls:{disable:!0},docs:{source:{code:Oe}}}},k={render:b(Ue),parameters:{controls:{disable:!0},docs:{source:{code:ze}}}},A={render:b(De),parameters:{controls:{disable:!0},docs:{source:{code:Me}}},play:async({canvas:e,canvasElement:a,userEvent:r})=>{const s=a.querySelector(".fs-virtual-wrap .fs-fade-out");await m(e.queryByText("Item 400")).toBeNull(),await r.click(e.getByRole("button",{name:"Show item 400"})),await R(()=>m(we(e.getByText("Item 400"),s)).toBe(!0))}},Zt=["Default","ItemsNotReceived","FewItems","Fill","InPage","InEntityView","InFadeOut","Nested","ScrollToIndex"];var D,M,P;I.parameters={...I.parameters,docs:{...(D=I.parameters)==null?void 0:D.docs,source:{originalSource:`{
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
}`,...(P=(M=I.parameters)==null?void 0:M.docs)==null?void 0:P.source}}};var j,U,z;y.parameters={...y.parameters,docs:{...(j=y.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    items: items.map((item, index) => index > 1 && index < 6 ? null : item),
    "onUpdate:range": fn(),
    "onClick:item": fn()
  },
  play: async ({ canvas, args, userEvent }) => {
    await expect(await canvas.findByText("Item 6")).toBeVisible();
    await expect(canvas.getAllByText("Waiting")).toHaveLength(4);
    await expect(args["onUpdate:range"]).toHaveBeenLastCalledWith(expect.objectContaining({ first: 0 }));

    await userEvent.click(canvas.getAllByText("Waiting")[0]);
    await expect(args["onClick:item"]).not.toHaveBeenCalled();
    await userEvent.click(canvas.getByText("Item 6"));
    await expect(args["onClick:item"]).toHaveBeenCalledTimes(1);
    await expect(args["onClick:item"]).toHaveBeenCalledWith(items[6], expect.any(MouseEvent));
  },
  render: (args) => ({
    props: Object.keys(args),
    components: { FSVirtualWrap, FSText },
    setup() {
      return { args };
    },
    template: \`
      <FSVirtualWrap v-bind="args">
        <template #item="{ item }">
          <FSText>{{ item.label }}</FSText>
        </template>
        <template #placeholder>
          <FSText>Waiting</FSText>
        </template>
      </FSVirtualWrap>
    \`
  })
}`,...(z=(U=y.parameters)==null?void 0:U.docs)==null?void 0:z.source}}};var Z,K,Y;B.parameters={...B.parameters,docs:{...(Z=B.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  args: {
    items: items.slice(0, 2)
  },
  render: Default.render
}`,...(Y=(K=B.parameters)==null?void 0:K.docs)==null?void 0:Y.source}}};var G,J,Q;V.parameters={...V.parameters,docs:{...(G=V.parameters)==null?void 0:G.docs,source:{originalSource:`{
  render: renderExample(VirtualWrapFill),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualWrapFillSource } } }
}`,...(Q=(J=V.parameters)==null?void 0:J.docs)==null?void 0:Q.source}}};var X,ee,te;W.parameters={...W.parameters,docs:{...(X=W.parameters)==null?void 0:X.docs,source:{originalSource:`{
  render: renderExample(VirtualWrapInPage),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualWrapInPageSource } } }
}`,...(te=(ee=W.parameters)==null?void 0:ee.docs)==null?void 0:te.source}}};var ne,ae,re;E.parameters={...E.parameters,docs:{...(ne=E.parameters)==null?void 0:ne.docs,source:{originalSource:`{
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
}`,...(re=(ae=E.parameters)==null?void 0:ae.docs)==null?void 0:re.source}}};var ie,oe,le;$.parameters={...$.parameters,docs:{...(ie=$.parameters)==null?void 0:ie.docs,source:{originalSource:`{
  render: renderExample(VirtualWrapInFadeOut),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualWrapInFadeOutSource } } }
}`,...(le=(oe=$.parameters)==null?void 0:oe.docs)==null?void 0:le.source}}};var se,me,de;k.parameters={...k.parameters,docs:{...(se=k.parameters)==null?void 0:se.docs,source:{originalSource:`{
  render: renderExample(VirtualWrapNested),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualWrapNestedSource } } }
}`,...(de=(me=k.parameters)==null?void 0:me.docs)==null?void 0:de.source}}};var pe,ue,ce;A.parameters={...A.parameters,docs:{...(pe=A.parameters)==null?void 0:pe.docs,source:{originalSource:`{
  render: renderExample(VirtualWrapScrollToIndex),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualWrapScrollToIndexSource } } },
  // La liste défile jusqu'à la rangée de l'item.
  play: async ({ canvas, canvasElement, userEvent }) => {
    const scrollingArea = canvasElement.querySelector(".fs-virtual-wrap .fs-fade-out") as HTMLElement;
    await expect(canvas.queryByText("Item 400")).toBeNull();

    await userEvent.click(canvas.getByRole("button", { name: "Show item 400" }));

    await waitFor(() => expect(isInVisibleArea(canvas.getByText("Item 400"), scrollingArea)).toBe(true));
  }
}`,...(ce=(ue=A.parameters)==null?void 0:ue.docs)==null?void 0:ce.source}}};export{I as Default,B as FewItems,V as Fill,E as InEntityView,$ as InFadeOut,W as InPage,y as ItemsNotReceived,k as Nested,A as ScrollToIndex,Zt as __namedExportsOrder,zt as default};
