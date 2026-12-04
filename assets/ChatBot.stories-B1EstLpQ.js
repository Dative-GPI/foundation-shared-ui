import{a as oe,b as re}from"./properties-Qw-O9fbT.js";import{af as Y,r as j,c as J,ag as K,ah as S,aj as o,an as i,ao as y,b as r,ap as k,aq as w,am as Q,m as X,R as ae,ai as ne,ay as se,at as T,au as D,av as R,bf as U,bg as $}from"./iframe-C6XcUpek.js";import{F as p}from"./FSRow-DTqjarAx.js";import{F as ie}from"./FSDialog-BidQB0P1.js";import{F}from"./FSButton-B20F41Dg.js";import{F as Z,C as l}from"./FSChatBotUI-HXTAzfjj.js";import{F as _}from"./FSCol-D0cfG9wp.js";import{F as le}from"./FSCard-CKKbtyWX.js";import{F as me}from"./FSMenu-uubLqN6p.js";import{F as ue}from"./FSText-ByvVNocT.js";import{F as de}from"./FSProgressBar-B9c4prL_.js";import{F as pe}from"./FSProgressCircle-C6s4_n8O.js";import{u as he}from"./useDateFormat-BqL4_dR3.js";import{C as x}from"./useColors-B7w7mNm3.js";import{F as ge,u as ce}from"./FSDialogChatBotUsageLimitBody-CRBs9iwy.js";import"./preload-helper-Dp1pzeXC.js";import"./css-DRrVMwlv.js";import"./useBreakpoints-jluQhiiN.js";import"./VDialog-MrmjKX-Y.js";import"./VOverlay-BRkUYhCX.js";import"./easing-DY7PVvcf.js";import"./anchor-DV1FndHI.js";import"./color-tFOZ4N26.js";import"./lazy-dbb2aW4f.js";import"./router-DDH90FhI.js";import"./scopeId-BvjwtmQS.js";import"./transition-CmB_j7Dq.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C4wsq7PL.js";import"./VDefaultsProvider-CAo0xeaA.js";import"./FSRouterLink-C1FAT5Cs.js";import"./FSSpan-CZVQP_Q4.js";import"./useSlots-q4jxVzfx.js";import"./FSIcon-BJ6xlTRl.js";import"./VIcon-CP--Ny1S.js";import"./size-7DzDip6s.js";import"./VProgressCircular-DwdRW7VI.js";import"./intersectionObserver-3urkT1sl.js";import"./FSSlideGroup-B7spHzLT.js";import"./FSButtonNextIcon-CkRyPNOh.js";import"./VSlideGroup-CQDjKM_t.js";import"./index-CQnHMG20.js";import"./group-BZ-gnG0e.js";import"./VSlideGroupItem-Bqwoo6bM.js";import"./FSMarkdown-DUde90t8.js";import"./FSTextArea-Uu2IXR0_.js";import"./FSBaseField-BGcmCVNx.js";import"./useRules-BEprJMJf.js";import"./VField-BWDHCCAA.js";import"./VLabel-oNnt0eYQ.js";import"./VInput-C4uvAjLJ.js";import"./density-BkucZmPB.js";import"./loader-Cwi_YUaF.js";import"./VProgressLinear-C5RAIKzb.js";import"./rounded-BWTlvFTj.js";import"./index-CuNRufVb.js";import"./FSFadeOut-Dpe-S69L.js";import"./VMenu-DkO-z7uz.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./composableFactory-DntcoiIk.js";import"./base-7AdV28L9.js";const fe=Y({name:"FSChatbotUsageMenu",components:{FSCol:_,FSRow:p,FSCard:le,FSMenu:me,FSText:ue,FSButton:F,FSProgressBar:de,FSProgressCircle:pe},props:{usageAmount:{type:Number,required:!0,default:0},totalAuthorizedAmount:{type:Number,required:!0,default:0},periodStart:{type:Number,required:!1,default:null}},emits:["click:ask-for-authorization"],setup(e){const{epochToMonthYearOnlyFormat:t}=he(),m=j(!1),u=J(()=>e.totalAuthorizedAmount?e.usageAmount/e.totalAuthorizedAmount:0);return{menu:m,usageRate:u,ColorEnum:x,epochToMonthYearOnlyFormat:t}}});function Ce(e,t,m,u,ee,te){const v=i("FSProgressCircle"),d=i("FSText"),A=i("FSProgressBar"),B=i("FSCard"),s=i("FSMenu");return y(),S(s,{modelValue:e.menu,"onUpdate:modelValue":t[1]||(t[1]=a=>e.menu=a)},{activator:o(({props:a})=>[r(v,X(a,{padding:"4px",modelValue:e.usageRate,startColor:e.ColorEnum.Primary,endColor:e.ColorEnum.Primary,showValue:!1,thickness:"2.5px",size:"18px",style:{cursor:"pointer"}}),null,16,["modelValue","startColor","endColor"])]),default:o(()=>[r(B,{width:"320px",padding:"16px"},{default:o(()=>[r(_,{gap:"12px"},{default:o(()=>[r(p,null,{default:o(()=>[r(p,null,{default:o(()=>[r(d,{font:"text-button"},{default:o(()=>[k(w(e.$tr("ui.chatbot.usage","AI Credits")),1)]),_:1})]),_:1}),r(p,{width:"hug"},{default:o(()=>[r(d,{font:"text-overline"},{default:o(()=>[k(w(e.epochToMonthYearOnlyFormat(e.$props.periodStart??Date.now())),1)]),_:1})]),_:1})]),_:1}),r(A,{modelValue:e.usageRate,startColor:e.ColorEnum.Primary,endColor:e.ColorEnum.Primary},null,8,["modelValue","startColor","endColor"]),e.$props.usageAmount!==void 0&&e.$props.totalAuthorizedAmount?(y(),S(d,{key:0,font:"text-body"},{default:o(()=>[k(w(e.$tr("ui.chatbot.usage-amount","{0}€ used out of {1}€ this month",e.$props.usageAmount,e.$props.totalAuthorizedAmount)),1)]),_:1})):Q("",!0),r(F,{width:"100%",label:e.$tr("ui.chatbot.ask-for-authorization","Ask for more credits"),onClick:t[0]||(t[0]=a=>e.$emit("click:ask-for-authorization"))},null,8,["label"])]),_:1})]),_:1})]),_:1},8,["modelValue"])}const be=K(fe,[["render",Ce]]),Se=Y({name:"FSChatBot",components:{FSButton:F,FSDialog:ie,FSChatBotUI:Z,FSChatbotUsageMenu:be,FSDialogChatBotUsageLimitBody:ge},inheritAttrs:!1,props:{title:{type:String,required:!0},subtitle:{type:String,required:!0},placeholder:{type:String,required:!0},modelValue:{type:String,required:!1}},emits:["click:ask-for-authorization","submit","update:modelValue"],setup(){const{fetch:e,entity:t}=ce(),m=j(!1),u=J(()=>!!t.value&&t.value.remaining<=0);return ae(()=>{e()}),{ColorEnum:x,chatBudget:t,budgetDialog:m,outOfCredits:u}}});function ye(e,t,m,u,ee,te){const v=i("FSChatbotUsageMenu"),d=i("FSDialogChatBotUsageLimitBody"),A=i("FSDialog"),B=i("FSChatBotUI");return y(),S(B,X({title:e.$props.title,subtitle:e.$props.subtitle,placeholder:e.$props.placeholder,modelValue:e.$props.modelValue,disableSubmit:e.outOfCredits,onSubmit:t[5]||(t[5]=s=>e.$emit("submit",s)),"onUpdate:modelValue":t[6]||(t[6]=s=>e.$emit("update:modelValue",s))},e.$attrs),ne({"append-inner":o(()=>{var s,a,h;return[r(v,{usageAmount:((s=e.chatBudget)==null?void 0:s.consumed)??0,totalAuthorizedAmount:((a=e.chatBudget)==null?void 0:a.monthlyLimit)??0,periodStart:(h=e.chatBudget)==null?void 0:h.periodStart,"onClick:askForAuthorization":t[0]||(t[0]=g=>e.$emit("click:ask-for-authorization"))},null,8,["usageAmount","totalAuthorizedAmount","periodStart"]),e.outOfCredits?(y(),S(F,{key:0,color:e.ColorEnum.Primary,label:e.$tr("ui.chatbot.ask-for-authorization","Ask for more credits"),onClick:t[1]||(t[1]=()=>e.budgetDialog=!0)},null,8,["color","label"])):Q("",!0),T(e.$slots,"append-inner",D(R({dialog:e.budgetDialog})),()=>[r(A,{modelValue:e.budgetDialog,"onUpdate:modelValue":t[4]||(t[4]=g=>e.budgetDialog=g),width:"648",title:e.$tr("ui.chatbot.usage","AI Credits")},{body:o(()=>[r(d,{"onClick:cancel":t[2]||(t[2]=g=>e.budgetDialog=!1),"onClick:askForAuthorization":t[3]||(t[3]=g=>e.$emit("click:ask-for-authorization"))})]),_:1},8,["modelValue","title"])])]}),_:2},[se(e.$slots,(s,a)=>({name:a,fn:o(h=>[T(e.$slots,a,D(R(h)))])}))]),1040,["title","subtitle","placeholder","modelValue","disableSubmit"])}const b=K(Se,[["render",ye]]),Ut={title:"Core/Components/ChatBot",component:b,tags:["autodocs"],argTypes:{...re([Z],b),...oe(b)}},n={render:e=>({components:{FSChatBot:b,FSRow:p},setup(){return{args:e}},template:`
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
    `}),args:{title:"How can I help you?",subtitle:"Ask a question about your devices or dashboards",placeholder:"Write a message...",modelValue:""}},c={render:n.render,args:{...n.args,events:[],suggestions:[{icon:"mdi-view-dashboard-outline",title:"Create a dashboard",description:"Build a dashboard from your devices data",prompt:"Create a dashboard for my devices"},{icon:"mdi-chart-line",title:"Analyse a trend",description:"Explain the evolution of a measure over the last week",prompt:"Analyse the temperature trend of last week"},{icon:"mdi-alert-outline",title:"Review alerts",description:"Summarize the alerts raised in the last 24 hours with a description that is a real book because of its length",prompt:"Summarize the alerts of the last 24 hours"},{icon:"mdi-map-marker-outline",title:"Locate devices",description:"Find the devices that went offline today",prompt:"Which devices went offline today?"}]}},Fe=[{type:l.UserMessage,content:"Which devices had a temperature above 30°C this week?"},{type:l.BotToolMessage,content:"Reading devices list"},{type:l.BotToolMessage,content:"Fetching temperature data"},{type:l.BotMessage,content:`Three devices exceeded **30°C** this week:

- **Boiler room** — 34.2°C on Tuesday
- **Warehouse B** — 31.8°C on Wednesday
- **Roof sensor** — 30.4°C on Friday

Do you want me to create an alert for these devices?`},{type:l.UserMessage,content:"Yes, create an alert when the temperature goes above 32°C."},{type:l.BotToolMessage,content:"Creating alert"},{type:l.BotMessage,content:"Done! The alert **High temperature** is now active on the 3 devices. You will be notified by email."}],f={render:n.render,args:{...n.args,events:Array.from({length:10},()=>Fe).flat().map((e,t)=>({...e,timestamp:t}))}},E="/api/foundation/core/v1/organisations/dative/chat-budgets/current",C={render:n.render,args:n.args,beforeEach:()=>(U(E,{...$,consumed:$.monthlyLimit,remaining:0}),()=>U(E,$))},Et=["Default","WithSuggestions","LongConversation","OutOfCredits"];var V,z,M;n.parameters={...n.parameters,docs:{...(V=n.parameters)==null?void 0:V.docs,source:{originalSource:`{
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
}`,...(M=(z=n.parameters)==null?void 0:z.docs)==null?void 0:M.source}}};var L,P,W;c.parameters={...c.parameters,docs:{...(L=c.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
}`,...(W=(P=c.parameters)==null?void 0:P.docs)==null?void 0:W.source}}};var q,G,H;f.parameters={...f.parameters,docs:{...(q=f.parameters)==null?void 0:q.docs,source:{originalSource:`{
  render: Default.render,
  args: {
    ...Default.args,
    events: Array.from({ length: 10 }, () => exchange).flat().map((event, index) => ({ ...event, timestamp: index })) as ChatbotEvent[],
  },
}`,...(H=(G=f.parameters)==null?void 0:G.docs)==null?void 0:H.source}}};var N,O,I;C.parameters={...C.parameters,docs:{...(N=C.parameters)==null?void 0:N.docs,source:{originalSource:`{
  render: Default.render,
  args: Default.args,
  beforeEach: () => {
    onGetWithRegex(CHAT_BUDGET_URL, { ...CURRENT_CHATBUDGET, consumed: CURRENT_CHATBUDGET.monthlyLimit, remaining: 0 });
    return () => onGetWithRegex(CHAT_BUDGET_URL, CURRENT_CHATBUDGET);
  },
}`,...(I=(O=C.parameters)==null?void 0:O.docs)==null?void 0:I.source}}};export{n as Default,f as LongConversation,C as OutOfCredits,c as WithSuggestions,Et as __namedExportsOrder,Ut as default};
