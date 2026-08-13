export interface RSVPData {
  name: string
  guests: number
  attending: 'yes' | 'no'
  message: string
}

export type RSVPSubmitHandler = (data: RSVPData) => Promise<void>

/**
 * Mock RSVP submission handler.
 * Replace this with your Supabase, Firebase, or API integration.
 */
export async function submitRSVP(data: RSVPData): Promise<void> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 1200))

  console.log('[RSVP Submission]', data)

  // Example integration points:
  // await supabase.from('rsvps').insert(data)
  // await fetch('/api/rsvp', { method: 'POST', body: JSON.stringify(data) })
}
