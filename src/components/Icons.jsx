const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.25, 'aria-hidden': true, focusable: 'false' }

export const Arrow = ({ className = 'h-3.5 w-5', dir = 'right' }) => (
  <svg viewBox="0 0 20 14" className={`${className} ${dir === 'left' ? 'rotate-180' : ''}`} {...base}>
    <path d="M0 7h18M12 1l6 6-6 6" />
  </svg>
)
export const Close = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 20 20" className={className} {...base}><path d="M3 3l14 14M17 3L3 17" /></svg>
)
export const WhatsApp = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false" fill="currentColor">
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2c0 1.3.9 2.5 1.1 2.7.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.8-.6Z" />
  </svg>
)
