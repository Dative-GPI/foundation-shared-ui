import{b as L}from"./properties-Qw-O9fbT.js";import{F as x}from"./FSCol-BOD_w1bJ.js";import{F as R}from"./FSImage-CbzcFN-0.js";import{F as f}from"./FSLoader-Bh-xRumn.js";import{F as E,a as M,b as Z,c as _,d as z}from"./FSBaseView-Dd5d3ZB8.js";import{af as P,ag as $,ah as j,ai as q,ay as T,m as W,an as O,ao as G,aj as H,at as J,au as K,av as N}from"./iframe-Mi2eNX2m.js";import{F as w,a as k}from"./FSButtonRemove-B7YoGV_N.js";import{C as s}from"./useColors-ID7wYEyi.js";import{V as D}from"./VDivider-CIUYZiS9.js";import"./css-CPtEQI-m.js";import"./useBreakpoints-C_woxSra.js";import"./FSImageUI-Qppxf8Be.js";import"./VImg-B6n46JUy.js";import"./color-D0eHgHfR.js";import"./rounded-SLYbuqW-.js";import"./transition-Bz-WQG0V.js";import"./index-KutvwFBR.js";import"./useImages-Dg9_lXRg.js";import"./composableFactory-BBkt5JTg.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DCeUWmCy.js";import"./elevation-DkMsEqSF.js";import"./FSRow-DwHOXwQy.js";import"./FSText-nAnQandJ.js";import"./useSlots-SJVUhN_d.js";import"./FSBreadcrumbs-mH_efqnr.js";import"./FSSpan-BB0fkNzc.js";import"./FSIcon-y6WkFsx5.js";import"./VIcon-CALWg0qU.js";import"./size-Me_OVGVz.js";import"./router-BfjfGIyX.js";import"./density-DwCNQOys.js";import"./VDefaultsProvider-D61k8P8W.js";import"./FSSlideGroup-CbOkHVP7.js";import"./FSButtonNextIcon-CECgl4fe.js";import"./FSButton-AWxWEMZe.js";import"./FSRouterLink-rgKTqnzA.js";import"./FSCard-Bi3yHnRH.js";import"./VProgressCircular-BxvNHW1P.js";import"./intersectionObserver-CjPH3Pov.js";import"./VSlideGroup-Ojf8MK3G.js";import"./index-DzpMdIL-.js";import"./group-1Segt5IE.js";import"./VSlideGroupItem-De83fOls.js";import"./FSFadeOut-BFFTSpvg.js";import"./FSIconCard-wnOITo50.js";import"./preload-helper-Dp1pzeXC.js";const Q=P({name:"FSEntityView",components:{FSBaseView:E}});function U(e,X,Y,ee,te,ne){const h=O("FSBaseView");return G(),j(h,W({variant:"entity"},e.$attrs),q({_:2},[T(e.$slots,(oe,l)=>({name:l,fn:H(A=>[J(e.$slots,l,K(N(A)))])}))]),1040)}const t=$(Q,[["render",U]]),Ue={title:"Shared/Components/views/EntityView",component:t,tags:["autodocs"],argTypes:{...L([E,M,Z,_,z],t)}},n={args:{title:"MIZAR CDC",subtitle:"93000000000000128751",breadcrumbs:[{title:"Lorem",to:"/"},{title:"MIZAR CDC",disabled:!0}]},render:e=>({components:{FSEntityView:t},setup(){return{args:e}},template:`
        <FSEntityView
          v-bind="args"
        >
          <template
            v-for="n in 80"
            :key="n"
          >
            <p>I am a simple text</p>
          </template>
        </FSEntityView>
      `})},o={args:{title:"MIZAR CDC",subtitle:"93000000000000128751",description:"Description d'un four Mizar sous Lorem Ipsum en maquettes.",imageCover:!0,icon:"mdi-chemical-weapon",iconBackgroundColors:["#FF0000","#0000FF"],iconBackgroundVariant:"gradient",iconBorder:!1,iconColor:s.Dark,breadcrumbs:[{title:"Lorem",to:"/"},{title:"MIZAR CDC",disabled:!0}]},render:e=>({components:{FSEntityView:t,FSButtonEdit:k,FSButtonRemove:w,FSLoader:f,FSCol:x},setup(){return{args:e}},template:`
        <FSEntityView v-bind="args">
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
        </FSEntityView>
      `})},r={args:{title:"MIZAR CDC",subtitle:"93000000000000128751",description:null,imageId:null,imageCover:!0,icon:"mdi-chemical-weapon",color:s.Primary,iconBackgroundColors:void 0},render:e=>({components:{VDivider:D,FSEntityView:t},setup(){return{args:e}},template:`
    <div style="display: flex; flex-direction: column; gap: 10px;">
      <div style="display: flex; gap: 10px;">
        <FSEntityView
          :title="args.title"
          :subtitle="args.subtitle"
          :description="args.description"
          :imageId="args.imageId"
          :imageCover="args.imageCover"
          :icon="args.icon"
          :color="args.color"
          :iconBackgroundColors="args.iconBackgroundColors"
        />
      </div>
    </div>`})},i={args:{title:"MIZAR CDC With a longer title",subtitle:null,description:null,imageId:null,imageCover:!0,icon:"mdi-chemical-weapon",color:s.Error,iconBackgroundColors:["#A0FFA0","#A0A0FF"],iconBackgroundVariant:"gradient"},render:e=>({components:{VDivider:D,FSEntityView:t},setup(){return{args:e}},template:`
    <div style="display: flex; flex-direction: column; gap: 10px;">
      <div style="display: flex; gap: 10px;">
        <FSEntityView
          :title="args.title"
          :subtitle="args.subtitle"
          :description="args.description"
          :imageId="args.imageId"
          :imageCover="args.imageCover"
          :icon="args.icon"
          :color="args.color"
          :iconBackgroundColors="args.iconBackgroundColors"
          :iconBackgroundVariant="args.iconBackgroundVariant"
        />
      </div>
    </div>`})},a={args:{title:"Extension",subtitle:"subtitle extttttttttt",description:"Description d'une extension Lorem Ipsum en maquettes.",imageId:"1",imageCover:!0,icon:"mdi-chemical-weapon",color:s.Primary,iconBackgroundColors:void 0,breadcrumbs:[{title:"Lorem",to:"/"},{title:"MIZAR CDC",disabled:!0}]},render:e=>({components:{FSEntityView:t,FSButtonEdit:k,FSButtonRemove:w,FSLoader:f,FSCol:x,FSImage:R},setup(){return{args:e}},template:`
        <FSEntityView v-bind="args">
          <template #toolbar>
            <FSButtonEdit />
            <FSButtonRemove />
          </template>

          <template 
            #image="{ actualImageSize }"
          >
            <FSImage
              :imageId="args.imageId"
              :cover="args.imageCover"
              :height="actualImageSize"
              :width="actualImageSize"
            />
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
        </FSEntityView>
      `})},Xe=["Default","Variation0","Variation1","Variation2","ExtensionMock"];var m,p,c;n.parameters={...n.parameters,docs:{...(m=n.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    title: 'MIZAR CDC',
    subtitle: '93000000000000128751',
    breadcrumbs: [
      { title: 'Lorem', to: '/' },
      { title: 'MIZAR CDC', disabled: true }
    ],
  },
  render: (args) => ({
    components: { FSEntityView },
    setup() { 
      return { args };
    },
    template: \`
        <FSEntityView
          v-bind="args"
        >
          <template
            v-for="n in 80"
            :key="n"
          >
            <p>I am a simple text</p>
          </template>
        </FSEntityView>
      \`
  })
}`,...(c=(p=n.parameters)==null?void 0:p.docs)==null?void 0:c.source}}};var d,g,u;o.parameters={...o.parameters,docs:{...(d=o.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    title: 'MIZAR CDC',
    subtitle: '93000000000000128751',
    description: 'Description d\\'un four Mizar sous Lorem Ipsum en maquettes.',
    // imageId: '1',
    imageCover: true,
    icon: 'mdi-chemical-weapon',
    iconBackgroundColors: ['#FF0000', '#0000FF'],
    iconBackgroundVariant: 'gradient',
    iconBorder: false,
    iconColor: ColorEnum.Dark,
    breadcrumbs: [
      { title: 'Lorem', to: '/' },
      { title: 'MIZAR CDC', disabled: true }
    ],
  },
  render: (args) => ({
    components: { FSEntityView, FSButtonEdit, FSButtonRemove, FSLoader, FSCol },
    setup() { 
      return { args };
    },
    template: \`
        <FSEntityView v-bind="args">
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
        </FSEntityView>
      \`
  })
}`,...(u=(g=o.parameters)==null?void 0:g.docs)==null?void 0:u.source}}};var F,C,S;r.parameters={...r.parameters,docs:{...(F=r.parameters)==null?void 0:F.docs,source:{originalSource:`{
  args: {
    title: 'MIZAR CDC',
    subtitle: '93000000000000128751',
    description: null,
    imageId: null,
    imageCover: true,
    icon: 'mdi-chemical-weapon',
    color: ColorEnum.Primary,
    iconBackgroundColors: undefined,
  },
  render: (args) => ({
    components: { VDivider, FSEntityView },
    setup() { 
      return { args };
    },
    template: \`
    <div style="display: flex; flex-direction: column; gap: 10px;">
      <div style="display: flex; gap: 10px;">
        <FSEntityView
          :title="args.title"
          :subtitle="args.subtitle"
          :description="args.description"
          :imageId="args.imageId"
          :imageCover="args.imageCover"
          :icon="args.icon"
          :color="args.color"
          :iconBackgroundColors="args.iconBackgroundColors"
        />
      </div>
    </div>\`
  })
}`,...(S=(C=r.parameters)==null?void 0:C.docs)==null?void 0:S.source}}};var v,y,b;i.parameters={...i.parameters,docs:{...(v=i.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    title: 'MIZAR CDC With a longer title',
    subtitle: null,
    description: null,
    imageId: null,
    imageCover: true,
    icon: 'mdi-chemical-weapon',
    color: ColorEnum.Error,
    iconBackgroundColors: ['#A0FFA0', '#A0A0FF'],
    iconBackgroundVariant: 'gradient',
  },
  render: (args) => ({
    components: { VDivider, FSEntityView },
    setup() { 
      return { args };
    },
    template: \`
    <div style="display: flex; flex-direction: column; gap: 10px;">
      <div style="display: flex; gap: 10px;">
        <FSEntityView
          :title="args.title"
          :subtitle="args.subtitle"
          :description="args.description"
          :imageId="args.imageId"
          :imageCover="args.imageCover"
          :icon="args.icon"
          :color="args.color"
          :iconBackgroundColors="args.iconBackgroundColors"
          :iconBackgroundVariant="args.iconBackgroundVariant"
        />
      </div>
    </div>\`
  })
}`,...(b=(y=i.parameters)==null?void 0:y.docs)==null?void 0:b.source}}};var B,I,V;a.parameters={...a.parameters,docs:{...(B=a.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: {
    title: 'Extension',
    subtitle: 'subtitle extttttttttt',
    description: 'Description d\\'une extension Lorem Ipsum en maquettes.',
    imageId: '1',
    imageCover: true,
    icon: 'mdi-chemical-weapon',
    color: ColorEnum.Primary,
    iconBackgroundColors: undefined,
    breadcrumbs: [
      { title: 'Lorem', to: '/' },
      { title: 'MIZAR CDC', disabled: true }
    ],
  },
  render: (args) => ({
    components: { FSEntityView, FSButtonEdit, FSButtonRemove, FSLoader, FSCol, FSImage },
    setup() { 
      return { args };
    },
    template: \`
        <FSEntityView v-bind="args">
          <template #toolbar>
            <FSButtonEdit />
            <FSButtonRemove />
          </template>

          <template 
            #image="{ actualImageSize }"
          >
            <FSImage
              :imageId="args.imageId"
              :cover="args.imageCover"
              :height="actualImageSize"
              :width="actualImageSize"
            />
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
        </FSEntityView>
      \`
  })
}`,...(V=(I=a.parameters)==null?void 0:I.docs)==null?void 0:V.source}}};export{n as Default,a as ExtensionMock,o as Variation0,r as Variation1,i as Variation2,Xe as __namedExportsOrder,Ue as default};
