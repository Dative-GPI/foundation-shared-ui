import{ag as k,al as w,as as i,am as y,ao as e,b as t,at as o,au as d,aq as l,F as p,aA as m,B as v}from"./iframe-B4pK-IKK.js";import{_ as s}from"./FSFadeOut-_MH2rMvq.js";import{_ as r}from"./FSText-BKQzWpfn.js";import{_ as F}from"./FSCard-Drjh_a42.js";import{F as u}from"./FSCol-BoTXoxNu.js";import{_ as R}from"./FSRow-DNH4slfy.js";import"./preload-helper-Dp1pzeXC.js";import"./useBreakpoints-CU-rq_Bp.js";import"./useColors-mqfpXsmO.js";import"./css-DJb9Hz50.js";import"./useSlots-_vXim9Ks.js";import"./useTextFonts-yUQu_fel.js";import"./FSRouterLink-MniU8QuP.js";import"./VProgressCircular-Zho1nol-.js";import"./color-CYSonI7u.js";import"./intersectionObserver-DzKo3Atn.js";import"./size-BlSHxfGZ.js";const E=k({name:"FadeOutDefault"});function P(a,I,N,D,B,H){return i(),y(R,{gap:"40px"},{default:e(()=>[t(u,{width:"hug"},{default:e(()=>[t(r,{font:"text-button"},{default:e(()=>[o(d(a.$tr("ui.examples.fade-out-scrollable","Scrollable content")),1)]),_:1}),t(F,{width:"150px"},{default:e(()=>[t(s,{height:"200px"},{default:e(()=>[t(u,{padding:"4px"},{default:e(()=>[(i(),l(p,null,m(20,n=>t(r,{key:n},{default:e(()=>[o(d(a.$tr("ui.examples.item-number","Item {0}",n)),1)]),_:2},1024)),64))]),_:1})]),_:1})]),_:1})]),_:1}),t(u,{width:"hug"},{default:e(()=>[t(r,{font:"text-button"},{default:e(()=>[o(d(a.$tr("ui.examples.fade-out-mask-height","Taller mask")),1)]),_:1}),t(F,{width:"150px"},{default:e(()=>[t(s,{height:"200px",maskHeight:"128px"},{default:e(()=>[t(u,{padding:"4px"},{default:e(()=>[(i(),l(p,null,m(20,n=>t(r,{key:n},{default:e(()=>[o(d(a.$tr("ui.examples.item-number","Item {0}",n)),1)]),_:2},1024)),64))]),_:1})]),_:1})]),_:1})]),_:1}),t(u,{width:"hug"},{default:e(()=>[t(r,{font:"text-button"},{default:e(()=>[o(d(a.$tr("ui.examples.fade-out-small-content","Content smaller than the container")),1)]),_:1}),t(F,{width:"150px"},{default:e(()=>[t(s,{height:"200px"},{default:e(()=>[t(u,{padding:"4px"},{default:e(()=>[(i(),l(p,null,m(3,n=>t(r,{key:n},{default:e(()=>[o(d(a.$tr("ui.examples.item-number","Item {0}",n)),1)]),_:2},1024)),64))]),_:1})]),_:1})]),_:1})]),_:1})]),_:1})}const V=w(E,[["render",P]]),q=`<template>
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
`,A=k({name:"FadeOutNestedFadeOut"});function G(a,I,N,D,B,H){return i(),y(F,{width:"200px"},{default:e(()=>[t(s,{height:"300px"},{default:e(()=>[t(u,{padding:"8px"},{default:e(()=>[(i(),l(p,null,m(5,n=>t(r,{key:n},{default:e(()=>[o(d(a.$tr("ui.examples.outer-item-number","Outer item {0}",n)),1)]),_:2},1024)),64)),t(F,null,{default:e(()=>[t(s,{maxHeight:"150px"},{default:e(()=>[t(u,{padding:"8px"},{default:e(()=>[(i(),l(p,null,m(15,n=>t(r,{key:n},{default:e(()=>[o(d(a.$tr("ui.examples.inner-item-number","Inner item {0}",n)),1)]),_:2},1024)),64))]),_:1})]),_:1})]),_:1}),(i(),l(p,null,m(5,n=>t(r,{key:`after-${n}`},{default:e(()=>[o(d(a.$tr("ui.examples.outer-item-number","Outer item {0}",n+5)),1)]),_:2},1024)),64))]),_:1})]),_:1})]),_:1})}const L=w(A,[["render",G]]),j=`<template>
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
    `})},S={render:()=>v(V),parameters:{controls:{disable:!0},docs:{source:{code:q}}}},c={render:()=>v(L),parameters:{controls:{disable:!0},docs:{source:{code:j}}}},ie=["Playground","Default","NestedFadeOut"];var f,h,g;x.parameters={...x.parameters,docs:{...(f=x.parameters)==null?void 0:f.docs,source:{originalSource:`{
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
