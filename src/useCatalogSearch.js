import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

export function useCatalogSearch() {
  const route = useRoute()
  const router = useRouter()
  const draft = ref('')

  return computed({
    get() {
      if (route.name !== 'category') return draft.value
      return typeof route.query.q === 'string' ? route.query.q : ''
    },
    set(value) {
      draft.value = value
      if (route.name === 'category') {
        router.replace({ query: { ...route.query, q: value || undefined } })
      }
    },
  })
}
