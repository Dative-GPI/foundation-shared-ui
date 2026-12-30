import{ag as v,r as W,c as x,al as b,w as ve,am as S,ao as t,as as f,b as n,aD as xe,aE as A,aq as L,ar as N,F as ye,aA as be,ax as Ce,m as Re,at as l,au as c,B as Ie,s as Ve}from"./iframe-CkBeCRg1.js";import{b as _e}from"./properties-BMq2UD_t.js";import{i as Te}from"./visibility-DMl8L1vU.js";import{_ as k}from"./FSFadeOut-DCHLZkbs.js";import{_ as w}from"./FSRow-pvQOH7xM.js";import{u as $e,a as Be,b as Ee,i as We,p as ke,R as Oe}from"./index-DTgKp1Gz.js";import{v as Ae,s as q}from"./css-BsKJOKfv.js";import{_ as m}from"./FSCard-B4zJhfCb.js";import{_ as C}from"./FSIcon-rdcTBtW6.js";import{_ as u}from"./FSText-CyKReT4f.js";import{C as O}from"./useColors-DXDGzb1e.js";import{F as z}from"./FSCol-DuxGvjN4.js";import{_ as Le,a as qe}from"./FSButtonRemove-CbxNbY24.js";import{_ as se}from"./FSEntityView-Btdf-8WQ.js";import{_ as Ne}from"./FSButton-DibsBrvU.js";import"./preload-helper-Dp1pzeXC.js";import"./useBreakpoints-BTX2vj2k.js";import"./FSRouterLink-CsvEWju6.js";import"./VProgressCircular-BU66BvjH.js";import"./color-Ct6aOhJY.js";import"./intersectionObserver-CbgPjvW6.js";import"./size-DKGPRplY.js";import"./VIcon-Ctu31ROp.js";import"./useSlots-BabiXxuS.js";import"./useTextFonts-JIGyrvfD.js";import"./FSBaseView-B9TY5V3G.js";import"./FSBreadcrumbs-DlWgEjYU.js";import"./FSSpan-DBfiF-xO.js";import"./router-CdDLp_WU.js";import"./density-CmXovJGs.js";import"./rounded-5pa_Yr3u.js";import"./VDefaultsProvider-D2oHsLKy.js";import"./FSSlideGroup-ZEHB6RxZ.js";import"./FSButtonNextIcon-CD-qBhCR.js";import"./VSlideGroup-CY3ob_ic.js";import"./index-CDns08Hh.js";import"./group-Butnmyzx.js";import"./VSlideGroupItem-XRvBNSfM.js";import"./FSImage-aOXe8exT.js";import"./FSImageUI-Dblg55ql.js";import"./FSLoader-KN3S_Lf-.js";import"./elevation-CKTqC80q.js";import"./VImg-iqPmkQz6.js";import"./transition-DIJeF4Y_.js";import"./index-Dc-Krd6_.js";import"./useImages-DC15DTlR.js";import"./composableFactory-Cf8i2qw1.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CaGxWAHu.js";import"./FSIconCard-B3EzreIO.js";import"./attrs-MHE5gvkP.js";const ze=v({name:"FSVirtualRow",components:{FSFadeOut:k,FSRow:w},props:{items:{type:Array,required:!0},itemWidth:{type:[Number,Function],required:!0},reactiveSize:{type:Boolean,required:!1,default:!1},itemKey:{type:[String,Function],required:!1,default:"id"},gap:{type:Number,required:!1,default:0},width:{type:[Array,String,Number],required:!1,default:null},bufferWidth:{type:Number,required:!1,default:50},scrollOutside:{type:Boolean,required:!1,default:!0},scrollableParentSelectors:{type:Array,required:!1,default:()=>[]}},setup(e){const i=W(null),{left:r,scrollLeft:o,refresh:a,onScroll:d,viewportLeft:s,viewportRight:h}=$e(i,[".fs-fade-out",...e.scrollableParentSelectors]),{anchor:me,anchorBox:ue,anchorStyle:ce,scrollToBox:he}=Be("horizontal"),pe=x(()=>{const p=s.value-e.bufferWidth,R=h.value+e.bufferWidth;return{absLeft:p,absRight:R}}),F=x(()=>Ee(e.items,e.itemWidth,Ae(e.gap),e.reactiveSize)),D=x(()=>{const{absLeft:p,absRight:R}=pe.value,M=r.value-o.value,{first:ge,end:Fe}=We(F.value,p-M,R-M);return ke(e.items,e.itemKey,ge,Fe,H=>({x:F.value.start(H),y:0,width:F.value.size(H),height:"100%"}))}),fe=x(()=>e.width||"hug"),we=x(()=>D.value.map(p=>({"--fs-virtual-row-item-left":q(p.x),"--fs-virtual-row-item-width":q(p.width)}))),Se=x(()=>({"--fs-virtual-row-width":q(F.value.total)}));return{props:e,anchor:me,anchorBox:ue,anchorStyle:ce,scrollToIndex:async(p,R={})=>{p<0||p>=F.value.count||await he({x:F.value.start(p),y:0,width:F.value.size(p),height:"100%",scrollMarginTop:0},R)},root:i,rootWidth:fe,renderedItems:D,itemStyles:we,containerStyle:Se,onScroll:d,refresh:a}}});function De(e,i,r,o,a,d){return ve((f(),S(w,{ref:"root",class:"fs-virtual-row",width:e.rootWidth},{default:t(()=>[n(k,{hideHorizontalOverflow:!1,hideVerticalOverflow:!0,scrollOutside:e.props.scrollOutside,height:"100%",width:"100%",onScroll:e.onScroll},{default:t(()=>[xe("div",{class:"fs-virtual-row__container",style:A(e.containerStyle)},[e.anchorBox?(f(),L("div",{key:0,ref:"anchor",class:"fs-virtual-anchor",style:A(e.anchorStyle)},null,4)):N("",!0),(f(!0),L(ye,null,be(e.renderedItems,(s,h)=>(f(),L("div",{key:s.key,class:"fs-virtual-row__item",style:A(e.itemStyles[h])},[Ce(e.$slots,"item",Re({ref_for:!0},s))],4))),128))],4)]),_:3},8,["scrollOutside","onScroll"])]),_:3},8,["width"])),[[Oe,e.refresh]])}const g=b(ze,[["render",De]]),Me=v({name:"VirtualRowFill",setup(){const e=Array.from({length:25},(r,o)=>({id:o.toString(),label:`Item ${o}`,large:o%3===0}));return{ColorEnum:O,items:e,itemWidth:r=>r.large?200:150}}});function He(e,i,r,o,a,d){return f(),S(w,{wrap:!1,gap:"16px"},{default:t(()=>[n(m,{height:"300",width:"100",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(u,null,{default:t(()=>[l(c(e.$tr("ui.examples.before-the-list","Before the list")),1)]),_:1})]),_:1},8,["color"]),n(g,{items:e.items,itemWidth:e.itemWidth,gap:10,width:"fill",height:"300",style:{"min-width":"0"}},{item:t(({item:s,width:h})=>[n(m,{width:h,height:"100%",padding:"0 12px",variant:"standard"},{default:t(()=>[n(w,{align:"center-left",height:"fill"},{default:t(()=>[n(C,null,{default:t(()=>[...i[0]||(i[0]=[l(" mdi-home ",-1)])]),_:1}),n(u,null,{default:t(()=>[l(c(s.label),1)]),_:2},1024)]),_:2},1024)]),_:2},1032,["width"])]),_:1},8,["items","itemWidth"]),n(m,{height:"300",width:"100",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(u,null,{default:t(()=>[l(c(e.$tr("ui.examples.after-the-list","After the list")),1)]),_:1})]),_:1},8,["color"])]),_:1})}const Pe=b(Me,[["render",He]]),Ze=`<template>
  <FSRow
    :wrap="false"
    gap="16px"
  >
    <FSCard
      height="300"
      width="100"
      variant="full"
      :color="ColorEnum.Light"
    >
      <FSText>
        {{ $tr("ui.examples.before-the-list", "Before the list") }}
      </FSText>
    </FSCard>
    <!-- Dans un parent en flex, la liste ne rétrécit sous la largeur de son contenu qu'avec min-width: 0. -->
    <FSVirtualRow
      :items="items"
      :itemWidth="itemWidth"
      :gap="10"
      width="fill"
      height="300"
      style="min-width: 0"
    >
      <template
        #item="{ item, width }"
      >
        <FSCard
          :width="width"
          height="100%"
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
    </FSVirtualRow>
    <FSCard
      height="300"
      width="100"
      variant="full"
      :color="ColorEnum.Light"
    >
      <FSText>
        {{ $tr("ui.examples.after-the-list", "After the list") }}
      </FSText>
    </FSCard>
  </FSRow>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "VirtualRowFill",
  setup() {
    const items = Array.from({ length: 25 }, (_, index) => ({
      id: index.toString(),
      label: \`Item \${index}\`,
      large: index % 3 === 0
    }));
    const itemWidth = (item: { large: boolean }) => item.large ? 200 : 150;

    return {
      ColorEnum,
      items,
      itemWidth
    };
  }
});
<\/script>
`,je=v({name:"VirtualRowInEntityView",setup(){const e=W(!0),i=W(!0),r=Array.from({length:500},(a,d)=>({id:d.toString(),label:`Item ${d}`,large:d%3===0}));return{ColorEnum:O,items:r,itemWidth:a=>a.large?200:150,showFirstBlock:e,showSecondBlock:i}}});function Ke(e,i,r,o,a,d){return f(),S(se,{title:e.$tr("ui.examples.mizar-cdc","MIZAR CDC"),subtitle:"93000000000000128751"},{toolbar:t(()=>[n(Le,{onClick:i[0]||(i[0]=s=>e.showFirstBlock=!e.showFirstBlock)}),n(qe,{onClick:i[1]||(i[1]=s=>e.showSecondBlock=!e.showSecondBlock)})]),default:t(()=>[n(z,{gap:"32px"},{default:t(()=>[e.showFirstBlock?(f(),S(m,{key:0,height:"600",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(u,null,{default:t(()=>[l(c(e.$tr("ui.examples.first-block","First block (Edit hides it)")),1)]),_:1})]),_:1},8,["color"])):N("",!0),e.showSecondBlock?(f(),S(m,{key:1,height:"200",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(u,null,{default:t(()=>[l(c(e.$tr("ui.examples.second-block","Second block (Remove hides it)")),1)]),_:1})]),_:1},8,["color"])):N("",!0),n(g,{items:e.items,itemWidth:e.itemWidth,gap:10,height:"300",width:"fill"},{item:t(({item:s,width:h})=>[n(m,{width:h,height:"100%",padding:"0 12px",variant:"standard"},{default:t(()=>[n(w,{align:"center-left",height:"fill"},{default:t(()=>[n(C,null,{default:t(()=>[...i[2]||(i[2]=[l(" mdi-home ",-1)])]),_:1}),n(u,null,{default:t(()=>[l(c(s.label),1)]),_:2},1024)]),_:2},1024)]),_:2},1032,["width"])]),_:1},8,["items","itemWidth"]),n(m,{height:"600",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(u,null,{default:t(()=>[l(c(e.$tr("ui.examples.below-the-list","Below the list")),1)]),_:1})]),_:1},8,["color"])]),_:1})]),_:1},8,["title"])}const Ue=b(je,[["render",Ke]]),Ye=`<template>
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
      <FSVirtualRow
        :items="items"
        :itemWidth="itemWidth"
        :gap="10"
        height="300"
        width="fill"
      >
        <template
          #item="{ item, width }"
        >
          <FSCard
            :width="width"
            height="100%"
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
      </FSVirtualRow>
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
  name: "VirtualRowInEntityView",
  setup() {
    const showFirstBlock = ref(true);
    const showSecondBlock = ref(true);

    const items = Array.from({ length: 500 }, (_, index) => ({
      id: index.toString(),
      label: \`Item \${index}\`,
      large: index % 3 === 0
    }));
    const itemWidth = (item: { large: boolean }) => item.large ? 200 : 150;

    return {
      ColorEnum,
      items,
      itemWidth,
      showFirstBlock,
      showSecondBlock
    };
  }
});
<\/script>
`,Ge=v({name:"VirtualRowInFadeOut",setup(){const e=Array.from({length:25},(r,o)=>({id:o.toString(),label:`Item ${o}`,large:o%3===0}));return{ColorEnum:O,items:e,itemWidth:r=>r.large?200:150}}});function Je(e,i,r,o,a,d){return f(),S(k,{height:"300",hideHorizontalOverflow:!1,hideVerticalOverflow:!0,scrollOutside:!1},{default:t(()=>[n(g,{items:e.items,itemWidth:e.itemWidth,gap:10,height:"100%",style:{"min-width":"fit-content"}},{item:t(({item:s,width:h})=>[n(m,{width:h,height:"100%",padding:"0 12px",variant:"standard"},{default:t(()=>[n(w,{align:"center-left",height:"fill"},{default:t(()=>[n(C,null,{default:t(()=>[...i[0]||(i[0]=[l(" mdi-home ",-1)])]),_:1}),n(u,null,{default:t(()=>[l(c(s.label),1)]),_:2},1024)]),_:2},1024)]),_:2},1032,["width"])]),_:1},8,["items","itemWidth"])]),_:1})}const Qe=b(Ge,[["render",Je]]),Xe=`<template>
  <FSFadeOut
    height="300"
    :hideHorizontalOverflow="false"
    :hideVerticalOverflow="true"
    :scrollOutside="false"
  >
    <!-- La liste prend la largeur de son contenu : c'est ce FSFadeOut qui défile, pas celui de FSVirtualRow. -->
    <FSVirtualRow
      :items="items"
      :itemWidth="itemWidth"
      :gap="10"
      height="100%"
      style="min-width: fit-content"
    >
      <template
        #item="{ item, width }"
      >
        <FSCard
          :width="width"
          height="100%"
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
    </FSVirtualRow>
  </FSFadeOut>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "VirtualRowInFadeOut",
  setup() {
    const items = Array.from({ length: 25 }, (_, index) => ({
      id: index.toString(),
      label: \`Item \${index}\`,
      large: index % 3 === 0
    }));
    const itemWidth = (item: { large: boolean }) => item.large ? 200 : 150;

    return {
      ColorEnum,
      items,
      itemWidth
    };
  }
});
<\/script>
`,et=v({name:"VirtualRowScrollToIndex",setup(){const e=W(null),i=Array.from({length:500},(a,d)=>({id:d.toString(),label:`Item ${d}`,large:d%3===0}));return{list:e,items:i,itemWidth:a=>a.large?200:150,showItem:()=>{var a;return(a=e.value)==null?void 0:a.scrollToIndex(400)}}}});function tt(e,i,r,o,a,d){return f(),S(z,{gap:"16px"},{default:t(()=>[n(Ne,{label:e.$tr("ui.examples.show-item","Show item {0}","400"),onClick:e.showItem},null,8,["label","onClick"]),n(g,{ref:"list",items:e.items,itemWidth:e.itemWidth,gap:10,width:"fill",height:"200"},{item:t(({item:s,width:h})=>[n(m,{width:h,height:"100%",padding:"0 12px",variant:"standard"},{default:t(()=>[n(w,{align:"center-left",height:"fill"},{default:t(()=>[n(C,null,{default:t(()=>[...i[0]||(i[0]=[l(" mdi-home ",-1)])]),_:1}),n(u,null,{default:t(()=>[l(c(s.label),1)]),_:2},1024)]),_:2},1024)]),_:2},1032,["width"])]),_:1},8,["items","itemWidth"])]),_:1})}const nt=b(et,[["render",tt]]),it=`<template>
  <FSCol
    gap="16px"
  >
    <FSButton
      :label="$tr('ui.examples.show-item', 'Show item {0}', '400')"
      @click="showItem"
    />
    <FSVirtualRow
      ref="list"
      :items="items"
      :itemWidth="itemWidth"
      :gap="10"
      width="fill"
      height="200"
    >
      <template
        #item="{ item, width }"
      >
        <FSCard
          :width="width"
          height="100%"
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
    </FSVirtualRow>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "VirtualRowScrollToIndex",
  setup() {
    const list = ref<{ scrollToIndex: (index: number) => Promise<void> } | null>(null);

    const items = Array.from({ length: 500 }, (_, index) => ({
      id: index.toString(),
      label: \`Item \${index}\`,
      large: index % 3 === 0
    }));
    const itemWidth = (item: { large: boolean }) => item.large ? 200 : 150;

    const showItem = () => list.value?.scrollToIndex(400);

    return {
      list,
      items,
      itemWidth,
      showItem
    };
  }
});
<\/script>
`,rt=v({name:"VirtualRowNested",setup(){const e=Array.from({length:2500},(r,o)=>({id:o.toString(),label:`Item ${o}`,large:o%3===0}));return{ColorEnum:O,items:e,itemWidth:r=>r.large?200:150}}});function ot(e,i,r,o,a,d){return f(),S(se,{title:e.$tr("ui.examples.mizar-cdc","MIZAR CDC"),subtitle:"93000000000000128751"},{default:t(()=>[n(z,{gap:"32px"},{default:t(()=>[n(m,{height:"600",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(u,null,{default:t(()=>[l(c(e.$tr("ui.examples.above-the-scroll","Above the scrolling area")),1)]),_:1})]),_:1},8,["color"]),n(k,{height:"300",hideHorizontalOverflow:!1,hideVerticalOverflow:!0,scrollOutside:!1},{default:t(()=>[n(w,{wrap:!1,gap:"32px",width:"hug",height:"100%",style:{"max-width":"none","min-width":"fit-content"}},{default:t(()=>[n(m,{height:"fill",width:"800",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(u,null,{default:t(()=>[l(c(e.$tr("ui.examples.before-the-list","Before the list")),1)]),_:1})]),_:1},8,["color"]),n(g,{items:e.items,itemWidth:e.itemWidth,gap:10,height:"100%",width:"2600",scrollOutside:!1},{item:t(({item:s,width:h})=>[n(m,{width:h,height:"100%",padding:"0 12px",variant:"standard"},{default:t(()=>[n(w,{align:"center-left",height:"fill"},{default:t(()=>[n(C,null,{default:t(()=>[...i[0]||(i[0]=[l(" mdi-home ",-1)])]),_:1}),n(u,null,{default:t(()=>[l(c(s.label),1)]),_:2},1024)]),_:2},1024)]),_:2},1032,["width"])]),_:1},8,["items","itemWidth"]),n(m,{height:"fill",width:"800",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(u,null,{default:t(()=>[l(c(e.$tr("ui.examples.after-the-list","After the list")),1)]),_:1})]),_:1},8,["color"])]),_:1})]),_:1}),n(m,{height:"600",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(u,null,{default:t(()=>[l(c(e.$tr("ui.examples.below-the-scroll","Below the scrolling area")),1)]),_:1})]),_:1},8,["color"])]),_:1})]),_:1},8,["title"])}const lt=b(rt,[["render",ot]]),at=`<template>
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
        height="300"
        :hideHorizontalOverflow="false"
        :hideVerticalOverflow="true"
        :scrollOutside="false"
      >
        <!-- FSRow plafonne à max-width: 100% : sans ce style, les blocs rétrécissent au lieu de défiler. -->
        <FSRow
          :wrap="false"
          gap="32px"
          width="hug"
          height="100%"
          style="max-width: none; min-width: fit-content"
        >
          <FSCard
            height="fill"
            width="800"
            variant="full"
            :color="ColorEnum.Light"
          >
            <FSText>
              {{ $tr("ui.examples.before-the-list", "Before the list") }}
            </FSText>
          </FSCard>
          <FSVirtualRow
            :items="items"
            :itemWidth="itemWidth"
            :gap="10"
            height="100%"
            width="2600"
            :scrollOutside="false"
          >
            <template
              #item="{ item, width }"
            >
              <FSCard
                :width="width"
                height="100%"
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
          </FSVirtualRow>
          <FSCard
            height="fill"
            width="800"
            variant="full"
            :color="ColorEnum.Light"
          >
            <FSText>
              {{ $tr("ui.examples.after-the-list", "After the list") }}
            </FSText>
          </FSCard>
        </FSRow>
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
  name: "VirtualRowNested",
  setup() {
    const items = Array.from({ length: 2500 }, (_, index) => ({
      id: index.toString(),
      label: \`Item \${index}\`,
      large: index % 3 === 0
    }));
    const itemWidth = (item: { large: boolean }) => item.large ? 200 : 150;

    return {
      ColorEnum,
      items,
      itemWidth
    };
  }
});
<\/script>
`;Ve();const{expect:y,waitFor:de}=__STORYBOOK_MODULE_TEST__,st=Array.from({length:500},(e,i)=>({id:i.toString(),label:`Item ${i}`})),I=e=>()=>v({inheritAttrs:!1,render:()=>Ie(e)}),sn={title:"Shared/Components/Virtuals/VirtualRow",component:g,tags:["autodocs"],argTypes:{..._e([w],g)},args:{items:st,itemWidth:150,gap:10,width:600,height:300}},V={play:async({canvas:e,canvasElement:i})=>{await y(await e.findByText("Item 0")).toBeVisible(),await y(e.queryByText("Item 499")).toBeNull();const r=i.querySelector(".fs-virtual-row .fs-fade-out");r.scrollLeft=r.scrollWidth,await de(()=>y(e.getByText("Item 499")).toBeVisible()),await y(e.queryByText("Item 0")).toBeNull()},render:e=>({props:Object.keys(e),components:{FSVirtualRow:g,FSCard:m,FSIcon:C,FSRow:w,FSText:u},setup(){return{args:e}},template:`
      <FSVirtualRow v-bind="args">
        <template #item="{ item, width }">
          <FSCard :width="width" height="100%" padding="0 12px" variant="standard">
            <FSRow align="center-left" height="fill">
              <FSIcon>mdi-home</FSIcon>
              <FSText>{{ item.label }}</FSText>
            </FSRow>
          </FSCard>
        </template>
      </FSVirtualRow>
    `})},_={render:I(Pe),parameters:{controls:{disable:!0},docs:{source:{code:Ze}}}},T={render:I(Ue),parameters:{controls:{disable:!0},docs:{source:{code:Ye}}}},$={render:I(Qe),parameters:{controls:{disable:!0},docs:{source:{code:Xe}}}},B={render:I(lt),parameters:{controls:{disable:!0},docs:{source:{code:at}}}},E={render:I(nt),parameters:{controls:{disable:!0},docs:{source:{code:it}}},play:async({canvas:e,canvasElement:i,userEvent:r})=>{const o=i.querySelector(".fs-virtual-row .fs-fade-out");await y(e.queryByText("Item 400")).toBeNull(),await r.click(e.getByRole("button",{name:"Show item 400"})),await de(()=>y(Te(e.getByText("Item 400"),o)).toBe(!0))}},dn=["Default","Fill","InEntityView","InFadeOut","Nested","ScrollToIndex"];var P,Z,j;V.parameters={...V.parameters,docs:{...(P=V.parameters)==null?void 0:P.docs,source:{originalSource:`{
  // Seuls les items de la fenêtre visible sont rendus : au bout de la liste, le premier a disparu, le dernier est là.
  play: async ({ canvas, canvasElement }) => {
    await expect(await canvas.findByText("Item 0")).toBeVisible();
    await expect(canvas.queryByText("Item 499")).toBeNull();

    const scroller = canvasElement.querySelector(".fs-virtual-row .fs-fade-out") as HTMLElement;
    scroller.scrollLeft = scroller.scrollWidth;

    await waitFor(() => expect(canvas.getByText("Item 499")).toBeVisible());
    await expect(canvas.queryByText("Item 0")).toBeNull();
  },
  render: (args) => ({
    props: Object.keys(args),
    components: { FSVirtualRow, FSCard, FSIcon, FSRow, FSText },
    setup() {
      return { args };
    },
    template: \`
      <FSVirtualRow v-bind="args">
        <template #item="{ item, width }">
          <FSCard :width="width" height="100%" padding="0 12px" variant="standard">
            <FSRow align="center-left" height="fill">
              <FSIcon>mdi-home</FSIcon>
              <FSText>{{ item.label }}</FSText>
            </FSRow>
          </FSCard>
        </template>
      </FSVirtualRow>
    \`
  })
}`,...(j=(Z=V.parameters)==null?void 0:Z.docs)==null?void 0:j.source}}};var K,U,Y;_.parameters={..._.parameters,docs:{...(K=_.parameters)==null?void 0:K.docs,source:{originalSource:`{
  render: renderExample(VirtualRowFill),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualRowFillSource } } }
}`,...(Y=(U=_.parameters)==null?void 0:U.docs)==null?void 0:Y.source}}};var G,J,Q;T.parameters={...T.parameters,docs:{...(G=T.parameters)==null?void 0:G.docs,source:{originalSource:`{
  render: renderExample(VirtualRowInEntityView),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualRowInEntityViewSource } } }
}`,...(Q=(J=T.parameters)==null?void 0:J.docs)==null?void 0:Q.source}}};var X,ee,te;$.parameters={...$.parameters,docs:{...(X=$.parameters)==null?void 0:X.docs,source:{originalSource:`{
  render: renderExample(VirtualRowInFadeOut),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualRowInFadeOutSource } } }
}`,...(te=(ee=$.parameters)==null?void 0:ee.docs)==null?void 0:te.source}}};var ne,ie,re;B.parameters={...B.parameters,docs:{...(ne=B.parameters)==null?void 0:ne.docs,source:{originalSource:`{
  render: renderExample(VirtualRowNested),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualRowNestedSource } } }
}`,...(re=(ie=B.parameters)==null?void 0:ie.docs)==null?void 0:re.source}}};var oe,le,ae;E.parameters={...E.parameters,docs:{...(oe=E.parameters)==null?void 0:oe.docs,source:{originalSource:`{
  render: renderExample(VirtualRowScrollToIndex),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualRowScrollToIndexSource } } },
  // La liste défile horizontalement jusqu'à l'item.
  play: async ({ canvas, canvasElement, userEvent }) => {
    const scrollingArea = canvasElement.querySelector(".fs-virtual-row .fs-fade-out") as HTMLElement;
    await expect(canvas.queryByText("Item 400")).toBeNull();

    await userEvent.click(canvas.getByRole("button", { name: "Show item 400" }));

    await waitFor(() => expect(isInVisibleArea(canvas.getByText("Item 400"), scrollingArea)).toBe(true));
  }
}`,...(ae=(le=E.parameters)==null?void 0:le.docs)==null?void 0:ae.source}}};export{V as Default,_ as Fill,T as InEntityView,$ as InFadeOut,B as Nested,E as ScrollToIndex,dn as __namedExportsOrder,sn as default};
