import{a as c,b as l}from"./properties-Qw-O9fbT.js";import{C as e,F as o}from"./FSChatBotUI-BJCUzjF6.js";import{_ as h}from"./FSCard-BqR5Ikmn.js";import"./iframe-BEjr9Jrn.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSlideGroup-CtrjymAw.js";import"./FSButtonNextIcon-BSkvsezw.js";import"./FSButton-Et_c61wd.js";import"./FSRouterLink-BHz7LGRE.js";import"./FSText-Dbmnhgod.js";import"./useColors-DF2cp--9.js";import"./useBreakpoints-B1Speyhg.js";import"./useSlots-CjlgMs9k.js";import"./FSSpan-bth_NFrE.js";import"./FSIcon-CsSYTmlT.js";import"./css-9XU4WNqn.js";import"./VIcon-C5DkFJ4b.js";import"./color-DkzM4BZK.js";import"./size-BgQefr7L.js";import"./FSCol-MXFGcN6y.js";import"./FSRow-CidnvX9G.js";import"./attrs-MHE5gvkP.js";import"./VProgressCircular-CjyVkpo2.js";import"./intersectionObserver-ChXYUXMg.js";import"./VSlideGroup-CnRGMFk-.js";import"./index-DjJH9mRB.js";import"./group-byemQkqw.js";import"./VSlideGroupItem-CVzPEJqN.js";import"./FSMarkdown-BTnIdOzU.js";import"./FSTextArea-C_xBfLye.js";import"./FSBaseField-D1HAAoFt.js";import"./useRules-ChP5bpfu.js";import"./VField-gPc2gkku.js";import"./transition-D5tC_p1s.js";import"./VLabel-zgAdmLbW.js";import"./VInput-CUHRP9Kg.js";import"./density-B6Tx7dh6.js";import"./loader-rJH24BLz.js";import"./VProgressLinear-AdVgEZq7.js";import"./anchor-C-uNoFhf.js";import"./rounded-kbkWuFJ2.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-CrejH4xE.js";import"./forwardRefs-C-GTDzx5.js";import"./index-IKzGsZbb.js";import"./FSFadeOut-CK84LcnF.js";const na={title:"Shared/Components/ChatBot/ChatBotUI",component:o,tags:["autodocs"],argTypes:{...l([h],o),...c(o)}},a={render:d=>({components:{FSChatBotUI:o},setup(){return{args:d}},template:`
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
