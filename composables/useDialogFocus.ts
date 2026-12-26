// Keyboard focus for the modal overlays: move it in on open, keep Tab inside
// while open, and give it back to whatever had it on close.
import type { Ref } from 'vue'

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled])'

export function useDialogFocus(dialog: Ref<HTMLElement | null>, open: Ref<boolean>) {
  let previous: HTMLElement | null = null

  const focusable = () => Array.from(dialog.value?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? [])

  watch(
    open,
    isOpen => {
      if (isOpen) {
        previous = document.activeElement as HTMLElement | null
        focusable()[0]?.focus()
      } else {
        previous?.focus()
        previous = null
      }
    },
    { flush: 'post' }
  )

  function trapTab(event: KeyboardEvent) {
    const items = focusable()
    if (!items.length) return
    const edge = event.shiftKey ? items[0] : items[items.length - 1]
    if (document.activeElement !== edge) return
    event.preventDefault()
    ;(event.shiftKey ? items[items.length - 1] : items[0]).focus()
  }

  return { trapTab }
}
