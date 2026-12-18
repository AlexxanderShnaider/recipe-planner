import { onScopeDispose, ref, shallowRef, watch, type Ref } from 'vue'
import { getErrorMessage, isAbortError } from '../api'

export type AsyncStatus = 'loading' | 'success' | 'error'

export function useAsyncData<P, T>(
  source: () => P,
  fetcher: (params: P, signal: AbortSignal) => Promise<T>,
) {
  const data = shallowRef<T | null>(null) as Ref<T | null>
  const status = ref<AsyncStatus>('loading')
  const error = ref('')
  let controller: AbortController | null = null

  async function run(params: P) {
    controller?.abort()
    controller = new AbortController()
    const { signal } = controller

    status.value = 'loading'
    error.value = ''
    try {
      data.value = await fetcher(params, signal)
      status.value = 'success'
    } catch (err) {
      if (isAbortError(err)) return
      error.value = getErrorMessage(err)
      status.value = 'error'
    }
  }

  watch(source, (params) => run(params), { immediate: true, deep: true })

  onScopeDispose(() => controller?.abort())

  return {
    data,
    status,
    error,
    retry: () => run(source()),
  }
}
