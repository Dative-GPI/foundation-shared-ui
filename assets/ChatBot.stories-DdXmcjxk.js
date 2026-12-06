import{a as ne,b as ie}from"./properties-Bh9z9y1n.js";import{ag as O,r as I,c as Y,ah as j,ai as b,ak as o,ao as S,b as r,ap as F,aq as A,an as J,m as K,S as se,aj as le,aw as me,at as B,au as T,av as R,bg as D,bh as w}from"./iframe-DoguCnDT.js";import{_ as u}from"./FSRow-Co8OG1sE.js";import{F as Q}from"./FSDialog-BzWR6LAh.js";import{_ as y}from"./FSButton-mHowgoy2.js";import{F as k,C as s}from"./FSChatBotUI-Db8-SxHp.js";import{F as X}from"./FSCol-DuOouvE0.js";import{_ as Z}from"./FSCard-rCJyisEe.js";import{_}from"./FSMenu-B0GV84Kn.js";import{_ as f}from"./FSText-D9OKyW96.js";import{_ as x}from"./FSProgressBar-Cl4ptPYe.js";import{F as ee}from"./FSProgressCircle-BRk8tiFC.js";import{u as ue}from"./useDateFormat-Cu96p5Fm.js";import{C as te}from"./useColors-Nn-Ebeul.js";import{F as oe,u as de}from"./FSDialogChatBotUsageLimitBody-EH9k52-V.js";import"./preload-helper-Dp1pzeXC.js";import"./css-BaKaIkvX.js";import"./useBreakpoints-COo5Tgpo.js";import"./VDialog-DKZ8P4vX.js";import"./VOverlay-r0xMgYf7.js";import"./easing-DY7PVvcf.js";import"./anchor-BME67w2n.js";import"./color-lOOmyu8T.js";import"./lazy-BC_l1Rht.js";import"./router-sl8v3z6p.js";import"./scopeId-CfjlAM0l.js";import"./transition-C0LXpayv.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CrJtEv6t.js";import"./VDefaultsProvider-XV_67NoA.js";import"./FSRouterLink-T9G6uijv.js";import"./FSSpan-BeejNnHE.js";import"./useSlots-ByY0l9lo.js";import"./FSIcon-nyFs8vn8.js";import"./VIcon-CPT8_Anq.js";import"./size-DSbP_aIf.js";import"./attrs-MHE5gvkP.js";import"./VProgressCircular-DCqkCBcB.js";import"./intersectionObserver-Cakl-7bM.js";import"./FSSlideGroup-CC8SFHpE.js";import"./FSButtonNextIcon-D5U02zDi.js";import"./VSlideGroup-BUaxQa5H.js";import"./index-cQ2iVleI.js";import"./group-Cc6IgI2Q.js";import"./VSlideGroupItem-BECq_IMH.js";import"./FSMarkdown-kn7QLINq.js";import"./FSTextArea-B3JCUOJ9.js";import"./FSBaseField-DlE3ee2P.js";import"./useRules-Cke-WDiv.js";import"./VInput-BGMwlsgs.js";import"./density-N5OpSi91.js";import"./VField-D9hNDIgc.js";import"./VLabel-C71MA_Rx.js";import"./loader-D72vtMCP.js";import"./VProgressLinear-C4NRV5g4.js";import"./rounded-C3YCgItP.js";import"./index-Bhxp-mXz.js";import"./FSFadeOut-BRnH96d_.js";import"./VMenu-WYNra0jb.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./composableFactory-BIDma-qm.js";import"./base-DDnHGEjP.js";const pe=O({name:"FSChatbotUsageMenu",components:{FSCol:X,FSRow:u,FSCard:Z,FSMenu:_,FSText:f,FSButton:y,FSProgressBar:x,FSProgressCircle:ee},props:{usageAmount:{type:Number,required:!0,default:0},totalAuthorizedAmount:{type:Number,required:!0,default:0},periodStart:{type:Number,required:!1,default:null}},emits:["click:askForAuthorization"],setup(e){const{epochToMonthYearOnlyFormat:t}=ue(),i=I(!1),l=Y(()=>e.totalAuthorizedAmount?e.usageAmount/e.totalAuthorizedAmount:0);return{props:e,menu:i,usageRate:l,ColorEnum:te,epochToMonthYearOnlyFormat:t}}});function he(e,t,i,l,v,ae){return S(),b(_,{modelValue:e.menu,"onUpdate:modelValue":t[1]||(t[1]=a=>e.menu=a)},{activator:o(({props:a})=>[r(ee,K(a,{padding:"4px",modelValue:e.usageRate,startColor:e.ColorEnum.Primary,endColor:e.ColorEnum.Primary,showValue:!1,thickness:"2.5px",size:"18px",style:{cursor:"pointer"}}),null,16,["modelValue","startColor","endColor"])]),default:o(()=>[r(Z,{width:"320px",padding:"16px"},{default:o(()=>[r(X,{gap:"12px"},{default:o(()=>[r(u,null,{default:o(()=>[r(u,null,{default:o(()=>[r(f,{font:"text-button"},{default:o(()=>[F(A(e.$tr("ui.chatbot.usage","AI Credits")),1)]),_:1})]),_:1}),r(u,{width:"hug"},{default:o(()=>[r(f,{font:"text-overline"},{default:o(()=>[F(A(e.epochToMonthYearOnlyFormat(e.props.periodStart??Date.now())),1)]),_:1})]),_:1})]),_:1}),r(x,{modelValue:e.usageRate,startColor:e.ColorEnum.Primary,endColor:e.ColorEnum.Primary},null,8,["modelValue","startColor","endColor"]),e.props.usageAmount!==void 0&&e.props.totalAuthorizedAmount?(S(),b(f,{key:0,font:"text-body"},{default:o(()=>[F(A(e.$tr("ui.chatbot.usage-amount","{0}€ used out of {1}€ this month",e.props.usageAmount,e.props.totalAuthorizedAmount)),1)]),_:1})):J("",!0),r(y,{width:"100%",label:e.$tr("ui.chatbot.ask-for-authorization","Ask for more credits"),onClick:t[0]||(t[0]=a=>e.$emit("click:askForAuthorization"))},null,8,["label"])]),_:1})]),_:1})]),_:1},8,["modelValue"])}const re=j(pe,[["render",he]]),ge=O({name:"FSChatBot",components:{FSButton:y,FSDialog:Q,FSChatBotUI:k,FSChatbotUsageMenu:re,FSDialogChatBotUsageLimitBody:oe},inheritAttrs:!1,props:{title:{type:String,required:!0},subtitle:{type:String,required:!0},placeholder:{type:String,required:!0},modelValue:{type:String,required:!1}},emits:["click:askForAuthorization","submit","update:modelValue"],setup(e){const{fetch:t,entity:i}=de(),l=I(!1),v=Y(()=>!!i.value&&i.value.remaining<=0);return se(()=>{t()}),{props:e,ColorEnum:te,chatBudget:i,budgetDialog:l,outOfCredits:v}}});function ce(e,t,i,l,v,ae){return S(),b(k,K({title:e.props.title,subtitle:e.props.subtitle,placeholder:e.props.placeholder,modelValue:e.props.modelValue,disableSubmit:e.outOfCredits,onSubmit:t[5]||(t[5]=a=>e.$emit("submit",a)),"onUpdate:modelValue":t[6]||(t[6]=a=>e.$emit("update:modelValue",a))},e.$attrs),le({"append-inner":o(()=>{var a,m,d;return[r(re,{usageAmount:((a=e.chatBudget)==null?void 0:a.consumed)??0,totalAuthorizedAmount:((m=e.chatBudget)==null?void 0:m.monthlyLimit)??0,periodStart:(d=e.chatBudget)==null?void 0:d.periodStart,"onClick:askForAuthorization":t[0]||(t[0]=p=>e.$emit("click:askForAuthorization"))},null,8,["usageAmount","totalAuthorizedAmount","periodStart"]),e.outOfCredits?(S(),b(y,{key:0,color:e.ColorEnum.Primary,label:e.$tr("ui.chatbot.ask-for-authorization","Ask for more credits"),onClick:t[1]||(t[1]=()=>e.budgetDialog=!0)},null,8,["color","label"])):J("",!0),B(e.$slots,"append-inner",T(R({dialog:e.budgetDialog})),()=>[r(Q,{modelValue:e.budgetDialog,"onUpdate:modelValue":t[4]||(t[4]=p=>e.budgetDialog=p),width:"648",title:e.$tr("ui.chatbot.usage","AI Credits")},{body:o(()=>[r(oe,{"onClick:cancel":t[2]||(t[2]=p=>e.budgetDialog=!1),"onClick:askForAuthorization":t[3]||(t[3]=p=>e.$emit("click:askForAuthorization"))})]),_:1},8,["modelValue","title"])])]}),_:2},[me(e.$slots,(a,m)=>({name:m,fn:o(d=>[B(e.$slots,m,T(R(d)))])}))]),1040,["title","subtitle","placeholder","modelValue","disableSubmit"])}const C=j(ge,[["render",ce]]),Tt={title:"Core/Components/ChatBot",component:C,tags:["autodocs"],argTypes:{...ie([k],C),...ne(C)}},n={render:e=>({components:{FSChatBot:C,FSRow:u},setup(){return{args:e}},template:`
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

Do you want me to create an alert for these devices?`},{type:s.UserMessage,content:"Yes, create an alert when the temperature goes above 32°C."},{type:s.BotToolMessage,content:"Creating alert"},{type:s.BotMessage,content:"Done! The alert **High temperature** is now active on the 3 devices. You will be notified by email."}],g={render:n.render,args:{...n.args,events:Array.from({length:10},()=>fe).flat().map((e,t)=>({...e,timestamp:t}))}},$="/api/foundation/core/v1/organisations/dative/chat-budgets/current",c={render:n.render,args:n.args,beforeEach:()=>(D($,{...w,consumed:w.monthlyLimit,remaining:0}),()=>D($,w))},Rt=["Default","WithSuggestions","LongConversation","OutOfCredits"];var E,V,U;n.parameters={...n.parameters,docs:{...(E=n.parameters)==null?void 0:E.docs,source:{originalSource:`{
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
}`,...(U=(V=n.parameters)==null?void 0:V.docs)==null?void 0:U.source}}};var z,M,L;h.parameters={...h.parameters,docs:{...(z=h.parameters)==null?void 0:z.docs,source:{originalSource:`{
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
}`,...(N=(H=c.parameters)==null?void 0:H.docs)==null?void 0:N.source}}};export{n as Default,g as LongConversation,c as OutOfCredits,h as WithSuggestions,Rt as __namedExportsOrder,Tt as default};
