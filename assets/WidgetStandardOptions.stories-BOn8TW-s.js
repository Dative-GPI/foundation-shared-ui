import{ac as S,ah as c,ai as W,ak as d,ao as F,b as i,r as p,ap as n,aq as o,A as D}from"./iframe-gJb_tfno.js";import{_ as h}from"./FSRow-INmIKFdh.js";import w from"./FSNumberField-t0p1WPbP.js";import I from"./FSSwitch-DAJCFmu9.js";import{C as N}from"./useColors-Vs2IEe9j.js";import{_ as f}from"./FSCard-BptRxQKu.js";import{F as g}from"./FSCol-CRfJNEao.js";import{_ as a}from"./FSText-BnJiFy9S.js";import"./preload-helper-Dp1pzeXC.js";import"./css-SmRiKhXQ.js";import"./useBreakpoints-DqD-EefS.js";import"./FSTextField-DHo1n3FT.js";import"./FSBaseField-BlPpywY8.js";import"./FSSpan-aX1ONj3t.js";import"./useSlots-CBOFDV7Z.js";import"./FSButton-DnvorPLM.js";import"./FSRouterLink-CFF_QY12.js";import"./FSIcon-B3gFqD9v.js";import"./VIcon-C4B1HlwY.js";import"./color-BISg-wJ0.js";import"./size-DClJ0Y2o.js";import"./attrs-MHE5gvkP.js";import"./VProgressCircular-Cb6PuPBj.js";import"./intersectionObserver-84nt5_EF.js";import"./useRules-x0QjY4Q1.js";import"./VTextField-CE881Uh_.js";import"./VField-XEOCs5z3.js";import"./index-CDgzm9bu.js";import"./transition-Cn4y-kzG.js";import"./VLabel-Csx90f7h.js";import"./VInput-wAcnv9jX.js";import"./density-idTtANSd.js";import"./loader-BQgnoBI3.js";import"./VProgressLinear-BO9FluKC.js";import"./anchor-CHd9m5zH.js";import"./rounded-NYfqmRVi.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-Cc9yRZlY.js";import"./forwardRefs-C-GTDzx5.js";import"./index-B3ZgTeAF.js";import"./VSelectionControl-Cny4pj_Z.js";import"./index-CDlFKbNm.js";const k=S({name:"FSWidgetStandardOptions",components:{FSRow:h,FSNumberField:w,FSSwitch:I},props:{widgetWidth:{type:Number,required:!0},widgetHeight:{type:Number,required:!0},hideBorders:{type:Boolean,required:!0}},emits:["update:widgetWidth","update:widgetHeight","update:hideBorders"],setup(e){return{props:e}}});function q(e,t,s,x,H,B){return F(),W(h,{align:"bottom-left",wrap:!1,gap:"16px"},{default:d(()=>[i(h,{align:"bottom-center"},{default:d(()=>[i(w,{label:e.$tr("entity.widget.width","Width"),modelValue:e.props.widgetWidth,"onUpdate:modelValue":t[0]||(t[0]=r=>e.$emit("update:widgetWidth",r))},null,8,["label","modelValue"]),i(w,{label:e.$tr("entity.widget.height","Height"),modelValue:e.props.widgetHeight,"onUpdate:modelValue":t[1]||(t[1]=r=>e.$emit("update:widgetHeight",r))},null,8,["label","modelValue"]),i(I,{class:"dialog-configure-widget-hide-borders",label:e.$tr("entity.widget.hide-borders","Hide borders"),modelValue:e.props.hideBorders,"onUpdate:modelValue":t[2]||(t[2]=r=>e.$emit("update:hideBorders",r))},null,8,["label","modelValue"])]),_:1})]),_:1})}const $=c(k,[["render",q]]),P=S({name:"WidgetStandardOptionsDefault",setup(){const e=p(300),t=p(200),s=p(!1);return{ColorEnum:N,hideBorders:s,widgetHeight:t,widgetWidth:e}}});function R(e,t,s,x,H,B){return F(),W(f,{padding:"20px",color:e.ColorEnum.Background},{default:d(()=>[i(g,{gap:"20px"},{default:d(()=>[i(a,{font:"text-h3"},{default:d(()=>[n(o(e.$tr("ui.examples.widget-configuration-options","Widget configuration options")),1)]),_:1}),i($,{widgetWidth:e.widgetWidth,"onUpdate:widgetWidth":t[0]||(t[0]=r=>e.widgetWidth=r),widgetHeight:e.widgetHeight,"onUpdate:widgetHeight":t[1]||(t[1]=r=>e.widgetHeight=r),hideBorders:e.hideBorders,"onUpdate:hideBorders":t[2]||(t[2]=r=>e.hideBorders=r)},null,8,["widgetWidth","widgetHeight","hideBorders"]),i(f,{padding:"10px"},{default:d(()=>[i(g,null,{default:d(()=>[i(a,{font:"text-button"},{default:d(()=>[n(o(e.$tr("ui.examples.current-values","Current values")),1)]),_:1}),i(a,null,{default:d(()=>[n(o(e.$tr("ui.examples.width-px","Width: {0}px",e.widgetWidth)),1)]),_:1}),i(a,null,{default:d(()=>[n(o(e.$tr("ui.examples.height-px","Height: {0}px",e.widgetHeight)),1)]),_:1}),i(a,null,{default:d(()=>[n(o(e.$tr("ui.examples.hide-borders","Hide borders: {0}",e.hideBorders.toString())),1)]),_:1})]),_:1})]),_:1})]),_:1})]),_:1},8,["color"])}const z=c(P,[["render",R]]),A=`<template>
  <FSCard
    padding="20px"
    :color="ColorEnum.Background"
  >
    <FSCol
      gap="20px"
    >
      <FSText
        font="text-h3"
      >
        {{ $tr("ui.examples.widget-configuration-options", "Widget configuration options") }}
      </FSText>
      <FSWidgetStandardOptions
        v-model:widgetWidth="widgetWidth"
        v-model:widgetHeight="widgetHeight"
        v-model:hideBorders="hideBorders"
      />
      <FSCard
        padding="10px"
      >
        <FSCol>
          <FSText
            font="text-button"
          >
            {{ $tr("ui.examples.current-values", "Current values") }}
          </FSText>
          <FSText>
            {{ $tr("ui.examples.width-px", "Width: {0}px", widgetWidth) }}
          </FSText>
          <FSText>
            {{ $tr("ui.examples.height-px", "Height: {0}px", widgetHeight) }}
          </FSText>
          <FSText>
            {{ $tr("ui.examples.hide-borders", "Hide borders: {0}", hideBorders.toString()) }}
          </FSText>
        </FSCol>
      </FSCard>
    </FSCol>
  </FSCard>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "WidgetStandardOptionsDefault",
  setup() {
    const widgetWidth = ref(300);
    const widgetHeight = ref(200);
    const hideBorders = ref(false);

    return {
      ColorEnum,
      hideBorders,
      widgetHeight,
      widgetWidth
    };
  }
});
<\/script>
`,j=S({name:"WidgetStandardOptionsInteractive",setup(){const e=p(400),t=p(300),s=p(!1);return{ColorEnum:N,hideBorders:s,widgetHeight:t,widgetWidth:e}}});function G(e,t,s,x,H,B){return F(),W(h,{gap:"20px",wrap:!1},{default:d(()=>[i(g,{gap:"12px"},{default:d(()=>[i(a,{font:"text-h3"},{default:d(()=>[n(o(e.$tr("ui.examples.widget-options","Widget options")),1)]),_:1}),i($,{widgetWidth:e.widgetWidth,"onUpdate:widgetWidth":t[0]||(t[0]=r=>e.widgetWidth=r),widgetHeight:e.widgetHeight,"onUpdate:widgetHeight":t[1]||(t[1]=r=>e.widgetHeight=r),hideBorders:e.hideBorders,"onUpdate:hideBorders":t[2]||(t[2]=r=>e.hideBorders=r)},null,8,["widgetWidth","widgetHeight","hideBorders"])]),_:1}),i(g,{gap:"12px"},{default:d(()=>[i(a,{font:"text-h3"},{default:d(()=>[n(o(e.$tr("ui.examples.widget-preview","Widget preview")),1)]),_:1}),i(f,{width:`${e.widgetWidth}px`,height:`${e.widgetHeight}px`,maxWidth:"100%",border:!e.hideBorders,color:e.ColorEnum.Primary,variant:"standard"},{default:d(()=>[i(g,{align:"center-center"},{default:d(()=>[i(a,null,{default:d(()=>[n(o(e.$tr("ui.examples.widget-size","{0} x {1}",e.widgetWidth,e.widgetHeight)),1)]),_:1})]),_:1})]),_:1},8,["width","height","border","color"])]),_:1})]),_:1})}const J=c(j,[["render",G]]),K=`<template>
  <FSRow
    gap="20px"
    :wrap="false"
  >
    <FSCol
      gap="12px"
    >
      <FSText
        font="text-h3"
      >
        {{ $tr("ui.examples.widget-options", "Widget options") }}
      </FSText>
      <FSWidgetStandardOptions
        v-model:widgetWidth="widgetWidth"
        v-model:widgetHeight="widgetHeight"
        v-model:hideBorders="hideBorders"
      />
    </FSCol>
    <FSCol
      gap="12px"
    >
      <FSText
        font="text-h3"
      >
        {{ $tr("ui.examples.widget-preview", "Widget preview") }}
      </FSText>
      <FSCard
        :width="\`\${widgetWidth}px\`"
        :height="\`\${widgetHeight}px\`"
        maxWidth="100%"
        :border="!hideBorders"
        :color="ColorEnum.Primary"
        variant="standard"
      >
        <FSCol
          align="center-center"
        >
          <FSText>
            {{ $tr("ui.examples.widget-size", "{0} x {1}", widgetWidth, widgetHeight) }}
          </FSText>
        </FSCol>
      </FSCard>
    </FSCol>
  </FSRow>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "WidgetStandardOptionsInteractive",
  setup() {
    const widgetWidth = ref(400);
    const widgetHeight = ref(300);
    const hideBorders = ref(false);

    return {
      ColorEnum,
      hideBorders,
      widgetHeight,
      widgetWidth
    };
  }
});
<\/script>
`,Ie={title:"Shared/Components/WidgetStandardOptions",component:$,tags:["autodocs"],argTypes:{widgetWidth:{control:"number",description:"Width of the widget"},widgetHeight:{control:"number",description:"Height of the widget"},hideBorders:{control:"boolean",description:"Whether to hide widget borders"},"onUpdate:widgetWidth":{action:"widgetWidth changed"},"onUpdate:widgetHeight":{action:"widgetHeight changed"},"onUpdate:hideBorders":{action:"hideBorders changed"}},args:{widgetWidth:300,widgetHeight:200,hideBorders:!1}},l={args:{}},m={render:()=>D(z),parameters:{controls:{disable:!0},docs:{source:{code:A}}}},u={render:()=>D(J),parameters:{controls:{disable:!0},docs:{source:{code:K}}}},Ne=["Playground","Default","Interactive"];var C,b,v;l.parameters={...l.parameters,docs:{...(C=l.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {}
}`,...(v=(b=l.parameters)==null?void 0:b.docs)==null?void 0:v.source}}};var T,O,y;m.parameters={...m.parameters,docs:{...(T=m.parameters)==null?void 0:T.docs,source:{originalSource:`{
  render: () => h(WidgetStandardOptionsDefault),
  parameters: { controls: { disable: true }, docs: { source: { code: WidgetStandardOptionsDefaultSource } } }
}`,...(y=(O=m.parameters)==null?void 0:O.docs)==null?void 0:y.source}}};var U,V,E;u.parameters={...u.parameters,docs:{...(U=u.parameters)==null?void 0:U.docs,source:{originalSource:`{
  render: () => h(WidgetStandardOptionsInteractive),
  parameters: { controls: { disable: true }, docs: { source: { code: WidgetStandardOptionsInteractiveSource } } }
}`,...(E=(V=u.parameters)==null?void 0:V.docs)==null?void 0:E.source}}};export{m as Default,u as Interactive,l as Playground,Ne as __namedExportsOrder,Ie as default};
