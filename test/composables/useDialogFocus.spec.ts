import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { defineComponent, nextTick, ref } from 'vue'
import { useDialogFocus } from '~/composables/useDialogFocus'

const Harness = defineComponent({
  props: { empty: Boolean },
  setup() {
    const open = ref(false)
    const dialog = ref<HTMLElement | null>(null)
    return { open, dialog, ...useDialogFocus(dialog, open) }
  },
  template: `
    <button id="opener">open</button>
    <div v-if="open" id="dialog" ref="dialog" @keydown.tab="trapTab">
      <template v-if="!empty"><button id="first" /><button id="mid" /><button id="last" /></template>
    </div>`,
})

async function openDialog(props = {}) {
  const wrapper = mount(Harness, { attachTo: document.body, props })
  wrapper.find<HTMLElement>('#opener').element.focus()
  wrapper.vm.open = true
  await nextTick()
  return wrapper
}

const focused = () => document.activeElement?.id

function tab(shiftKey = false) {
  const event = new KeyboardEvent('keydown', {
    key: 'Tab',
    shiftKey,
    bubbles: true,
    cancelable: true,
  })
  document.activeElement!.dispatchEvent(event)
  return event.defaultPrevented
}

describe('useDialogFocus', () => {
  it('moves focus in on open and back on close', async () => {
    const wrapper = await openDialog()
    expect(focused()).toBe('first')
    wrapper.vm.open = false
    await nextTick()
    expect(focused()).toBe('opener')
  })

  it('wraps Tab at both ends and leaves the middle to the browser', async () => {
    const wrapper = await openDialog()
    expect(tab(true)).toBe(true)
    expect(focused()).toBe('last')
    expect(tab()).toBe(true)
    expect(focused()).toBe('first')
    wrapper.find<HTMLElement>('#mid').element.focus()
    expect(tab()).toBe(false)
  })

  it('does nothing when the dialog has no focusable element', async () => {
    const wrapper = await openDialog({ empty: true })
    await wrapper.find('#dialog').trigger('keydown', { key: 'Tab' })
    expect(focused()).toBe('opener')
  })
})
