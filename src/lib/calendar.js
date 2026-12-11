/* Builds a small .ics file in the browser so a confirmed table can be added to any calendar. */
export function downloadIcs({ title, start, minutes, location, description }) {
  const end = new Date(start.getTime() + minutes * 60000)
  const stamp = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
  const escape = (s) => s.replace(/([,;\\])/g, '\\$1').replace(/\n/g, '\\n')
  const body = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//KADAL Coastal Kitchen//Reservation demo//EN',
    'BEGIN:VEVENT',
    `UID:${Date.now()}@kadal-kitchen.example`,
    `DTSTAMP:${stamp(new Date())}`,
    `DTSTART:${stamp(start)}`,
    `DTEND:${stamp(end)}`,
    `SUMMARY:${escape(title)}`,
    `LOCATION:${escape(location)}`,
    `DESCRIPTION:${escape(description)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')

  const url = URL.createObjectURL(new Blob([body], { type: 'text/calendar' }))
  const link = document.createElement('a')
  link.href = url
  link.download = 'kadal-reservation.ics'
  link.click()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}
