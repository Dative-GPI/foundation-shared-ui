import{a as c,b as l}from"./properties-Qw-O9fbT.js";import{C as e,F as o}from"./FSChatBotUI-v6pkgC1r.js";import{_ as h}from"./FSCard-schC8JFg.js";import"./iframe-DRYd8-rE.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSlideGroup-B-HH0sn2.js";import"./FSButtonNextIcon-BPi617PT.js";import"./FSButton-DI7BRigq.js";import"./FSRouterLink-uYsjdOmH.js";import"./FSText-2XczAiWf.js";import"./useColors-DLwV41R9.js";import"./useBreakpoints-BMjyCyED.js";import"./useSlots-C-JOfHb7.js";import"./FSSpan-Dih4vwh9.js";import"./FSIcon-CKa2dZht.js";import"./css-DLqjJy08.js";import"./VIcon-FY4CLpxi.js";import"./color-CwN6KGm-.js";import"./size-CUGKKYUk.js";import"./FSCol-DyMOPWAa.js";import"./FSRow-C30c82we.js";import"./attrs-MHE5gvkP.js";import"./VProgressCircular-CzDIcpQs.js";import"./intersectionObserver-tlzbhX34.js";import"./VSlideGroup-udGy0Er5.js";import"./index-ClOxyLka.js";import"./group-ChuQJhr4.js";import"./VSlideGroupItem-B8YlDCtU.js";import"./FSMarkdown-COtUmsd6.js";import"./FSTextArea-DEzBjJF7.js";import"./FSBaseField-4PjvRxbN.js";import"./useRules-DrjSgQ7q.js";import"./VField-BP07NVnM.js";import"./transition-BDc_bc7I.js";import"./VLabel-DHBCZRLN.js";import"./VInput-BfctrBtS.js";import"./density--IXOrkWl.js";import"./loader-cFGsCbZ9.js";import"./VProgressLinear-BGK88qyr.js";import"./anchor-DcLjiaPz.js";import"./rounded-D4gONot-.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DcXUL0P7.js";import"./forwardRefs-C-GTDzx5.js";import"./index-DVw7Hg4U.js";import"./FSFadeOut-BZKVEkd3.js";const na={title:"Shared/Components/ChatBot/ChatBotUI",component:o,tags:["autodocs"],argTypes:{...l([h],o),...c(o)}},a={render:d=>({components:{FSChatBotUI:o},setup(){return{args:d}},template:`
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
