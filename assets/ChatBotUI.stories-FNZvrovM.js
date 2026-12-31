import{a as c,b as l}from"./properties-BMq2UD_t.js";import{C as e,F as o}from"./FSChatBotUI-BbH6hwmn.js";import{_ as h}from"./FSCard-Du7tz7Zp.js";import"./iframe-CBSP965r.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSlideGroup-CfR2b6Zk.js";import"./FSButtonNextIcon-oIxmMABG.js";import"./FSButton-CYG9BlzJ.js";import"./FSRouterLink-BSvu3ADS.js";import"./FSText-al-eTlJz.js";import"./useColors-B9Ga33B2.js";import"./useSlots-CoufHin3.js";import"./useTextFonts-C3Na6Fk5.js";import"./useBreakpoints-5qf3p28L.js";import"./FSSpan-YX63x6Ec.js";import"./FSIcon-BX4CHYfq.js";import"./css-CZjRhrIJ.js";import"./VIcon-DdkXg_v-.js";import"./color-D1yWOD9O.js";import"./size-BueL-okc.js";import"./FSCol-C6hAAl5_.js";import"./FSRow-BKKDkAVt.js";import"./attrs-MHE5gvkP.js";import"./VProgressCircular-PvWtt3gy.js";import"./intersectionObserver-C9Rszfpe.js";import"./VSlideGroup-BHwcKWNJ.js";import"./index-DMtYqd5e.js";import"./group-CgvxjNTS.js";import"./VSlideGroupItem-BLzbx9_T.js";import"./FSMarkdown-D6sID8pT.js";import"./FSTextArea-DjkP5Xc1.js";import"./FSBaseField-iElY2A4s.js";import"./useRules-DHEvbS3S.js";import"./VInput-BVzWMLQy.js";import"./transition-DHheypKH.js";import"./density-2fyjpbgA.js";import"./VField-BmagWA9R.js";import"./VLabel-BOd7wQti.js";import"./loader-6RlyesZp.js";import"./VProgressLinear-CtWTcz5x.js";import"./anchor-CcvQLfZ_.js";import"./rounded-CvjzUscB.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-BJhUJ9cQ.js";import"./forwardRefs-C-GTDzx5.js";import"./index-CtBmc7AS.js";import"./FSFadeOut-YGyWmHQL.js";const ia={title:"Shared/Components/ChatBot/ChatBotUI",component:o,tags:["autodocs"],argTypes:{...l([h],o),...c(o)}},a={render:d=>({components:{FSChatBotUI:o},setup(){return{args:d}},template:`
      <FSChatBotUI
        height="100%"
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{title:"How can I help you?",subtitle:"Ask a question about your devices or dashboards",placeholder:"Write a message...",modelValue:"",suggestions:[{icon:"mdi-view-dashboard-outline",title:"Create a dashboard",description:"Build a dashboard from your devices data",prompt:"Create a dashboard for my devices"},{icon:"mdi-chart-line",title:"Analyse a trend",description:"Explain the evolution of a measure over the last week",prompt:"Analyse the temperature trend of last week"}],events:[{type:e.UserMessage,content:"Create a dashboard for my devices",timestamp:0},{type:e.BotToolMessage,content:"Reading devices list",timestamp:1},{type:e.BotMessage,content:`Here is your dashboard, with:

- a **map** of your devices
- a chart of the last 7 days`,timestamp:2}]}},t={render:a.render,args:{...a.args,suggestions:[],events:[{type:e.UserMessage,content:`First line
Second line

Fourth line after an empty one`,timestamp:0},{type:e.UserMessage,content:"Can you check this link https://app.dative-gpi.com/organisations/dative/dashboards/0f8b6c2e-4d1a-4b7e-9c3f-8a2d5e6f7b1c?variables=temperature,humidity,pressure&range=last-7-days",timestamp:1},{type:e.UserMessage,content:"Aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",timestamp:2}]}},pa=["Default","LongUserMessages"];var r,s,n;a.parameters={...a.parameters,docs:{...(r=a.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(m=(p=t.parameters)==null?void 0:p.docs)==null?void 0:m.source}}};export{a as Default,t as LongUserMessages,pa as __namedExportsOrder,ia as default};
