import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect, screen, waitFor } from "storybook/test";
import { addComponentEmits, addSubcomponentsArgTypes } from '@/utils/properties';

import FSChatBotUI from "@dative-gpi/foundation-shared-components/components/chatbot/FSChatBotUI.vue";
import FSCard from "@dative-gpi/foundation-shared-components/components/FSCard.vue";

import { ChatbotEventType } from "@dative-gpi/foundation-shared-components/models";

const meta: Meta<typeof FSChatBotUI> = {
  title: 'Shared/Components/ChatBot/ChatBotUI',
  component: FSChatBotUI,
  tags: ['autodocs'],
  argTypes: {
    ...addSubcomponentsArgTypes([FSCard], FSChatBotUI),
    ...addComponentEmits(FSChatBotUI),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => ({
    components: { FSChatBotUI },
    setup() {
      return { args };
    },
    template: `
      <FSChatBotUI
        height="100%"
        v-model="args.modelValue"
        v-bind="args"
      />
    `,
  }),
  args: {
    title: "How can I help you?",
    subtitle: "Ask a question about your devices or dashboards",
    placeholder: "Write a message...",
    modelValue: "",
    suggestions: [
      { icon: "mdi-view-dashboard-outline", title: "Create a dashboard", description: "Build a dashboard from your devices data", prompt: "Create a dashboard for my devices" },
      { icon: "mdi-chart-line", title: "Analyse a trend", description: "Explain the evolution of a measure over the last week", prompt: "Analyse the temperature trend of last week" },
    ],
    events: [
      { type: ChatbotEventType.UserMessage, content: "Create a dashboard for my devices", timestamp: 0 },
      { type: ChatbotEventType.BotToolMessage, content: "Reading devices list", timestamp: 1 },
      { type: ChatbotEventType.BotMessage, content: "Here is your dashboard, with:\n\n- a **map** of your devices\n- a chart of the last 7 days", timestamp: 2 },
    ],
  },
};

export const LongUserMessages: Story = {
  render: Default.render,
  args: {
    ...Default.args,
    suggestions: [],
    events: [
      { type: ChatbotEventType.UserMessage, content: "First line\nSecond line\n\nFourth line after an empty one", timestamp: 0 },
      { type: ChatbotEventType.UserMessage, content: "Can you check this link https://app.dative-gpi.com/organisations/dative/dashboards/0f8b6c2e-4d1a-4b7e-9c3f-8a2d5e6f7b1c?variables=temperature,humidity,pressure&range=last-7-days", timestamp: 1 },
      { type: ChatbotEventType.UserMessage, content: "Aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa", timestamp: 2 },
    ],
  },
};

export const GroupedToolMessages: Story = {
  render: Default.render,
  args: {
    ...Default.args,
    suggestions: [],
    events: [
      { type: ChatbotEventType.UserMessage, content: "Create a dashboard for my devices", timestamp: 0 },
      { type: ChatbotEventType.BotToolMessage, content: "Exploring your devices", timestamp: 1 },
      { type: ChatbotEventType.BotToolMessage, content: "Creating a device filter", timestamp: 2 },
      { type: ChatbotEventType.BotToolMessage, content: "Placing a widget", timestamp: 3 },
      { type: ChatbotEventType.BotToolMessage, content: "Building the dashboard", timestamp: 4 },
      { type: ChatbotEventType.BotMessage, content: "Here is your dashboard.", timestamp: 5 },
    ],
  },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByText("Building the dashboard")).toBeVisible();
    await expect(canvas.queryByText("Exploring your devices")).toBeNull();

    await userEvent.click(canvas.getByText("+3"));
    await waitFor(async () => expect(await screen.findByText("Exploring your devices")).toBeVisible());
    await expect(screen.getAllByText("Building the dashboard")).toHaveLength(2);
  },
};
