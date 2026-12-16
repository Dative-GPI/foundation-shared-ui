import{a as ne,b as ie}from"./properties-BMq2UD_t.js";import{af as O,r as I,c as Y,ak as j,al as b,an as o,ar as y,b as r,as as F,at as A,aq as J,m as K,S as se,am as me,az as le,aw as B,ax as T,ay as R,bj as D,bk as k}from"./iframe-N_eZX91G.js";import{_ as u}from"./FSRow-Cr7N7pe6.js";import{F as Q}from"./FSDialog-61aAN8av.js";import{_ as S}from"./FSButton-Bwbj26pX.js";import{F as w,C as s}from"./FSChatBotUI-CJ9sfieH.js";import{F as X}from"./FSCol-Bs5xjseE.js";import{_ as Z}from"./FSCard-Ci3-P-3B.js";import{_}from"./FSMenu-C6z6gl4R.js";import{_ as f}from"./FSText-BdWKA7sD.js";import{_ as x}from"./FSProgressBar-DLaWCfC7.js";import{F as ee}from"./FSProgressCircle-DrDRrr26.js";import{u as ue}from"./useDateFormat-BS7zDSFQ.js";import{C as te}from"./useColors-DCqw6_4O.js";import{F as oe,u as de}from"./FSDialogChatBotUsageLimitBody-DA8yx7F8.js";import"./preload-helper-Dp1pzeXC.js";import"./css-B6jVcL5O.js";import"./useBreakpoints-YVsobryZ.js";import"./VDialog-D-eXikkp.js";import"./VOverlay-7lnC6GMd.js";import"./easing-DY7PVvcf.js";import"./anchor-D411j8ez.js";import"./color-CcxwSv-O.js";import"./lazy-EebY3Qgy.js";import"./router-CNMQSaeg.js";import"./scopeId-DwtMSXKN.js";import"./transition-CSCRBuTx.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-QRyaR1iR.js";import"./VDefaultsProvider-C_bkVv5R.js";import"./FSRouterLink-DAiQaDKM.js";import"./FSSpan-CxZdmX1U.js";import"./useSlots-BQMmUBEX.js";import"./FSIcon-CWXYB0Ys.js";import"./VIcon-D9X-vKoW.js";import"./size-t5A3ubR6.js";import"./attrs-MHE5gvkP.js";import"./VProgressCircular-CFEaSesD.js";import"./intersectionObserver-BiGmHNAq.js";import"./FSSlideGroup-CFQZMCd2.js";import"./FSButtonNextIcon-Cd2xWu1C.js";import"./VSlideGroup-DKKjo6Gh.js";import"./index-D7R-gjYM.js";import"./group-DGuShm_D.js";import"./VSlideGroupItem-B6mUn909.js";import"./FSMarkdown-DS1GlJdj.js";import"./FSTextArea-DtBpC03F.js";import"./FSBaseField-DuRXDtZI.js";import"./useRules-D7ZJnK71.js";import"./VInput-D5Ac0r-T.js";import"./density-CGzq8DKi.js";import"./VField-DBuFvs83.js";import"./VLabel-6P2145jJ.js";import"./loader-CtezURM-.js";import"./VProgressLinear-DlbcXLFo.js";import"./rounded-sbOa14q5.js";import"./index-B9wc0nUu.js";import"./FSFadeOut-AVZkGDTU.js";import"./vuetify-CTP8_15k.js";import"./VMenu-DH1VE8XG.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./composableFactory-BWuivuWL.js";import"./base-CHNTGjx2.js";const pe=O({name:"FSChatbotUsageMenu",components:{FSCol:X,FSRow:u,FSCard:Z,FSMenu:_,FSText:f,FSButton:S,FSProgressBar:x,FSProgressCircle:ee},props:{usageAmount:{type:Number,required:!0},totalAuthorizedAmount:{type:Number,required:!0},periodStart:{type:Number,required:!1,default:null}},emits:["click:askForAuthorization"],setup(e){const{epochToMonthYearOnlyFormat:t}=ue(),i=I(!1),m=Y(()=>e.totalAuthorizedAmount?e.usageAmount/e.totalAuthorizedAmount:0);return{props:e,menu:i,usageRate:m,ColorEnum:te,epochToMonthYearOnlyFormat:t}}});function he(e,t,i,m,v,ae){return y(),b(_,{modelValue:e.menu,"onUpdate:modelValue":t[1]||(t[1]=a=>e.menu=a)},{activator:o(({props:a})=>[r(ee,K(a,{padding:"4px",modelValue:e.usageRate,startColor:e.ColorEnum.Primary,endColor:e.ColorEnum.Primary,showValue:!1,thickness:"2.5px",size:"18px",style:{cursor:"pointer"}}),null,16,["modelValue","startColor","endColor"])]),default:o(()=>[r(Z,{width:"320px",padding:"16px"},{default:o(()=>[r(X,{gap:"12px"},{default:o(()=>[r(u,null,{default:o(()=>[r(u,null,{default:o(()=>[r(f,{font:"text-button"},{default:o(()=>[F(A(e.$tr("ui.chatbot.usage","AI Credits")),1)]),_:1})]),_:1}),r(u,{width:"hug"},{default:o(()=>[r(f,{font:"text-overline"},{default:o(()=>[F(A(e.epochToMonthYearOnlyFormat(e.props.periodStart??Date.now())),1)]),_:1})]),_:1})]),_:1}),r(x,{modelValue:e.usageRate,startColor:e.ColorEnum.Primary,endColor:e.ColorEnum.Primary},null,8,["modelValue","startColor","endColor"]),e.props.usageAmount!==void 0&&e.props.totalAuthorizedAmount?(y(),b(f,{key:0,font:"text-body"},{default:o(()=>[F(A(e.$tr("ui.chatbot.usage-amount","{0}€ used out of {1}€ this month",e.props.usageAmount,e.props.totalAuthorizedAmount)),1)]),_:1})):J("",!0),r(S,{width:"100%",label:e.$tr("ui.chatbot.ask-for-authorization","Ask for more credits"),onClick:t[0]||(t[0]=a=>e.$emit("click:askForAuthorization"))},null,8,["label"])]),_:1})]),_:1})]),_:1},8,["modelValue"])}const re=j(pe,[["render",he]]),ge=O({name:"FSChatBot",components:{FSButton:S,FSDialog:Q,FSChatBotUI:w,FSChatbotUsageMenu:re,FSDialogChatBotUsageLimitBody:oe},inheritAttrs:!1,props:{title:{type:String,required:!0},subtitle:{type:String,required:!0},placeholder:{type:String,required:!0},modelValue:{type:String,required:!1}},emits:["click:askForAuthorization","submit","update:modelValue"],setup(e){const{fetch:t,entity:i}=de(),m=I(!1),v=Y(()=>!!i.value&&i.value.remaining<=0);return se(()=>{t()}),{props:e,ColorEnum:te,chatBudget:i,budgetDialog:m,outOfCredits:v}}});function ce(e,t,i,m,v,ae){return y(),b(w,K({title:e.props.title,subtitle:e.props.subtitle,placeholder:e.props.placeholder,modelValue:e.props.modelValue,disableSubmit:e.outOfCredits,onSubmit:t[5]||(t[5]=a=>e.$emit("submit",a)),"onUpdate:modelValue":t[6]||(t[6]=a=>e.$emit("update:modelValue",a))},e.$attrs),me({"append-inner":o(()=>{var a,l,d;return[r(re,{usageAmount:((a=e.chatBudget)==null?void 0:a.consumed)??0,totalAuthorizedAmount:((l=e.chatBudget)==null?void 0:l.monthlyLimit)??0,periodStart:(d=e.chatBudget)==null?void 0:d.periodStart,"onClick:askForAuthorization":t[0]||(t[0]=p=>e.$emit("click:askForAuthorization"))},null,8,["usageAmount","totalAuthorizedAmount","periodStart"]),e.outOfCredits?(y(),b(S,{key:0,color:e.ColorEnum.Primary,label:e.$tr("ui.chatbot.ask-for-authorization","Ask for more credits"),onClick:t[1]||(t[1]=()=>e.budgetDialog=!0)},null,8,["color","label"])):J("",!0),B(e.$slots,"append-inner",T(R({dialog:e.budgetDialog})),()=>[r(Q,{modelValue:e.budgetDialog,"onUpdate:modelValue":t[4]||(t[4]=p=>e.budgetDialog=p),width:"648",title:e.$tr("ui.chatbot.usage","AI Credits")},{body:o(()=>[r(oe,{"onClick:cancel":t[2]||(t[2]=p=>e.budgetDialog=!1),"onClick:askForAuthorization":t[3]||(t[3]=p=>e.$emit("click:askForAuthorization"))})]),_:1},8,["modelValue","title"])])]}),_:2},[le(e.$slots,(a,l)=>({name:l,fn:o(d=>[B(e.$slots,l,T(R(d)))])}))]),1040,["title","subtitle","placeholder","modelValue","disableSubmit"])}const C=j(ge,[["render",ce]]),Rt={title:"Core/Components/ChatBot",component:C,tags:["autodocs"],argTypes:{...ie([w],C),...ne(C)}},n={render:e=>({components:{FSChatBot:C,FSRow:u},setup(){return{args:e}},template:`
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

Do you want me to create an alert for these devices?`},{type:s.UserMessage,content:"Yes, create an alert when the temperature goes above 32°C."},{type:s.BotToolMessage,content:"Creating alert"},{type:s.BotMessage,content:"Done! The alert **High temperature** is now active on the 3 devices. You will be notified by email."}],g={render:n.render,args:{...n.args,events:Array.from({length:10},()=>fe).flat().map((e,t)=>({...e,timestamp:t}))}},$="/api/foundation/core/v1/organisations/dative/chat-budgets/current",c={render:n.render,args:n.args,beforeEach:()=>(D($,{...k,consumed:k.monthlyLimit,remaining:0}),()=>D($,k))},Dt=["Default","WithSuggestions","LongConversation","OutOfCredits"];var E,V,U;n.parameters={...n.parameters,docs:{...(E=n.parameters)==null?void 0:E.docs,source:{originalSource:`{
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
}`,...(N=(H=c.parameters)==null?void 0:H.docs)==null?void 0:N.source}}};export{n as Default,g as LongConversation,c as OutOfCredits,h as WithSuggestions,Dt as __namedExportsOrder,Rt as default};
