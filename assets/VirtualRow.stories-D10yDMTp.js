import{ai as x,r as W,c as S,an as b,w as ve,ao as g,aq as t,au as f,b as n,aF as xe,aG as A,as as L,at as N,F as ye,aC as be,az as Ce,m as Re,av as l,aw as h,B as Ie,s as Ve}from"./iframe-BZsqeLBb.js";import{b as _e}from"./properties-BMq2UD_t.js";import{a as Te}from"./visibility-CjtIRHNt.js";import{_ as k}from"./FSFadeOut-B8tReZZ5.js";import{_ as w}from"./FSRow-vPS4VLa_.js";import{u as $e,a as Be,b as Ee,i as We,p as ke,R as Oe}from"./index-DpjP9EpE.js";import{v as Ae,s as q}from"./css-BAeeQ7f6.js";import{p as Le}from"./useEagerImages-av7ABuOg.js";import{_ as m}from"./FSCard-CncrDUIk.js";import{_ as C}from"./FSIcon-DWZ01_in.js";import{_ as u}from"./FSText-DdvOEDfn.js";import{C as O}from"./useColors-DeJ_VLVt.js";import{F as z}from"./FSCol-8MuK0pJp.js";import{_ as qe,a as Ne}from"./FSButtonRemove-DLKM16vT.js";import{_ as se}from"./FSEntityView-BTiyXxdl.js";import{_ as ze}from"./FSButton-2XzYpCLq.js";import"./preload-helper-Dp1pzeXC.js";import"./useBreakpoints-Bqv-NghI.js";import"./FSRouterLink-CMJTjIuI.js";import"./VProgressCircular-D8NyXSEG.js";import"./color-BCnpn5Lp.js";import"./intersectionObserver-jHE1q2RO.js";import"./size-CEsXzqhL.js";import"./VIcon-Ca1xMDHy.js";import"./useSlots-DHV7VP0K.js";import"./useTextFonts-BkQTNUH_.js";import"./FSBaseView-vV77jBBN.js";import"./FSBreadcrumbs-veGeywOa.js";import"./FSSpan-DTzyEGSz.js";import"./router-B8xzW6ez.js";import"./density-C-i1mD14.js";import"./rounded-CFzkBKl-.js";import"./VDefaultsProvider-D4zO_1do.js";import"./FSSlideGroup-CfcnLteQ.js";import"./FSButtonNextIcon-DTh2JNMQ.js";import"./VSlideGroup-3QKz2dsJ.js";import"./index-CcIoK1Hz.js";import"./group-Demk1ZbX.js";import"./VSlideGroupItem-B71HIYuE.js";import"./FSImage-DBzHUe-e.js";import"./FSImageUI-CuY6qEyF.js";import"./FSLoader-BpOhitlN.js";import"./elevation-Bw2bGvmO.js";import"./VImg-BIJCW5vd.js";import"./transition-C0CBrYGi.js";import"./index-CZwCX5d2.js";import"./useImages-CtnURD3T.js";import"./composableFactory-BIR6QH2K.js";import"./base-CmdGny12.js";import"./useAppAuthToken-tkfzcn-n.js";import"./FSIconCard-BCYeGhEa.js";import"./attrs-MHE5gvkP.js";const De=x({name:"FSVirtualRow",components:{FSFadeOut:k,FSRow:w},props:{items:{type:Array,required:!0},itemWidth:{type:[Number,Function],required:!0},reactiveSize:{type:Boolean,required:!1,default:!1},itemKey:{type:[String,Function],required:!1,default:"id"},gap:{type:Number,required:!1,default:0},width:{type:[Array,String,Number],required:!1,default:null},bufferWidth:{type:Number,required:!1,default:50},scrollOutside:{type:Boolean,required:!1,default:!0},scrollableParentSelectors:{type:Array,required:!1,default:()=>[]}},setup(e){Le();const i=W(null),{left:r,scrollLeft:o,refresh:a,onScroll:d,viewportLeft:s,viewportRight:p}=$e(i,[".fs-fade-out",...e.scrollableParentSelectors]),{anchor:me,anchorBox:ue,anchorStyle:ce,scrollToBox:he}=Be("horizontal"),pe=S(()=>{const c=s.value-e.bufferWidth,R=p.value+e.bufferWidth;return{absLeft:c,absRight:R}}),v=S(()=>Ee(e.items,e.itemWidth,Ae(e.gap),e.reactiveSize)),D=S(()=>{const{absLeft:c,absRight:R}=pe.value,H=r.value-o.value;return We(v.value,c-H,R-H)}),fe=S(()=>D.value.first),we=S(()=>D.value.end),M=S(()=>ke(e.items,e.itemKey,fe.value,we.value,c=>({x:v.value.start(c),y:0,width:v.value.size(c),height:"100%"}))),Se=S(()=>e.width||"hug"),ge=S(()=>M.value.map(c=>({"--fs-virtual-row-item-left":q(c.x),"--fs-virtual-row-item-width":q(c.width)}))),Fe=S(()=>({"--fs-virtual-row-width":q(v.value.total)}));return{props:e,anchor:me,anchorBox:ue,anchorStyle:ce,scrollToIndex:async(c,R={})=>{c<0||c>=v.value.count||await he({x:v.value.start(c),y:0,width:v.value.size(c),height:"100%",scrollMarginTop:0},R)},root:i,rootWidth:Se,renderedItems:M,itemStyles:ge,containerStyle:Fe,onScroll:d,refresh:a}}});function Me(e,i,r,o,a,d){return ve((f(),g(w,{ref:"root",class:"fs-virtual-row",width:e.rootWidth},{default:t(()=>[n(k,{hideHorizontalOverflow:!1,hideVerticalOverflow:!0,scrollOutside:e.props.scrollOutside,height:"100%",width:"100%",onScroll:e.onScroll},{default:t(()=>[xe("div",{class:"fs-virtual-row__container",style:A(e.containerStyle)},[e.anchorBox?(f(),L("div",{key:0,ref:"anchor",class:"fs-virtual-anchor",style:A(e.anchorStyle)},null,4)):N("",!0),(f(!0),L(ye,null,be(e.renderedItems,(s,p)=>(f(),L("div",{key:s.key,class:"fs-virtual-row__item",style:A(e.itemStyles[p])},[Ce(e.$slots,"item",Re({ref_for:!0},s))],4))),128))],4)]),_:3},8,["scrollOutside","onScroll"])]),_:3},8,["width"])),[[Oe,e.refresh]])}const F=b(De,[["render",Me]]),He=x({name:"VirtualRowFill",setup(){const e=Array.from({length:25},(r,o)=>({id:o.toString(),label:`Item ${o}`,large:o%3===0}));return{ColorEnum:O,items:e,itemWidth:r=>r.large?200:150}}});function Pe(e,i,r,o,a,d){return f(),g(w,{wrap:!1,gap:"16px"},{default:t(()=>[n(m,{height:"300",width:"100",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(u,null,{default:t(()=>[l(h(e.$tr("ui.examples.before-the-list","Before the list")),1)]),_:1})]),_:1},8,["color"]),n(F,{items:e.items,itemWidth:e.itemWidth,gap:10,width:"fill",height:"300",style:{"min-width":"0"}},{item:t(({item:s,width:p})=>[n(m,{width:p,height:"100%",padding:"0 12px",variant:"standard"},{default:t(()=>[n(w,{align:"center-left",height:"fill"},{default:t(()=>[n(C,null,{default:t(()=>[...i[0]||(i[0]=[l(" mdi-home ",-1)])]),_:1}),n(u,null,{default:t(()=>[l(h(s.label),1)]),_:2},1024)]),_:2},1024)]),_:2},1032,["width"])]),_:1},8,["items","itemWidth"]),n(m,{height:"300",width:"100",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(u,null,{default:t(()=>[l(h(e.$tr("ui.examples.after-the-list","After the list")),1)]),_:1})]),_:1},8,["color"])]),_:1})}const Ze=b(He,[["render",Pe]]),je=`<template>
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
`,Ke=x({name:"VirtualRowInEntityView",setup(){const e=W(!0),i=W(!0),r=Array.from({length:500},(a,d)=>({id:d.toString(),label:`Item ${d}`,large:d%3===0}));return{ColorEnum:O,items:r,itemWidth:a=>a.large?200:150,showFirstBlock:e,showSecondBlock:i}}});function Ge(e,i,r,o,a,d){return f(),g(se,{title:e.$tr("ui.examples.mizar-cdc","MIZAR CDC"),subtitle:"93000000000000128751"},{toolbar:t(()=>[n(qe,{onClick:i[0]||(i[0]=s=>e.showFirstBlock=!e.showFirstBlock)}),n(Ne,{onClick:i[1]||(i[1]=s=>e.showSecondBlock=!e.showSecondBlock)})]),default:t(()=>[n(z,{gap:"32px"},{default:t(()=>[e.showFirstBlock?(f(),g(m,{key:0,height:"600",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(u,null,{default:t(()=>[l(h(e.$tr("ui.examples.first-block","First block (Edit hides it)")),1)]),_:1})]),_:1},8,["color"])):N("",!0),e.showSecondBlock?(f(),g(m,{key:1,height:"200",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(u,null,{default:t(()=>[l(h(e.$tr("ui.examples.second-block","Second block (Remove hides it)")),1)]),_:1})]),_:1},8,["color"])):N("",!0),n(F,{items:e.items,itemWidth:e.itemWidth,gap:10,height:"300",width:"fill"},{item:t(({item:s,width:p})=>[n(m,{width:p,height:"100%",padding:"0 12px",variant:"standard"},{default:t(()=>[n(w,{align:"center-left",height:"fill"},{default:t(()=>[n(C,null,{default:t(()=>[...i[2]||(i[2]=[l(" mdi-home ",-1)])]),_:1}),n(u,null,{default:t(()=>[l(h(s.label),1)]),_:2},1024)]),_:2},1024)]),_:2},1032,["width"])]),_:1},8,["items","itemWidth"]),n(m,{height:"600",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(u,null,{default:t(()=>[l(h(e.$tr("ui.examples.below-the-list","Below the list")),1)]),_:1})]),_:1},8,["color"])]),_:1})]),_:1},8,["title"])}const Ue=b(Ke,[["render",Ge]]),Ye=`<template>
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
`,Je=x({name:"VirtualRowInFadeOut",setup(){const e=Array.from({length:25},(r,o)=>({id:o.toString(),label:`Item ${o}`,large:o%3===0}));return{ColorEnum:O,items:e,itemWidth:r=>r.large?200:150}}});function Qe(e,i,r,o,a,d){return f(),g(k,{height:"300",hideHorizontalOverflow:!1,hideVerticalOverflow:!0,scrollOutside:!1},{default:t(()=>[n(F,{items:e.items,itemWidth:e.itemWidth,gap:10,height:"100%",style:{"min-width":"fit-content"}},{item:t(({item:s,width:p})=>[n(m,{width:p,height:"100%",padding:"0 12px",variant:"standard"},{default:t(()=>[n(w,{align:"center-left",height:"fill"},{default:t(()=>[n(C,null,{default:t(()=>[...i[0]||(i[0]=[l(" mdi-home ",-1)])]),_:1}),n(u,null,{default:t(()=>[l(h(s.label),1)]),_:2},1024)]),_:2},1024)]),_:2},1032,["width"])]),_:1},8,["items","itemWidth"])]),_:1})}const Xe=b(Je,[["render",Qe]]),et=`<template>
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
`,tt=x({name:"VirtualRowScrollToIndex",setup(){const e=W(null),i=Array.from({length:500},(a,d)=>({id:d.toString(),label:`Item ${d}`,large:d%3===0}));return{list:e,items:i,itemWidth:a=>a.large?200:150,showItem:()=>{var a;return(a=e.value)==null?void 0:a.scrollToIndex(400)}}}});function nt(e,i,r,o,a,d){return f(),g(z,{gap:"16px"},{default:t(()=>[n(ze,{label:e.$tr("ui.examples.show-item","Show item {0}","400"),onClick:e.showItem},null,8,["label","onClick"]),n(F,{ref:"list",items:e.items,itemWidth:e.itemWidth,gap:10,width:"fill",height:"200"},{item:t(({item:s,width:p})=>[n(m,{width:p,height:"100%",padding:"0 12px",variant:"standard"},{default:t(()=>[n(w,{align:"center-left",height:"fill"},{default:t(()=>[n(C,null,{default:t(()=>[...i[0]||(i[0]=[l(" mdi-home ",-1)])]),_:1}),n(u,null,{default:t(()=>[l(h(s.label),1)]),_:2},1024)]),_:2},1024)]),_:2},1032,["width"])]),_:1},8,["items","itemWidth"])]),_:1})}const it=b(tt,[["render",nt]]),rt=`<template>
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
`,ot=x({name:"VirtualRowNested",setup(){const e=Array.from({length:2500},(r,o)=>({id:o.toString(),label:`Item ${o}`,large:o%3===0}));return{ColorEnum:O,items:e,itemWidth:r=>r.large?200:150}}});function lt(e,i,r,o,a,d){return f(),g(se,{title:e.$tr("ui.examples.mizar-cdc","MIZAR CDC"),subtitle:"93000000000000128751"},{default:t(()=>[n(z,{gap:"32px"},{default:t(()=>[n(m,{height:"600",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(u,null,{default:t(()=>[l(h(e.$tr("ui.examples.above-the-scroll","Above the scrolling area")),1)]),_:1})]),_:1},8,["color"]),n(k,{height:"300",hideHorizontalOverflow:!1,hideVerticalOverflow:!0,scrollOutside:!1},{default:t(()=>[n(w,{wrap:!1,gap:"32px",width:"hug",height:"100%",style:{"max-width":"none","min-width":"fit-content"}},{default:t(()=>[n(m,{height:"fill",width:"800",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(u,null,{default:t(()=>[l(h(e.$tr("ui.examples.before-the-list","Before the list")),1)]),_:1})]),_:1},8,["color"]),n(F,{items:e.items,itemWidth:e.itemWidth,gap:10,height:"100%",width:"2600",scrollOutside:!1},{item:t(({item:s,width:p})=>[n(m,{width:p,height:"100%",padding:"0 12px",variant:"standard"},{default:t(()=>[n(w,{align:"center-left",height:"fill"},{default:t(()=>[n(C,null,{default:t(()=>[...i[0]||(i[0]=[l(" mdi-home ",-1)])]),_:1}),n(u,null,{default:t(()=>[l(h(s.label),1)]),_:2},1024)]),_:2},1024)]),_:2},1032,["width"])]),_:1},8,["items","itemWidth"]),n(m,{height:"fill",width:"800",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(u,null,{default:t(()=>[l(h(e.$tr("ui.examples.after-the-list","After the list")),1)]),_:1})]),_:1},8,["color"])]),_:1})]),_:1}),n(m,{height:"600",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:t(()=>[n(u,null,{default:t(()=>[l(h(e.$tr("ui.examples.below-the-scroll","Below the scrolling area")),1)]),_:1})]),_:1},8,["color"])]),_:1})]),_:1},8,["title"])}const at=b(ot,[["render",lt]]),st=`<template>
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
`;Ve();const{expect:y,waitFor:de}=__STORYBOOK_MODULE_TEST__,dt=Array.from({length:500},(e,i)=>({id:i.toString(),label:`Item ${i}`})),I=e=>()=>x({inheritAttrs:!1,render:()=>Ie(e)}),mn={title:"Shared/Components/Virtuals/VirtualRow",component:F,tags:["autodocs"],argTypes:{..._e([w],F)},args:{items:dt,itemWidth:150,gap:10,width:600,height:300}},V={play:async({canvas:e,canvasElement:i})=>{await y(await e.findByText("Item 0")).toBeVisible(),await y(e.queryByText("Item 499")).toBeNull();const r=i.querySelector(".fs-virtual-row .fs-fade-out");r.scrollLeft=r.scrollWidth,await de(()=>y(e.getByText("Item 499")).toBeVisible()),await y(e.queryByText("Item 0")).toBeNull()},render:e=>({props:Object.keys(e),components:{FSVirtualRow:F,FSCard:m,FSIcon:C,FSRow:w,FSText:u},setup(){return{args:e}},template:`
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
    `})},_={render:I(Ze),parameters:{controls:{disable:!0},docs:{source:{code:je}}}},T={render:I(Ue),parameters:{controls:{disable:!0},docs:{source:{code:Ye}}}},$={render:I(Xe),parameters:{controls:{disable:!0},docs:{source:{code:et}}}},B={render:I(at),parameters:{controls:{disable:!0},docs:{source:{code:st}}}},E={render:I(it),parameters:{controls:{disable:!0},docs:{source:{code:rt}}},play:async({canvas:e,canvasElement:i,userEvent:r})=>{const o=i.querySelector(".fs-virtual-row .fs-fade-out");await y(e.queryByText("Item 400")).toBeNull(),await r.click(e.getByRole("button",{name:"Show item 400"})),await de(()=>y(Te(e.getByText("Item 400"),o)).toBe(!0))}},un=["Default","Fill","InEntityView","InFadeOut","Nested","ScrollToIndex"];var P,Z,j;V.parameters={...V.parameters,docs:{...(P=V.parameters)==null?void 0:P.docs,source:{originalSource:`{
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
}`,...(j=(Z=V.parameters)==null?void 0:Z.docs)==null?void 0:j.source}}};var K,G,U;_.parameters={..._.parameters,docs:{...(K=_.parameters)==null?void 0:K.docs,source:{originalSource:`{
  render: renderExample(VirtualRowFill),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualRowFillSource } } }
}`,...(U=(G=_.parameters)==null?void 0:G.docs)==null?void 0:U.source}}};var Y,J,Q;T.parameters={...T.parameters,docs:{...(Y=T.parameters)==null?void 0:Y.docs,source:{originalSource:`{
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
}`,...(ae=(le=E.parameters)==null?void 0:le.docs)==null?void 0:ae.source}}};export{V as Default,_ as Fill,T as InEntityView,$ as InFadeOut,B as Nested,E as ScrollToIndex,un as __namedExportsOrder,mn as default};
