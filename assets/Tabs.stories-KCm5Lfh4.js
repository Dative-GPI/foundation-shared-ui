import{_ as x}from"./FSSlideGroup-BPOte5xP.js";import{_ as v}from"./FSFadeOut-Ch8GedMV.js";import{F as i}from"./FSButton-k88LjDrh.js";import{_ as b}from"./FSWindow-LANMmFA9.js";import{F as r}from"./FSText-CvrXZ9l8.js";import{_ as F,a as l}from"./FSTab-B2zc_1EJ.js";import{F as B}from"./FSCol-Xbj7V-5e.js";import{F as w}from"./FSRow-BXvpFw5b.js";import"./iframe-DXtIDDGi.js";import"./preload-helper-Dp1pzeXC.js";import"./FSButtonNextIcon-BF_SISD9.js";import"./useColors-DbidNPa-.js";import"./useBreakpoints-NU2m1vFX.js";import"./useSlots-DAYNJ7Da.js";import"./css-J5INed-7.js";import"./VSlideGroup-D9-qW5T3.js";import"./index-KqrmgjWc.js";import"./group-CNg0JH4X.js";import"./VIcon-CWz0YBAd.js";import"./color-CiZNKEHW.js";import"./size-BYy0uziP.js";import"./VSlideGroupItem-CsKMfk6q.js";import"./FSRouterLink-CJmS8FXl.js";import"./FSSpan-Bp9Bjgpc.js";import"./FSIcon-DgFNltrl.js";import"./FSCard-C4Y7iaLs.js";import"./VProgressCircular-C78jtxRu.js";import"./intersectionObserver-DE_1t0jw.js";import"./VWindowItem-CgDLno-U.js";import"./lazy-B4swKXLK.js";import"./transition-9tt8Ko_E.js";import"./VBtn-DLe-xWoa.js";import"./border-BfjkqN4K.js";import"./density-DjRrwrpK.js";import"./elevation-BvyDh-WW.js";import"./rounded-CS5t-qw8.js";import"./variant-CHfqLUYb.js";import"./loader-B4YLcC0o.js";import"./VProgressLinear-gGu_iJU0.js";import"./anchor-DI7QqZxQ.js";import"./position-sG3bcYow.js";import"./router-CtsEK4aj.js";import"./index-Dphu82nd.js";import"./VDefaultsProvider-DH5p6Q02.js";import"./scopeId-DehnU50u.js";import"./forwardRefs-C-GTDzx5.js";import"./easing-DY7PVvcf.js";const ce={title:"Shared/Components/Tabs",component:l,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},a={args:{args:{tab1:0,tab2:0,tab3:0}},render:(e,{argTypes:t})=>({components:{FSTabs:l,FSTab:F,FSText:r,FSWindow:b,FSCol:B,FSRow:w,FSFadeOut:v,FSSlideGroup:x,FSButton:i},props:Object.keys(t),setup(){return e},template:`
      <div style="display: flex; flex-direction: column; gap: 30px;">
        <FSText> Tabs in FadeOut </FSText>
        <FSFadeOut height="200px">
          <FSCol>
            <FSTabs v-model:tab="args.tab1" color="success">
              <FSTab :value="0" prependIcon="mdi-numeric-1-circle-outline" appendIcon="mdi-dice-1-outline" tag="1" />
              <FSTab :value="1" label="Tab 2" appendIcon="mdi-dice-2-outline" tag="2" />
            </FSTabs>
            <FSWindow :modelValue="args.tab1" width="100%">
              <FSCol :value="0">
                <FSText v-for="(arg, index) in 50">
                  Line {{ index }}
                </FSText>
              </FSCol>
              <FSCol :value="1">
                <FSText v-for="(arg, index) in 5">
                  Line {{ index }}
                </FSText>
              </FSCol>
            </FSWindow>
          </FSCol>
        </FSFadeOut>
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSText> Fade outs in tabs </FSText>
        <FSTabs v-model:tab="args.tab2" color="success">
          <FSTab :value="0" prependIcon="mdi-numeric-1-circle-outline" appendIcon="mdi-dice-1-outline" tag="1" />
          <FSTab :value="1" label="Tab 2" appendIcon="mdi-dice-2-outline" tag="2" />
        </FSTabs>
        <FSWindow :modelValue="args.tab2" width="100%" >
          <FSFadeOut :value="0" height="200px">
            <FSCol>
              <FSText v-for="(arg, index) in 50">
                Line {{ index }}
              </FSText>
            </FSCol>
          </FSFadeOut>
          <FSFadeOut :value="1" height="400px">
            <FSFadeOut height="200px" style="min-height: 200px" :scrollOutside="false">
              <FSCol>
                <FSText v-for="(arg, index) in 80">
                  Inside {{ index }}
                </FSText>
              </FSCol>
            </FSFadeOut>
            <FSCol>
              <FSText v-for="(arg, index) in 80">
                Outside {{ index }}
              </FSText>
            </FSCol>
          </FSFadeOut>
        </FSWindow>
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSText> Slide groups in tabs </FSText>
        <FSTabs v-model:tab="args.tab1" color="success">
          <FSTab :value="0" prependIcon="mdi-numeric-1-circle-outline" appendIcon="mdi-dice-1-outline" tag="1" />
          <FSTab :value="1" label="Tab 2" appendIcon="mdi-dice-2-outline" tag="2" />
        </FSTabs>
        <FSWindow v-model="args.tab1" width="100%">
          <FSCol :value="0">
            <FSSlideGroup :value="0">
              <FSButton label="Button 1" />
              <FSButton label="Button 2" />
              <FSButton label="Button 3" />
              <FSButton label="Button 4" />
              <FSButton label="Button 5" />
              <FSButton label="Button 7" />
              <FSButton label="Button 8" />
              <FSButton label="Button 9" />
              <FSButton label="Button 10" />
              <FSButton label="Button 11" />
              <FSButton label="Button 12" />
              <FSButton label="Button 13" />
              <FSButton label="Button 14" />
            </FSSlideGroup>
          </FSCol>
          <FSSlideGroup :value="1">
            <FSButton label="Button 1" />
            <FSButton label="Button 2" />
            <FSButton label="Button 3" />
            <FSButton label="Button 4" />
            <FSButton label="Button 5" />
            <FSButton label="Button 7" />
            <FSButton label="Button 8" />
            <FSButton label="Button 9" />
            <FSButton label="Button 10" />
            <FSButton label="Button 11" />
            <FSButton label="Button 12" />
            <FSButton label="Button 13" />
            <FSButton label="Button 14" />
            <FSButton label="Button 15" />
            <FSButton label="Button 16" />
            <FSButton label="Button 17" />
            <FSButton label="Button 18" />
            <FSButton label="Button 19" />
          </FSSlideGroup>
        </FSWindow>
      </div>
    `})},n={args:{args:{tab1:0,tab2:0,tab3:2,tab4:3,tab5:0,tab6:0,tab7:0}},render:(e,{argTypes:t})=>({components:{FSTabs:l,FSTab:F,FSText:r,FSWindow:b,FSCol:B,FSRow:w,FSFadeOut:v,FSSlideGroup:x,FSButton:i},props:Object.keys(t),setup(){return e},template:`
      <div style="display: flex; flex-direction: column; gap: 30px;">
        <FSText> Primary color, labels only </FSText>
        <FSTabs v-model:tab="args.tab2">
          <FSTab label="Tab 1" :value="0" />
          <FSTab label="Tab 2" :value="1" />
          <FSTab label="Tab 3" :value="2" />
          <FSTab label="Tab 4" :value="3" />
          <FSTab label="Tab 5" :value="4" />
        </FSTabs>
        <FSWindow v-model="args.tab2">
          <FSCol v-for="arg in 5" :key="arg">
            <FSCol>
              <FSText font="text-h1">
                Tab {{ arg }}
              </FSText>
              <FSText font="text-body">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam
              </FSText>
            </FSCol>
          </FSCol>
        </FSWindow>
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSText> Warning color, labels & tags </FSText>
        <FSTabs v-model:tab="args.tab3" color="warning">
          <FSTab label="Tab 1" :value="1" tag="1" />
          <FSTab label="Tab 2" :value="2" tag="2" />
          <FSTab label="Tab 3" :value="3" tag="3" />
          <FSTab label="Tab 4" :value="4" tag="4" />
          <FSTab label="Tab 5" :value="5" tag="5" />
        </FSTabs>
        <FSWindow v-model="args.tab3">
          <FSText v-for="arg in 5" :value="arg">
            Tab {{ arg }}
          </FSText>
        </FSWindow>
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSText> Error color, prepend icons & large labels </FSText>
        <FSTabs v-model:tab="args.tab4" color="error">
          <FSTab label="Tab with a really really long name (and an icon) 1" :value="0" prependIcon="mdi-numeric-1-circle-outline" />
          <FSTab label="Tab with a really really long name (and an icon) 2" :value="1" prependIcon="mdi-numeric-2-circle-outline" />
          <FSTab label="Tab with a really really long name (and an icon) 3" :value="2" prependIcon="mdi-numeric-3-circle-outline" />
          <FSTab label="Tab with a really really long name (and an icon) 4" :value="3" prependIcon="mdi-numeric-4-circle-outline" />
          <FSTab label="Tab with a really really long name (and an icon) 5" :value="4" prependIcon="mdi-numeric-5-circle-outline" />
        </FSTabs>
        <FSWindow v-model="args.tab4">
          <FSText v-for="(arg, index) in 5">
            Tab {{ index }}
          </FSText>
        </FSWindow>
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSText> Success color, prepend icons, labels, tags, append icons </FSText>
        <FSTabs v-model:tab="args.tab5" color="success">
          <FSTab :value="0" prependIcon="mdi-numeric-1-circle-outline" appendIcon="mdi-dice-1-outline" tag="1" />
          <FSTab :value="1" label="Tab 2" appendIcon="mdi-dice-2-outline" tag="2" />
          <FSTab :value="2" label="Tab 3" prependIcon="mdi-numeric-3-circle-outline" tag="3" />
          <FSTab :value="3" label="Tab 4" prependIcon="mdi-numeric-4-circle-outline" appendIcon="mdi-dice-4-outline" />
          <FSTab :value="4" label="Tab 5" prependIcon="mdi-numeric-5-circle-outline" appendIcon="mdi-dice-5-outline" tag="5" />
        </FSTabs>
        <FSWindow v-model="args.tab5">
          <FSText v-for="(arg, index) in 5">
            Tab {{ index }}
          </FSText>
        </FSWindow>
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSText> Buttons after tabs </FSText>
        <FSTabs v-model:tab="args.tab6">
          <FSTab :value="0" label="Tab 1" />
          <FSTab :value="1" label="Tab 2" />
          <FSTab :value="2" label="Tab 3" />
          <FSTab :value="3" label="Tab 4, this one has a really long name. Like it is really long you know." />
          <FSTab :value="4" label="Tab 5. Actually, this one is too, come to think of it" />
          <FSRow padding="0 8px" :wrap="false">
            <FSButton label="Button 1" />
            <FSButton label="Button 2" />
            <FSButton label="Button 3" />
          </FSRow>
        </FSTabs>
        <FSWindow v-model="args.tab6">
          <FSText v-for="(arg, index) in 5">
            Tab {{ index }}
          </FSText>
        </FSWindow>
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSText> Buttons outside tabs </FSText>
        <FSRow padding="0 8px" :wrap="false">
          <FSTabs v-model:tab="args.tab7">
            <FSTab :value="0" label="Tab 1" />
            <FSTab :value="1" label="Tab 2" />
            <FSTab :value="2" label="Tab 3" />
            <FSTab :value="3" label="Tab 4, this one has a really long name. Like it is really long you know." />
            <FSTab :value="4" label="Tab 5. Actually, this one is too, come to think of it" />
          </FSTabs>
          <FSButton label="Button 1" />
          <FSButton label="Button 2" />
          <FSButton label="Button 3" />
        </FSRow>
        <FSWindow v-model="args.tab7">
          <FSText v-for="(arg, index) in 5">
            Tab {{ index }}
          </FSText>
        </FSWindow>
      </div>
    `})},o={args:{args:{tab1:0}},render:(e,{argTypes:t})=>({components:{FSTabs:l,FSTab:F,FSText:r,FSWindow:b,FSButton:i},props:Object.keys(t),setup(){return e},template:`
    <div style="display: flex; flex-direction: column; gap: 30px;">
      <FSText> Tabs with error on window </FSText>
      <FSButton @click="args.tab1 = 2"> Go to error page </FSButton>
      <FSTabs v-model:tab="args.tab1">
        <FSTab :value="0" label="Tab 1" tag="1" />
        <FSTab :value="1" label="Tab 2" tag="2" />
      </FSTabs>
      <FSWindow v-model="args.tab1" width="100%">
        <FSText :value="0"> This tab is allowed </FSText>
        <FSText :value="1"> This tab is allowed too </FSText>
      </FSWindow>
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSText> Window has no child, and thus do not show the error message </FSText>
      <FSTabs>
        <FSTab :value="0" label="Tab 1" tag="1" />
        <FSTab :value="1" label="Tab 2" tag="2" />
      </FSTabs>
      <FSWindow width="100%" />
    </div>
  `})},me=["Scrolls","Variations","Errors"];var S,d,u;a.parameters={...a.parameters,docs:{...(S=a.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    args: {
      tab1: 0,
      tab2: 0,
      tab3: 0
    }
  },
  render: (args, { argTypes }) => ({
    components: { FSTabs, FSTab, FSText, FSWindow, FSCol, FSRow, FSFadeOut, FSSlideGroup, FSButton },
    props: Object.keys(argTypes),
    setup() {
      return args;
    },
    template: \`
      <div style="display: flex; flex-direction: column; gap: 30px;">
        <FSText> Tabs in FadeOut </FSText>
        <FSFadeOut height="200px">
          <FSCol>
            <FSTabs v-model:tab="args.tab1" color="success">
              <FSTab :value="0" prependIcon="mdi-numeric-1-circle-outline" appendIcon="mdi-dice-1-outline" tag="1" />
              <FSTab :value="1" label="Tab 2" appendIcon="mdi-dice-2-outline" tag="2" />
            </FSTabs>
            <FSWindow :modelValue="args.tab1" width="100%">
              <FSCol :value="0">
                <FSText v-for="(arg, index) in 50">
                  Line {{ index }}
                </FSText>
              </FSCol>
              <FSCol :value="1">
                <FSText v-for="(arg, index) in 5">
                  Line {{ index }}
                </FSText>
              </FSCol>
            </FSWindow>
          </FSCol>
        </FSFadeOut>
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSText> Fade outs in tabs </FSText>
        <FSTabs v-model:tab="args.tab2" color="success">
          <FSTab :value="0" prependIcon="mdi-numeric-1-circle-outline" appendIcon="mdi-dice-1-outline" tag="1" />
          <FSTab :value="1" label="Tab 2" appendIcon="mdi-dice-2-outline" tag="2" />
        </FSTabs>
        <FSWindow :modelValue="args.tab2" width="100%" >
          <FSFadeOut :value="0" height="200px">
            <FSCol>
              <FSText v-for="(arg, index) in 50">
                Line {{ index }}
              </FSText>
            </FSCol>
          </FSFadeOut>
          <FSFadeOut :value="1" height="400px">
            <FSFadeOut height="200px" style="min-height: 200px" :scrollOutside="false">
              <FSCol>
                <FSText v-for="(arg, index) in 80">
                  Inside {{ index }}
                </FSText>
              </FSCol>
            </FSFadeOut>
            <FSCol>
              <FSText v-for="(arg, index) in 80">
                Outside {{ index }}
              </FSText>
            </FSCol>
          </FSFadeOut>
        </FSWindow>
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSText> Slide groups in tabs </FSText>
        <FSTabs v-model:tab="args.tab1" color="success">
          <FSTab :value="0" prependIcon="mdi-numeric-1-circle-outline" appendIcon="mdi-dice-1-outline" tag="1" />
          <FSTab :value="1" label="Tab 2" appendIcon="mdi-dice-2-outline" tag="2" />
        </FSTabs>
        <FSWindow v-model="args.tab1" width="100%">
          <FSCol :value="0">
            <FSSlideGroup :value="0">
              <FSButton label="Button 1" />
              <FSButton label="Button 2" />
              <FSButton label="Button 3" />
              <FSButton label="Button 4" />
              <FSButton label="Button 5" />
              <FSButton label="Button 7" />
              <FSButton label="Button 8" />
              <FSButton label="Button 9" />
              <FSButton label="Button 10" />
              <FSButton label="Button 11" />
              <FSButton label="Button 12" />
              <FSButton label="Button 13" />
              <FSButton label="Button 14" />
            </FSSlideGroup>
          </FSCol>
          <FSSlideGroup :value="1">
            <FSButton label="Button 1" />
            <FSButton label="Button 2" />
            <FSButton label="Button 3" />
            <FSButton label="Button 4" />
            <FSButton label="Button 5" />
            <FSButton label="Button 7" />
            <FSButton label="Button 8" />
            <FSButton label="Button 9" />
            <FSButton label="Button 10" />
            <FSButton label="Button 11" />
            <FSButton label="Button 12" />
            <FSButton label="Button 13" />
            <FSButton label="Button 14" />
            <FSButton label="Button 15" />
            <FSButton label="Button 16" />
            <FSButton label="Button 17" />
            <FSButton label="Button 18" />
            <FSButton label="Button 19" />
          </FSSlideGroup>
        </FSWindow>
      </div>
    \`,
  })
}`,...(u=(d=a.parameters)==null?void 0:d.docs)==null?void 0:u.source}}};var s,T,p;n.parameters={...n.parameters,docs:{...(s=n.parameters)==null?void 0:s.docs,source:{originalSource:`{
  args: {
    args: {
      tab1: 0,
      tab2: 0,
      tab3: 2,
      tab4: 3,
      tab5: 0,
      tab6: 0,
      tab7: 0
    }
  },
  render: (args, { argTypes }) => ({
    components: { FSTabs, FSTab, FSText, FSWindow, FSCol, FSRow, FSFadeOut, FSSlideGroup, FSButton },
    props: Object.keys(argTypes),
    setup() {
      return args;
    },
    template: \`
      <div style="display: flex; flex-direction: column; gap: 30px;">
        <FSText> Primary color, labels only </FSText>
        <FSTabs v-model:tab="args.tab2">
          <FSTab label="Tab 1" :value="0" />
          <FSTab label="Tab 2" :value="1" />
          <FSTab label="Tab 3" :value="2" />
          <FSTab label="Tab 4" :value="3" />
          <FSTab label="Tab 5" :value="4" />
        </FSTabs>
        <FSWindow v-model="args.tab2">
          <FSCol v-for="arg in 5" :key="arg">
            <FSCol>
              <FSText font="text-h1">
                Tab {{ arg }}
              </FSText>
              <FSText font="text-body">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam
              </FSText>
            </FSCol>
          </FSCol>
        </FSWindow>
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSText> Warning color, labels & tags </FSText>
        <FSTabs v-model:tab="args.tab3" color="warning">
          <FSTab label="Tab 1" :value="1" tag="1" />
          <FSTab label="Tab 2" :value="2" tag="2" />
          <FSTab label="Tab 3" :value="3" tag="3" />
          <FSTab label="Tab 4" :value="4" tag="4" />
          <FSTab label="Tab 5" :value="5" tag="5" />
        </FSTabs>
        <FSWindow v-model="args.tab3">
          <FSText v-for="arg in 5" :value="arg">
            Tab {{ arg }}
          </FSText>
        </FSWindow>
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSText> Error color, prepend icons & large labels </FSText>
        <FSTabs v-model:tab="args.tab4" color="error">
          <FSTab label="Tab with a really really long name (and an icon) 1" :value="0" prependIcon="mdi-numeric-1-circle-outline" />
          <FSTab label="Tab with a really really long name (and an icon) 2" :value="1" prependIcon="mdi-numeric-2-circle-outline" />
          <FSTab label="Tab with a really really long name (and an icon) 3" :value="2" prependIcon="mdi-numeric-3-circle-outline" />
          <FSTab label="Tab with a really really long name (and an icon) 4" :value="3" prependIcon="mdi-numeric-4-circle-outline" />
          <FSTab label="Tab with a really really long name (and an icon) 5" :value="4" prependIcon="mdi-numeric-5-circle-outline" />
        </FSTabs>
        <FSWindow v-model="args.tab4">
          <FSText v-for="(arg, index) in 5">
            Tab {{ index }}
          </FSText>
        </FSWindow>
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSText> Success color, prepend icons, labels, tags, append icons </FSText>
        <FSTabs v-model:tab="args.tab5" color="success">
          <FSTab :value="0" prependIcon="mdi-numeric-1-circle-outline" appendIcon="mdi-dice-1-outline" tag="1" />
          <FSTab :value="1" label="Tab 2" appendIcon="mdi-dice-2-outline" tag="2" />
          <FSTab :value="2" label="Tab 3" prependIcon="mdi-numeric-3-circle-outline" tag="3" />
          <FSTab :value="3" label="Tab 4" prependIcon="mdi-numeric-4-circle-outline" appendIcon="mdi-dice-4-outline" />
          <FSTab :value="4" label="Tab 5" prependIcon="mdi-numeric-5-circle-outline" appendIcon="mdi-dice-5-outline" tag="5" />
        </FSTabs>
        <FSWindow v-model="args.tab5">
          <FSText v-for="(arg, index) in 5">
            Tab {{ index }}
          </FSText>
        </FSWindow>
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSText> Buttons after tabs </FSText>
        <FSTabs v-model:tab="args.tab6">
          <FSTab :value="0" label="Tab 1" />
          <FSTab :value="1" label="Tab 2" />
          <FSTab :value="2" label="Tab 3" />
          <FSTab :value="3" label="Tab 4, this one has a really long name. Like it is really long you know." />
          <FSTab :value="4" label="Tab 5. Actually, this one is too, come to think of it" />
          <FSRow padding="0 8px" :wrap="false">
            <FSButton label="Button 1" />
            <FSButton label="Button 2" />
            <FSButton label="Button 3" />
          </FSRow>
        </FSTabs>
        <FSWindow v-model="args.tab6">
          <FSText v-for="(arg, index) in 5">
            Tab {{ index }}
          </FSText>
        </FSWindow>
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSText> Buttons outside tabs </FSText>
        <FSRow padding="0 8px" :wrap="false">
          <FSTabs v-model:tab="args.tab7">
            <FSTab :value="0" label="Tab 1" />
            <FSTab :value="1" label="Tab 2" />
            <FSTab :value="2" label="Tab 3" />
            <FSTab :value="3" label="Tab 4, this one has a really long name. Like it is really long you know." />
            <FSTab :value="4" label="Tab 5. Actually, this one is too, come to think of it" />
          </FSTabs>
          <FSButton label="Button 1" />
          <FSButton label="Button 2" />
          <FSButton label="Button 3" />
        </FSRow>
        <FSWindow v-model="args.tab7">
          <FSText v-for="(arg, index) in 5">
            Tab {{ index }}
          </FSText>
        </FSWindow>
      </div>
    \`,
  })
}`,...(p=(T=n.parameters)==null?void 0:T.docs)==null?void 0:p.source}}};var c,m,g;o.parameters={...o.parameters,docs:{...(c=o.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    args: {
      tab1: 0
    }
  },
  render: (args, { argTypes }) => ({
  components: { FSTabs, FSTab, FSText, FSWindow, FSButton },
  props: Object.keys(argTypes),
  setup() {
    return args;
  },
  template: \`
    <div style="display: flex; flex-direction: column; gap: 30px;">
      <FSText> Tabs with error on window </FSText>
      <FSButton @click="args.tab1 = 2"> Go to error page </FSButton>
      <FSTabs v-model:tab="args.tab1">
        <FSTab :value="0" label="Tab 1" tag="1" />
        <FSTab :value="1" label="Tab 2" tag="2" />
      </FSTabs>
      <FSWindow v-model="args.tab1" width="100%">
        <FSText :value="0"> This tab is allowed </FSText>
        <FSText :value="1"> This tab is allowed too </FSText>
      </FSWindow>
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSText> Window has no child, and thus do not show the error message </FSText>
      <FSTabs>
        <FSTab :value="0" label="Tab 1" tag="1" />
        <FSTab :value="1" label="Tab 2" tag="2" />
      </FSTabs>
      <FSWindow width="100%" />
    </div>
  \`,
})
}`,...(g=(m=o.parameters)==null?void 0:m.docs)==null?void 0:g.source}}};export{o as Errors,a as Scrolls,n as Variations,me as __namedExportsOrder,ce as default};
