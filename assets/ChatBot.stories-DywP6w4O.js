import{a as ne,b as ie}from"./properties-BMq2UD_t.js";import{ag as q,r as I,c as Y,al as j,am as b,ao as o,as as y,b as r,at as F,au as A,ar as J,m as K,U as se,an as le,aA as me,ax as B,ay as T,az as R,bk as D,bl as k}from"./iframe-CkBeCRg1.js";import{_ as u}from"./FSRow-pvQOH7xM.js";import{F as Q}from"./FSDialog-B5F077Ri.js";import{_ as S}from"./FSButton-DibsBrvU.js";import{F as w,C as s}from"./FSChatBotUI-D7PGw1tJ.js";import{F as X}from"./FSCol-DuxGvjN4.js";import{_ as Z}from"./FSCard-B4zJhfCb.js";import{_}from"./FSMenu-DzEGrQ-T.js";import{_ as f}from"./FSText-CyKReT4f.js";import{_ as x}from"./FSProgressBar-CT4rjSuQ.js";import{F as ee}from"./FSProgressCircle-BasjesCJ.js";import{u as ue}from"./useDateFormat-Bcmp5pMr.js";import{C as te}from"./useColors-DXDGzb1e.js";import{F as oe,u as de}from"./FSDialogChatBotUsageLimitBody-DRlEd5m4.js";import"./preload-helper-Dp1pzeXC.js";import"./css-BsKJOKfv.js";import"./useBreakpoints-BTX2vj2k.js";import"./VDialog-CRXiEEZ-.js";import"./VOverlay-Ci3oKc1-.js";import"./easing-DY7PVvcf.js";import"./anchor-CeiV1w57.js";import"./color-Ct6aOhJY.js";import"./lazy-DaoKV79x.js";import"./router-CdDLp_WU.js";import"./scopeId-VOBto022.js";import"./transition-DIJeF4Y_.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-UweVePck.js";import"./VDefaultsProvider-D2oHsLKy.js";import"./FSRouterLink-CsvEWju6.js";import"./FSSpan-DBfiF-xO.js";import"./useSlots-BabiXxuS.js";import"./useTextFonts-JIGyrvfD.js";import"./FSIcon-rdcTBtW6.js";import"./VIcon-Ctu31ROp.js";import"./size-DKGPRplY.js";import"./attrs-MHE5gvkP.js";import"./VProgressCircular-BU66BvjH.js";import"./intersectionObserver-CbgPjvW6.js";import"./FSSlideGroup-ZEHB6RxZ.js";import"./FSButtonNextIcon-CD-qBhCR.js";import"./VSlideGroup-CY3ob_ic.js";import"./index-CDns08Hh.js";import"./group-Butnmyzx.js";import"./VSlideGroupItem-XRvBNSfM.js";import"./FSMarkdown-D9ZkZcp3.js";import"./FSTextArea-CuwNffP_.js";import"./FSBaseField-CP8PArWt.js";import"./useRules-C3IZK6GJ.js";import"./VInput-CStiaVpG.js";import"./density-CmXovJGs.js";import"./VField-DkbOvk14.js";import"./VLabel-fAt9ms3k.js";import"./loader-1QOPZvdT.js";import"./VProgressLinear-BjSd6vXX.js";import"./rounded-5pa_Yr3u.js";import"./index-Dc-Krd6_.js";import"./FSFadeOut-DCHLZkbs.js";import"./VMenu-CGYtmB1Y.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./composableFactory-Cf8i2qw1.js";import"./base-C_IxgXkK.js";const pe=q({name:"FSChatbotUsageMenu",components:{FSCol:X,FSRow:u,FSCard:Z,FSMenu:_,FSText:f,FSButton:S,FSProgressBar:x,FSProgressCircle:ee},props:{usageAmount:{type:Number,required:!0},totalAuthorizedAmount:{type:Number,required:!0},periodStart:{type:Number,required:!1,default:null}},emits:["click:askForAuthorization"],setup(e){const{epochToMonthYearOnlyFormat:t}=ue(),i=I(!1),l=Y(()=>e.totalAuthorizedAmount?e.usageAmount/e.totalAuthorizedAmount:0);return{props:e,menu:i,usageRate:l,ColorEnum:te,epochToMonthYearOnlyFormat:t}}});function he(e,t,i,l,v,ae){return y(),b(_,{modelValue:e.menu,"onUpdate:modelValue":t[1]||(t[1]=a=>e.menu=a)},{activator:o(({props:a})=>[r(ee,K(a,{padding:"4px",modelValue:e.usageRate,startColor:e.ColorEnum.Primary,endColor:e.ColorEnum.Primary,showValue:!1,thickness:"2.5px",size:"18px",style:{cursor:"pointer"}}),null,16,["modelValue","startColor","endColor"])]),default:o(()=>[r(Z,{width:"320px",padding:"16px"},{default:o(()=>[r(X,{gap:"12px"},{default:o(()=>[r(u,null,{default:o(()=>[r(u,null,{default:o(()=>[r(f,{font:"text-button"},{default:o(()=>[F(A(e.$tr("ui.chatbot.usage","AI Credits")),1)]),_:1})]),_:1}),r(u,{width:"hug"},{default:o(()=>[r(f,{font:"text-overline"},{default:o(()=>[F(A(e.epochToMonthYearOnlyFormat(e.props.periodStart??Date.now())),1)]),_:1})]),_:1})]),_:1}),r(x,{modelValue:e.usageRate,startColor:e.ColorEnum.Primary,endColor:e.ColorEnum.Primary},null,8,["modelValue","startColor","endColor"]),e.props.usageAmount!==void 0&&e.props.totalAuthorizedAmount?(y(),b(f,{key:0,font:"text-body"},{default:o(()=>[F(A(e.$tr("ui.chatbot.usage-amount","{0}€ used out of {1}€ this month",e.props.usageAmount,e.props.totalAuthorizedAmount)),1)]),_:1})):J("",!0),r(S,{width:"100%",label:e.$tr("ui.chatbot.ask-for-authorization","Ask for more credits"),onClick:t[0]||(t[0]=a=>e.$emit("click:askForAuthorization"))},null,8,["label"])]),_:1})]),_:1})]),_:1},8,["modelValue"])}const re=j(pe,[["render",he]]),ge=q({name:"FSChatBot",components:{FSButton:S,FSDialog:Q,FSChatBotUI:w,FSChatbotUsageMenu:re,FSDialogChatBotUsageLimitBody:oe},inheritAttrs:!1,props:{title:{type:String,required:!0},subtitle:{type:String,required:!0},placeholder:{type:String,required:!0},modelValue:{type:String,required:!1}},emits:["click:askForAuthorization","submit","update:modelValue"],setup(e){const{fetch:t,entity:i}=de(),l=I(!1),v=Y(()=>!!i.value&&i.value.remaining<=0);return se(()=>{t()}),{props:e,ColorEnum:te,chatBudget:i,budgetDialog:l,outOfCredits:v}}});function ce(e,t,i,l,v,ae){return y(),b(w,K({title:e.props.title,subtitle:e.props.subtitle,placeholder:e.props.placeholder,modelValue:e.props.modelValue,disableSubmit:e.outOfCredits,onSubmit:t[5]||(t[5]=a=>e.$emit("submit",a)),"onUpdate:modelValue":t[6]||(t[6]=a=>e.$emit("update:modelValue",a))},e.$attrs),le({"append-inner":o(()=>{var a,m,d;return[r(re,{usageAmount:((a=e.chatBudget)==null?void 0:a.consumed)??0,totalAuthorizedAmount:((m=e.chatBudget)==null?void 0:m.monthlyLimit)??0,periodStart:(d=e.chatBudget)==null?void 0:d.periodStart,"onClick:askForAuthorization":t[0]||(t[0]=p=>e.$emit("click:askForAuthorization"))},null,8,["usageAmount","totalAuthorizedAmount","periodStart"]),e.outOfCredits?(y(),b(S,{key:0,color:e.ColorEnum.Primary,label:e.$tr("ui.chatbot.ask-for-authorization","Ask for more credits"),onClick:t[1]||(t[1]=()=>e.budgetDialog=!0)},null,8,["color","label"])):J("",!0),B(e.$slots,"append-inner",T(R({dialog:e.budgetDialog})),()=>[r(Q,{modelValue:e.budgetDialog,"onUpdate:modelValue":t[4]||(t[4]=p=>e.budgetDialog=p),width:"648",title:e.$tr("ui.chatbot.usage","AI Credits")},{body:o(()=>[r(oe,{"onClick:cancel":t[2]||(t[2]=p=>e.budgetDialog=!1),"onClick:askForAuthorization":t[3]||(t[3]=p=>e.$emit("click:askForAuthorization"))})]),_:1},8,["modelValue","title"])])]}),_:2},[me(e.$slots,(a,m)=>({name:m,fn:o(d=>[B(e.$slots,m,T(R(d)))])}))]),1040,["title","subtitle","placeholder","modelValue","disableSubmit"])}const C=j(ge,[["render",ce]]),Rt={title:"Core/Components/ChatBot",component:C,tags:["autodocs"],argTypes:{...ie([w],C),...ne(C)}},n={render:e=>({components:{FSChatBot:C,FSRow:u},setup(){return{args:e}},template:`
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

Do you want me to create an alert for these devices?`},{type:s.UserMessage,content:"Yes, create an alert when the temperature goes above 32°C."},{type:s.BotToolMessage,content:"Creating alert"},{type:s.BotMessage,content:"Done! The alert **High temperature** is now active on the 3 devices. You will be notified by email."}],g={render:n.render,args:{...n.args,events:Array.from({length:10},()=>fe).flat().map((e,t)=>({...e,timestamp:t}))}},$="/api/foundation/core/v1/organisations/dative/chat-budgets/current",c={render:n.render,args:n.args,beforeEach:()=>(D($,{...k,consumed:k.monthlyLimit,remaining:0}),()=>D($,k))},Dt=["Default","WithSuggestions","LongConversation","OutOfCredits"];var E,U,V;n.parameters={...n.parameters,docs:{...(E=n.parameters)==null?void 0:E.docs,source:{originalSource:`{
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
}`,...(L=(M=h.parameters)==null?void 0:M.docs)==null?void 0:L.source}}};var W,P,G;g.parameters={...g.parameters,docs:{...(W=g.parameters)==null?void 0:W.docs,source:{originalSource:`{
  render: Default.render,
  args: {
    ...Default.args,
    events: Array.from({ length: 10 }, () => exchange).flat().map((event, index) => ({ ...event, timestamp: index })) as ChatbotEvent[],
  },
}`,...(G=(P=g.parameters)==null?void 0:P.docs)==null?void 0:G.source}}};var H,N,O;c.parameters={...c.parameters,docs:{...(H=c.parameters)==null?void 0:H.docs,source:{originalSource:`{
  render: Default.render,
  args: Default.args,
  beforeEach: () => {
    onGetWithRegex(CHAT_BUDGET_URL, { ...CURRENT_CHATBUDGET, consumed: CURRENT_CHATBUDGET.monthlyLimit, remaining: 0 });
    return () => onGetWithRegex(CHAT_BUDGET_URL, CURRENT_CHATBUDGET);
  },
}`,...(O=(N=c.parameters)==null?void 0:N.docs)==null?void 0:O.source}}};export{n as Default,g as LongConversation,c as OutOfCredits,h as WithSuggestions,Dt as __namedExportsOrder,Rt as default};
