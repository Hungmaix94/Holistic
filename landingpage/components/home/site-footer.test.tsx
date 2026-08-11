import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { SiteFooter } from './site-footer'

const mocks = vi.hoisted(() => ({
  fetchClient: vi.fn(),
  toast: { loading: vi.fn(), success: vi.fn(), error: vi.fn() },
}))

vi.mock('@/api/client', () => ({ fetchClient: mocks.fetchClient }))
vi.mock('sonner', () => ({ toast: mocks.toast }))
vi.mock('@/components/assets/holistic', () => ({
  EmailPathHolistic: () => null,
  FooterDividerHolistic: () => null,
  FooterMarkHolistic: () => null,
  MapMarkerDotHolistic: () => null,
  MapMarkerPathHolistic: () => null,
  PhonePathHolistic: () => null,
  ServiceIconPathHolistic: () => null,
}))

describe('SiteFooter contact form', () => {
  beforeEach(() => vi.clearAllMocks())
  afterEach(cleanup)

  it('focuses the first invalid field without making a request', () => {
    render(<SiteFooter />)
    fireEvent.submit(
      screen.getByRole('button', { name: 'Send to us' }).closest('form')!
    )
    expect(document.activeElement).toBe(screen.getByLabelText('Name'))
    expect(mocks.fetchClient).not.toHaveBeenCalled()
  })

  it('allows email and message to be omitted', async () => {
    mocks.fetchClient.mockResolvedValue(undefined)
    mocks.toast.loading.mockReturnValue('toast-id')
    render(<SiteFooter />)

    fireEvent.change(screen.getByLabelText('Name'), {
      target: { value: 'Mai' },
    })
    fireEvent.change(screen.getByLabelText('Phone number'), {
      target: { value: '0412985100' },
    })
    expect(screen.getByLabelText('Name')).toHaveProperty('required', true)
    expect(screen.getByLabelText('Phone number')).toHaveProperty(
      'required',
      true
    )
    expect(screen.getByLabelText('Email')).toHaveProperty('required', false)
    expect(screen.getByLabelText('Message')).toHaveProperty('required', false)
    fireEvent.click(screen.getByRole('button', { name: 'Send to us' }))

    await waitFor(() =>
      expect(mocks.fetchClient).toHaveBeenCalledWith('/api/contacts', {
        method: 'POST',
        body: JSON.stringify({
          data: {
            name: 'Mai',
            phoneNumber: '0412985100',
            email: '',
            message: '',
          },
        }),
      })
    )
  })

  it('disables fields while sending and shows a success toast', async () => {
    let resolveRequest!: () => void
    mocks.fetchClient.mockReturnValue(
      new Promise<void>(resolve => (resolveRequest = resolve))
    )
    mocks.toast.loading.mockReturnValue('toast-id')
    render(<SiteFooter />)

    fireEvent.change(screen.getByLabelText('Name'), {
      target: { value: 'Mai' },
    })
    fireEvent.change(screen.getByLabelText('Phone number'), {
      target: { value: '0412985100' },
    })
    fireEvent.change(screen.getByLabelText('Email'), {
      target: { value: 'mai@example.com' },
    })
    fireEvent.change(screen.getByLabelText('Message'), {
      target: { value: 'Hello' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Send to us' }))

    expect(screen.getByRole('button', { name: 'Sending...' })).toHaveProperty(
      'disabled',
      true
    )
    expect(mocks.fetchClient).toHaveBeenCalledWith('/api/contacts', {
      method: 'POST',
      body: JSON.stringify({
        data: {
          name: 'Mai',
          phoneNumber: '0412985100',
          email: 'mai@example.com',
          message: 'Hello',
        },
      }),
    })

    resolveRequest()
    await waitFor(() =>
      expect(mocks.toast.success).toHaveBeenCalledWith(expect.any(String), {
        id: 'toast-id',
      })
    )
  })

  it('shows an error toast when the request fails', async () => {
    mocks.fetchClient.mockRejectedValue(new Error('network'))
    mocks.toast.loading.mockReturnValue('toast-id')
    render(<SiteFooter />)
    for (const [label, value] of [
      ['Name', 'Mai'],
      ['Phone number', '0412985100'],
      ['Email', 'mai@example.com'],
      ['Message', 'Hello'],
    ])
      fireEvent.change(screen.getByLabelText(label), { target: { value } })
    fireEvent.click(screen.getByRole('button', { name: 'Send to us' }))
    await waitFor(() =>
      expect(mocks.toast.error).toHaveBeenCalledWith(expect.any(String), {
        id: 'toast-id',
      })
    )
  })
})
