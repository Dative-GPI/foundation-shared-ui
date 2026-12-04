import{aa as b,ag as v,ah as x,aj as l,an as B,ao as S,b as n,r as i}from"./iframe-DlyuLlRf.js";import{F as p}from"./FSRow-Bf0_rEGm.js";import y from"./FSNumberField-tX1hWzER.js";import H from"./FSSwitch-B516TrgF.js";import"./preload-helper-Dp1pzeXC.js";import"./css-b9clbzqz.js";import"./useBreakpoints-Bo7Vz9Lm.js";import"./FSTextField-D0PPDsxX.js";import"./FSBaseField-CWq941Es.js";import"./FSSpan-DCcJhXII.js";import"./useSlots-BcMWqHgk.js";import"./FSCol-CyS6Xbs4.js";import"./useColors-DM2uc4hv.js";import"./FSButton-BWw-DcjC.js";import"./FSRouterLink-EjJeIo1b.js";import"./FSText-BA6K_Ux5.js";import"./FSIcon-CkifHRCh.js";import"./VIcon-8GWb4HvZ.js";import"./color-Cc7hPuSA.js";import"./size-BRtepytB.js";import"./FSCard-d-UG1ugV.js";import"./VProgressCircular-CiEv4GLy.js";import"./intersectionObserver-CUWXNr_f.js";import"./attrs-MHE5gvkP.js";import"./useRules-YyaAnVFL.js";import"./VTextField-BU_cznCm.js";import"./VField-55e6gLBR.js";import"./index-USpEXbTj.js";import"./transition-DHy3m992.js";import"./VLabel-CHLyZ6U8.js";import"./VInput-DalkDNMl.js";import"./density-CYCKSToe.js";import"./loader-Dwzf3dWD.js";import"./VProgressLinear-BUuULMmj.js";import"./anchor-CrqI_jVN.js";import"./rounded-D8D6MXVY.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-BDL2LWlN.js";import"./forwardRefs-C-GTDzx5.js";import"./index-9C63Hyvt.js";import"./VSelectionControl-D97FYtT4.js";import"./index-udpLoWau.js";const F=b({name:"FSWidgetStandardOptions",components:{FSRow:p,FSNumberField:y,FSSwitch:H},props:{widgetWidth:{type:Number,required:!0},widgetHeight:{type:Number,required:!0},hideBorders:{type:Boolean,required:!0}},emits:["update:widgetWidth","update:widgetHeight","update:hideBorders"],setup(e){return{props:e}}});function O(e,t,r,o,V,C){const h=B("FSNumberField");return S(),x(p,{align:"bottom-left",wrap:!1,gap:"16px"},{default:l(()=>[n(p,{align:"bottom-center"},{default:l(()=>[n(h,{label:e.$tr("entity.widget.width","Width"),modelValue:e.props.widgetWidth,"onUpdate:modelValue":t[0]||(t[0]=d=>e.$emit("update:widgetWidth",d))},null,8,["label","modelValue"]),n(h,{label:e.$tr("entity.widget.height","Height"),modelValue:e.props.widgetHeight,"onUpdate:modelValue":t[1]||(t[1]=d=>e.$emit("update:widgetHeight",d))},null,8,["label","modelValue"]),n(H,{class:"dialog-configure-widget-hide-borders",label:e.$tr("entity.widget.hide-borders","Hide borders"),modelValue:e.props.hideBorders,"onUpdate:modelValue":t[2]||(t[2]=d=>e.$emit("update:hideBorders",d))},null,8,["label","modelValue"])]),_:1})]),_:1})}const a=v(F,[["render",O]]),fe={title:"Shared/Components/WidgetStandardOptions",component:a,tags:["autodocs"],argTypes:{widgetWidth:{control:"number",description:"Width of the widget"},widgetHeight:{control:"number",description:"Height of the widget"},hideBorders:{control:"boolean",description:"Whether to hide widget borders"},"onUpdate:widgetWidth":{action:"widgetWidth changed"},"onUpdate:widgetHeight":{action:"widgetHeight changed"},"onUpdate:hideBorders":{action:"hideBorders changed"}},args:{widgetWidth:300,widgetHeight:200,hideBorders:!1}},g={args:{widgetWidth:300,widgetHeight:200,hideBorders:!1},render:e=>({components:{FSWidgetStandardOptions:a},setup(){const t=i(e.widgetWidth),r=i(e.widgetHeight),o=i(e.hideBorders);return{widgetWidth:t,widgetHeight:r,hideBorders:o}},template:`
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
    `})},s={args:{widgetWidth:400,widgetHeight:300,hideBorders:!1},render:e=>({components:{FSWidgetStandardOptions:a},setup(){const t=i(e.widgetWidth),r=i(e.widgetHeight),o=i(e.hideBorders);return{widgetWidth:t,widgetHeight:r,hideBorders:o}},template:`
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
    `})},He=["Default","Interactive"];var m,w,u;g.parameters={...g.parameters,docs:{...(m=g.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
}`,...(u=(w=g.parameters)==null?void 0:w.docs)==null?void 0:u.source}}};var W,c,f;s.parameters={...s.parameters,docs:{...(W=s.parameters)==null?void 0:W.docs,source:{originalSource:`{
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
}`,...(f=(c=s.parameters)==null?void 0:c.docs)==null?void 0:f.source}}};export{g as Default,s as Interactive,He as __namedExportsOrder,fe as default};
