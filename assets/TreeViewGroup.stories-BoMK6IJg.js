import{ad as v,c as S,ae as b,af as u,ah as s,m as h,al as y,am as d,an as G,ao as T,ak as C}from"./iframe-DGrE3sco.js";import{F as $}from"./FSTreeViewField-Bo0JF1ah.js";import{F}from"./FSIcon-CR-ALsl0.js";import{u as k}from"./useTreeView-DNsSKp7e.js";import{u as x}from"./useGroups-DQqwDE7E.js";import{F as _}from"./FSCol-B4lut_Yk.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-DTBUaer_.js";import"./FSCard-BNvHxZT9.js";import"./FSRow-Ccnaq1UN.js";import"./css-Bz4_iJT-.js";import"./useBreakpoints-ShZ6aliv.js";import"./FSRouterLink-BA5iOh5w.js";import"./useColors-aktergZq.js";import"./VProgressCircular-DMX7k46v.js";import"./color-DsfGJZ6Z.js";import"./intersectionObserver-R5_4huu0.js";import"./size-DTposuRR.js";import"./VDialog-DtImvBTD.js";import"./VOverlay-Cnb4h0O1.js";import"./easing-DY7PVvcf.js";import"./anchor-DhP_U-tY.js";import"./lazy-DWM--laN.js";import"./router-_AjY-pdN.js";import"./scopeId-Daeg8USE.js";import"./transition-lEJicoeG.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DayDqd7v.js";import"./VDefaultsProvider-DUeChZyb.js";import"./FSTextField-BMvfRZ8P.js";import"./FSBaseField-D_dO2cBO.js";import"./FSSpan-C9ZQ8dZv.js";import"./useSlots-C5a0tuM-.js";import"./FSButton-CtM9feb2.js";import"./FSText-DPNvdYH1.js";import"./useRules-C5gkZ8R5.js";import"./VTextField-YwKa6Hf1.js";import"./VField-wPiBzKt3.js";import"./index-CWwdxThY.js";import"./VLabel-DEzKMAP_.js";import"./VInput-CmJbNFlQ.js";import"./VIcon-B6Rfdn3W.js";import"./density-DyGLdfAA.js";import"./loader-C9-5g6D5.js";import"./VProgressLinear-C-aZ_95_.js";import"./rounded-D6dLEKrX.js";import"./index-CWr6aFMC.js";import"./FSCheckbox-CgqEEmTd.js";import"./VCheckboxBtn-BYMn3TcE.js";import"./VSelectionControl-C6Fjdpdq.js";import"./index-BzPQW7Tv.js";import"./FSTreeView-IjsYunH0.js";import"./FSLoader-ofnKdx29.js";import"./elevation-B7lIuU2x.js";import"./VList-vGoe1JmS.js";import"./border-blijoKr6.js";import"./variant-Bl43epWL.js";import"./VImg-DHf39lJ6.js";import"./VDivider-BeWeXihX.js";import"./VBtn-BA26REih.js";import"./group-nORMLEI4.js";import"./position-D11EMko2.js";import"./filter-DZjedC0t.js";import"./FSFadeOut-jZUJ09kn.js";import"./FSRadio-Bt4hkpco.js";import"./FSMenu-DVscY-5z.js";import"./VMenu-CxaS74po.js";import"./composableFactory-B8Qo0fHg.js";import"./pathCrumb-Db-cq5HI.js";import"./base-C4ijpkyU.js";const q=v({name:"FSTreeViewGroup",components:{FSTreeViewField:$,FSIcon:F},props:{groupFilters:{type:Object,required:!1,default:null},exclude:{type:String,required:!1,default:null},modelValue:{type:[Array,String],required:!1,default:null},multiple:{type:Boolean,required:!1,default:!1},label:{type:String,required:!1,default:null}},emits:["update:modelValue"],setup(e,{emit:l}){const{getMany:m,fetching:a,entities:t}=x(),i=S(()=>e.exclude?t.value.filter(n=>n.id!==e.exclude&&!n.path.some(V=>V.id===e.exclude)):t.value),p=()=>m({...e.groupFilters}),{onUpdate:r}=k(i,[()=>e.groupFilters],l,p);return{fetchingGroups:a,groups:i,onUpdate:r}}});function O(e,l,m,a,t,i){const p=y("FSTreeViewField");return d(),u(p,h({label:e.$props.label??e.$tr("ui.common.group","Group"),multiple:e.$props.multiple,loading:e.fetchingGroups,items:e.groups,modelValue:e.$props.modelValue,"onUpdate:modelValue":e.onUpdate},e.$attrs),{"menu-prepend":s(({item:r})=>[r.icon?(d(),u(F,{key:0},{default:s(()=>[G(T(r.icon),1)]),_:2},1024)):C("",!0)]),_:1},16,["label","multiple","loading","items","modelValue","onUpdate:modelValue"])}const w=b(q,[["render",O]]),Re={title:"Core/Components/TreeViews/TreeViewGroup",component:w,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{value1:null,value2:null,value3:null}},render:e=>({components:{FSTreeViewGroup:w,FSCol:_},props:Object.keys(e),setup(){return{...e}},template:`
    <FSCol>
      <FSTreeViewGroup
        label="Group"
        v-model="args.value1"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSTreeViewGroup
        label="Group with multiple selection"
        :multiple="true"
        v-model="args.value2"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSTreeViewGroup
        label="Group with sawn branch"
        exclude="12"
        v-model="args.value3"
      />
    </FSCol>`})},We=["Variations"];var c,g,f;o.parameters={...o.parameters,docs:{...(c=o.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    args: {
      value1: null,
      value2: null,
      value3: null
    }
  },
  render: (args) => ({
    components: { FSTreeViewGroup, FSCol },
    props: Object.keys(args),
    setup() {
      return { ...args };
    },
    template: \`
    <FSCol>
      <FSTreeViewGroup
        label="Group"
        v-model="args.value1"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSTreeViewGroup
        label="Group with multiple selection"
        :multiple="true"
        v-model="args.value2"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSTreeViewGroup
        label="Group with sawn branch"
        exclude="12"
        v-model="args.value3"
      />
    </FSCol>\`
  })
}`,...(f=(g=o.parameters)==null?void 0:g.docs)==null?void 0:f.source}}};export{o as Variations,We as __namedExportsOrder,Re as default};
