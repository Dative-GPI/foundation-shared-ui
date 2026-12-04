import{ad as v,c as S,ae as h,af as d,ah as s,m as y,al as b,am as u,an as T,ao as C,ak as x}from"./iframe-DGrE3sco.js";import{F as k}from"./FSTreeViewField-Bo0JF1ah.js";import{F as g}from"./FSIcon-CR-ALsl0.js";import{u as _}from"./useTreeView-DNsSKp7e.js";import{u as $}from"./useFolders-ULSQPMS3.js";import{F as q}from"./FSCol-B4lut_Yk.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-DTBUaer_.js";import"./FSCard-BNvHxZT9.js";import"./FSRow-Ccnaq1UN.js";import"./css-Bz4_iJT-.js";import"./useBreakpoints-ShZ6aliv.js";import"./FSRouterLink-BA5iOh5w.js";import"./useColors-aktergZq.js";import"./VProgressCircular-DMX7k46v.js";import"./color-DsfGJZ6Z.js";import"./intersectionObserver-R5_4huu0.js";import"./size-DTposuRR.js";import"./VDialog-DtImvBTD.js";import"./VOverlay-Cnb4h0O1.js";import"./easing-DY7PVvcf.js";import"./anchor-DhP_U-tY.js";import"./lazy-DWM--laN.js";import"./router-_AjY-pdN.js";import"./scopeId-Daeg8USE.js";import"./transition-lEJicoeG.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DayDqd7v.js";import"./VDefaultsProvider-DUeChZyb.js";import"./FSTextField-BMvfRZ8P.js";import"./FSBaseField-D_dO2cBO.js";import"./FSSpan-C9ZQ8dZv.js";import"./useSlots-C5a0tuM-.js";import"./FSButton-CtM9feb2.js";import"./FSText-DPNvdYH1.js";import"./useRules-C5gkZ8R5.js";import"./VTextField-YwKa6Hf1.js";import"./VField-wPiBzKt3.js";import"./index-CWwdxThY.js";import"./VLabel-DEzKMAP_.js";import"./VInput-CmJbNFlQ.js";import"./VIcon-B6Rfdn3W.js";import"./density-DyGLdfAA.js";import"./loader-C9-5g6D5.js";import"./VProgressLinear-C-aZ_95_.js";import"./rounded-D6dLEKrX.js";import"./index-CWr6aFMC.js";import"./FSCheckbox-CgqEEmTd.js";import"./VCheckboxBtn-BYMn3TcE.js";import"./VSelectionControl-C6Fjdpdq.js";import"./index-BzPQW7Tv.js";import"./FSTreeView-IjsYunH0.js";import"./FSLoader-ofnKdx29.js";import"./elevation-B7lIuU2x.js";import"./VList-vGoe1JmS.js";import"./border-blijoKr6.js";import"./variant-Bl43epWL.js";import"./VImg-DHf39lJ6.js";import"./VDivider-BeWeXihX.js";import"./VBtn-BA26REih.js";import"./group-nORMLEI4.js";import"./position-D11EMko2.js";import"./filter-DZjedC0t.js";import"./FSFadeOut-jZUJ09kn.js";import"./FSRadio-Bt4hkpco.js";import"./FSMenu-DVscY-5z.js";import"./VMenu-CxaS74po.js";import"./composableFactory-B8Qo0fHg.js";import"./pathCrumb-Db-cq5HI.js";import"./base-C4ijpkyU.js";const O=v({name:"FSTreeViewFolder",components:{FSTreeViewField:k,FSIcon:g},props:{folderFilters:{type:Object,required:!1,default:null},exclude:{type:String,required:!1,default:null},modelValue:{type:[Array,String],required:!1,default:null},multiple:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e,{emit:m}){const{getMany:p,fetching:a,entities:t}=$(),l=S(()=>e.exclude?t.value.filter(n=>n.id!==e.exclude&&!n.path.some(V=>V.id===e.exclude)):t.value),i=()=>p({...e.folderFilters}),{onUpdate:r}=_(l,[()=>e.folderFilters],m,i);return{fetchingFolders:a,folders:l,onUpdate:r}}});function U(e,m,p,a,t,l){const i=b("FSTreeViewField");return u(),d(i,y({multiple:e.$props.multiple,loading:e.fetchingFolders,items:e.folders,modelValue:e.$props.modelValue,"onUpdate:modelValue":e.onUpdate},e.$attrs),{"menu-prepend":s(({item:r})=>[r.icon?(u(),d(g,{key:0},{default:s(()=>[T(C(r.icon),1)]),_:2},1024)):x("",!0)]),_:1},16,["multiple","loading","items","modelValue","onUpdate:modelValue"])}const w=h(O,[["render",U]]),Re={title:"Core/Components/TreeViews/TreeViewFolder",component:w,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{value1:null,value2:null,value3:null}},render:e=>({components:{FSTreeViewFolder:w,FSCol:q},props:Object.keys(e),setup(){return{...e}},template:`
    <FSCol>
      <FSTreeViewFolder
        label="Folder"
        v-model="args.value1"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSTreeViewFolder
        label="Folder with multiple selection"
        :multiple="true"
        v-model="args.value2"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSTreeViewFolder
        label="Folder with sawn branch"
        exclude="1"
        v-model="args.value3"
      />
    </FSCol>`})},We=["Variations"];var c,F,f;o.parameters={...o.parameters,docs:{...(c=o.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    args: {
      value1: null,
      value2: null,
      value3: null
    }
  },
  render: (args) => ({
    components: { FSTreeViewFolder, FSCol },
    props: Object.keys(args),
    setup() {
      return { ...args };
    },
    template: \`
    <FSCol>
      <FSTreeViewFolder
        label="Folder"
        v-model="args.value1"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSTreeViewFolder
        label="Folder with multiple selection"
        :multiple="true"
        v-model="args.value2"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSTreeViewFolder
        label="Folder with sawn branch"
        exclude="1"
        v-model="args.value3"
      />
    </FSCol>\`
  })
}`,...(f=(F=o.parameters)==null?void 0:F.docs)==null?void 0:f.source}}};export{o as Variations,We as __namedExportsOrder,Re as default};
