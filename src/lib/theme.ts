export interface ScenePalette {
  accent: string
  muted: string
}

export function readScenePalette(): ScenePalette {
  const styles = getComputedStyle(document.documentElement)
  return {
    accent: styles.getPropertyValue('--accent').trim(),
    muted: styles.getPropertyValue('--muted').trim(),
  }
}
