export type chatMessage = {
    senderId: string,
    receiverId: string,
    message: string,
    timestamp: Date | string
}
export type conversation = chatMessage[]

export type chatHistory = {conversation: conversation}