import { NLP_HUBS_URL, NLP_URL } from "./base";

export const CHAT_SESSIONS_URL = () => `${NLP_URL()}/chat-sessions`;
export const CHAT_SESSION_URL = (chatSessionId: string) => `${CHAT_SESSIONS_URL()}/${encodeURIComponent(chatSessionId)}`;
export const CHAT_SESSIONS_HUB_URL = () => `${NLP_HUBS_URL()}/chat-sessions`;

export const CHAT_SESSION_MESSAGES_URL = () => `${NLP_URL()}/chat-session-messages`;
