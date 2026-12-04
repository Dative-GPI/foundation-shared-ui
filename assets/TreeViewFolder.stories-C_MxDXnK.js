import{ad as v,c as S,ae as h,af as s,ah as d,m as y,al as b,am as u,an as T,ao as C,ak as x}from"./iframe-DXtIDDGi.js";import{F as k}from"./FSTreeViewField-Cm95YMDc.js";import{F as f}from"./FSIcon-DgFNltrl.js";import{u as _}from"./useTreeView-tVhSz-Fm.js";import{u as $}from"./useFolders-DFFHUTv4.js";import{F as q}from"./FSCol-Xbj7V-5e.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-DKbIWEV3.js";import"./FSCard-C4Y7iaLs.js";import"./FSRow-BXvpFw5b.js";import"./css-J5INed-7.js";import"./useBreakpoints-NU2m1vFX.js";import"./FSRouterLink-CJmS8FXl.js";import"./useColors-DbidNPa-.js";import"./VProgressCircular-C78jtxRu.js";import"./color-CiZNKEHW.js";import"./intersectionObserver-DE_1t0jw.js";import"./size-BYy0uziP.js";import"./VDialog-ICFWMGEV.js";import"./VOverlay-DX98QLj3.js";import"./easing-DY7PVvcf.js";import"./anchor-DI7QqZxQ.js";import"./lazy-B4swKXLK.js";import"./router-CtsEK4aj.js";import"./scopeId-DehnU50u.js";import"./transition-9tt8Ko_E.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DtvWpDVb.js";import"./VDefaultsProvider-DH5p6Q02.js";import"./FSTextField-ucnxP3l7.js";import"./FSBaseField-CicpQd_5.js";import"./FSSpan-Bp9Bjgpc.js";import"./useSlots-DAYNJ7Da.js";import"./FSButton-k88LjDrh.js";import"./FSText-CvrXZ9l8.js";import"./useRules-A47m6nC8.js";import"./VTextField-Dn2cPFL2.js";import"./VField-D0HKL7t8.js";import"./index-KqrmgjWc.js";import"./VLabel-rvESlPiW.js";import"./VInput-B-gvObcH.js";import"./VIcon-CWz0YBAd.js";import"./density-DjRrwrpK.js";import"./loader-B4YLcC0o.js";import"./VProgressLinear-gGu_iJU0.js";import"./rounded-CS5t-qw8.js";import"./index-Cb9y5HRs.js";import"./FSCheckbox-B9B1ZIkD.js";import"./VCheckboxBtn-C0FTrVqY.js";import"./VSelectionControl-ByepaX_0.js";import"./index-Dphu82nd.js";import"./FSTreeView-B3huDH9i.js";import"./FSLoader-BTXtLmr3.js";import"./elevation-BvyDh-WW.js";import"./VList-BngKTfiz.js";import"./border-BfjkqN4K.js";import"./variant-CHfqLUYb.js";import"./VImg-D62Dk3q8.js";import"./VDivider-2ctvbiWL.js";import"./VBtn-DLe-xWoa.js";import"./group-CNg0JH4X.js";import"./position-sG3bcYow.js";import"./filter-CH2Jx9Qy.js";import"./FSFadeOut-Ch8GedMV.js";import"./FSRadio-BIuu5fZv.js";import"./FSMenu-BgFzv8V8.js";import"./VMenu-CSooX7s1.js";import"./composableFactory-BFCuaLUG.js";import"./pathCrumb-Db-cq5HI.js";import"./base-DN2r4D2v.js";const O=v({name:"FSTreeViewFolder",components:{FSTreeViewField:k,FSIcon:f},props:{folderFilters:{type:Object,required:!1,default:null},exclude:{type:String,required:!1,default:null},modelValue:{type:[Array,String],required:!1,default:null},multiple:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e,{emit:r}){const{getMany:p,fetching:a,entities:l}=$(),i=S(()=>e.exclude?l.value.filter(n=>n.id!==e.exclude&&!n.path.some(V=>V.id===e.exclude)):l.value),m=()=>p({...e.folderFilters}),{onUpdate:o}=_(i,[()=>e.folderFilters],r,m);return{fetchingFolders:a,folders:i,onUpdate:o}}});function U(e,r,p,a,l,i){const m=b("FSTreeViewField");return u(),s(m,y({multiple:e.$props.multiple,loading:e.fetchingFolders,items:e.folders,modelValue:e.$props.modelValue,"onUpdate:modelValue":e.onUpdate},e.$attrs),{"menu-prepend":d(({item:o})=>[o.icon?(u(),s(f,{key:0},{default:d(()=>[T(C(o.icon),1)]),_:2},1024)):x("",!0)]),_:1},16,["multiple","loading","items","modelValue","onUpdate:modelValue"])}const w=h(O,[["render",U]]),Re={title:"Core/Components/TreeViews/TreeViewFolder",component:w,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},t={args:{args:{value1:null,value2:null,value3:null}},render:(e,{argTypes:r})=>({components:{FSTreeViewFolder:w,FSCol:q},props:Object.keys(r),setup(){return{...e}},template:`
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
    </FSCol>`})},We=["Variations"];var c,F,g;t.parameters={...t.parameters,docs:{...(c=t.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    args: {
      value1: null,
      value2: null,
      value3: null
    }
  },
  render: (args, { argTypes }) => ({
    components: { FSTreeViewFolder, FSCol },
    props: Object.keys(argTypes),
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
}`,...(g=(F=t.parameters)==null?void 0:F.docs)==null?void 0:g.source}}};export{t as Variations,We as __namedExportsOrder,Re as default};
