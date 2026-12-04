import{af as b,ag as v,ah as x,aj as l,an as B,ao as S,b as n,r as i}from"./iframe-Mi2eNX2m.js";import{F as a}from"./FSRow-DwHOXwQy.js";import y from"./FSNumberField-BJVho2aT.js";import H from"./FSSwitch-Bv8Jz4PE.js";import"./preload-helper-Dp1pzeXC.js";import"./css-CPtEQI-m.js";import"./useBreakpoints-C_woxSra.js";import"./FSTextField-D4hvv6fX.js";import"./FSBaseField-hVnOEn1q.js";import"./FSSpan-BB0fkNzc.js";import"./useSlots-SJVUhN_d.js";import"./FSCol-BOD_w1bJ.js";import"./useColors-ID7wYEyi.js";import"./FSButton-AWxWEMZe.js";import"./FSRouterLink-rgKTqnzA.js";import"./FSText-nAnQandJ.js";import"./FSIcon-y6WkFsx5.js";import"./VIcon-CALWg0qU.js";import"./color-D0eHgHfR.js";import"./size-Me_OVGVz.js";import"./FSCard-Bi3yHnRH.js";import"./VProgressCircular-BxvNHW1P.js";import"./intersectionObserver-CjPH3Pov.js";import"./useRules-C18I3UL8.js";import"./VTextField--2PEycw0.js";import"./VField-J2ehurFp.js";import"./index-DzpMdIL-.js";import"./transition-Bz-WQG0V.js";import"./VLabel-USvNaPl3.js";import"./VInput-FfklJrH8.js";import"./density-DwCNQOys.js";import"./loader-hGVh0Fuq.js";import"./VProgressLinear-CG-KPv0d.js";import"./anchor-q-uUiDsq.js";import"./rounded-SLYbuqW-.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-D61k8P8W.js";import"./forwardRefs-C-GTDzx5.js";import"./index-KutvwFBR.js";import"./VSelectionControl-BpvRzSPh.js";import"./index-Ds3Rk0Uz.js";const F=b({name:"WidgetStandardOptions",components:{FSRow:a,FSNumberField:y,FSSwitch:H},props:{widgetWidth:{type:Number,required:!0},widgetHeight:{type:Number,required:!0},hideBorders:{type:Boolean,required:!0}},emits:["update:widgetWidth","update:widgetHeight","update:hideBorders"]});function O(e,t,r,o,V,C){const h=B("FSNumberField");return S(),x(a,{align:"bottom-left",wrap:!1,gap:"16px"},{default:l(()=>[n(a,{align:"bottom-center"},{default:l(()=>[n(h,{label:e.$tr("entity.widget.width","Width"),modelValue:e.widgetWidth,"onUpdate:modelValue":t[0]||(t[0]=d=>e.$emit("update:widgetWidth",d))},null,8,["label","modelValue"]),n(h,{label:e.$tr("entity.widget.height","Height"),modelValue:e.widgetHeight,"onUpdate:modelValue":t[1]||(t[1]=d=>e.$emit("update:widgetHeight",d))},null,8,["label","modelValue"]),n(H,{class:"dialog-configure-widget-hide-borders",label:e.$tr("entity.widget.hide-borders","Hide borders"),modelValue:e.hideBorders,"onUpdate:modelValue":t[2]||(t[2]=d=>e.$emit("update:hideBorders",d))},null,8,["label","modelValue"])]),_:1})]),_:1})}const p=v(F,[["render",O]]),We={title:"Shared/Components/WidgetStandardOptions",component:p,tags:["autodocs"],argTypes:{widgetWidth:{control:"number",description:"Width of the widget"},widgetHeight:{control:"number",description:"Height of the widget"},hideBorders:{control:"boolean",description:"Whether to hide widget borders"},"onUpdate:widgetWidth":{action:"widgetWidth changed"},"onUpdate:widgetHeight":{action:"widgetHeight changed"},"onUpdate:hideBorders":{action:"hideBorders changed"}},args:{widgetWidth:300,widgetHeight:200,hideBorders:!1}},g={args:{widgetWidth:300,widgetHeight:200,hideBorders:!1},render:e=>({components:{FSWidgetStandardOptions:p},setup(){const t=i(e.widgetWidth),r=i(e.widgetHeight),o=i(e.hideBorders);return{widgetWidth:t,widgetHeight:r,hideBorders:o}},template:`
      <div style="padding: 20px; background: #f5f5f5; border-radius: 8px;">
        <h3>Widget Configuration Options</h3>
        <FSWidgetStandardOptions 
          v-model:widgetWidth="widgetWidth"
          v-model:widgetHeight="widgetHeight"
          v-model:hideBorders="hideBorders"
        />
        <div style="margin-top: 20px; padding: 10px; background: white; border-radius: 4px;">
          <h4>Current Values:</h4>
          <p>Width: {{ widgetWidth }}px</p>
          <p>Height: {{ widgetHeight }}px</p>
          <p>Hide Borders: {{ hideBorders }}</p>
        </div>
      </div>
    `})},s={args:{widgetWidth:400,widgetHeight:300,hideBorders:!1},render:e=>({components:{FSWidgetStandardOptions:p},setup(){const t=i(e.widgetWidth),r=i(e.widgetHeight),o=i(e.hideBorders);return{widgetWidth:t,widgetHeight:r,hideBorders:o}},template:`
      <div style="display: flex; gap: 20px;">
        <div style="flex: 1;">
          <h3>Widget Options</h3>
          <FSWidgetStandardOptions 
            v-model:widgetWidth="widgetWidth"
            v-model:widgetHeight="widgetHeight"
            v-model:hideBorders="hideBorders"
          />
        </div>
        <div style="flex: 1;">
          <h3>Widget Preview</h3>
          <div 
            :style="{
              width: widgetWidth + 'px',
              height: widgetHeight + 'px',
              background: 'linear-gradient(45deg, #e3f2fd, #bbdefb)',
              border: hideBorders ? 'none' : '2px solid #2196f3',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '14px',
              color: '#1976d2',
              maxWidth: '100%',
              maxHeight: '400px'
            }"
          >
            Widget Preview<br>
            {{ widgetWidth }}x{{ widgetHeight }}
          </div>
        </div>
      </div>
    `})},ce=["Default","Interactive"];var m,w,u;g.parameters={...g.parameters,docs:{...(m=g.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    widgetWidth: 300,
    widgetHeight: 200,
    hideBorders: false,
  },
  render: (args) => ({
    components: { FSWidgetStandardOptions },
    setup() {
      const widgetWidth = ref(args.widgetWidth);
      const widgetHeight = ref(args.widgetHeight);
      const hideBorders = ref(args.hideBorders);

      return { 
        widgetWidth,
        widgetHeight,
        hideBorders,
      };
    },
    template: \`
      <div style="padding: 20px; background: #f5f5f5; border-radius: 8px;">
        <h3>Widget Configuration Options</h3>
        <FSWidgetStandardOptions 
          v-model:widgetWidth="widgetWidth"
          v-model:widgetHeight="widgetHeight"
          v-model:hideBorders="hideBorders"
        />
        <div style="margin-top: 20px; padding: 10px; background: white; border-radius: 4px;">
          <h4>Current Values:</h4>
          <p>Width: {{ widgetWidth }}px</p>
          <p>Height: {{ widgetHeight }}px</p>
          <p>Hide Borders: {{ hideBorders }}</p>
        </div>
      </div>
    \`,
  })
}`,...(u=(w=g.parameters)==null?void 0:w.docs)==null?void 0:u.source}}};var f,W,c;s.parameters={...s.parameters,docs:{...(f=s.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    widgetWidth: 400,
    widgetHeight: 300,
    hideBorders: false,
  },
  render: (args) => ({
    components: { FSWidgetStandardOptions },
    setup() {
      const widgetWidth = ref(args.widgetWidth);
      const widgetHeight = ref(args.widgetHeight);
      const hideBorders = ref(args.hideBorders);

      return { 
        widgetWidth,
        widgetHeight,
        hideBorders,
      };
    },
    template: \`
      <div style="display: flex; gap: 20px;">
        <div style="flex: 1;">
          <h3>Widget Options</h3>
          <FSWidgetStandardOptions 
            v-model:widgetWidth="widgetWidth"
            v-model:widgetHeight="widgetHeight"
            v-model:hideBorders="hideBorders"
          />
        </div>
        <div style="flex: 1;">
          <h3>Widget Preview</h3>
          <div 
            :style="{
              width: widgetWidth + 'px',
              height: widgetHeight + 'px',
              background: 'linear-gradient(45deg, #e3f2fd, #bbdefb)',
              border: hideBorders ? 'none' : '2px solid #2196f3',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '14px',
              color: '#1976d2',
              maxWidth: '100%',
              maxHeight: '400px'
            }"
          >
            Widget Preview<br>
            {{ widgetWidth }}x{{ widgetHeight }}
          </div>
        </div>
      </div>
    \`,
  })
}`,...(c=(W=s.parameters)==null?void 0:W.docs)==null?void 0:c.source}}};export{g as Default,s as Interactive,ce as __namedExportsOrder,We as default};
