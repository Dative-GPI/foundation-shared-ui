import{a as oe,b as re}from"./properties-Qw-O9fbT.js";import{aa as j,r as J,c as K,ag as Q,ah as S,aj as o,an as s,ao as F,b as r,ap as w,aq as T,am as X,m as Z,R as ae,ai as ne,ay as ie,at as R,au as U,av as $,bf as E,bg as D}from"./iframe-DlyuLlRf.js";import{F as p}from"./FSRow-Bf0_rEGm.js";import{F as se}from"./FSDialog-BzhM9D-K.js";import{F as y}from"./FSButton-BWw-DcjC.js";import{F as _,C as m}from"./FSChatBotUI-CvL1gUPJ.js";import{F as x}from"./FSCol-CyS6Xbs4.js";import{F as le}from"./FSCard-d-UG1ugV.js";import{F as me}from"./FSMenu-CBRFKOXN.js";import{F as ue}from"./FSText-BA6K_Ux5.js";import{F as de}from"./FSProgressBar-B9CHnjaX.js";import{F as pe}from"./FSProgressCircle-B6ACLgWD.js";import{u as he}from"./useDateFormat-CliubZGt.js";import{C as ee}from"./useColors-DM2uc4hv.js";import{F as ge,u as ce}from"./FSDialogChatBotUsageLimitBody-Bqn4_YmO.js";import"./preload-helper-Dp1pzeXC.js";import"./css-b9clbzqz.js";import"./useBreakpoints-Bo7Vz9Lm.js";import"./VDialog-xsXXkEup.js";import"./VOverlay-mbKp0k7I.js";import"./easing-DY7PVvcf.js";import"./anchor-CrqI_jVN.js";import"./color-Cc7hPuSA.js";import"./lazy-BpOh6EEu.js";import"./router-DjysLGqs.js";import"./scopeId-BMP1zl6p.js";import"./transition-DHy3m992.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-2REZvEKu.js";import"./VDefaultsProvider-BDL2LWlN.js";import"./FSRouterLink-EjJeIo1b.js";import"./FSSpan-DCcJhXII.js";import"./useSlots-BcMWqHgk.js";import"./FSIcon-CkifHRCh.js";import"./VIcon-8GWb4HvZ.js";import"./size-BRtepytB.js";import"./attrs-MHE5gvkP.js";import"./VProgressCircular-CiEv4GLy.js";import"./intersectionObserver-CUWXNr_f.js";import"./FSSlideGroup-BaZCbQ2G.js";import"./FSButtonNextIcon-BLtSzuAa.js";import"./VSlideGroup-DFlbS9hc.js";import"./index-USpEXbTj.js";import"./group-qwIezQ_B.js";import"./VSlideGroupItem-ZprH5EMo.js";import"./FSMarkdown-nwwm_HTr.js";import"./FSTextArea-BmFdzErs.js";import"./FSBaseField-CWq941Es.js";import"./useRules-YyaAnVFL.js";import"./VField-55e6gLBR.js";import"./VLabel-CHLyZ6U8.js";import"./VInput-DalkDNMl.js";import"./density-CYCKSToe.js";import"./loader-Dwzf3dWD.js";import"./VProgressLinear-BUuULMmj.js";import"./rounded-D8D6MXVY.js";import"./index-9C63Hyvt.js";import"./FSFadeOut-BcG5oJmV.js";import"./VMenu-BUYag6TQ.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./composableFactory-BQZCttSA.js";import"./base-C3ObeiEv.js";const fe=j({name:"FSChatbotUsageMenu",components:{FSCol:x,FSRow:p,FSCard:le,FSMenu:me,FSText:ue,FSButton:y,FSProgressBar:de,FSProgressCircle:pe},props:{usageAmount:{type:Number,required:!0,default:0},totalAuthorizedAmount:{type:Number,required:!0,default:0},periodStart:{type:Number,required:!1,default:null}},emits:["click:askForAuthorization"],setup(e){const{epochToMonthYearOnlyFormat:t}=he(),l=J(!1),u=K(()=>e.totalAuthorizedAmount?e.usageAmount/e.totalAuthorizedAmount:0);return{props:e,menu:l,usageRate:u,ColorEnum:ee,epochToMonthYearOnlyFormat:t}}});function Ce(e,t,l,u,v,te){const A=s("FSProgressCircle"),d=s("FSText"),B=s("FSProgressBar"),k=s("FSCard"),i=s("FSMenu");return F(),S(i,{modelValue:e.menu,"onUpdate:modelValue":t[1]||(t[1]=a=>e.menu=a)},{activator:o(({props:a})=>[r(A,Z(a,{padding:"4px",modelValue:e.usageRate,startColor:e.ColorEnum.Primary,endColor:e.ColorEnum.Primary,showValue:!1,thickness:"2.5px",size:"18px",style:{cursor:"pointer"}}),null,16,["modelValue","startColor","endColor"])]),default:o(()=>[r(k,{width:"320px",padding:"16px"},{default:o(()=>[r(x,{gap:"12px"},{default:o(()=>[r(p,null,{default:o(()=>[r(p,null,{default:o(()=>[r(d,{font:"text-button"},{default:o(()=>[w(T(e.$tr("ui.chatbot.usage","AI Credits")),1)]),_:1})]),_:1}),r(p,{width:"hug"},{default:o(()=>[r(d,{font:"text-overline"},{default:o(()=>[w(T(e.epochToMonthYearOnlyFormat(e.props.periodStart??Date.now())),1)]),_:1})]),_:1})]),_:1}),r(B,{modelValue:e.usageRate,startColor:e.ColorEnum.Primary,endColor:e.ColorEnum.Primary},null,8,["modelValue","startColor","endColor"]),e.props.usageAmount!==void 0&&e.props.totalAuthorizedAmount?(F(),S(d,{key:0,font:"text-body"},{default:o(()=>[w(T(e.$tr("ui.chatbot.usage-amount","{0}€ used out of {1}€ this month",e.props.usageAmount,e.props.totalAuthorizedAmount)),1)]),_:1})):X("",!0),r(y,{width:"100%",label:e.$tr("ui.chatbot.ask-for-authorization","Ask for more credits"),onClick:t[0]||(t[0]=a=>e.$emit("click:askForAuthorization"))},null,8,["label"])]),_:1})]),_:1})]),_:1},8,["modelValue"])}const be=Q(fe,[["render",Ce]]),Se=j({name:"FSChatBot",components:{FSButton:y,FSDialog:se,FSChatBotUI:_,FSChatbotUsageMenu:be,FSDialogChatBotUsageLimitBody:ge},inheritAttrs:!1,props:{title:{type:String,required:!0},subtitle:{type:String,required:!0},placeholder:{type:String,required:!0},modelValue:{type:String,required:!1}},emits:["click:askForAuthorization","submit","update:modelValue"],setup(e){const{fetch:t,entity:l}=ce(),u=J(!1),v=K(()=>!!l.value&&l.value.remaining<=0);return ae(()=>{t()}),{props:e,ColorEnum:ee,chatBudget:l,budgetDialog:u,outOfCredits:v}}});function Fe(e,t,l,u,v,te){const A=s("FSChatbotUsageMenu"),d=s("FSDialogChatBotUsageLimitBody"),B=s("FSDialog"),k=s("FSChatBotUI");return F(),S(k,Z({title:e.props.title,subtitle:e.props.subtitle,placeholder:e.props.placeholder,modelValue:e.props.modelValue,disableSubmit:e.outOfCredits,onSubmit:t[5]||(t[5]=i=>e.$emit("submit",i)),"onUpdate:modelValue":t[6]||(t[6]=i=>e.$emit("update:modelValue",i))},e.$attrs),ne({"append-inner":o(()=>{var i,a,h;return[r(A,{usageAmount:((i=e.chatBudget)==null?void 0:i.consumed)??0,totalAuthorizedAmount:((a=e.chatBudget)==null?void 0:a.monthlyLimit)??0,periodStart:(h=e.chatBudget)==null?void 0:h.periodStart,"onClick:askForAuthorization":t[0]||(t[0]=g=>e.$emit("click:askForAuthorization"))},null,8,["usageAmount","totalAuthorizedAmount","periodStart"]),e.outOfCredits?(F(),S(y,{key:0,color:e.ColorEnum.Primary,label:e.$tr("ui.chatbot.ask-for-authorization","Ask for more credits"),onClick:t[1]||(t[1]=()=>e.budgetDialog=!0)},null,8,["color","label"])):X("",!0),R(e.$slots,"append-inner",U($({dialog:e.budgetDialog})),()=>[r(B,{modelValue:e.budgetDialog,"onUpdate:modelValue":t[4]||(t[4]=g=>e.budgetDialog=g),width:"648",title:e.$tr("ui.chatbot.usage","AI Credits")},{body:o(()=>[r(d,{"onClick:cancel":t[2]||(t[2]=g=>e.budgetDialog=!1),"onClick:askForAuthorization":t[3]||(t[3]=g=>e.$emit("click:askForAuthorization"))})]),_:1},8,["modelValue","title"])])]}),_:2},[ie(e.$slots,(i,a)=>({name:a,fn:o(h=>[R(e.$slots,a,U($(h)))])}))]),1040,["title","subtitle","placeholder","modelValue","disableSubmit"])}const b=Q(Se,[["render",Fe]]),Et={title:"Core/Components/ChatBot",component:b,tags:["autodocs"],argTypes:{...re([_],b),...oe(b)}},n={render:e=>({components:{FSChatBot:b,FSRow:p},setup(){return{args:e}},template:`
      <FSRow
        height="100%"
        width="100%"
        align="center-center"
      >
        <FSChatBot
          height="100%"
          v-model="args.modelValue"
          v-bind="args"
        />
      </FSRow>
    `}),args:{title:"How can I help you?",subtitle:"Ask a question about your devices or dashboards",placeholder:"Write a message...",modelValue:""}},c={render:n.render,args:{...n.args,events:[],suggestions:[{icon:"mdi-view-dashboard-outline",title:"Create a dashboard",description:"Build a dashboard from your devices data",prompt:"Create a dashboard for my devices"},{icon:"mdi-chart-line",title:"Analyse a trend",description:"Explain the evolution of a measure over the last week",prompt:"Analyse the temperature trend of last week"},{icon:"mdi-alert-outline",title:"Review alerts",description:"Summarize the alerts raised in the last 24 hours with a description that is a real book because of its length",prompt:"Summarize the alerts of the last 24 hours"},{icon:"mdi-map-marker-outline",title:"Locate devices",description:"Find the devices that went offline today",prompt:"Which devices went offline today?"}]}},ye=[{type:m.UserMessage,content:"Which devices had a temperature above 30°C this week?"},{type:m.BotToolMessage,content:"Reading devices list"},{type:m.BotToolMessage,content:"Fetching temperature data"},{type:m.BotMessage,content:`Three devices exceeded **30°C** this week:

- **Boiler room** — 34.2°C on Tuesday
- **Warehouse B** — 31.8°C on Wednesday
- **Roof sensor** — 30.4°C on Friday

Do you want me to create an alert for these devices?`},{type:m.UserMessage,content:"Yes, create an alert when the temperature goes above 32°C."},{type:m.BotToolMessage,content:"Creating alert"},{type:m.BotMessage,content:"Done! The alert **High temperature** is now active on the 3 devices. You will be notified by email."}],f={render:n.render,args:{...n.args,events:Array.from({length:10},()=>ye).flat().map((e,t)=>({...e,timestamp:t}))}},V="/api/foundation/core/v1/organisations/dative/chat-budgets/current",C={render:n.render,args:n.args,beforeEach:()=>(E(V,{...D,consumed:D.monthlyLimit,remaining:0}),()=>E(V,D))},Vt=["Default","WithSuggestions","LongConversation","OutOfCredits"];var z,M,L;n.parameters={...n.parameters,docs:{...(z=n.parameters)==null?void 0:z.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSChatBot, FSRow },
    setup() {
      return { args };
    },
    template: \`
      <FSRow
        height="100%"
        width="100%"
        align="center-center"
      >
        <FSChatBot
          height="100%"
          v-model="args.modelValue"
          v-bind="args"
        />
      </FSRow>
    \`,
  }),
  args: {
    title: "How can I help you?",
    subtitle: "Ask a question about your devices or dashboards",
    placeholder: "Write a message...",
    modelValue: "",
  },
}`,...(L=(M=n.parameters)==null?void 0:M.docs)==null?void 0:L.source}}};var P,W,q;c.parameters={...c.parameters,docs:{...(P=c.parameters)==null?void 0:P.docs,source:{originalSource:`{
  render: Default.render,
  args: {
    ...Default.args,
    events: [],
    suggestions: [
      { icon: "mdi-view-dashboard-outline", title: "Create a dashboard", description: "Build a dashboard from your devices data", prompt: "Create a dashboard for my devices" },
      { icon: "mdi-chart-line", title: "Analyse a trend", description: "Explain the evolution of a measure over the last week", prompt: "Analyse the temperature trend of last week" },
      { icon: "mdi-alert-outline", title: "Review alerts", description: "Summarize the alerts raised in the last 24 hours with a description that is a real book because of its length", prompt: "Summarize the alerts of the last 24 hours" },
      { icon: "mdi-map-marker-outline", title: "Locate devices", description: "Find the devices that went offline today", prompt: "Which devices went offline today?" },
    ],
  },
}`,...(q=(W=c.parameters)==null?void 0:W.docs)==null?void 0:q.source}}};var G,H,N;f.parameters={...f.parameters,docs:{...(G=f.parameters)==null?void 0:G.docs,source:{originalSource:`{
  render: Default.render,
  args: {
    ...Default.args,
    events: Array.from({ length: 10 }, () => exchange).flat().map((event, index) => ({ ...event, timestamp: index })) as ChatbotEvent[],
  },
}`,...(N=(H=f.parameters)==null?void 0:H.docs)==null?void 0:N.source}}};var O,I,Y;C.parameters={...C.parameters,docs:{...(O=C.parameters)==null?void 0:O.docs,source:{originalSource:`{
  render: Default.render,
  args: Default.args,
  beforeEach: () => {
    onGetWithRegex(CHAT_BUDGET_URL, { ...CURRENT_CHATBUDGET, consumed: CURRENT_CHATBUDGET.monthlyLimit, remaining: 0 });
    return () => onGetWithRegex(CHAT_BUDGET_URL, CURRENT_CHATBUDGET);
  },
}`,...(Y=(I=C.parameters)==null?void 0:I.docs)==null?void 0:Y.source}}};export{n as Default,f as LongConversation,C as OutOfCredits,c as WithSuggestions,Vt as __namedExportsOrder,Et as default};
