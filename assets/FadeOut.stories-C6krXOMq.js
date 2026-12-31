import{ah as k,am as w,at as i,an as y,ap as e,b as t,au as d,av as o,ar as p,F as l,aB as m,B as v}from"./iframe-QyqT_2C4.js";import{_ as s}from"./FSFadeOut-DspUgE_n.js";import{_ as r}from"./FSText-D3E8ajF9.js";import{_ as F}from"./FSCard-DScNKM0y.js";import{F as u}from"./FSCol-DMOCFiX8.js";import{_ as R}from"./FSRow-xJ-qW8-Z.js";import"./preload-helper-Dp1pzeXC.js";import"./useBreakpoints-DNvbRGDk.js";import"./useColors-ZRmFGePm.js";import"./css-1aRicoCy.js";import"./useSlots-DXyfLvAW.js";import"./useTextFonts-BI8h0ufG.js";import"./FSRouterLink-5sxPwtsQ.js";import"./VProgressCircular-BqwXfPEn.js";import"./color-D9QnzjdJ.js";import"./intersectionObserver-1kdTzm0k.js";import"./size-DIT7cU7l.js";const E=k({name:"FadeOutDefault"});function P(a,I,N,D,B,H){return i(),y(R,{gap:"40px"},{default:e(()=>[t(u,{width:"hug"},{default:e(()=>[t(r,{font:"text-button"},{default:e(()=>[d(o(a.$tr("ui.examples.fade-out-scrollable","Scrollable content")),1)]),_:1}),t(F,{width:"150px"},{default:e(()=>[t(s,{height:"200px"},{default:e(()=>[t(u,{padding:"4px"},{default:e(()=>[(i(),p(l,null,m(20,n=>t(r,{key:n},{default:e(()=>[d(o(a.$tr("ui.examples.item-number","Item {0}",n)),1)]),_:2},1024)),64))]),_:1})]),_:1})]),_:1})]),_:1}),t(u,{width:"hug"},{default:e(()=>[t(r,{font:"text-button"},{default:e(()=>[d(o(a.$tr("ui.examples.fade-out-mask-height","Taller mask")),1)]),_:1}),t(F,{width:"150px"},{default:e(()=>[t(s,{height:"200px",maskHeight:"128px"},{default:e(()=>[t(u,{padding:"4px"},{default:e(()=>[(i(),p(l,null,m(20,n=>t(r,{key:n},{default:e(()=>[d(o(a.$tr("ui.examples.item-number","Item {0}",n)),1)]),_:2},1024)),64))]),_:1})]),_:1})]),_:1})]),_:1}),t(u,{width:"hug"},{default:e(()=>[t(r,{font:"text-button"},{default:e(()=>[d(o(a.$tr("ui.examples.fade-out-small-content","Content smaller than the container")),1)]),_:1}),t(F,{width:"150px"},{default:e(()=>[t(s,{height:"200px"},{default:e(()=>[t(u,{padding:"4px"},{default:e(()=>[(i(),p(l,null,m(3,n=>t(r,{key:n},{default:e(()=>[d(o(a.$tr("ui.examples.item-number","Item {0}",n)),1)]),_:2},1024)),64))]),_:1})]),_:1})]),_:1})]),_:1})]),_:1})}const V=w(E,[["render",P]]),G=`<template>
  <FSRow
    gap="40px"
  >
    <FSCol
      width="hug"
    >
      <FSText
        font="text-button"
      >
        {{ $tr("ui.examples.fade-out-scrollable", "Scrollable content") }}
      </FSText>
      <FSCard
        width="150px"
      >
        <FSFadeOut
          height="200px"
        >
          <FSCol
            padding="4px"
          >
            <FSText
              v-for="index in 20"
              :key="index"
            >
              {{ $tr("ui.examples.item-number", "Item {0}", index) }}
            </FSText>
          </FSCol>
        </FSFadeOut>
      </FSCard>
    </FSCol>
    <FSCol
      width="hug"
    >
      <FSText
        font="text-button"
      >
        {{ $tr("ui.examples.fade-out-mask-height", "Taller mask") }}
      </FSText>
      <FSCard
        width="150px"
      >
        <FSFadeOut
          height="200px"
          maskHeight="128px"
        >
          <FSCol
            padding="4px"
          >
            <FSText
              v-for="index in 20"
              :key="index"
            >
              {{ $tr("ui.examples.item-number", "Item {0}", index) }}
            </FSText>
          </FSCol>
        </FSFadeOut>
      </FSCard>
    </FSCol>
    <FSCol
      width="hug"
    >
      <FSText
        font="text-button"
      >
        {{ $tr("ui.examples.fade-out-small-content", "Content smaller than the container") }}
      </FSText>
      <FSCard
        width="150px"
      >
        <FSFadeOut
          height="200px"
        >
          <FSCol
            padding="4px"
          >
            <FSText
              v-for="index in 3"
              :key="index"
            >
              {{ $tr("ui.examples.item-number", "Item {0}", index) }}
            </FSText>
          </FSCol>
        </FSFadeOut>
      </FSCard>
    </FSCol>
  </FSRow>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "FadeOutDefault"
});
<\/script>
`,L=k({name:"FadeOutNestedFadeOut"});function j(a,I,N,D,B,H){return i(),y(F,{width:"200px"},{default:e(()=>[t(s,{height:"300px"},{default:e(()=>[t(u,{padding:"8px"},{default:e(()=>[(i(),p(l,null,m(5,n=>t(r,{key:n},{default:e(()=>[d(o(a.$tr("ui.examples.outer-item-number","Outer item {0}",n)),1)]),_:2},1024)),64)),t(F,null,{default:e(()=>[t(s,{maxHeight:"150px"},{default:e(()=>[t(u,{padding:"8px"},{default:e(()=>[(i(),p(l,null,m(15,n=>t(r,{key:n},{default:e(()=>[d(o(a.$tr("ui.examples.inner-item-number","Inner item {0}",n)),1)]),_:2},1024)),64))]),_:1})]),_:1})]),_:1}),(i(),p(l,null,m(5,n=>t(r,{key:`after-${n}`},{default:e(()=>[d(o(a.$tr("ui.examples.outer-item-number","Outer item {0}",n+5)),1)]),_:2},1024)),64))]),_:1})]),_:1})]),_:1})}const q=w(L,[["render",j]]),z=`<template>
  <FSCard
    width="200px"
  >
    <FSFadeOut
      height="300px"
    >
      <FSCol
        padding="8px"
      >
        <FSText
          v-for="index in 5"
          :key="index"
        >
          {{ $tr("ui.examples.outer-item-number", "Outer item {0}", index) }}
        </FSText>
        <FSCard>
          <FSFadeOut
            maxHeight="150px"
          >
            <FSCol
              padding="8px"
            >
              <FSText
                v-for="index in 15"
                :key="index"
              >
                {{ $tr("ui.examples.inner-item-number", "Inner item {0}", index) }}
              </FSText>
            </FSCol>
          </FSFadeOut>
        </FSCard>
        <FSText
          v-for="index in 5"
          :key="\`after-\${index}\`"
        >
          {{ $tr("ui.examples.outer-item-number", "Outer item {0}", index + 5) }}
        </FSText>
      </FSCol>
    </FSFadeOut>
  </FSCard>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "FadeOutNestedFadeOut"
});
<\/script>
`,ue={title:"Shared/Components/Global/Containers/FadeOut",component:s,tags:["autodocs"],argTypes:{}},x={args:{height:"200px",width:"150px"},render:a=>({components:{FSFadeOut:s,FSText:r},setup(){return{args:a}},template:`
      <FSFadeOut
        v-bind="args"
      >
        <FSText
          v-for="index in 20"
          :key="index"
        >
          Item {{ index }}
        </FSText>
      </FSFadeOut>
    `})},S={render:()=>v(V),parameters:{controls:{disable:!0},docs:{source:{code:G}}}},c={render:()=>v(q),parameters:{controls:{disable:!0},docs:{source:{code:z}}}},ie=["Playground","Default","NestedFadeOut"];var f,h,g;x.parameters={...x.parameters,docs:{...(f=x.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    height: "200px",
    width: "150px"
  },
  render: (args) => ({
    components: { FSFadeOut, FSText },
    setup() {
      return { args };
    },
    template: \`
      <FSFadeOut
        v-bind="args"
      >
        <FSText
          v-for="index in 20"
          :key="index"
        >
          Item {{ index }}
        </FSText>
      </FSFadeOut>
    \`
  })
}`,...(g=(h=x.parameters)==null?void 0:h.docs)==null?void 0:g.source}}};var _,O,C;S.parameters={...S.parameters,docs:{...(_=S.parameters)==null?void 0:_.docs,source:{originalSource:`{
  render: () => h(FadeOutDefault),
  parameters: { controls: { disable: true }, docs: { source: { code: FadeOutDefaultSource } } }
}`,...(C=(O=S.parameters)==null?void 0:O.docs)==null?void 0:C.source}}};var b,$,T;c.parameters={...c.parameters,docs:{...(b=c.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: () => h(FadeOutNestedFadeOut),
  parameters: { controls: { disable: true }, docs: { source: { code: FadeOutNestedFadeOutSource } } }
}`,...(T=($=c.parameters)==null?void 0:$.docs)==null?void 0:T.source}}};export{S as Default,c as NestedFadeOut,x as Playground,ie as __namedExportsOrder,ue as default};
