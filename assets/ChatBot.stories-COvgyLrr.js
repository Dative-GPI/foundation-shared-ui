import{a as oe,b as re}from"./properties-Qw-O9fbT.js";import{ad as Y,r as j,c as J,ae as K,af as S,ah as o,al as i,am as F,b as r,an as k,ao as w,ak as Q,m as X,R as ae,ag as ne,aw as se,ar as T,as as D,at as R,bc as U,bd as $}from"./iframe-BA_5j3Yx.js";import{F as p}from"./FSRow-DXg4tkDj.js";import{F as ie}from"./FSDialog-DDis1LZv.js";import{F as y}from"./FSButton-KNHNJCt6.js";import{F as Z,C as l}from"./FSChatBotUI-yIPOcub6.js";import{F as _}from"./FSCol-DsQBcOF1.js";import{F as le}from"./FSCard-lj7OQw6v.js";import{F as me}from"./FSMenu-7c0ofHCz.js";import{F as ue}from"./FSText-D7oq31NB.js";import{F as de}from"./FSProgressBar-5n2MJ-yP.js";import{F as pe}from"./FSProgressCircle-BX_OSEyA.js";import{u as he}from"./useDateFormat-CSG9dFK0.js";import{C as x}from"./useColors-DoMEMiiA.js";import{F as ge,u as ce}from"./FSDialogChatBotUsageLimitBody-Bg9eiL9b.js";import"./preload-helper-Dp1pzeXC.js";import"./css-BG3pk8St.js";import"./useBreakpoints-D9vy3l3Y.js";import"./VDialog-C4B9kc5o.js";import"./VOverlay-CRZbzWX5.js";import"./easing-DY7PVvcf.js";import"./anchor-BH1qGRT6.js";import"./color-D0naL10Y.js";import"./lazy-ChmA0NFJ.js";import"./router-DZE3r695.js";import"./scopeId-DoDtofjg.js";import"./transition-D8CuXEPr.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DRNlfdWm.js";import"./VDefaultsProvider-B9PItuzT.js";import"./FSRouterLink-BYy7ekAH.js";import"./FSSpan-B4FaiMu-.js";import"./useSlots-198ZAz2t.js";import"./FSIcon-VHWSg40z.js";import"./VIcon-cOSes0AN.js";import"./size-CIMC8sfB.js";import"./VProgressCircular-C_aG1KR6.js";import"./intersectionObserver-BPbDnlb2.js";import"./FSSlideGroup-COLyeAiC.js";import"./FSButtonNextIcon-CtpdBpVC.js";import"./VSlideGroup-BLW3G-H1.js";import"./index-BKzF_qPE.js";import"./group-DfpjW3zB.js";import"./VSlideGroupItem-LwcG536P.js";import"./FSMarkdown-DABTnpdn.js";import"./FSTextArea-UlliV-Mn.js";import"./FSBaseField-BqsZ3yfA.js";import"./useRules-ilGMijOd.js";import"./VField-D-JQiGZd.js";import"./VLabel-ClZrJ-dm.js";import"./VInput-PIBurckS.js";import"./density-CwoznOpw.js";import"./loader-N-DgLuGw.js";import"./VProgressLinear-5SaN0y5Y.js";import"./rounded-FgSGa9rN.js";import"./index-B8NMjeEA.js";import"./FSFadeOut-D_aY6XOv.js";import"./VMenu-uGQ08lLr.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./composableFactory-dL1w0j3x.js";import"./base-D9UyQI5D.js";const fe=Y({name:"FSChatbotUsageMenu",components:{FSCol:_,FSRow:p,FSCard:le,FSMenu:me,FSText:ue,FSButton:y,FSProgressBar:de,FSProgressCircle:pe},props:{usageAmount:{type:Number,required:!0,default:0},totalAuthorizedAmount:{type:Number,required:!0,default:0},periodStart:{type:Number,required:!1,default:null}},emits:["click:ask-for-authorization"],setup(e){const{epochToMonthYearOnlyFormat:t}=he(),m=j(!1),u=J(()=>e.totalAuthorizedAmount?e.usageAmount/e.totalAuthorizedAmount:0);return{menu:m,usageRate:u,ColorEnum:x,epochToMonthYearOnlyFormat:t}}});function Ce(e,t,m,u,ee,te){const v=i("FSProgressCircle"),d=i("FSText"),A=i("FSProgressBar"),B=i("FSCard"),s=i("FSMenu");return F(),S(s,{modelValue:e.menu,"onUpdate:modelValue":t[1]||(t[1]=a=>e.menu=a)},{activator:o(({props:a})=>[r(v,X(a,{padding:"4px",modelValue:e.usageRate,startColor:e.ColorEnum.Primary,endColor:e.ColorEnum.Primary,showValue:!1,thickness:"2.5px",size:"18px",style:{cursor:"pointer"}}),null,16,["modelValue","startColor","endColor"])]),default:o(()=>[r(B,{width:"320px",padding:"16px"},{default:o(()=>[r(_,{gap:"12px"},{default:o(()=>[r(p,null,{default:o(()=>[r(p,null,{default:o(()=>[r(d,{font:"text-button"},{default:o(()=>[k(w(e.$tr("ui.chatbot.usage","AI Credits")),1)]),_:1})]),_:1}),r(p,{width:"hug"},{default:o(()=>[r(d,{font:"text-overline"},{default:o(()=>[k(w(e.epochToMonthYearOnlyFormat(e.$props.periodStart??Date.now())),1)]),_:1})]),_:1})]),_:1}),r(A,{modelValue:e.usageRate,startColor:e.ColorEnum.Primary,endColor:e.ColorEnum.Primary},null,8,["modelValue","startColor","endColor"]),e.$props.usageAmount!==void 0&&e.$props.totalAuthorizedAmount?(F(),S(d,{key:0,font:"text-body"},{default:o(()=>[k(w(e.$tr("ui.chatbot.usage-amount","{0}€ used out of {1}€ this month",e.$props.usageAmount,e.$props.totalAuthorizedAmount)),1)]),_:1})):Q("",!0),r(y,{width:"100%",label:e.$tr("ui.chatbot.ask-for-authorization","Ask for more credits"),onClick:t[0]||(t[0]=a=>e.$emit("click:ask-for-authorization"))},null,8,["label"])]),_:1})]),_:1})]),_:1},8,["modelValue"])}const be=K(fe,[["render",Ce]]),Se=Y({name:"FSChatBot",components:{FSButton:y,FSDialog:ie,FSChatBotUI:Z,FSChatbotUsageMenu:be,FSDialogChatBotUsageLimitBody:ge},inheritAttrs:!1,props:{title:{type:String,required:!0},subtitle:{type:String,required:!0},placeholder:{type:String,required:!0},modelValue:{type:String,required:!1}},emits:["click:ask-for-authorization","submit","update:modelValue"],setup(){const{fetch:e,entity:t}=ce(),m=j(!1),u=J(()=>!!t.value&&t.value.remaining<=0);return ae(()=>{e()}),{ColorEnum:x,chatBudget:t,budgetDialog:m,outOfCredits:u}}});function Fe(e,t,m,u,ee,te){const v=i("FSChatbotUsageMenu"),d=i("FSDialogChatBotUsageLimitBody"),A=i("FSDialog"),B=i("FSChatBotUI");return F(),S(B,X({title:e.$props.title,subtitle:e.$props.subtitle,placeholder:e.$props.placeholder,modelValue:e.$props.modelValue,disableSubmit:e.outOfCredits,onSubmit:t[5]||(t[5]=s=>e.$emit("submit",s)),"onUpdate:modelValue":t[6]||(t[6]=s=>e.$emit("update:modelValue",s))},e.$attrs),ne({"append-inner":o(()=>{var s,a,h;return[r(v,{usageAmount:((s=e.chatBudget)==null?void 0:s.consumed)??0,totalAuthorizedAmount:((a=e.chatBudget)==null?void 0:a.monthlyLimit)??0,periodStart:(h=e.chatBudget)==null?void 0:h.periodStart,"onClick:askForAuthorization":t[0]||(t[0]=g=>e.$emit("click:ask-for-authorization"))},null,8,["usageAmount","totalAuthorizedAmount","periodStart"]),e.outOfCredits?(F(),S(y,{key:0,color:e.ColorEnum.Primary,label:e.$tr("ui.chatbot.ask-for-authorization","Ask for more credits"),onClick:t[1]||(t[1]=()=>e.budgetDialog=!0)},null,8,["color","label"])):Q("",!0),T(e.$slots,"append-inner",D(R({dialog:e.budgetDialog})),()=>[r(A,{modelValue:e.budgetDialog,"onUpdate:modelValue":t[4]||(t[4]=g=>e.budgetDialog=g),width:"648",title:e.$tr("ui.chatbot.usage","AI Credits")},{body:o(()=>[r(d,{"onClick:cancel":t[2]||(t[2]=g=>e.budgetDialog=!1),"onClick:askForAuthorization":t[3]||(t[3]=g=>e.$emit("click:ask-for-authorization"))})]),_:1},8,["modelValue","title"])])]}),_:2},[se(e.$slots,(s,a)=>({name:a,fn:o(h=>[T(e.$slots,a,D(R(h)))])}))]),1040,["title","subtitle","placeholder","modelValue","disableSubmit"])}const b=K(Se,[["render",Fe]]),Ut={title:"Core/Components/ChatBot",component:b,tags:["autodocs"],argTypes:{...re([Z],b),...oe(b)}},n={render:e=>({components:{FSChatBot:b,FSRow:p},setup(){return{args:e}},template:`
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
    `}),args:{title:"How can I help you?",subtitle:"Ask a question about your devices or dashboards",placeholder:"Write a message...",modelValue:""}},c={render:n.render,args:{...n.args,events:[],suggestions:[{icon:"mdi-view-dashboard-outline",title:"Create a dashboard",description:"Build a dashboard from your devices data",prompt:"Create a dashboard for my devices"},{icon:"mdi-chart-line",title:"Analyse a trend",description:"Explain the evolution of a measure over the last week",prompt:"Analyse the temperature trend of last week"},{icon:"mdi-alert-outline",title:"Review alerts",description:"Summarize the alerts raised in the last 24 hours with a description that is a real book because of its length",prompt:"Summarize the alerts of the last 24 hours"},{icon:"mdi-map-marker-outline",title:"Locate devices",description:"Find the devices that went offline today",prompt:"Which devices went offline today?"}]}},ye=[{type:l.UserMessage,content:"Which devices had a temperature above 30°C this week?"},{type:l.BotToolMessage,content:"Reading devices list"},{type:l.BotToolMessage,content:"Fetching temperature data"},{type:l.BotMessage,content:`Three devices exceeded **30°C** this week:

- **Boiler room** — 34.2°C on Tuesday
- **Warehouse B** — 31.8°C on Wednesday
- **Roof sensor** — 30.4°C on Friday

Do you want me to create an alert for these devices?`},{type:l.UserMessage,content:"Yes, create an alert when the temperature goes above 32°C."},{type:l.BotToolMessage,content:"Creating alert"},{type:l.BotMessage,content:"Done! The alert **High temperature** is now active on the 3 devices. You will be notified by email."}],f={render:n.render,args:{...n.args,events:Array.from({length:10},()=>ye).flat().map((e,t)=>({...e,timestamp:t}))}},E="/api/foundation/core/v1/organisations/dative/chat-budgets/current",C={render:n.render,args:n.args,beforeEach:()=>(U(E,{...$,consumed:$.monthlyLimit,remaining:0}),()=>U(E,$))},Et=["Default","WithSuggestions","LongConversation","OutOfCredits"];var V,z,M;n.parameters={...n.parameters,docs:{...(V=n.parameters)==null?void 0:V.docs,source:{originalSource:`{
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
}`,...(W=(P=c.parameters)==null?void 0:P.docs)==null?void 0:W.source}}};var G,H,N;f.parameters={...f.parameters,docs:{...(G=f.parameters)==null?void 0:G.docs,source:{originalSource:`{
  render: Default.render,
  args: {
    ...Default.args,
    events: Array.from({ length: 10 }, () => exchange).flat().map((event, index) => ({ ...event, timestamp: index })) as ChatbotEvent[],
  },
}`,...(N=(H=f.parameters)==null?void 0:H.docs)==null?void 0:N.source}}};var O,q,I;C.parameters={...C.parameters,docs:{...(O=C.parameters)==null?void 0:O.docs,source:{originalSource:`{
  render: Default.render,
  args: Default.args,
  beforeEach: () => {
    onGetWithRegex(CHAT_BUDGET_URL, { ...CURRENT_CHATBUDGET, consumed: CURRENT_CHATBUDGET.monthlyLimit, remaining: 0 });
    return () => onGetWithRegex(CHAT_BUDGET_URL, CURRENT_CHATBUDGET);
  },
}`,...(I=(q=C.parameters)==null?void 0:q.docs)==null?void 0:I.source}}};export{n as Default,f as LongConversation,C as OutOfCredits,c as WithSuggestions,Et as __namedExportsOrder,Ut as default};
