import{a as ne,b as ie}from"./properties-BMq2UD_t.js";import{ai as O,r as I,c as Y,an as j,ao as b,aq as o,au as y,b as r,av as F,aw as A,at as J,m as K,U as se,ap as me,aC as le,az as k,aA as T,aB as R,br as D,bs as w}from"./iframe-BNPwdpDM.js";import{_ as u}from"./FSRow-C7DTK866.js";import{F as Q}from"./FSDialog-Bt61dP4G.js";import{_ as S}from"./FSButton-If7Tyrs8.js";import{F as B,C as s}from"./FSChatBotUI-DvTNiOWx.js";import{F as X}from"./FSCol-XFdQJ_Q2.js";import{_ as Z}from"./FSCard-DPHiPHiA.js";import{_}from"./FSMenu-DSvChK88.js";import{_ as f}from"./FSText-DeWK1YgR.js";import{_ as x}from"./FSProgressBar-B18UTA9V.js";import{F as ee}from"./FSProgressCircle-OUli60_J.js";import{u as ue}from"./useDateFormat-BXyvkYEW.js";import{C as te}from"./useColors-E_Q6oA-h.js";import{F as oe,u as de}from"./FSDialogChatBotUsageLimitBody-CqvRfnIL.js";import"./preload-helper-Dp1pzeXC.js";import"./css-Cp3D1Kes.js";import"./useBreakpoints-eb6EQl02.js";import"./VDialog-BVI8km_B.js";import"./VOverlay-CoPB58nf.js";import"./easing-DY7PVvcf.js";import"./anchor-BBlCQvvs.js";import"./color-B_cOBvLL.js";import"./lazy-VRuvpWwm.js";import"./router-CT941tmh.js";import"./scopeId-C6Tcm7w0.js";import"./transition-cS2hT4Jz.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C04SYrL5.js";import"./VDefaultsProvider-BqwWm-1I.js";import"./FSRouterLink-CAS2BZex.js";import"./FSSpan-BkweY3rZ.js";import"./useSlots-CDldhK88.js";import"./useTextFonts-DqeYydHx.js";import"./FSIcon-jVq2Stqv.js";import"./VIcon-0fn6ndsg.js";import"./size-CCpC8Yt6.js";import"./attrs-MHE5gvkP.js";import"./VProgressCircular-I90Uds2h.js";import"./intersectionObserver-DbuePb3W.js";import"./FSSlideGroup-BjmCFoRA.js";import"./FSButtonNextIcon-DvxUUNiT.js";import"./VSlideGroup-Bx_-m0Uy.js";import"./index-u4cVXQkS.js";import"./group-BzeQckm9.js";import"./VSlideGroupItem-Bv3I-MVg.js";import"./FSMarkdown-B79gr6Fq.js";import"./FSTextArea-CqFSO4lc.js";import"./FSBaseField-CB9ixHq7.js";import"./useRules-BaEZxeq_.js";import"./VInput-VadDcZ20.js";import"./density-DodmD8N_.js";import"./VField-DHfBhLTe.js";import"./VLabel-BN-VgCSR.js";import"./loader-B8cja14h.js";import"./VProgressLinear-uamv-jB8.js";import"./location-DlS8qjy2.js";import"./rounded-BrsMGifT.js";import"./index-Bj9wjnnV.js";import"./FSFadeOut-h6KMK7YX.js";import"./VMenu-DE7lflCJ.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./composableFactory-C01m8vwd.js";import"./base-OzpwsVx8.js";const pe=O({name:"FSChatbotUsageMenu",components:{FSCol:X,FSRow:u,FSCard:Z,FSMenu:_,FSText:f,FSButton:S,FSProgressBar:x,FSProgressCircle:ee},props:{usageAmount:{type:Number,required:!0},totalAuthorizedAmount:{type:Number,required:!0},periodStart:{type:Number,required:!1,default:null}},emits:["click:askForAuthorization"],setup(e){const{epochToMonthYearOnlyFormat:t}=ue(),i=I(!1),m=Y(()=>e.totalAuthorizedAmount?e.usageAmount/e.totalAuthorizedAmount:0);return{props:e,menu:i,usageRate:m,ColorEnum:te,epochToMonthYearOnlyFormat:t}}});function he(e,t,i,m,v,ae){return y(),b(_,{modelValue:e.menu,"onUpdate:modelValue":t[1]||(t[1]=a=>e.menu=a)},{activator:o(({props:a})=>[r(ee,K(a,{padding:"4px",modelValue:e.usageRate,startColor:e.ColorEnum.Primary,endColor:e.ColorEnum.Primary,showValue:!1,thickness:"2.5px",size:"18px",style:{cursor:"pointer"}}),null,16,["modelValue","startColor","endColor"])]),default:o(()=>[r(Z,{width:"320px",padding:"16px"},{default:o(()=>[r(X,{gap:"12px"},{default:o(()=>[r(u,null,{default:o(()=>[r(u,null,{default:o(()=>[r(f,{font:"text-button"},{default:o(()=>[F(A(e.$tr("ui.chatbot.usage","AI Credits")),1)]),_:1})]),_:1}),r(u,{width:"hug"},{default:o(()=>[r(f,{font:"text-overline"},{default:o(()=>[F(A(e.epochToMonthYearOnlyFormat(e.props.periodStart??Date.now())),1)]),_:1})]),_:1})]),_:1}),r(x,{modelValue:e.usageRate,startColor:e.ColorEnum.Primary,endColor:e.ColorEnum.Primary},null,8,["modelValue","startColor","endColor"]),e.props.usageAmount!==void 0&&e.props.totalAuthorizedAmount?(y(),b(f,{key:0,font:"text-body"},{default:o(()=>[F(A(e.$tr("ui.chatbot.usage-amount","{0}€ used out of {1}€ this month",e.props.usageAmount,e.props.totalAuthorizedAmount)),1)]),_:1})):J("",!0),r(S,{width:"100%",label:e.$tr("ui.chatbot.ask-for-authorization","Ask for more credits"),onClick:t[0]||(t[0]=a=>e.$emit("click:askForAuthorization"))},null,8,["label"])]),_:1})]),_:1})]),_:1},8,["modelValue"])}const re=j(pe,[["render",he]]),ge=O({name:"FSChatBot",components:{FSButton:S,FSDialog:Q,FSChatBotUI:B,FSChatbotUsageMenu:re,FSDialogChatBotUsageLimitBody:oe},inheritAttrs:!1,props:{title:{type:String,required:!0},subtitle:{type:String,required:!0},placeholder:{type:String,required:!0},modelValue:{type:String,required:!1}},emits:["click:askForAuthorization","submit","update:modelValue"],setup(e){const{fetch:t,entity:i}=de(),m=I(!1),v=Y(()=>!!i.value&&i.value.remaining<=0);return se(()=>{t()}),{props:e,ColorEnum:te,chatBudget:i,budgetDialog:m,outOfCredits:v}}});function ce(e,t,i,m,v,ae){return y(),b(B,K({title:e.props.title,subtitle:e.props.subtitle,placeholder:e.props.placeholder,modelValue:e.props.modelValue,disableSubmit:e.outOfCredits,onSubmit:t[5]||(t[5]=a=>e.$emit("submit",a)),"onUpdate:modelValue":t[6]||(t[6]=a=>e.$emit("update:modelValue",a))},e.$attrs),me({"append-inner":o(()=>{var a,l,d;return[r(re,{usageAmount:((a=e.chatBudget)==null?void 0:a.consumed)??0,totalAuthorizedAmount:((l=e.chatBudget)==null?void 0:l.monthlyLimit)??0,periodStart:(d=e.chatBudget)==null?void 0:d.periodStart,"onClick:askForAuthorization":t[0]||(t[0]=p=>e.$emit("click:askForAuthorization"))},null,8,["usageAmount","totalAuthorizedAmount","periodStart"]),e.outOfCredits?(y(),b(S,{key:0,color:e.ColorEnum.Primary,label:e.$tr("ui.chatbot.ask-for-authorization","Ask for more credits"),onClick:t[1]||(t[1]=()=>e.budgetDialog=!0)},null,8,["color","label"])):J("",!0),k(e.$slots,"append-inner",T(R({dialog:e.budgetDialog})),()=>[r(Q,{modelValue:e.budgetDialog,"onUpdate:modelValue":t[4]||(t[4]=p=>e.budgetDialog=p),width:"648",title:e.$tr("ui.chatbot.usage","AI Credits")},{body:o(()=>[r(oe,{"onClick:cancel":t[2]||(t[2]=p=>e.budgetDialog=!1),"onClick:askForAuthorization":t[3]||(t[3]=p=>e.$emit("click:askForAuthorization"))})]),_:1},8,["modelValue","title"])])]}),_:2},[le(e.$slots,(a,l)=>({name:l,fn:o(d=>[k(e.$slots,l,T(R(d)))])}))]),1040,["title","subtitle","placeholder","modelValue","disableSubmit"])}const C=j(ge,[["render",ce]]),Dt={title:"Core/Components/ChatBot",component:C,tags:["autodocs"],argTypes:{...ie([B],C),...ne(C)}},n={render:e=>({components:{FSChatBot:C,FSRow:u},setup(){return{args:e}},template:`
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
    `}),args:{title:"How can I help you?",subtitle:"Ask a question about your devices or dashboards",placeholder:"Write a message...",modelValue:""}},h={render:n.render,args:{...n.args,events:[],suggestions:[{icon:"mdi-view-dashboard-outline",title:"Create a dashboard",description:"Build a dashboard from your devices data",prompt:"Create a dashboard for my devices"},{icon:"mdi-chart-line",title:"Analyse a trend",description:"Explain the evolution of a measure over the last week",prompt:"Analyse the temperature trend of last week"},{icon:"mdi-alert-outline",title:"Review alerts",description:"Summarize the alerts raised in the last 24 hours with a description that is a real book because of its length",prompt:"Summarize the alerts of the last 24 hours"},{icon:"mdi-map-marker-outline",title:"Locate devices",description:"Find the devices that went offline today",prompt:"Which devices went offline today?"}]}},fe=[{type:s.UserMessage,content:"Which devices had a temperature above 30°C this week?"},{type:s.BotToolMessage,content:"Reading devices list"},{type:s.BotToolMessage,content:"Fetching temperature data"},{type:s.BotMessage,content:`Three devices exceeded **30°C** this week:

- **Boiler room** — 34.2°C on Tuesday
- **Warehouse B** — 31.8°C on Wednesday
- **Roof sensor** — 30.4°C on Friday

Do you want me to create an alert for these devices?`},{type:s.UserMessage,content:"Yes, create an alert when the temperature goes above 32°C."},{type:s.BotToolMessage,content:"Creating alert"},{type:s.BotMessage,content:"Done! The alert **High temperature** is now active on the 3 devices. You will be notified by email."}],g={render:n.render,args:{...n.args,events:Array.from({length:10},()=>fe).flat().map((e,t)=>({...e,timestamp:t}))}},$="/api/foundation/core/v1/organisations/dative/chat-budgets/current",c={render:n.render,args:n.args,beforeEach:()=>(D($,{...w,consumed:w.monthlyLimit,remaining:0}),()=>D($,w))},$t=["Default","WithSuggestions","LongConversation","OutOfCredits"];var E,U,V;n.parameters={...n.parameters,docs:{...(E=n.parameters)==null?void 0:E.docs,source:{originalSource:`{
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
}`,...(V=(U=n.parameters)==null?void 0:U.docs)==null?void 0:V.source}}};var z,M,L;h.parameters={...h.parameters,docs:{...(z=h.parameters)==null?void 0:z.docs,source:{originalSource:`{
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
}`,...(L=(M=h.parameters)==null?void 0:M.docs)==null?void 0:L.source}}};var W,P,q;g.parameters={...g.parameters,docs:{...(W=g.parameters)==null?void 0:W.docs,source:{originalSource:`{
  render: Default.render,
  args: {
    ...Default.args,
    events: Array.from({ length: 10 }, () => exchange).flat().map((event, index) => ({ ...event, timestamp: index })) as ChatbotEvent[],
  },
}`,...(q=(P=g.parameters)==null?void 0:P.docs)==null?void 0:q.source}}};var G,H,N;c.parameters={...c.parameters,docs:{...(G=c.parameters)==null?void 0:G.docs,source:{originalSource:`{
  render: Default.render,
  args: Default.args,
  beforeEach: () => {
    onGetWithRegex(CHAT_BUDGET_URL, { ...CURRENT_CHATBUDGET, consumed: CURRENT_CHATBUDGET.monthlyLimit, remaining: 0 });
    return () => onGetWithRegex(CHAT_BUDGET_URL, CURRENT_CHATBUDGET);
  },
}`,...(N=(H=c.parameters)==null?void 0:H.docs)==null?void 0:N.source}}};export{n as Default,g as LongConversation,c as OutOfCredits,h as WithSuggestions,$t as __namedExportsOrder,Dt as default};
