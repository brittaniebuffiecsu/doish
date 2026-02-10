export const cn = (...inputs: (string | null | undefined | boolean)[]) => {
  return inputs.filter(Boolean).join(' ')
}
