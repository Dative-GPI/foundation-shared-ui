import{aa as g,ag as b,ah as f,ai as v,av as w,m as V,an as B,aj as R,as as L,at as _,au as y}from"./iframe-B-aTjdgU.js";import{_ as S}from"./FSBaseView-CwMMlIxj.js";import{F as d,a as F}from"./FSButtonRemove-B4PHhaaF.js";import{F as c}from"./FSLoader-DZ-LUQqf.js";import{F as u}from"./FSCol-CbFaK-Y1.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-CA_gLnG8.js";import"./css-B_AZAk4r.js";import"./useBreakpoints-BUlwDCMl.js";import"./FSText-C9yQxUsL.js";import"./useColors-CjhsT2PJ.js";import"./useSlots-BVnWFlln.js";import"./FSBreadcrumbs-D_6jrPvi.js";import"./FSSpan-C0hD_rtU.js";import"./FSIcon-kYxhQpBa.js";import"./VIcon-pB5lRje4.js";import"./color-CmU1hPGL.js";import"./size-DBAVtyfh.js";import"./router-4VCx4_Ap.js";import"./density-CdvoM63E.js";import"./rounded-Da_MCWre.js";import"./VDefaultsProvider-D5yqZOZX.js";import"./FSSlideGroup-B6XnrSPm.js";import"./FSButtonNextIcon-DwBXZQ2f.js";import"./FSButton-CnMC0QuD.js";import"./FSRouterLink-qMGg9vPi.js";import"./FSCard-BZg6SCzt.js";import"./VProgressCircular-BVXw5LOz.js";import"./intersectionObserver-DeAXVn_K.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-D1WRucuF.js";import"./index-DFnmWODV.js";import"./group-DXpaBL_F.js";import"./VSlideGroupItem-dV8Bq6GF.js";import"./FSFadeOut-DnPgUn2-.js";import"./FSImage-Cp34fl0m.js";import"./FSImageUI-BG-m5gxK.js";import"./VImg-PXy5QiD8.js";import"./transition-6b1RHmDX.js";import"./index-X_8bFy3h.js";import"./useImages-CfGbAlVp.js";import"./composableFactory-Cvrq7u9E.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DBUnenEz.js";import"./FSIconCard-N0xWBtB3.js";import"./elevation-CvGBrAyr.js";const h=g({name:"FSSimpleView",components:{FSBaseView:S}});function k(t,x,D,A,I,M){return B(),f(S,V({variant:"default"},t.$attrs),v({_:2},[w(t.$slots,(Z,n)=>({name:n,fn:R(C=>[L(t.$slots,n,_(y(C)))])}))]),1040)}const r=b(h,[["render",k]]),ht={title:"Shared/Components/views/SimpleView",component:r,tags:["autodocs"],argTypes:{}},e={args:{title:"MIZAR CDC",breadcrumbs:[{title:"Lorem",to:"/"},{title:"MIZAR CDC",disabled:!0}]},render:t=>({components:{FSSimpleView:r,FSButtonEdit:F,FSButtonRemove:d,FSLoader:c,FSCol:u},props:Object.keys(t),setup(){return{args:t}},template:`
      <FSSimpleView v-bind="args">
        <template #toolbar>
          <FSButtonEdit />
          <FSButtonRemove />
        </template>

        <FSCol gap="32px">
          <template v-for="n in 5" :key="n">
            <FSCol gap="16px">
              <FSLoader variant="text-h3" />
              <FSCol>
                <FSLoader v-for="j in 4" variant="text-body" />
              </FSCol>
            </FSCol>
          </template>
        </FSCol>
      </FSSimpleView>
    `})},o={args:{title:"MIZAR CDC",breadcrumbs:[{title:"Lorem",to:"/"},{title:"MIZAR CDC",disabled:!0}]},render:t=>({components:{FSSimpleView:r,FSButtonEdit:F,FSButtonRemove:d,FSLoader:c,FSCol:u},props:Object.keys(t),setup(){return{args:t}},template:`
      <FSSimpleView v-bind="args">
        <FSCol height="fill" style="background-color: purple;">
        </FSCol>
      </FSSimpleView>
    `})},kt=["Default","Classic"];var i,a,p;e.parameters={...e.parameters,docs:{...(i=e.parameters)==null?void 0:i.docs,source:{originalSource:`{
  args: {
    title: 'MIZAR CDC',
    breadcrumbs: [
      { title: 'Lorem', to: '/' },
      { title: 'MIZAR CDC', disabled: true }
    ],
  },
  render: (args) => ({
    components: { FSSimpleView, FSButtonEdit, FSButtonRemove, FSLoader, FSCol },
    props: Object.keys(args),
    setup() { 
      return { args };
    },
    template: \`
      <FSSimpleView v-bind="args">
        <template #toolbar>
          <FSButtonEdit />
          <FSButtonRemove />
        </template>

        <FSCol gap="32px">
          <template v-for="n in 5" :key="n">
            <FSCol gap="16px">
              <FSLoader variant="text-h3" />
              <FSCol>
                <FSLoader v-for="j in 4" variant="text-body" />
              </FSCol>
            </FSCol>
          </template>
        </FSCol>
      </FSSimpleView>
    \`
  })
}`,...(p=(a=e.parameters)==null?void 0:a.docs)==null?void 0:p.source}}};var m,s,l;o.parameters={...o.parameters,docs:{...(m=o.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    title: 'MIZAR CDC',
    breadcrumbs: [
      { title: 'Lorem', to: '/' },
      { title: 'MIZAR CDC', disabled: true }
    ],
  },
  render: (args) => ({
    components: { FSSimpleView, FSButtonEdit, FSButtonRemove, FSLoader, FSCol },
    props: Object.keys(args),
    setup() { 
      return { args };
    },
    template: \`
      <FSSimpleView v-bind="args">
        <FSCol height="fill" style="background-color: purple;">
        </FSCol>
      </FSSimpleView>
    \`
  })
}`,...(l=(s=o.parameters)==null?void 0:s.docs)==null?void 0:l.source}}};export{o as Classic,e as Default,kt as __namedExportsOrder,ht as default};
