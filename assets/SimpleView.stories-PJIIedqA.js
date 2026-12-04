import{aa as g,ag as b,ah as f,ai as v,av as w,m as V,an as B,aj as R,as as L,at as _,au as y}from"./iframe-D8phHAxG.js";import{_ as S}from"./FSBaseView-d-Yaju-9.js";import{F as d,a as F}from"./FSButtonRemove-IkH_7Ovq.js";import{F as c}from"./FSLoader-lKGC1SNL.js";import{F as u}from"./FSCol-BbYZQNrG.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-DNEYkt72.js";import"./css-6AmbDtvG.js";import"./useBreakpoints-8x5inhSQ.js";import"./FSText-BQXKAHto.js";import"./useColors-DVdtQ7FF.js";import"./useSlots-BbVg3zx4.js";import"./FSBreadcrumbs-BTG1wogn.js";import"./FSSpan-5deBeXaD.js";import"./FSIcon-CZJwt2jm.js";import"./VIcon-CVN2DWbN.js";import"./color-B7y0ijVh.js";import"./size-uXDBcgdp.js";import"./router-xr1CfVad.js";import"./density-D6dIbi6y.js";import"./rounded-ClCisKvx.js";import"./VDefaultsProvider-kvFsUXJ9.js";import"./FSSlideGroup-Y7fMeMGX.js";import"./FSButtonNextIcon-ChvM0kXs.js";import"./FSButton-DWPN6ylZ.js";import"./FSRouterLink-BSVYE6Pe.js";import"./FSCard-D6zrEzCn.js";import"./VProgressCircular-BFtFwPSB.js";import"./intersectionObserver-BzXSzSP9.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-DAUkZ3eS.js";import"./index-DjGoTPr7.js";import"./group-8JIuoJiM.js";import"./VSlideGroupItem-BOr0F1UM.js";import"./FSFadeOut-PafrrtYq.js";import"./FSImage-Cksxr9_k.js";import"./FSImageUI-FAFw-rp7.js";import"./VImg-D-mh1uH4.js";import"./transition-zBH6gLA1.js";import"./index-C-jEX435.js";import"./useImages-Cz2ykX5M.js";import"./composableFactory-CmxYIqxe.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BOlK338C.js";import"./FSIconCard-Kh_kvU4c.js";import"./elevation-HIVNgnQq.js";const h=g({name:"FSSimpleView",components:{FSBaseView:S}});function k(t,x,D,A,I,M){return B(),f(S,V({variant:"default"},t.$attrs),v({_:2},[w(t.$slots,(Z,n)=>({name:n,fn:R(C=>[L(t.$slots,n,_(y(C)))])}))]),1040)}const r=b(h,[["render",k]]),ht={title:"Shared/Components/views/SimpleView",component:r,tags:["autodocs"],argTypes:{}},e={args:{title:"MIZAR CDC",breadcrumbs:[{title:"Lorem",to:"/"},{title:"MIZAR CDC",disabled:!0}]},render:t=>({components:{FSSimpleView:r,FSButtonEdit:F,FSButtonRemove:d,FSLoader:c,FSCol:u},props:Object.keys(t),setup(){return{args:t}},template:`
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
