import{a as c,b as l}from"./properties-Bh9z9y1n.js";import{C as e,F as o}from"./FSChatBotUI-DoW0MPib.js";import{_ as h}from"./FSCard-BBWKVJLI.js";import"./iframe-DbScePhi.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSlideGroup-C3N-weAx.js";import"./FSButtonNextIcon-CgYSwBxW.js";import"./FSButton-NYV3j1zR.js";import"./FSRouterLink-TpoWe-yy.js";import"./FSText-DzRySWY-.js";import"./useColors-DZetX1di.js";import"./useBreakpoints-CRuIxWVI.js";import"./useSlots-B0rU1NU8.js";import"./FSSpan-BessVZtE.js";import"./FSIcon-wxqPtTHy.js";import"./css-DFC7C-8P.js";import"./VIcon-De6Wyq1X.js";import"./color-C3mQ4Jzq.js";import"./size-Dkp-BpgF.js";import"./FSCol-CKZq2EvR.js";import"./FSRow-KxCttluq.js";import"./attrs-MHE5gvkP.js";import"./VProgressCircular-CAc1zZbz.js";import"./intersectionObserver-ze4CBjuC.js";import"./VSlideGroup-D93dHD5J.js";import"./index-BdAzZl9u.js";import"./group-DKKhCp81.js";import"./VSlideGroupItem-DWoeHNgx.js";import"./FSMarkdown-DHIq4nB9.js";import"./FSTextArea-BrLrs_rp.js";import"./FSBaseField-DzYnv8zZ.js";import"./useRules-Cw6e8bKE.js";import"./VInput-DVgxgI8E.js";import"./transition-DsZ9EWaT.js";import"./density-DMBPOIZc.js";import"./VField-Oo4CAk2V.js";import"./VLabel-DrK9rMMS.js";import"./loader-DIj_MF76.js";import"./VProgressLinear-9L4zY-d0.js";import"./anchor-C1eEl0Tq.js";import"./rounded-lfFEd5Ga.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DsF6priO.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BZ2Mj75K.js";import"./FSFadeOut-B6BfkPSn.js";const na={title:"Shared/Components/ChatBot/ChatBotUI",component:o,tags:["autodocs"],argTypes:{...l([h],o),...c(o)}},a={render:d=>({components:{FSChatBotUI:o},setup(){return{args:d}},template:`
      <FSChatBotUI
        height="100%"
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{title:"How can I help you?",subtitle:"Ask a question about your devices or dashboards",placeholder:"Write a message...",modelValue:"",suggestions:[{icon:"mdi-view-dashboard-outline",title:"Create a dashboard",description:"Build a dashboard from your devices data",prompt:"Create a dashboard for my devices"},{icon:"mdi-chart-line",title:"Analyse a trend",description:"Explain the evolution of a measure over the last week",prompt:"Analyse the temperature trend of last week"}],events:[{type:e.UserMessage,content:"Create a dashboard for my devices",timestamp:0},{type:e.BotToolMessage,content:"Reading devices list",timestamp:1},{type:e.BotMessage,content:`Here is your dashboard, with:

- a **map** of your devices
- a chart of the last 7 days`,timestamp:2}]}},t={render:a.render,args:{...a.args,suggestions:[],events:[{type:e.UserMessage,content:`First line
Second line

Fourth line after an empty one`,timestamp:0},{type:e.UserMessage,content:"Can you check this link https://app.dative-gpi.com/organisations/dative/dashboards/0f8b6c2e-4d1a-4b7e-9c3f-8a2d5e6f7b1c?variables=temperature,humidity,pressure&range=last-7-days",timestamp:1},{type:e.UserMessage,content:"Aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",timestamp:2}]}},ia=["Default","LongUserMessages"];var r,s,n;a.parameters={...a.parameters,docs:{...(r=a.parameters)==null?void 0:r.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSChatBotUI },
    setup() {
      return { args };
    },
    template: \`
      <FSChatBotUI
        height="100%"
        v-model="args.modelValue"
        v-bind="args"
      />
    \`,
  }),
  args: {
    title: "How can I help you?",
    subtitle: "Ask a question about your devices or dashboards",
    placeholder: "Write a message...",
    modelValue: "",
    suggestions: [
      { icon: "mdi-view-dashboard-outline", title: "Create a dashboard", description: "Build a dashboard from your devices data", prompt: "Create a dashboard for my devices" },
      { icon: "mdi-chart-line", title: "Analyse a trend", description: "Explain the evolution of a measure over the last week", prompt: "Analyse the temperature trend of last week" },
    ],
    events: [
      { type: ChatbotEventType.UserMessage, content: "Create a dashboard for my devices", timestamp: 0 },
      { type: ChatbotEventType.BotToolMessage, content: "Reading devices list", timestamp: 1 },
      { type: ChatbotEventType.BotMessage, content: "Here is your dashboard, with:\\n\\n- a **map** of your devices\\n- a chart of the last 7 days", timestamp: 2 },
    ],
  },
}`,...(n=(s=a.parameters)==null?void 0:s.docs)==null?void 0:n.source}}};var i,p,m;t.parameters={...t.parameters,docs:{...(i=t.parameters)==null?void 0:i.docs,source:{originalSource:`{
  render: Default.render,
  args: {
    ...Default.args,
    suggestions: [],
    events: [
      { type: ChatbotEventType.UserMessage, content: "First line\\nSecond line\\n\\nFourth line after an empty one", timestamp: 0 },
      { type: ChatbotEventType.UserMessage, content: "Can you check this link https://app.dative-gpi.com/organisations/dative/dashboards/0f8b6c2e-4d1a-4b7e-9c3f-8a2d5e6f7b1c?variables=temperature,humidity,pressure&range=last-7-days", timestamp: 1 },
      { type: ChatbotEventType.UserMessage, content: "Aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa", timestamp: 2 },
    ],
  },
}`,...(m=(p=t.parameters)==null?void 0:p.docs)==null?void 0:m.source}}};export{a as Default,t as LongUserMessages,ia as __namedExportsOrder,na as default};
