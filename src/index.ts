import { cache } from "./services/simpleCache"
import type { chatMessage, conversation } from "./types/chat.type"


class chatActor {

    // State of actor
    private simpleCache = cache<chatMessage[]>()
    private history: conversation
    private queue: chatMessage[]
    private processing: boolean
    private conversationId: string
    constructor(conversationId: string) {
        this.history = []
        this.queue = []
        this.processing = false
        this.conversationId = conversationId
    }

    async send(message: chatMessage) {
        this.queue.push(message)
        this._processNext()
    }

    private async _messageHandler(nextMessage: chatMessage) {
        this.history.push(nextMessage)
        this.simpleCache.set(this.conversationId, this.history, 10)
        return
    }
    private async _processNext() {
        if (this.processing || this.queue.length == 0) return
        const nextMessage = this.queue.shift()
        if (!nextMessage) return
        this.processing = true
        try {
            await this._messageHandler(nextMessage)
        }
        finally {
            this.processing = false
            this._processNext()
        }
    }

    getChatHistory() {
        const chat = this.simpleCache.get(this.conversationId)
        if (!chat) {
            console.log("from db");
            return this.history
        }
        console.log("From cache")
        return chat

    }
}

//factory function
export function createChat(conversationId: string) {
    return new chatActor(conversationId)
}

const user = createChat("test1")
console.log(user.getChatHistory())
await user.send({ senderId: "Bhoot", receiverId: "Chudail", message: "Lelo podina aah aah", timestamp: String(Date.now()) }).then(() => {
    console.log("first call", user.getChatHistory())
})

await user.send({ senderId: "Chudail", receiverId: "Bhoot", message: "Dhaniya lelo", timestamp: String(Date.now()) }).then(() => {
    console.log("second call", user.getChatHistory())

})
