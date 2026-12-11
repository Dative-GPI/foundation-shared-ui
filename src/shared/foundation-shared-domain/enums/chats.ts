/** Role of a chat message. Mirror of `Foundation.Domain.Enums.ChatMessageRole`. */
export enum ChatMessageRole {
  None = 0,
  User = 1,
  Assistant = 2,
  Tool = 3,
  System = 4,
  Application = 5
}

/** Type of a chat session. Mirror of `Foundation.Domain.Enums.ChatSessionType`. */
export enum ChatSessionType {
  None = 0,
  DashboardBuilder = 1,
  ChartBuilder = 2
}
