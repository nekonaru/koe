export interface TranscriptTemplate {
  id: string
  name: string
  language: string
  model: 'tiny' | 'base' | 'small'
  task: 'transcribe' | 'translate'
  format: 'txt' | 'srt' | 'vtt' | 'json' | 'csv'
  displayMode: 'lines' | 'karaoke'
}

export const TEMPLATES: readonly TranscriptTemplate[] = [
  { id: 'interview', name: 'Interview', language: 'indonesian', model: 'tiny', task: 'transcribe', format: 'txt', displayMode: 'karaoke' },
  { id: 'lecture', name: 'Lecture', language: 'english', model: 'base', task: 'transcribe', format: 'srt', displayMode: 'lines' },
  { id: 'podcast', name: 'Podcast', language: 'auto', model: 'tiny', task: 'translate', format: 'txt', displayMode: 'karaoke' },
  { id: 'meeting', name: 'Meeting', language: 'indonesian', model: 'tiny', task: 'transcribe', format: 'csv', displayMode: 'lines' },
] as const
