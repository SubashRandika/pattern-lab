export async function withRetries<T>(load: () => Promise<T>, tries = 3, firstWait = 1000): Promise<T> {
  for (let attempt = 1; ; attempt++) {
    try {
      return await load()
    } catch (error) {
      if (attempt === tries) throw error
      await new Promise((resolve) => setTimeout(resolve, firstWait * 2 ** (attempt - 1)))
    }
  }
}
