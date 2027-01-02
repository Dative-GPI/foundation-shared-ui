import{ai as V,r as g,an as $,au as f,ao as h,aq as w,b as v,at as U,B as k,s as O}from"./iframe-BNPwdpDM.js";import{F as L}from"./FSImageUI-C08dBthv.js";import{_ as q}from"./FSButton-If7Tyrs8.js";import{F as T}from"./FSCol-XFdQJ_Q2.js";import{_ as A}from"./FSVirtualCol-DgCo2lJ7.js";import"./preload-helper-Dp1pzeXC.js";import"./useEagerImages-B3jaR1SU.js";import"./FSLoader-96bOnEed.js";import"./useBreakpoints-eb6EQl02.js";import"./useColors-E_Q6oA-h.js";import"./css-Cp3D1Kes.js";import"./color-B_cOBvLL.js";import"./elevation-BRAlpqDz.js";import"./VImg-Bfop3LBs.js";import"./rounded-BrsMGifT.js";import"./transition-cS2hT4Jz.js";import"./index-Bj9wjnnV.js";import"./FSRouterLink-CAS2BZex.js";import"./FSText-DeWK1YgR.js";import"./useSlots-CDldhK88.js";import"./useTextFonts-DqeYydHx.js";import"./FSSpan-BkweY3rZ.js";import"./FSIcon-jVq2Stqv.js";import"./VIcon-0fn6ndsg.js";import"./size-CCpC8Yt6.js";import"./FSCard-DPHiPHiA.js";import"./FSRow-C7DTK866.js";import"./VProgressCircular-I90Uds2h.js";import"./intersectionObserver-DbuePb3W.js";import"./attrs-MHE5gvkP.js";import"./FSFadeOut-h6KMK7YX.js";import"./index-Bx28fFn-.js";const H=V({name:"ImageUIInVirtualList",setup(){const e=g(!1),n=g(Array.from({length:50},(p,r)=>({id:`${r+1}`,source:`/api/foundation/shared/v1/images/${r+1}/thumbnail`})));return{shown:e,images:n}}});function R(e,n,p,r,i,u){return f(),h(T,{gap:"16px"},{default:w(()=>[v(q,{label:e.$tr("ui.examples.show-images","Show images"),onClick:n[0]||(n[0]=o=>e.shown=!0)},null,8,["label"]),e.shown?(f(),h(A,{key:0,items:e.images,itemHeight:80,gap:8,height:400},{item:w(({item:o})=>[v(L,{source:o.source,width:120,height:80},null,8,["source"])]),_:1},8,["items"])):U("",!0)]),_:1})}const M=$(H,[["render",R]]),N=`<template>
  <FSCol
    gap="16px"
  >
    <FSButton
      :label="$tr('ui.examples.show-images', 'Show images')"
      @click="shown = true"
    />
    <FSVirtualCol
      v-if="shown"
      :items="images"
      :itemHeight="80"
      :gap="8"
      :height="400"
    >
      <template
        #item="{ item }"
      >
        <FSImageUI
          :source="item.source"
          :width="120"
          :height="80"
        />
      </template>
    </FSVirtualCol>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "ImageUIInVirtualList",
  setup() {
    const shown = ref(false);
    const images = ref(Array.from({ length: 50 }, (_, index) => ({
      id: \`\${index + 1}\`,
      source: \`/api/foundation/shared/v1/images/\${index + 1}/thumbnail\`
    })));

    return {
      shown,
      images
    };
  }
});
<\/script>
`;O();const{expect:s,fn:D,waitFor:x}=__STORYBOOK_MODULE_TEST__,Ie={title:"Shared/Components/ImageUI",component:L,tags:["autodocs"]},c={args:{source:"/api/foundation/shared/v1/images/1/raw",width:240,height:160}},m={args:{source:"/not-an-image.png",width:120,height:80,onError:D()},play:async({args:e})=>{await x(()=>s(e.onError).toHaveBeenCalled()),await s(e.onError).toHaveBeenCalledTimes(1)}},l={render:()=>k(M),parameters:{controls:{disable:!0},docs:{source:{code:N}}},play:async({canvas:e,canvasElement:n,userEvent:p})=>{const r=new Set,i=a=>{for(const t of a.classList)/-(enter|leave)-(from|active|to)$/.test(t)&&r.add(t)},u=a=>{for(const t of a){t.target instanceof Element&&i(t.target);for(const d of t.addedNodes)d instanceof Element&&(i(d),d.querySelectorAll("*").forEach(i))}},o=new MutationObserver(u);o.observe(n,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["class"]}),await p.click(e.getByRole("button",{name:"Show images"})),await x(()=>{const a=[...n.querySelectorAll("img")];s(a.length).toBeGreaterThan(0),s(a.every(t=>t.complete&&t.naturalWidth>0)).toBe(!0)}),u(o.takeRecords()),o.disconnect(),await s([...r]).toEqual([])}},be=["Default","LoadErrorEmitsOnce","InVirtualList"];var S,E,I;c.parameters={...c.parameters,docs:{...(S=c.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    source: "/api/foundation/shared/v1/images/1/raw",
    width: 240,
    height: 160
  }
}`,...(I=(E=c.parameters)==null?void 0:E.docs)==null?void 0:I.source}}};var b,C,_;m.parameters={...m.parameters,docs:{...(b=m.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    source: "/not-an-image.png",
    width: 120,
    height: 80,
    onError: fn()
  },
  play: async ({ args }) => {
    await waitFor(() => expect(args.onError).toHaveBeenCalled());
    await expect(args.onError).toHaveBeenCalledTimes(1);
  }
}`,...(_=(C=m.parameters)==null?void 0:C.docs)==null?void 0:_.source}}};var y,F,B;l.parameters={...l.parameters,docs:{...(y=l.parameters)==null?void 0:y.docs,source:{originalSource:`{
  render: () => h(ImageUIInVirtualList),
  parameters: { controls: { disable: true }, docs: { source: { code: ImageUIInVirtualListSource } } },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const transitionClasses = new Set<string>();
    const collect = (element: Element): void => {
      for (const name of element.classList) {
        if (/-(enter|leave)-(from|active|to)$/.test(name)) {
          transitionClasses.add(name);
        }
      }
    };
    const read = (records: MutationRecord[]): void => {
      for (const record of records) {
        if (record.target instanceof Element) {
          collect(record.target);
        }
        for (const node of record.addedNodes) {
          if (node instanceof Element) {
            collect(node);
            node.querySelectorAll("*").forEach(collect);
          }
        }
      }
    };
    const observer = new MutationObserver(read);
    observer.observe(canvasElement, { subtree: true, childList: true, attributes: true, attributeFilter: ["class"] });

    await userEvent.click(canvas.getByRole("button", { name: "Show images" }));
    await waitFor(() => {
      const images = [...canvasElement.querySelectorAll("img")];
      expect(images.length).toBeGreaterThan(0);
      expect(images.every(image => image.complete && image.naturalWidth > 0)).toBe(true);
    });
    read(observer.takeRecords());
    observer.disconnect();

    await expect([...transitionClasses]).toEqual([]);
  }
}`,...(B=(F=l.parameters)==null?void 0:F.docs)==null?void 0:B.source}}};export{c as Default,l as InVirtualList,m as LoadErrorEmitsOnce,be as __namedExportsOrder,Ie as default};
