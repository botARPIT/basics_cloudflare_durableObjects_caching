type CacheItem<T> = {
    value: T
    expiresAt: number
}

class SimpleCache<T> {
    private store = new Map<string, CacheItem<T>>()

    set(key: string, value: T, ttlSeconds: number): void {
        const expiresAt = Date.now() + (ttlSeconds * 1000)
        this.store.set(key, { value, expiresAt })

    }

    get(key: string): T | null {
        //Implemented lazo cleanup
        const item = this.store.get(key)
        if (!item) return null
        if (item.expiresAt < Date.now()) {
            this.store.delete(key)
            return null
        }
        return item.value
    }

    delete(key: string): boolean {
        return this.store.delete(key)
    }

    size(): number {
        return this.store.size
    }

    cleanup(): number {
        let count = 0
        for (const [key, value] of this.store.entries()) {
            // Print all the items
            console.log(key, value)
            if (value.expiresAt < Date.now()) {
                count++
                // Delete the expired key
                this.delete(key)
            }

        }
        // Return the count of the items removed
        return count
    }
}



// Factory function
export function cache() {
    return new SimpleCache
}